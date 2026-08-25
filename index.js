'use strict'

const { spawnSync, spawn } = require('child_process')
const { existsSync, writeFileSync } = require('fs')
const path = require('path')

// Replace only the value below with a generated compatible session ID.
const SESSION_ID = 'DEX~updateThis'

const REPOSITORY_URL = 'https://github.com/Dexsam07/Nexvani.git'
const PROJECT_DIR = 'Nexvani'
const PM2_NAME = 'Nexvani'
const restartWindow = 30_000
const maxRestarts = 5

let nodeRestartCount = 0
let lastRestartTime = Date.now()

function startNode() {
  const child = spawn('node', ['index.js'], {
    cwd: PROJECT_DIR,
    stdio: 'inherit',
    env: { ...process.env },
  })

  child.on('exit', (code) => {
    if (code === 0) return

    const now = Date.now()
    if (now - lastRestartTime > restartWindow) nodeRestartCount = 0
    lastRestartTime = now
    nodeRestartCount += 1

    if (nodeRestartCount > maxRestarts) {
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
    cwd: PROJECT_DIR,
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
    if (restartCount > maxRestarts) {
      spawnSync('yarn', ['pm2', 'delete', PM2_NAME], {
        cwd: PROJECT_DIR,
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
      cwd: PROJECT_DIR,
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
  if (!existsSync(path.resolve(PROJECT_DIR, 'package.json'))) {
    throw new Error(`${PROJECT_DIR}/package.json not found`)
  }

  const result = spawnSync('yarn', ['check', '--verify-tree'], {
    cwd: PROJECT_DIR,
    stdio: 'inherit',
  })

  if (result.status !== 0) installDependencies()
}

function cloneRepository() {
  const result = spawnSync('git', ['clone', REPOSITORY_URL, PROJECT_DIR], { stdio: 'inherit' })
  if (result.error || result.status !== 0) {
    throw new Error(`Failed to clone Nexvani: ${result.error?.message || `exit code ${result.status}`}`)
  }

  writeFileSync(
    path.join(PROJECT_DIR, 'config.env'),
    `VPS=true\nSESSION_ID=${SESSION_ID}\nAUTO_UPDATE=true\n`,
    { encoding: 'utf8', mode: 0o600 }
  )

  installDependencies()
}

try {
  if (!existsSync(PROJECT_DIR)) cloneRepository()
  else checkDependencies()
  startPm2()
} catch (error) {
  console.error(`[Nexvani launcher] ${error.message}`)
  process.exitCode = 1
}
