// Bundles src/server (plus src/main) for plain Node, with 'electron' replaced by src/server/electron-shim.ts.
import { build } from 'esbuild'
import { resolve } from 'node:path'
const shim = resolve('src/server/electron-shim.ts')
await build({
  entryPoints: ['src/server/index.ts'],
  outfile: 'out/server/index.cjs',
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  sourcemap: true,
  external: ['better-sqlite3', 'playwright-core'],
  alias: { electron: shim, 'electron-updater': shim, '@core': resolve('src/core'), '@shared': resolve('src/shared') },
  logLevel: 'warning'
})
console.log('server bundle: out/server/index.cjs')
