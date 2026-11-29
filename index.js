'use strict'

const { spawnSync, spawn } = require('child_process')
const {
  existsSync,
  readdirSync,
  rmSync,
  writeFileSync,
  cpSync,
} = require('fs')
const path = require('path')

// Replace this placeholder with a generated compatible session ID.
const SESSION_ID = 'DEX~updateThis'

const REPOSITORY_URL = 'https://github.com/Dexsam07/CODEX-MD.git'
const ROOT_DIR = process.cwd()
const SOURCE_DIR = path.join(ROOT_DIR, '.codex-md-source')
const PM2_NAME = 'CODEX-MD'
const RESTART_WINDOW = 30_000
const MAX_RESTARTS = 5

let nodeRestartCount = 0
let lastRestartTime = Date.now()

function startNode() {
  const child = spawn('node', ['index.js'], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: { ...process.env },
  })

  child.on('exit', (code) => {
    if (code === 0) return

    const now = Date.now()
    if (now - lastRestartTime > RESTART_WINDOW) nodeRestartCount = 0
    lastRestartTime = now
    nodeRestartCount += 1

    if (nodeRestartCount > MAX_RESTARTS) {
      console.error('Node.js is restarting continuously. Stopping retries.')
      return
    }

    console.log(`Node.js exited with code ${code}. Restarting... (attempt ${nodeRestartCount})`)
    startNode()
  })

  child.on('error', (error) => {
    console.error(`Node.js launch error: ${error.message}`)
  })
}

function startPm2() {
  const pm2 = spawn('yarn', ['pm2', 'start', 'index.js', '--name', PM2_NAME, '--attach'], {
    cwd: ROOT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env },
  })

  let restartCount = 0

  pm2.on('exit', (code) => {
    if (code !== 0) {
      console.error(`Yarn PM2 exited with code ${code}. Falling back to Node.js.`)
      startNode()
    }
  })

  pm2.on('error', (error) => {
    console.error(`Yarn PM2 error: ${error.message}`)
    startNode()
  })

  pm2.stderr?.on('data', (data) => {
    const output = data.toString()
    if (!/restart|online|connect/i.test(output)) return

    restartCount += 1
    if (restartCount > MAX_RESTARTS) {
      spawnSync('yarn', ['pm2', 'delete', PM2_NAME], {
        cwd: ROOT_DIR,
        stdio: 'inherit',
      })
      startNode()
    }
  })

  pm2.stdout?.on('data', (data) => process.stdout.write(data.toString()))
}

function installDependencies() {
  const result = spawnSync(
    'yarn',
    ['install', '--force', '--non-interactive', '--network-concurrency', '3'],
    {
      cwd: ROOT_DIR,
      stdio: 'inherit',
      env: { ...process.env, CI: 'true' },
    }
  )

  if (result.error || result.status !== 0) {
    const reason = result.error?.message || `exit code ${result.status}`
    throw new Error(`Failed to install dependencies: ${reason}`)
  }
}

function checkDependencies() {
  if (!existsSync(path.join(ROOT_DIR, 'package.json'))) {
    throw new Error('package.json not found after source migration')
  }

  const result = spawnSync('yarn', ['check', '--verify-tree'], {
    cwd: ROOT_DIR,
    stdio: 'inherit',
  })

  if (result.status !== 0) installDependencies()
}

function cloneSource() {
  if (existsSync(SOURCE_DIR)) rmSync(SOURCE_DIR, { recursive: true, force: true })

  const result = spawnSync('git', ['clone', '--depth', '1', REPOSITORY_URL, SOURCE_DIR], {
    stdio: 'inherit',
  })

  if (result.error || result.status !== 0) {
    throw new Error(`Failed to clone CODEX MD: ${result.error?.message || `exit code ${result.status}`}`)
  }
}

function migrateSourceToRoot() {
  // The bot reads its own git history at startup and stops with "Error session" without it,
  // so the cloned .git folder must come along (it replaces any .git already in the root).
  const rootGit = path.join(ROOT_DIR, '.git')
  if (existsSync(rootGit)) rmSync(rootGit, { recursive: true, force: true })

  for (const entry of readdirSync(SOURCE_DIR)) {
    if (entry === 'config.env') continue
    cpSync(path.join(SOURCE_DIR, entry), path.join(ROOT_DIR, entry), {
      recursive: true,
      force: true,
    })
  }

  rmSync(SOURCE_DIR, { recursive: true, force: true })

  writeFileSync(
    path.join(ROOT_DIR, 'config.env'),
    `VPS=true\nSESSION_ID=${SESSION_ID}\nAUTO_UPDATE=true\n`,
    { encoding: 'utf8', mode: 0o600 }
  )
}

function prepareRoot() {
  cloneSource()
  migrateSourceToRoot()
  installDependencies()
}

try {
  if (!existsSync(path.join(ROOT_DIR, 'package.json'))) prepareRoot()
  else checkDependencies()
  startPm2()
} catch (error) {
  console.error(`[CODEX MD launcher] ${error.message}`)
  process.exitCode = 1
}
