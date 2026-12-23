'use strict';

// The run directory is the child's TMPDIR, and sun_path caps a socket path at
// 104 bytes; a run directory named `academy-exec-XXXXXX` once left only 7 spare
// bytes, and every paired lesson that loaded a model died with EINVAL.

const test = require('brittle');
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const { createRequire } = require('node:module');

const {
  makeRunDir,
  assertSocketRoom,
  SOCKET_PATH_MAX,
  SOCKET_NAME_RESERVE,
} = require('../../workers/sandbox/index.cjs');

const DESKTOP_ROOT = path.resolve(__dirname, '..', '..');

/** The SDK's own dist file, wherever pnpm put it. */
function sdkRpcSource() {
  const req = createRequire(path.join(DESKTOP_ROOT, 'package.json'));
  const dist = path.dirname(req.resolve('@qvac/sdk'));
  return fs.readFileSync(path.join(dist, 'client', 'rpc', 'node-rpc-client.js'), 'utf8');
}

test('socket-budget - a worst-case worker socket fits in the run directory', { skip: process.platform === 'win32' }, async (t) => {
  const runDir = makeRunDir();
  t.teardown(() => fs.rmSync(runDir, { recursive: true, force: true }));

  const socketName = `qvac-worker-${'9'.repeat(7)}-${'m'.repeat(9)}-abcd.sock`;
  const socketPath = path.join(runDir, socketName);
  t.ok(socketName.length <= SOCKET_NAME_RESERVE, `${socketName.length} bytes within the reserve`);
  t.ok(Buffer.byteLength(socketPath) <= SOCKET_PATH_MAX, `${Buffer.byteLength(socketPath)} bytes fits sun_path`);

  const server = net.createServer();
  t.teardown(() => server.close());
  await t.execution(
    new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(socketPath, resolve);
    }),
    'and the kernel accepts it',
  );
});

test('socket-budget - a run directory with no room is refused up front', { skip: process.platform === 'win32' }, (t) => {
  t.execution(() => assertSocketRoom(makeRunDir()), 'a real run directory passes');
  t.exception(
    () => assertSocketRoom(`/tmp/${'x'.repeat(SOCKET_PATH_MAX)}`),
    /leaves .* bytes for a unix socket/,
    'a long one throws where the path is still nameable',
  );
});

// Reads the SDK rather than trusting our copy of its behaviour. 0.28 talks to its
// worker over a pipe; if a socket in TMPDIR comes back, measure its name against
// SOCKET_NAME_RESERVE again.
test('socket-budget - the installed SDK opens no worker socket', (t) => {
  t.absent(/os\.tmpdir\(|\.sock\b/.test(sdkRpcSource()), 'the worker client builds no socket path');
});
