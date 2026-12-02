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

const run = (cmd) => {
  console.log(`> ${cmd}`)
  execSync(cmd, { stdio: 'inherit', env })
}

if (target === 'client' || target === 'all') {
  run('npx webpack --config webpack.config.client.production.js')
}

if (target === 'server' || target === 'all') {
  run('npx webpack --mode=production --config webpack.config.server.js')
}
