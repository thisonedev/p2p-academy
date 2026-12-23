// A SIGKILL'd run never runs its own JS cleanup, and a worker busy in native
// inference can then run for days undetected. This kills any @qvac/sdk worker
// whose parent process is gone.
'use strict';

const process = require('process');

const { killPid, listProcesses } = require('./process-control.cjs');

// The SDK starts its worker as `<bare-sidecar>/bare <...>/@qvac/sdk/.../worker/...`.
function isQvacWorker(command) {
  return command.includes('bare-sidecar') && /@qvac[/+]sdk/.test(command) && command.includes('/worker/');
}

function parentAlive(pid) {
  // 1 is where POSIX moves a process whose parent died.
  if (pid <= 1) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

/**
 * @returns {Promise<Array<{ pid: number, parentPid: number }>>} workers that were killed
 */
async function reapOrphanedQvacWorkers() {
  const killed = [];
  for (const raw of await listProcesses()) {
    // Windows reports the module path with backslashes, so match on forward slashes.
    const match = raw.replace(/\\/g, '/').match(/^\s*(\d+)\s+(\d+)\s+(.*)$/);
    if (!match || !isQvacWorker(match[3])) continue;
    const pid = Number(match[1]);
    const parentPid = Number(match[2]);
    if (parentAlive(parentPid)) continue;
    if (killPid(pid, 'SIGKILL')) killed.push({ pid, parentPid });
  }
  return killed;
}

module.exports = { reapOrphanedQvacWorkers };
