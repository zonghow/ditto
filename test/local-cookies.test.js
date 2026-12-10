import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { chmod, lstat, mkdtemp, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { configuration } from '../src/config.js';
import { startLocalCookies } from '../src/local-cookies.js';

const url = 'https://app.example.test/api/user';
const bareOrigin = 'https://app.example.test';
const cli = fileURLToPath(new URL('../scripts/ditto', import.meta.url));
const run = promisify(execFile);

function requestCookies(socketPath, target, headers = {}) {
  const body = JSON.stringify({ url: target });
  return new Promise((resolve, reject) => {
    const request = http.request({
      socketPath, method: 'POST', path: '/v1/cookies',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        ...headers,
      },
    }, async response => {
      try {
        const chunks = [];
        for await (const chunk of response) chunks.push(chunk);
        resolve({
          status: response.statusCode,
          cacheControl: response.headers['cache-control'],
          data: JSON.parse(Buffer.concat(chunks).toString()),
        });
      } catch (error) {
        reject(error);
      }
    });
    request.on('error', reject);
    request.end(body);
  });
}

test('local access is disabled by default and allows canonical or bare-origin HTTPS URLs', async () => {
  const { cookieExportUrls: urls } = configuration({ configFile: null });
  assert.equal(await startLocalCookies({ urls }), null);

  const normalized = configuration({
    configFile: null,
    cookieExportUrls: [bareOrigin, url],
  }).cookieExportUrls;
  assert.deepEqual([...normalized], [`${bareOrigin}/`, url]);

  for (const invalid of [
    'https://app.example.test:443/api/user',
    'https://app.example.test/api/../user',
    'http://app.example.test/api/user',
    'https://admin:secret@app.example.test/api/user',
    `${url}?`,
    `${url}#`,
  ]) {
    assert.throws(() => configuration({ configFile: null, cookieExportUrls: [invalid] }), /cookieExportUrls/);
  }
});

test('the private socket returns scoped, non-partitioned cookies including HttpOnly', {
  skip: process.platform === 'win32',
}, async t => {
  const dataDir = await mkdtemp('/tmp/ditto-cookie-');
  const socketPath = path.join(dataDir, 'cookie-export.sock');
  const calls = [];
  const cookie = {
    name: 'synthetic', value: 'fake-session', httpOnly: true, secure: true,
    domain: 'app.example.test', path: '/api', expires: -1,
  };
  const browser = {
    ready: true,
    context: {
      cookies: async target => {
        calls.push(target);
        return [cookie, { ...cookie, partitionKey: 'https://example.test' }];
      },
    },
  };
  const options = {
    dataDir,
    urls: configuration({ configFile: null, cookieExportUrls: [url, bareOrigin] }).cookieExportUrls,
    browser,
    refresh: async (...args) => calls.push(args),
  };
  let socket;
  t.after(async () => {
    await socket?.close();
    await rm(dataDir, { recursive: true, force: true });
  });
  await chmod(dataDir, 0o755);
  await assert.rejects(startLocalCookies(options), /private data directory/);
  await chmod(dataDir, 0o700);

  // Refuse to overwrite a regular non-socket file at cookie-export.sock.
  await writeFile(socketPath, 'not-a-socket', { mode: 0o600 });
  await assert.rejects(startLocalCookies(options), /non-socket/);
  await rm(socketPath);

  // Automatically recover when an abandoned dead Unix socket remains from an abrupt exit.
  await run(process.execPath, [
    '-e',
    'const net = require("node:net"); const s = net.createServer(); s.listen(process.argv[1], () => process.exit(0));',
    socketPath,
  ]);
  assert.equal((await lstat(socketPath)).isSocket(), true);

  socket = await startLocalCookies(options);
  assert.equal((await lstat(socketPath)).mode & 0o777, 0o600);

  // Refuse to unlink or hijack an actively listening socket.
  await assert.rejects(startLocalCookies(options), /already in use/);

  for (const unlisted of [
    'https://app.example.test/other',
    'https://another.example.test/api/user',
    `${url}?extra=1`,
  ]) {
    assert.equal((await requestCookies(socketPath, unlisted)).status, 403);
  }
  assert.equal((await requestCookies(socketPath, url, { Origin: 'https://example.test' })).status, 403);
  assert.deepEqual(calls, []);
  assert.deepEqual(await requestCookies(socketPath, url), {
    status: 200, cacheControl: 'no-store', data: { cookies: [cookie] },
  });
  assert.deepEqual(calls, [[url, true, 4000], url]);
  const env = { ...process.env, DITTO_DATA_DIR: dataDir };
  const { stdout } = await run(cli, ['cookies', url], { env });
  assert.deepEqual(JSON.parse(stdout), { cookies: [cookie] });
  const { stdout: bareStdout } = await run(cli, ['cookies', bareOrigin], { env });
  assert.deepEqual(JSON.parse(bareStdout), { cookies: [cookie] });
  await assert.rejects(
    run(cli, ['cookies', 'https://other.example.test/api/user'], { env }),
    error => error.code === 1 && error.stdout === '',
  );
  await chmod(socketPath, 0o666);
  await assert.rejects(run(cli, ['cookies', url], { env }), error => error.code === 1 && error.stdout === '');
  await socket.close();
  socket = null;
  await assert.rejects(lstat(socketPath), { code: 'ENOENT' });
});
