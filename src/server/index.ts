// Backlink Launchpad, web version: the same main-process code (src/main) served over HTTP to a browser.
// - POST /api/invoke/<channel>  {args: [...]}  -> {ok, data|error}   (same handlers as the Electron IPC)
// - GET  /api/events                          -> Server-Sent Events  (same events as 'bb:event')
// - POST /api/upload?name=<file>              -> saves an image into <data>/uploads, returns its path
// - GET  /files?p=<path>                      -> images inside the data folder (logo, screenshots)
// - GET  /favicon-proxy?d=<domain>            -> catalog favicons (cached)
// Listens on 127.0.0.1 only. Login is done in front of it (Caddy forward_auth -> mpt-auth).
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { createReadStream, existsSync, mkdirSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { basename, extname, join, resolve, sep } from 'node:path'
import { chromium } from 'playwright-core'
import { app, handlers, ipcMain, onWindowSend, webWindow } from './electron-shim'
import { initDb } from '../main/db'
import { registerIpc } from '../main/ipc'
import { initEvents } from '../main/events'
import { loadEnv, getBravePath } from '../main/config'
import { contentRepo, projectRepo, settingsRepo } from '../main/repo'
import { startLinkScheduler } from '../main/checker'
import { handleFavicon } from '../main/favicon'
import { postPayload } from '../main/tasks'
import { markBrowserOpened } from '../main/bridge'
import { exportMemory, importMemory } from '../main/memory'
import { exportRecipes, importRecipes } from '../main/recipes'
import { buildDocument, slug } from '../main/pdf'

const PORT = Number(process.env['PORT'] || 8096)
const HOST = process.env['HOST'] || '127.0.0.1'
const STATIC_DIR = resolve(__dirname, '..', 'web')
const MAX_UPLOAD = 15 * 1024 * 1024
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.json': 'application/json', '.woff2': 'font/woff2'
}
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'])

// ---------- boot (same order as src/main/index.ts) ----------
const envFiles = loadEnv()
console.log('[env] loaded', envFiles.length ? envFiles : 'no .env file')
const userData = app.getPath('userData')
mkdirSync(userData, { recursive: true })
initDb(userData)
console.log('[db] ready in', userData)
initEvents(() => webWindow as never)
registerIpc(() => null)
startLinkScheduler(() => Number(settingsRepo.get('linkCheckIntervalHours') || 24))

// ---------- web replacements for the channels that used desktop dialogs / the local browser ----------
type Fn = (...args: unknown[]) => unknown
function override(channel: string, fn: Fn) {
  ipcMain.handle(channel, async (_e, ...args) => {
    try {
      return { ok: true, data: await fn(...args) }
    } catch (err) {
      console.error(`[web] ${channel} failed`, err)
      return { ok: false, error: err instanceof Error ? err.message : String(err) }
    }
  })
}
const download = (name: string, mime: string, data: Buffer | string) => ({
  __download: { name, mime, b64: Buffer.from(data).toString('base64') }
})

override('memory:export', (projectId) => {
  const data = exportMemory(Number(projectId))
  return download(`form-memory-${data.project.replace(/[^\w-]+/g, '-').toLowerCase()}.json`, 'application/json', JSON.stringify(data, null, 2))
})
override('recipes:export', () => download('form-recipes.json', 'application/json', JSON.stringify(exportRecipes(), null, 2)))
// The browser picks and parses the file, then sends its JSON as the last argument.
override('memory:import', (projectId, data) => (data == null ? null : importMemory(Number(projectId), data)))
override('recipes:import', (data) => (data == null ? null : importRecipes(data)))

override('content:exportPdf', async (input) => {
  const { contentId, bodyHtml, includeImages } = input as { contentId: number; bodyHtml: string; includeImages: boolean }
  const content = contentRepo.get(contentId)
  if (!content) throw new Error('Content not found')
  const project = projectRepo.get(content.projectId)
  if (!project) throw new Error('Project not found')
  const exe = getBravePath() || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : null)
  if (!exe) throw new Error('No Chromium on the server for PDF export')
  const browser = await chromium.launch({ executablePath: exe, headless: true })
  try {
    const page = await browser.newPage({ javaScriptEnabled: false })
    await page.setContent(buildDocument(content, project, bodyHtml, includeImages), { waitUntil: 'load' })
    const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })
    return download(`${slug(content.title || project.name)}.pdf`, 'application/pdf', pdf)
  } finally {
    await browser.close().catch(() => undefined)
  }
})

// Publish: the submit page opens in the viewer's own browser (new tab); the body goes to their clipboard.
const openInViewer = (taskId: unknown, extra = '') => {
  const p = postPayload(Number(taskId))
  markBrowserOpened()
  return {
    filled: { title: false, body: false, website: false, files: 0 },
    copiedToClipboard: p.hasContent,
    message: (p.hasContent ? 'Opened in a new tab, body copied: paste it into the form.' : 'Opened in a new tab (no AI content yet).') + extra,
    __open: { url: p.url, body: p.hasContent ? p.body : '' }
  }
}
override('tasks:open', (id) => openInViewer(id))
override('tasks:openManual', (id) => openInViewer(id))
const noSession = () => {
  throw new Error('Auto posting session is not available in the web version. Use Open on each task, then Mark posted.')
}
override('session:start', noSession)
override('session:next', noSession)
override('browser:close', () => undefined)
override('browser:status', () => ({ bravePath: null, running: false }))

// ---------- HTTP ----------
function send(res: ServerResponse, status: number, body: unknown) {
  const json = JSON.stringify(body)
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(json)
}

function readBody(req: IncomingMessage, limit: number): Promise<Buffer> {
  return new Promise((ok, fail) => {
    const chunks: Buffer[] = []
    let size = 0
    req.on('data', (c: Buffer) => {
      size += c.length
      if (size > limit) {
        fail(new Error('Too large'))
        req.destroy()
      } else chunks.push(c)
    })
    req.on('end', () => ok(Buffer.concat(chunks)))
    req.on('error', fail)
  })
}

/** Only files inside the data folder are served (uploads, cached media). */
function insideData(p: string): string | null {
  try {
    const real = realpathSync(p)
    const root = realpathSync(userData)
    return real.startsWith(root + sep) ? real : null
  } catch {
    return null
  }
}

const sseClients = new Set<ServerResponse>()
onWindowSend((channel, payload) => {
  if (channel !== 'bb:event') return
  const line = `data: ${JSON.stringify(payload)}\n\n`
  for (const c of sseClients) c.write(line)
})
setInterval(() => sseClients.forEach((c) => c.write(': ping\n\n')), 25000)

function serveStatic(res: ServerResponse, pathname: string) {
  let file = resolve(STATIC_DIR, '.' + decodeURIComponent(pathname))
  if (!file.startsWith(STATIC_DIR)) return send(res, 403, { error: 'forbidden' })
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(STATIC_DIR, 'index.html')
  const ext = extname(file).toLowerCase()
  const immutable = file.includes(`${sep}assets${sep}`)
  res.writeHead(200, {
    'content-type': MIME[ext] || 'application/octet-stream',
    'cache-control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache'
  })
  createReadStream(file).pipe(res)
}

async function handle(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost')
  const path = url.pathname

  if (path.startsWith('/api/')) {
    // Mutating calls must come from this app's own pages (no cross-site form posts).
    if (req.method === 'POST') {
      const site = req.headers['sec-fetch-site']
      if (site && site !== 'same-origin') return send(res, 403, { error: 'cross-site request refused' })
      if (req.headers['x-bb-web'] !== '1') return send(res, 403, { error: 'missing header' })
    }
    if (req.method === 'POST' && path.startsWith('/api/invoke/')) {
      const channel = decodeURIComponent(path.slice('/api/invoke/'.length))
      const fn = handlers.get(channel)
      if (!fn) return send(res, 404, { ok: false, error: `Unknown channel ${channel}` })
      let args: unknown[] = []
      try {
        const body = (await readBody(req, 8 * 1024 * 1024)).toString('utf8')
        args = body ? (JSON.parse(body).args ?? []) : []
      } catch {
        return send(res, 400, { ok: false, error: 'Bad request body' })
      }
      return send(res, 200, await fn(null, ...args))
    }
    if (req.method === 'GET' && path === '/api/events') {
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no' })
      res.write(': hello\n\n')
      sseClients.add(res)
      req.on('close', () => sseClients.delete(res))
      return
    }
    if (req.method === 'POST' && path === '/api/upload') {
      const name = basename(url.searchParams.get('name') || 'image').replace(/[^\w.-]+/g, '_').slice(-80)
      const ext = extname(name).toLowerCase()
      if (!IMAGE_EXT.has(ext)) return send(res, 400, { error: 'Only images can be uploaded' })
      const data = await readBody(req, MAX_UPLOAD)
      const dir = join(userData, 'uploads')
      mkdirSync(dir, { recursive: true })
      const file = join(dir, `${Date.now()}-${randomBytes(4).toString('hex')}-${name}`)
      writeFileSync(file, data)
      return send(res, 200, { path: file })
    }
    return send(res, 404, { error: 'not found' })
  }

  if (req.method === 'GET' && path === '/files') {
    const p = insideData(url.searchParams.get('p') || '')
    if (!p || !IMAGE_EXT.has(extname(p).toLowerCase())) return send(res, 404, { error: 'not found' })
    res.writeHead(200, { 'content-type': MIME[extname(p).toLowerCase()], 'cache-control': 'private, max-age=3600' })
    return res.end(readFileSync(p))
  }
  if (req.method === 'GET' && path === '/favicon-proxy') {
    const r = await handleFavicon(new Request(`bb-favicon://icon?d=${encodeURIComponent(url.searchParams.get('d') || '')}`))
    res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'image/png', 'cache-control': 'public, max-age=86400' })
    return res.end(Buffer.from(await r.arrayBuffer()))
  }
  if (req.method === 'GET' || req.method === 'HEAD') return serveStatic(res, path)
  return send(res, 405, { error: 'method not allowed' })
}

createServer((req, res) => {
  handle(req, res).catch((err) => {
    console.error('[http]', err)
    if (!res.headersSent) send(res, 500, { error: 'server error' })
    else res.end()
  })
}).listen(PORT, HOST, () => console.log(`[web] Backlink Launchpad on http://${HOST}:${PORT}`))
