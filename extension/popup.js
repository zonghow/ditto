import {
  clearViewerSessionCookie,
  installViewerSessionCookie,
  parseExcludedDomains,
  parsePairingInput,
  verifyPairing,
} from './capture.js';

const $ = id => document.getElementById(id);
let settings = null;
let excludedDomains = [];
let toastTimer = null;

function result(message) {
  $('result').hidden = false;
  $('result').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('result').hidden = true; }, 6000);
}

function paired(isStandby = false) {
  if (!settings) {
    $('paired').textContent = '未配对';
  } else if (isStandby) {
    $('paired').textContent = `其他浏览器使用中 · ${settings.endpoint}`;
  } else {
    $('paired').textContent = `已配对 ${settings.endpoint}`;
  }
  $('pairing-section').hidden = Boolean(settings);
  $('connected-bar').hidden = !settings;
  if ($('connected-bar')) $('connected-bar').dataset.standby = isStandby ? '1' : '0';
  if ($('takeover')) $('takeover').hidden = !isStandby;
}

function renderExcluded(list = excludedDomains) {
  excludedDomains = parseExcludedDomains(list);
  const input = $('excluded-domains');
  if (input && document.activeElement !== input) {
    input.value = excludedDomains.join('\n');
  }
  const badge = $('exclude-count');
  if (badge) {
    badge.hidden = excludedDomains.length === 0;
    badge.textContent = String(excludedDomains.length);
  }
}

const saved = await chrome.storage.local.get(['settings', 'autoSyncStatus', 'excludedDomains']);
settings = saved.settings || null;
paired();
renderExcluded(saved.excludedDomains);

function showStatus(status = saved.autoSyncStatus) {
  const pill = $('automatic-status');
  const labels = { offline: '未连接', connecting: '连接中', online: '已连接', standby: '待机' };
  const isStandby = Boolean(settings && (status?.standby || status?.connection === 'standby'));
  paired(isStandby);
  if (!settings && !status?.paired) {
    pill.textContent = '未配对';
    pill.dataset.state = 'idle';
  } else if (isStandby) {
    pill.textContent = '待机';
    pill.dataset.state = 'standby';
  } else {
    pill.textContent = labels[status?.connection] || '连接中';
    pill.dataset.state = status?.connection === 'online' ? 'online' : 'idle';
  }

  const errBox = $('sync-error');
  if (errBox) {
    const hasErr = Boolean(settings && !isStandby && status?.error);
    errBox.hidden = !hasErr;
    errBox.textContent = hasErr ? status.error : '';
  }
}

showStatus();
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.autoSyncStatus) showStatus(changes.autoSyncStatus.newValue);
  if (changes.excludedDomains) renderExcluded(changes.excludedDomains.newValue);
});
chrome.runtime.sendMessage({ type: 'sync-status' }).then(response => showStatus(response?.status)).catch(() => {});

async function saveExcluded() {
  const next = parseExcludedDomains($('excluded-domains')?.value || '');
  await chrome.storage.local.set({ excludedDomains: next });
  if ($('excluded-domains')) $('excluded-domains').value = next.join('\n');
  renderExcluded(next);
  result(next.length ? `已保存 ${next.length} 个排除域名` : '已清空排除站点');
}

async function connectService() {
  try {
    $('save-pairing').disabled = true;
    const nextSettings = parsePairingInput($('pairing').value, $('pairing-token')?.value || '');
    const health = await fetch(`${nextSettings.endpoint}/health`, { signal: AbortSignal.timeout(5000) }).catch(() => null);
    if (!health?.ok) {
      throw new Error(`无法连接 ${nextSettings.endpoint}`);
    }
    const healthData = await health.json().catch(() => ({}));
    if (healthData.authRequired && !nextSettings.syncToken) {
      $('pairing-token')?.focus();
      throw new Error('该服务已开启鉴权，请填写访问 Token');
    }
    const verified = await verifyPairing(nextSettings);
    if (verified?.viewerSession) {
      await installViewerSessionCookie(nextSettings.endpoint, verified.viewerSession).catch(() => {});
    }
    settings = nextSettings;
    await chrome.storage.local.set({ settings });
    $('pairing').value = '';
    if ($('pairing-token')) $('pairing-token').value = '';
    paired();
    showStatus({ paired: true, connection: 'connecting' });
    result(verified?.viewerSession
      ? `已连接 ${settings.endpoint}，当前浏览器访问观测页将自动免登`
      : `已连接 ${settings.endpoint}`);
  } catch (error) {
    result(error.message || '地址格式无效，例如 http://127.0.0.1:3217');
  } finally {
    $('save-pairing').disabled = false;
  }
}

$('save-pairing').addEventListener('click', connectService);
$('pairing').addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); connectService(); } });
$('pairing-token')?.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); connectService(); } });
$('save-excluded')?.addEventListener('click', () => { saveExcluded().catch(err => result(err.message || '保存失败')); });
$('excluded-domains')?.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    saveExcluded().catch(err => result(err.message || '保存失败'));
  }
});
$('viewer').addEventListener('click', async () => {
  if (!settings?.endpoint) { result('请先填写服务地址'); return; }
  if (settings.syncToken && chrome.cookies?.get) {
    try {
      const existing = await chrome.cookies.get({ url: `${settings.endpoint}/api`, name: 'ditto_session' });
      if (!existing?.value) {
        const verified = await verifyPairing(settings);
        if (verified?.viewerSession) {
          await installViewerSessionCookie(settings.endpoint, verified.viewerSession);
        }
      }
    } catch { /* Still open viewer even if pre-auth fails. */ }
  }
  chrome.tabs.create({ url: settings.endpoint });
});
$('takeover')?.addEventListener('click', async () => {
  if (!settings?.endpoint) return;
  $('takeover').disabled = true;
  try {
    const resp = await chrome.runtime.sendMessage({ type: 'takeover-sync' });
    showStatus(resp?.status || { paired: true, connection: 'connecting', standby: false });
    result('已切回当前浏览器');
  } catch {
    result('接管未完成，请重试');
  } finally {
    $('takeover').disabled = false;
  }
});

$('forget').addEventListener('click', async () => {
  const previous = settings?.endpoint || '';
  if (previous) await clearViewerSessionCookie(previous).catch(() => {});
  await chrome.storage.local.remove(['settings', 'origins', 'automaticSync', 'autoSyncStatus']);
  settings = null;
  $('pairing').value = previous;
  if ($('pairing-token')) $('pairing-token').value = '';
  showStatus(null);
  paired();
  $('pairing').focus();
});
