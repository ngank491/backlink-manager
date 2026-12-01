// Web build: stands in for the 'electron' module so src/main/* runs under plain Node.
// esbuild aliases 'electron' to this file (see scripts/build-server.mjs).
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const paths: Record<string, string> = {
  userData: process.env['BB_USER_DATA'] || join(process.cwd(), 'data'),
  appData: join(homedir(), '.config'),
  downloads: join(homedir(), 'Downloads'),
  temp: tmpdir(),
  home: homedir(),
  exe: process.execPath
}

export const app = {
  isPackaged: false,
  setName: (_: string) => undefined,
  getName: () => 'Backlink Launchpad',
  getVersion: () => process.env['BB_VERSION'] || '0.0.0-web',
  getAppPath: () => process.cwd(),
  whenReady: () => Promise.resolve(),
  requestSingleInstanceLock: () => true,
  getPath: (name: string) => paths[name] ?? tmpdir(),
  setPath: (name: string, p: string) => void (paths[name] = p),
  isReady: () => true,
  on: () => app,
  quit: () => process.exit(0)
}

// ---------- events: BrowserWindow.webContents.send -> Server-Sent Events ----------
type Listener = (channel: string, payload: unknown) => void
const listeners = new Set<Listener>()
export function onWindowSend(fn: Listener): () => void {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export const webWindow = {
  isDestroyed: () => false,
  webContents: { send: (channel: string, payload: unknown) => listeners.forEach((l) => l(channel, payload)) }
}
export const BrowserWindow = {
  getAllWindows: () => [webWindow],
  getFocusedWindow: () => webWindow
}

// ---------- safeStorage: AES-256-GCM with a key file in the data folder (mode 600) ----------
let key: Buffer | null = null
function getKey(): Buffer {
  if (key) return key
  const file = join(app.getPath('userData'), '.secret-key')
  if (!existsSync(file)) {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, randomBytes(32), { mode: 0o600 })
  }
  chmodSync(file, 0o600)
  key = readFileSync(file)
  if (key.length !== 32) throw new Error('Bad key file ' + file)
  return key
}
export const safeStorage = {
  isEncryptionAvailable: () => true,
  encryptString(text: string): Buffer {
    const iv = randomBytes(12)
    const c = createCipheriv('aes-256-gcm', getKey(), iv)
    const enc = Buffer.concat([c.update(text, 'utf8'), c.final()])
    return Buffer.concat([iv, c.getAuthTag(), enc])
  },
  decryptString(buf: Buffer): string {
    const d = createDecipheriv('aes-256-gcm', getKey(), buf.subarray(0, 12))
    d.setAuthTag(buf.subarray(12, 28))
    return Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString('utf8')
  }
}

// ---------- things the browser side does instead ----------
export const clipboard = { writeText: (_: string) => undefined }
export const shell = {
  openExternal: async (_: string) => undefined,
  showItemInFolder: (_: string) => undefined
}
const noDialog = async () => {
  throw new Error('Not available in the web version')
}
export const dialog = { showOpenDialog: noDialog, showSaveDialog: noDialog }

// ipcMain: handlers registered by src/main/ipc.ts are collected and called by the HTTP server.
export type IpcHandler = (event: unknown, ...args: unknown[]) => Promise<unknown>
export const handlers = new Map<string, IpcHandler>()
export const ipcMain = {
  handle: (channel: string, fn: IpcHandler) => void handlers.set(channel, fn),
  removeHandler: (channel: string) => void handlers.delete(channel)
}

export const session = { defaultSession: {} }
export const nativeImage = { createFromPath: () => ({}) }
export const Menu = { buildFromTemplate: () => ({}) }
export class Tray {}
export const protocol = {}
export const net = { fetch: globalThis.fetch }
export const autoUpdater = {}
export default { app, BrowserWindow, safeStorage, clipboard, shell, dialog, ipcMain, session, nativeImage, Menu, Tray, protocol, net }
