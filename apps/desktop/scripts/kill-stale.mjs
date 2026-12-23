#!/usr/bin/env node
'use strict';

// A stale window fails main.js's single-instance lock and quits silently,
// leaving the old code running. Killing any prior instance first makes every
// dev/start/capture a guaranteed-fresh restart.
//
// Two children survive that kill, reparented: its ffmpeg mic capture (matched
// by MIC_FILTER_SIGNATURE, which only this app passes) and @qvac/sdk's Bare
// worker, which holds the real model registry.

import { execSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const MIC_FILTER_SIGNATURE = 'highpass=f=80,afftdn=nf=-25';

try {
  if (process.platform === 'win32') {
    const out = execSync('wmic process get ProcessId,CommandLine', { encoding: 'utf8' });
    for (const line of out.split('\n')) {
      const isElectron = line.includes(`${repoRoot}\\node_modules`) && /electron\.exe/i.test(line);
      const isMic = /ffmpeg\.exe/i.test(line) && line.includes(MIC_FILTER_SIGNATURE);
      const isQvacWorker = line.includes(`${repoRoot}\\node_modules`) && line.includes('bare-sidecar') && /@qvac[\\/+]sdk/.test(line);
      if (!isElectron && !isMic && !isQvacWorker) continue;
      const pid = line.trim().match(/(\d+)\s*$/)?.[1];
      if (pid) execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
    }
  } else {
    const out = execSync('ps -eo pid,command', { encoding: 'utf8' });
    // Match the electron binary's own resolved path, not a bare "Electron"
    // substring: a script that merely mentions the word (this one included)
    // would otherwise get killed as a false positive.
    const binaryPath = `${repoRoot}/node_modules`;
    for (const line of out.split('\n')) {
      const isElectron = line.includes(binaryPath) && /\/electron\/dist\/Electron/.test(line);
      const isMic = line.includes('ffmpeg') && line.includes(MIC_FILTER_SIGNATURE);
      const isQvacWorker = line.includes(binaryPath) && line.includes('bare-sidecar') && /@qvac[/+]sdk/.test(line);
      if (!isElectron && !isMic && !isQvacWorker) continue;
      const pid = line.trim().split(/\s+/)[0];
      if (pid) process.kill(Number(pid), 'SIGTERM');
    }
  }
} catch {
  // No matching process, or the platform's process-list command isn't
  // available; either way the actual dev/start/capture command still runs.
}

// `--launch <electron args>` then starts the app with known-harmless native
// log lines dropped from stderr. Electron prints these from native code, so
// nothing in main.js can silence them.
const NOISE = [
  // Chromium's audio service helper asks macOS to run as a daemon under --no-sandbox; macOS refuses, audio still works.
  /SetApplicationIsDaemon: Error Domain=NSOSStatusErrorDomain Code=-50/,
  // Electron's menu code, about 36 lines per Enter in the lesson editor. Trigger not isolated:
  // a bare Electron window with the same menu, Monaco build and window options stays quiet.
  /representedObject is not a WeakPtrToElectronMenuModelAsNSObject/,
];

const launchAt = process.argv.indexOf('--launch');
if (launchAt !== -1) {
  const electronPath = createRequire(import.meta.url)('electron');
  const child = spawn(electronPath, process.argv.slice(launchAt + 1), { stdio: ['inherit', 'inherit', 'pipe'] });
  createInterface({ input: child.stderr }).on('line', (line) => {
    if (!NOISE.some((re) => re.test(line))) process.stderr.write(`${line}\n`);
  });
  // Ctrl+C already reaches Electron (same process group), so only wait for its exit.
  process.on('SIGINT', () => {});
  process.on('SIGTERM', () => child.kill('SIGTERM'));
  child.on('exit', (code, signal) => {
    process.exitCode = code ?? (signal ? 1 : 0);
  });
}
