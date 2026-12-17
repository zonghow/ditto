import {
  captureSnapshot,
  captureFullSnapshot,
  isOriginExcluded,
  originOf,
  parseExcludedDomains,
  syncEndpoint,
  uploadSnapshot,
  prepareUploadBody,
} from './capture.js';

function fnv1a(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

export function snapshotDigest(snapshot) {
  const cookieParts = (snapshot.cookies || [])
    .map(c => `${c.domain}|${c.path}|${c.name}|${c.value}|${c.expirationDate ?? ''}|${c.secure ? 1 : 0}|${c.httpOnly ? 1 : 0}|${c.sameSite ?? ''}|${c.partitionKey?.topLevelSite ?? ''}`)
    .sort();
  const storageParts = (snapshot.origins || [])
    .map(o => `${o.origin}|${JSON.stringify(o.localStorage || [])}|${JSON.stringify(o.sessionStorage || [])}`)
    .sort();
  return `${cookieParts.length}:${storageParts.length}:${fnv1a(cookieParts.join('\n'))}:${fnv1a(storageParts.join('\n'))}`;
}

function cookieDeltaKey(c) {
  return `${c.domain}|${c.path}|${c.name}|${c.partitionKey?.topLevelSite ?? ''}|${c.partitionKey?.hasCrossSiteAncestor ?? ''}`;
}

function cookieDeltaValue(c) {
  return `${c.value}|${c.expirationDate ?? ''}|${c.secure ? 1 : 0}|${c.httpOnly ? 1 : 0}|${c.sameSite ?? ''}`;
}

function storageDeltaValue(o) {
  const ls = (o.localStorage || []).map(i => `${i.name}=${i.value}`).sort().join('\0');
  const ss = (o.sessionStorage || []).map(i => `${i.name}=${i.value}`).sort().join('\0');
  return `${(o.localStorage || []).length}:${(o.sessionStorage || []).length}:${fnv1a(ls)}:${fnv1a(ss)}`;
}

// Background orchestration has no durable Cookie cache. Pairing authorizes
// full-profile background sync (periodic + new-tab active sync) plus immediate
// response to explicit remote demands.
export class AutoSync {
  queue = Promise.resolve();
  requests = [];
  pending = null;
  completed = new Set();
  revision = 0;
  connection = 'offline';
  lastUpload = null;
  lastFullSyncAt = null;
  lastFullDigest = null;
  lastSyncedCookies = new Map();
  lastSyncedStorage = new Map();
  hasBaseline = false;
  lastError = null;
  excludedDomains = [];
  clientId = null;
  standby = false;

  constructor({ api = chrome, fetcher = fetch, notify = () => {}, clientId = null, onStandby = null } = {}) {
    this.api = api;
    this.fetcher = fetcher;
    this.notify = notify;
    this.clientId = clientId;
    this.onStandby = onStandby;
  }

  resetDelta() {
    this.lastFullDigest = null;
    this.lastSyncedCookies.clear();
    this.lastSyncedStorage.clear();
    this.hasBaseline = false;
  }

  configure(saved = {}) {
    const settings = saved.settings || null;
    if (settings) syncEndpoint(settings);
    const nextExcluded = parseExcludedDomains(saved.excludedDomains);
    const excludedChanged = JSON.stringify(this.excludedDomains) !== JSON.stringify(nextExcluded);
    const pairingChanged = this.settings?.endpoint !== settings?.endpoint || this.settings?.syncToken !== settings?.syncToken;
    this.excludedDomains = nextExcluded;
    if (pairingChanged) {
      this.revision++;
      this.completed.clear();
      this.requests = [];
      this.pending = null;
      this.standby = false;
      this.resetDelta();
      this.lastFullSyncAt = null;
    } else if (excludedChanged) {
      this.completed.clear();
      this.resetDelta();
    }
    this.settings = settings;
    // Background session bridge is active whenever paired.
    this.enabled = Boolean(settings);
    if (!settings) { this.lastUpload = null; this.lastError = null; }
    this.publish();
  }

  accept(message) {
    if (!Array.isArray(message.requests)) return;
    const requests = message.requests.slice(0, 100).filter(request => {
      try {
        return typeof request.id === 'string' && request.id.length <= 100 && originOf(request.origin) === request.origin &&
          ['waiting', 'uploaded', 'applied'].includes(request.status);
      } catch { return false; }
    }).map(({ id, origin, status }) => ({ id, origin, status }));
    for (const request of requests) {
      const previous = this.requests.find(item => item.id === request.id);
      if (previous && previous.status !== 'waiting' && request.status === 'waiting') this.completed.delete(request.id);
    }
    this.requests = requests;
    this.pending = message.pending ? { id: message.pending.id, origins: message.pending.origins || [] } : null;
    const ids = new Set(requests.map(request => request.id));
    for (const id of this.completed) if (!ids.has(id)) this.completed.delete(id);
    this.publish();
  }

  status() {
    return {
      enabled: Boolean(this.enabled),
      paired: Boolean(this.settings),
      connection: this.standby ? 'standby' : this.connection,
      standby: Boolean(this.standby),
      uploading: Boolean(this.uploading),
      lastUpload: this.lastUpload,
      lastFullSyncAt: this.lastFullSyncAt,
      error: this.lastError,
      stage: this.stage || null,
      requests: this.requests.map(request => ({ ...request, authorized: true })),
      pending: this.pending,
    };
  }

  publish() { this.notify(this.status()); }
  setConnection(state) {
    if (state === 'online') this.standby = false;
    this.connection = state;
    this.publish();
  }
  setStandby(flag) {
    const next = Boolean(flag);
    this.standby = next;
    if (next) {
      this.connection = 'standby';
      this.lastError = null;
      this.requests = [];
    }
    this.publish();
  }

  run(operation) {
    const promise = this.queue.then(operation);
    this.queue = promise.catch(() => {});
    return promise;
  }

  async current(savedRevision) {
    const saved = await this.api.storage.local.get(['settings', 'origins', 'excludedDomains']);
    this.configure(saved);
    return this.revision === savedRevision;
  }

  progress(stage) { this.stage = stage; this.publish(); }

  // Periodic & on-connect Cookie + open-tab Storage synchronization so
  // Ditto keeps persistent login state even after the user's browser closes.
  fullSync({ force = false, takeover = false } = {}) {
    return this.run(async () => {
      if (!this.settings) {
        if (force) throw new Error('请先配对。');
        return null;
      }
      if (!force && !takeover && (!this.enabled || this.standby)) return null;
      const revision = this.revision;
      this.uploading = true;
      this.lastError = null;
      this.publish();
      try {
        const excludeOrigin = syncEndpoint(this.settings);
        const snapshot = await captureFullSnapshot(this.api, stage => this.progress(stage), {
          excludeOrigin,
          excludedDomains: this.excludedDomains,
        });
        this.progress('authorization-check');
        if (!await this.current(revision) || (!force && !takeover && (!this.enabled || this.standby))) return null;
        const digest = snapshotDigest(snapshot);
        if (!force && !takeover && digest === this.lastFullDigest) {
          this.lastFullSyncAt = new Date().toISOString();
          return { skipped: true, cookieCount: snapshot.cookies.length };
        }
        const nextCookies = new Map();
        const deltaCookies = [];
        for (const cookie of snapshot.cookies || []) {
          const key = cookieDeltaKey(cookie);
          const val = cookieDeltaValue(cookie);
          nextCookies.set(key, val);
          if (force || takeover || !this.hasBaseline || this.lastSyncedCookies.get(key) !== val) {
            deltaCookies.push(cookie);
          }
        }
        const nextStorage = new Map();
        const deltaOrigins = [];
        for (const item of snapshot.origins || []) {
          const val = storageDeltaValue(item);
          nextStorage.set(item.origin, val);
          if (force || takeover || !this.hasBaseline || this.lastSyncedStorage.get(item.origin) !== val) {
            deltaOrigins.push(item);
          }
        }
        if (!force && !takeover && this.hasBaseline && !deltaCookies.length && !deltaOrigins.length) {
          this.lastFullDigest = digest;
          this.lastSyncedCookies = nextCookies;
          this.lastSyncedStorage = nextStorage;
          this.lastFullSyncAt = new Date().toISOString();
          return { skipped: true, cookieCount: snapshot.cookies.length };
        }
        const uploadBody = (!force && !takeover && this.hasBaseline)
          ? { ...snapshot, cookies: deltaCookies, origins: deltaOrigins }
          : snapshot;
        this.progress('upload');
        const pending = await uploadSnapshot(this.settings, uploadBody, this.fetcher, {
          clientId: this.clientId,
          takeover,
        });
        if (pending?.standby) {
          this.setStandby(true);
          this.onStandby?.();
          return null;
        }
        this.lastFullDigest = digest;
        this.lastSyncedCookies = nextCookies;
        this.lastSyncedStorage = nextStorage;
        this.hasBaseline = true;
        this.lastFullSyncAt = new Date().toISOString();
        this.pending = pending?.id ? { id: pending.id, origins: pending.origins || [] } : null;
        this.lastUpload = {
          at: this.lastFullSyncAt,
          mode: 'full',
          cookieCount: pending.cookieCount ?? pending.importedCookies ?? uploadBody.cookies.length,
          storageCount: pending.storageCount ?? pending.importedStorage ?? 0,
          origins: pending.origins || [],
        };
        return pending;
      } catch (error) {
        this.lastError = '登录态刷新暂未完成，请检查服务连接与网站访问权限。';
        if (force) throw error;
        return null;
      } finally { this.uploading = false; this.stage = null; this.publish(); }
    });
  }

  // Active push when the user opens or loads new tabs in Chrome.
  syncTabOrigins(rawOrigins) {
    return this.run(async () => {
      if (!this.enabled || this.standby || !this.settings) return null;
      const origins = [...new Set((rawOrigins || []).map(item => {
        try { return originOf(item); } catch { return null; }
      }).filter(origin => origin && !isOriginExcluded(origin, this.excludedDomains)))].slice(0, 20);
      if (!origins.length) return null;
      const revision = this.revision;
      this.uploading = true;
      this.lastError = null;
      this.publish();
      try {
        const snapshot = await captureSnapshot(origins, this.api, stage => this.progress(stage), {
          excludedDomains: this.excludedDomains,
        });
        this.progress('authorization-check');
        if (!await this.current(revision) || !this.enabled || this.standby) return null;
        this.progress('upload');
        const pending = await uploadSnapshot(this.settings, snapshot, this.fetcher, { clientId: this.clientId });
        if (pending?.standby) {
          this.setStandby(true);
          this.onStandby?.();
          return null;
        }
        this.lastFullDigest = null; // Next periodic tick reconciles full profile digest.
        this.pending = pending?.id ? { id: pending.id, origins: pending.origins || [] } : null;
        this.lastUpload = {
          at: new Date().toISOString(),
          mode: 'tab',
          cookieCount: pending.cookieCount ?? pending.importedCookies ?? snapshot.cookies.length,
          storageCount: pending.storageCount ?? pending.importedStorage ?? 0,
          origins: pending.origins || origins,
        };
        return pending;
      } catch {
        this.lastError = '会话更新暂未完成，请检查服务连接。';
        return null;
      } finally { this.uploading = false; this.stage = null; this.publish(); }
    });
  }

  automatic() {
    return this.run(async () => {
      if (!this.enabled || this.standby || !this.settings) return null;
      const waiting = this.requests.filter(request => request.status === 'waiting' && !this.completed.has(request.id));
      const eligible = [];
      for (const request of waiting) {
        if (isOriginExcluded(request.origin, this.excludedDomains)) {
          this.completed.add(request.id);
        } else {
          eligible.push(request);
        }
      }
      if (!eligible.length) return null;
      const revision = this.revision;
      this.uploading = true;
      this.lastError = null;
      this.publish();
      try {
        const snapshot = await captureSnapshot(eligible.map(request => request.origin), this.api, stage => this.progress(stage), {
          excludedDomains: this.excludedDomains,
        });
        // Removing consent/clearing pairing while capture runs cancels upload.
        this.progress('authorization-check');
        if (!await this.current(revision) || !this.enabled || this.standby) return null;
        const settings = this.settings;
        this.progress('upload');
        // Native worker fetch is receiver-sensitive. Keep unbound to application objects.
        const fetcher = this.fetcher;
        const payload = { requestIds: eligible.map(request => request.id), snapshot };
        const { body, headers: extraHeaders } = await prepareUploadBody(payload, { allowGzip: fetcher === fetch });
        const headers = { 'Content-Type': 'application/json', ...extraHeaders };
        if (settings.syncToken) headers.Authorization = `Bearer ${settings.syncToken}`;
        if (this.clientId) headers['X-Ditto-Client'] = this.clientId;
        const response = await fetcher(`${syncEndpoint(settings)}/api/sync/auto`, {
          method: 'POST', headers, body, signal: AbortSignal.timeout(20000),
        });
        const result = await response.json();
        if (!response.ok) throw new Error('按需上传未完成；会在连接恢复或请求更新后重试。');
        if (result?.standby) {
          this.setStandby(true);
          this.onStandby?.();
          return null;
        }
        this.pending = { id: result.pending.id, origins: result.pending.origins };
        for (const request of eligible) this.completed.add(request.id);
        this.lastUpload = {
          at: new Date().toISOString(),
          mode: 'demand',
          cookieCount: result.pending.cookieCount,
          storageCount: result.pending.storageCount,
          origins: result.pending.origins,
        };
        return result.pending;
      } catch {
        // Protocol failures can contain login-state values; never persist/log
        // their raw message, response body or stack in extension diagnostics.
        this.lastError = '会话更新暂未完成，请检查服务连接与网站访问权限。';
        return null;
      } finally { this.uploading = false; this.stage = null; this.publish(); }
    });
  }

  manual() {
    return this.fullSync({ force: true });
  }
}
