'use strict';

// Spawns real processes shaped like an SDK worker, one orphaned and one not.

const test = require('brittle');
const { spawn } = require('child_process');
const { once } = require('events');
const { reapOrphanedQvacWorkers } = require('../../shared/qvac-orphan-reaper.cjs');

const TITLE = '/x/node_modules/bare-sidecar/bare /x/node_modules/@qvac/sdk/dist/src/worker/unbundled-shim.js';
const WORKER = `process.title = ${JSON.stringify(TITLE)}; setInterval(() => {}, 1000);`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function killOnTeardown(t, pid) {
  t.teardown(() => {
    try {
      process.kill(pid, 'SIGKILL');
    } catch {}
  });
}

// The intermediate process exits at once, leaving its child without a parent.
async function spawnOrphan() {
  const launcher = `const c = require('child_process').spawn(process.execPath, ['-e', ${JSON.stringify(WORKER)}], { detached: true, stdio: 'ignore' }); c.unref(); process.stdout.write(String(c.pid));`;
  const parent = spawn('node', ['-e', launcher], { stdio: ['ignore', 'pipe', 'ignore'] });
  let out = '';
  parent.stdout.on('data', (chunk) => (out += chunk));
  await once(parent, 'close');
  return Number(out);
}

test('qvac-orphan-reaper - kills a worker whose parent is gone', async (t) => {
  const pid = await spawnOrphan();
  killOnTeardown(t, pid);
  await sleep(500);

  const killed = await reapOrphanedQvacWorkers();
  t.ok(killed.some((k) => k.pid === pid), 'the orphan is in the killed list');

  await sleep(300);
  t.absent(isAlive(pid), 'the orphan is actually dead');
});

test('qvac-orphan-reaper - leaves a worker whose parent is alive', async (t) => {
  const worker = spawn('node', ['-e', WORKER], { stdio: 'ignore' });
  killOnTeardown(t, worker.pid);
  await sleep(500);

  const killed = await reapOrphanedQvacWorkers();
  t.absent(killed.some((k) => k.pid === worker.pid), 'a worker with a live parent is not touched');
  t.ok(isAlive(worker.pid), 'it is still running');
});
