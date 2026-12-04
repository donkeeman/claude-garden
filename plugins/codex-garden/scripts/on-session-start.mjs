#!/usr/bin/env node
import { writeFileSync, readFileSync, existsSync, statSync, openSync, closeSync, unlinkSync, constants } from 'node:fs';
import { join, dirname } from 'node:path';
import { platform } from 'node:os';
import { execSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ensureDir, EVENT_DIR, parsePayload, readStdin, HOST } from './_hook-lib.mjs';

ensureDir();

const eventsFile = join(EVENT_DIR, 'events.jsonl');
const pidFile = join(EVENT_DIR, 'sidecar.pid');
const lockFile = join(EVENT_DIR, 'sidecar.lock');

const __dirname = dirname(fileURLToPath(import.meta.url));
const pluginDir = join(__dirname, '..');

// Forwarded to every child process so the sidecar lands on the same host
// profile (data dir, roster, palette) as the hooks that feed it.
const hostFlag = `--host=${HOST.id}`;

function main(input) {
  const j = parsePayload(input);
  const session = j.session_id || 'unknown';
  const ts = new Date().toISOString();

  writeFileSync(eventsFile, JSON.stringify({ type: 'session_start', session, ts }) + '\n');

  if (isSidecarRunning()) return;

  // Atomic lock: O_CREAT|O_EXCL fails if file already exists,
  // preventing two concurrent hook processes from both launching.
  if (!acquireLock()) return;

  try {
    writeFileSync(pidFile, 'launching');
    launchSidecar(pluginDir);
  } finally {
    releaseLock();
  }
}

function acquireLock() {
  // Clean stale locks (>10s old)
  if (existsSync(lockFile)) {
    try {
      const age = Date.now() - statSync(lockFile).mtimeMs;
      if (age > 10000) unlinkSync(lockFile);
      else return false;
    } catch { /* deleted between check and stat */ }
  }
  try {
    const fd = openSync(lockFile, constants.O_CREAT | constants.O_EXCL | constants.O_WRONLY);
    closeSync(fd);
    return true;
  } catch {
    return false; // another process got it first
  }
}

function releaseLock() {
  try { unlinkSync(lockFile); } catch {}
}

readStdin(main);

function getCurrentPluginVersion() {
  try {
    const pkg = JSON.parse(readFileSync(join(pluginDir, HOST.manifestDir, 'plugin.json'), 'utf-8'));
    return pkg.version || null;
  } catch {
    return null;
  }
}

function getRunningProcessCommand(pid) {
  try {
    if (platform() === 'win32') {
      const out = execSync(
        `powershell -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \\"ProcessId=${pid}\\").CommandLine"`,
        { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] }
      );
      return out.trim();
    } else {
      const out = execSync(`ps -p ${pid} -o command=`, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] });
      return out.trim();
    }
  } catch {
    return null;
  }
}

function extractVersionFromCommand(cmd) {
  // Installed plugin path, e.g. cache/claude-garden/claude-garden/<version>/sidecar/...
  const named = cmd.match(
    new RegExp(`${HOST.pluginName}[\\/\\\\]${HOST.pluginName}[\\/\\\\]([^\\/\\\\]+)[\\/\\\\]sidecar`)
  );
  if (named) return named[1];
  // Fallback for host-specific cache layouts: the path segment right before
  // /sidecar/ that starts with a digit is the version.
  const loose = cmd.match(/[\/\\](\d[^\/\\]*)[\/\\]sidecar[\/\\]/);
  return loose ? loose[1] : null;
}

function killProcess(pid) {
  try {
    if (platform() === 'win32') {
      execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
    } else {
      process.kill(Number(pid));
    }
  } catch {}
}

function isSidecarRunning() {
  if (!existsSync(pidFile)) return false;
  const pid = readFileSync(pidFile, 'utf-8').trim();
  if (!pid) return false;

  // Placeholder written by a concurrent launch — treat as running
  // But if stale (>10s), the previous launch likely crashed before writing real PID
  if (pid === 'launching') {
    try {
      const age = Date.now() - statSync(pidFile).mtimeMs;
      return age < 10000;
    } catch { return false; }
  }

  // Step 1: check if the PID is alive at all
  let alive = false;
  try {
    if (platform() === 'win32') {
      const out = execSync(`tasklist /FI "PID eq ${pid}" /NH`, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] });
      alive = out.includes(pid);
    } else {
      process.kill(Number(pid), 0);
      alive = true;
    }
  } catch {
    return false;
  }
  if (!alive) return false;

  // Step 2: verify the running sidecar matches the current plugin version.
  // If the user updated the plugin while a sidecar was already running,
  // the old process keeps the PID file and blocks new launches forever.
  const currentVersion = getCurrentPluginVersion();
  const runningCmd = getRunningProcessCommand(pid);
  if (currentVersion && runningCmd) {
    const runningVersion = extractVersionFromCommand(runningCmd);
    if (runningVersion && runningVersion !== currentVersion) {
      killProcess(pid);
      return false;
    }
  }

  return true;
}

function launchSidecar(pluginDir) {
  const startScript = join(pluginDir, 'start.sh');
  const os = platform();

  if (os === 'win32') {
    // Windows: open a new console window for sidecar
    // Use execSync with start — it uses cmd.exe shell directly so quotes work correctly
    // spawn + cmd.exe /c double-escapes quotes, breaking the start command
    const sidecarEntry = join(pluginDir, 'sidecar', 'index.mjs');
    try {
      execSync(`start "" node "${sidecarEntry}" ${hostFlag}`, {
        cwd: pluginDir,
        stdio: 'ignore',
      });
    } catch {}
  } else if (os === 'darwin') {
    // macOS: use .command file so it opens in user's default terminal app
    const cmdFile = join(EVENT_DIR, 'sidecar-launch.command');
    writeFileSync(cmdFile, `#!/bin/bash\nbash -l -c '${startScript} ${hostFlag}'\nrm -f "${cmdFile}"\n`, { mode: 0o755 });
    try {
      spawn('open', [cmdFile], { detached: true, stdio: 'ignore' }).unref();
    } catch {}
  } else {
    // Linux
    const terminals = ['x-terminal-emulator', 'gnome-terminal', 'xterm'];
    for (const term of terminals) {
      try {
        execSync(`which ${term}`, { stdio: 'pipe' });
        if (term === 'gnome-terminal') {
          spawn(term, ['--', 'bash', '-l', '-c', `${startScript} ${hostFlag}`], { detached: true, stdio: 'ignore' }).unref();
        } else {
          spawn(term, ['-e', 'bash', '-l', '-c', `${startScript} ${hostFlag}`], { detached: true, stdio: 'ignore' }).unref();
        }
        break;
      } catch {}
    }
  }
}
