import http from 'node:http';
import net from 'node:net';
import { chmod, lstat, unlink } from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import { canonicalHttpsExportUrl } from './config.js';

function probeLiveSocket(socketPath) {
  return new Promise(resolve => {
    const client = net.createConnection({ path: socketPath });
    const finish = alive => {
      client.removeAllListeners();
      client.destroy();
      resolve(alive);
    };
    client.setTimeout(350, () => finish(false));
    client.once('connect', () => finish(true));
    client.once('error', err => finish(err?.code !== 'ECONNREFUSED' && err?.code !== 'ENOENT'));
  });
}

async function prepareSocketPath(socketPath) {
  let existing;
  try {
    existing = await lstat(socketPath);
  } catch (error) {
    if (error?.code === 'ENOENT') return;
    throw error;
  }
  if (!existing.isSocket()) {
    throw new Error('Refusing to overwrite non-socket cookie-export.sock path.');
  }
  if (await probeLiveSocket(socketPath)) {
    throw new Error('Cookie export socket is already in use by a running Ditto service.');
  }
  await unlink(socketPath);
}

export async function startLocalCookies({ dataDir, urls, browser, refresh }) {
  if (!urls.size) return null;
  const directory = await lstat(dataDir);
  if (!directory.isDirectory() || directory.uid !== process.getuid?.() ||
    (directory.mode & 0o077) !== 0) {
    throw new Error('Cookie export requires a private data directory owned by the service user.');
  }

  const app = express();
  app.disable('x-powered-by');
  app.use((_request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  });
  app.post('/v1/cookies', express.json({ limit: '4kb' }), async (request, response) => {
    const normalized = canonicalHttpsExportUrl(request.body?.url);
    if (request.headers.origin || !normalized || !urls.has(normalized)) {
      return response.status(403).json({ error: 'url_not_allowed' });
    }
    if (!browser.ready) return response.status(503).json({ error: 'browser_unavailable' });
    await refresh(normalized, true, 4000);
    const cookies = await browser.context.cookies(normalized);
    return response.json({ cookies: cookies.filter(cookie => !cookie.partitionKey) });
  });
  app.use((_request, response) => response.status(404).json({ error: 'not_found' }));
  app.use((error, _request, response, _next) => {
    const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
    response.status(status).json({ error: 'cookie_export_failed' });
  });

  const socketPath = path.join(dataDir, 'cookie-export.sock');
  await prepareSocketPath(socketPath);

  const server = http.createServer(app);
  server.requestTimeout = 10000;
  server.headersTimeout = 5000;
  const close = () => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(socketPath, resolve);
  });
  try {
    await chmod(socketPath, 0o600);
  } catch (error) {
    await close();
    throw error;
  }
  return { close };
}
