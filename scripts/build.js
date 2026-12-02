const path = require('path')
const { execFileSync } = require('child_process')

const target = process.argv[2] || 'all'

if (!process.env.__WEBPACK_CHILD) {
  const existingOpts = process.env.NODE_OPTIONS || ''
  const nodeOptions = existingOpts.includes('--openssl-legacy-provider')
    ? existingOpts
    : `${existingOpts} --openssl-legacy-provider`.trim()

  execFileSync(process.execPath, [__filename, target], {
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_OPTIONS: nodeOptions,
      __WEBPACK_CHILD: '1'
    }
  })
  process.exit(0)
}

const webpack = require('webpack')

const runWebpack = (configPath, modeOverride) =>
  new Promise((resolve, reject) => {
    const config = require(path.resolve(process.cwd(), configPath))
    if (modeOverride) {
      config.mode = modeOverride
    }
    console.log(`> Building ${configPath} (${config.mode || 'default'})...`)
    webpack(config, (err, stats) => {
      if (err) {
        console.error(err.stack || err)
        if (err.details) console.error(err.details)
        return reject(err)
      }
      console.log(
        stats.toString({
          colors: true,
          modules: false,
          children: false,
          chunks: false,
          chunkModules: false
        })
      )
      if (stats.hasErrors()) {
        return reject(new Error(`Webpack build failed for ${configPath}`))
      }
      resolve()
    })
  })

async function main() {
  if (target === 'client' || target === 'all') {
    await runWebpack('webpack.config.client.production.js')
  }
  if (target === 'server' || target === 'all') {
    await runWebpack('webpack.config.server.js', 'production')
  }
}

main().catch((err) => {
  console.error(err.message || err)
  process.exit(1)
})
