const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

const serverBundle = path.join(process.cwd(), 'dist', 'server.generated.js')

if (!fs.existsSync(serverBundle)) {
  console.log('dist/server.generated.js not found — building server bundle...')
  execSync(`"${process.execPath}" "${path.join(process.cwd(), 'scripts', 'build.js')}" server`, {
    stdio: 'inherit'
  })
}

require(serverBundle)
