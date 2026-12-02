const path = require('path')
const { execSync } = require('child_process')

const target = process.argv[2] || 'all'
const existingOpts = process.env.NODE_OPTIONS || ''
const nodeOptions = existingOpts.includes('--openssl-legacy-provider')
  ? existingOpts
  : `${existingOpts} --openssl-legacy-provider`.trim()

const env = {
  ...process.env,
  NODE_OPTIONS: nodeOptions
}

const webpackCli = path.join(process.cwd(), 'node_modules', 'webpack-cli', 'bin', 'cli.js')

const run = (args) => {
  const cmd = `"${process.execPath}" "${webpackCli}" ${args}`
  console.log(`> ${cmd}`)
  execSync(cmd, { stdio: 'inherit', env })
}

if (target === 'client' || target === 'all') {
  run('--config webpack.config.client.production.js')
}

if (target === 'server' || target === 'all') {
  run('--mode=production --config webpack.config.server.js')
}
