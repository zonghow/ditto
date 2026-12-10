import http from 'node:http';
import { chmod, lstat } from 'node:fs/promises';
import path from 'node:path';
import express from 'express';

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
    const url = request.body?.url;
    if (request.headers.origin || !urls.has(url)) {
      return response.status(403).json({ error: 'url_not_allowed' });
    }
    if (!browser.ready) return response.status(503).json({ error: 'browser_unavailable' });
    await refresh(url, true, 4000);
    const cookies = await browser.context.cookies(url);
    return response.json({ cookies: cookies.filter(cookie => !cookie.partitionKey) });
  });
  app.use((_request, response) => response.status(404).json({ error: 'not_found' }));
  app.use((error, _request, response, _next) => {
    const status = error.status === 413 ? 413 : error.status === 400 ? 400 : 500;
    response.status(status).json({ error: 'cookie_export_failed' });
  });

  const socketPath = path.join(dataDir, 'cookie-export.sock');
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
