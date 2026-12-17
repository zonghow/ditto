import { AutoSync } from './auto-sync.js';
import { getExtensionClientId, installViewerSessionCookie, isOriginExcluded, syncEndpoint } from './capture.js';

// MV3 WebSocket heartbeat keeps the worker alive while Chrome is running.
// Background sync combines:
//   1. Full-profile Cookie + open-tab Storage sync on connect and every 5 minutes
//   2. Active push whenever the user opens or loads a web tab
//   3. Immediate response to explicit remote sync demands
const FULL_SYNC_ALARM = 'ditto-full-sync';
const RECONNECT_ALARM = 'ditto-sync-reconnect';
const TAB_SYNC_DEBOUNCE_MS = 2000;
const TAB_SYNC_COOLDOWN_MS = 15000;

const engine = new AutoSync({
  notify: status => chrome.storage.local.set({ autoSyncStatus: status }).catch(() => {}),
  onStandby: () => enterStandby(),
});
let clientId = null;
let pendingTakeover = false;
let lastHumanResumeAt = 0;
let socket = null;
let endpoint = null;
let token = null;
let heartbeat = null;
let retry = null;
let lastMessage = 0;
let loading = Promise.resolve();
let syncedOnThisConnection = false;

const pendingTabOrigins = new Set();
const recentTabSyncAt = new Map();
let tabSyncTimer = null;

function enterStandby() {
  clearInterval(heartbeat);
  clearTimeout(retry);
  clearTimeout(tabSyncTimer);
  tabSyncTimer = null;
  pendingTabOrigins.clear();
  const old = socket;
  socket = null;
  old?.close();
  syncedOnThisConnection = false;
  engine.resetDelta();
  engine.setStandby(true);
}

function scheduleTabOriginSync(rawUrl, { force = false } = {}) {
  if (!engine.enabled || engine.standby || !engine.settings?.endpoint || !rawUrl) return;
  let parsed;
  try { parsed = new URL(rawUrl); } catch { return; }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return;
  const origin = parsed.origin;
  if (endpoint && origin === endpoint && ['/', '/index.html'].includes(parsed.pathname)) return;
  if (isOriginExcluded(origin, engine.excludedDomains)) return;
  const now = Date.now();
  if (!force && now - (recentTabSyncAt.get(origin) || 0) < TAB_SYNC_COOLDOWN_MS) return;
  pendingTabOrigins.add(origin);
  clearTimeout(tabSyncTimer);
  tabSyncTimer = setTimeout(() => {
    tabSyncTimer = null;
    if (!pendingTabOrigins.size) return;
    const batch = [...pendingTabOrigins];
    pendingTabOrigins.clear();
    const ts = Date.now();
    for (const item of batch) recentTabSyncAt.set(item, ts);
    if (recentTabSyncAt.size > 200) {
      for (const [key, at] of recentTabSyncAt) {
        if (ts - at > 60000) recentTabSyncAt.delete(key);
      }
    }
    engine.syncTabOrigins(batch);
  }, TAB_SYNC_DEBOUNCE_MS);
}

function disconnect() {
  clearInterval(heartbeat);
  clearTimeout(retry);
  clearTimeout(tabSyncTimer);
  tabSyncTimer = null;
  pendingTabOrigins.clear();
  const old = socket;
  socket = null;
  old?.close();
  endpoint = null;
  token = null;
  syncedOnThisConnection = false;
  engine.resetDelta();
  engine.setConnection('offline');
}

async function searchLocalHistory(query, limit) {
  const text = typeof query === 'string' ? query.slice(0, 200) : '';
  const cap = Math.min(Math.max(Number(limit) || 20, 1), 25);
  const merged = new Map();
  const push = (rawUrl, rawTitle, visitCount = 1, lastVisited = 0) => {
    if (typeof rawUrl !== 'string' || rawUrl.length > 2048) return;
    let parsed;
    try { parsed = new URL(rawUrl); } catch { return; }
    if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return;
    if (endpoint && parsed.origin === endpoint) return;
    if (isOriginExcluded(parsed.origin, engine.excludedDomains)) return;
    const url = parsed.href;
    const title = typeof rawTitle === 'string' ? rawTitle.replace(/\s+/g, ' ').trim().slice(0, 160) : '';
    const prev = merged.get(url);
    if (!prev || lastVisited > prev.lastVisited) {
      merged.set(url, {
        url,
        title: title || prev?.title || url,
        visitCount: Math.max(Number(visitCount) || 1, prev?.visitCount || 1),
        lastVisited: Math.max(Number(lastVisited) || 0, prev?.lastVisited || 0),
      });
    }
  };
  if (chrome.history?.search) {
    try {
      const items = await chrome.history.search({ text, startTime: 0, maxResults: 40 });
      for (const item of items || []) {
        push(item.url, item.title, item.visitCount, item.lastVisitTime);
      }
    } catch { /* History permission unavailable */ }
  }
  if (chrome.tabs?.query) {
    try {
      const tokens = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const tabs = await chrome.tabs.query({});
      for (const tab of tabs || []) {
        if (tab.incognito || !tab.url) continue;
        const hay = `${tab.url} ${tab.title || ''}`.toLowerCase();
        if (tokens.every(token => hay.includes(token))) {
          push(tab.url, tab.title, 10, Date.now());
        }
      }
    } catch { /* ignore */ }
  }
  return [...merged.values()]
    .sort((a, b) => b.lastVisited - a.lastVisited)
    .slice(0, cap);
}

function connect() {
  if (!engine.enabled || !engine.settings?.endpoint) { disconnect(); return; }
  if (engine.standby && !pendingTakeover) return;
  const next = syncEndpoint(engine.settings);
  const nextToken = engine.settings.syncToken || '';
  if (socket && endpoint === next && token === nextToken && !pendingTakeover) return;
  disconnect();
  endpoint = next;
  token = nextToken;
  const ws = new WebSocket(`${next.replace(/^http/, 'ws')}/api/sync/live`);
  socket = ws;
  syncedOnThisConnection = false;
  engine.setConnection('connecting');
  ws.addEventListener('open', () => {
    if (socket !== ws) return;
    const takeover = pendingTakeover;
    pendingTakeover = false;
    // Private token (when enabled) is in the first frame, not URLs/browser history or logs.
    const authFrame = { type: 'authenticate' };
    if (token) authFrame.token = token;
    if (clientId) authFrame.clientId = clientId;
    if (takeover) authFrame.takeover = true;
    ws.send(JSON.stringify(authFrame));
    lastMessage = Date.now();
    heartbeat = setInterval(() => {
      if (socket !== ws) return;
      if (Date.now() - lastMessage > 60000) { ws.close(); return; }
      if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: 'heartbeat' }));
    }, 20000);
  });
  ws.addEventListener('message', event => {
    if (socket !== ws) return;
    lastMessage = Date.now();
    try {
      const message = JSON.parse(event.data);
      if (message.type === 'sync-standby') {
        enterStandby();
      } else if (message.type === 'sync-requests') {
        if (typeof message.viewerSession === 'string' && message.viewerSession && endpoint) {
          installViewerSessionCookie(endpoint, message.viewerSession).catch(() => {});
        }
        engine.lastError = null;
        engine.setStandby(false);
        engine.setConnection('online');
        engine.accept(message);
        if (!syncedOnThisConnection) {
          syncedOnThisConnection = true;
          engine.fullSync();
        }
        engine.automatic();
      } else if (message.type === 'history-search' && typeof message.requestId === 'string' && message.requestId.length <= 64) {
        searchLocalHistory(message.query, message.limit).then(items => {
          if (socket === ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'history-results', requestId: message.requestId, items }));
          }
        }).catch(() => {});
      }
    } catch { /* No untrusted protocol body in diagnostics. */ }
  });
  ws.addEventListener('close', event => {
    if (socket !== ws) return;
    socket = null;
    syncedOnThisConnection = false;
    clearInterval(heartbeat);
    engine.resetDelta();
    if (event?.code === 4009 || engine.standby) {
      enterStandby();
      return;
    }
    const authRejected = event?.code === 1008;
    if (authRejected) engine.lastError = 'Token 无效或已变更，请点击「切换」重新输入 Token。';
    engine.setConnection('offline');
    retry = setTimeout(() => reload(), authRejected ? 30000 : 5000);
  });
  ws.addEventListener('error', () => {});
}

function reload() {
  const operation = loading.then(async () => {
    if (!clientId) {
      clientId = await getExtensionClientId(chrome);
      engine.clientId = clientId;
    }
    const saved = await chrome.storage.local.get(['settings', 'origins', 'excludedDomains']);
    try {
      engine.configure(saved);
      if (engine.standby && !pendingTakeover) return;
      connect();
      engine.automatic();
    } catch { engine.configure({}); disconnect(); }
  });
  loading = operation.catch(() => {});
  return operation;
}

const newTabIds = new Set();
chrome.tabs?.onCreated?.addListener(tab => {
  if (tab.incognito || tab.id === undefined) return;
  newTabIds.add(tab.id);
  const candidate = tab.url || tab.pendingUrl;
  if (candidate && tab.status === 'complete') {
    newTabIds.delete(tab.id);
    reload().then(() => scheduleTabOriginSync(candidate, { force: true }));
  }
});
chrome.tabs?.onUpdated?.addListener((tabId, changeInfo, tab) => {
  if (tab?.incognito || changeInfo.status !== 'complete' || !tab?.url) return;
  const isNew = newTabIds.delete(tabId);
  reload().then(() => scheduleTabOriginSync(tab.url, { force: isNew }));
});
chrome.tabs?.onRemoved?.addListener(tabId => { newTabIds.delete(tabId); });

chrome.tabs?.onActivated?.addListener(async activeInfo => {
  if (!engine.standby || !engine.settings) return;
  if (Date.now() - lastHumanResumeAt < 15000) return;
  try {
    if (chrome.windows?.get && activeInfo?.windowId !== undefined) {
      const win = await chrome.windows.get(activeInfo.windowId);
      if (!win?.focused) return;
    }
    lastHumanResumeAt = Date.now();
    pendingTakeover = true;
    engine.setStandby(false);
    engine.resetDelta();
    reload();
  } catch { /* ignore */ }
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (['settings', 'origins', 'excludedDomains'].some(name => name in changes)) {
    if ('settings' in changes) {
      pendingTakeover = true;
      engine.setStandby(false);
    }
    reload().then(() => {
      if ('excludedDomains' in changes && engine.enabled && !engine.standby) engine.fullSync();
    });
  }
});
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.id !== chrome.runtime.id) return false;
  if (message?.type === 'sync-now') {
    pendingTakeover = true;
    engine.setStandby(false);
    reload().then(() => engine.fullSync({ force: true, takeover: true })).then(pending => reply({ ok: true, pending }),
      () => reply({ ok: false, error: '刷新未完成，请检查服务连接后重试。' }));
    return true;
  }
  if (message?.type === 'takeover-sync') {
    pendingTakeover = true;
    engine.setStandby(false);
    engine.resetDelta();
    reload().then(() => reply({ ok: true, status: engine.status() }),
      () => reply({ ok: false, error: '接管失败，请检查服务连接。' }));
    return true;
  }
  if (message?.type === 'sync-status') {
    reload().then(() => reply({ ok: true, status: engine.status() }));
    return true;
  }
  return false;
});
chrome.alarms.onAlarm.addListener(alarm => {
  if (engine.standby) return;
  if (alarm.name === RECONNECT_ALARM) {
    reload();
  } else if (alarm.name === FULL_SYNC_ALARM) {
    reload().then(() => { if (!engine.standby) engine.fullSync(); });
  }
});

function refreshActionIcon() {
  globalThis.chrome?.action?.setIcon?.({
    path: {
      16: 'icons/icon-16.png',
      32: 'icons/icon-32.png',
      48: 'icons/icon-48.png',
      128: 'icons/icon-128.png',
    },
  })?.catch?.(() => {});
}

chrome.runtime.onStartup.addListener(() => { refreshActionIcon(); reload(); });
chrome.runtime.onInstalled.addListener(() => { pendingTakeover = true; refreshActionIcon(); reload(); });
chrome.alarms.create(RECONNECT_ALARM, { periodInMinutes: 1 });
chrome.alarms.create(FULL_SYNC_ALARM, { periodInMinutes: 5 });
refreshActionIcon();
reload();
