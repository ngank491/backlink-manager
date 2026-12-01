// Web version of window.api (what src/preload/index.ts gives the Electron window), over HTTP + Server-Sent Events.
// Loaded first by web.html, before the React app.
import type { AppEvent } from '@shared/types'

declare global {
  interface Window {
    __BB_WEB__?: boolean
  }
}

window.__BB_WEB__ = true

async function call(channel: string, args: unknown[]): Promise<unknown> {
  const res = await fetch(`/api/invoke/${encodeURIComponent(channel)}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-bb-web': '1' },
    credentials: 'same-origin',
    body: JSON.stringify({ args })
  })
  if (res.status === 401 || res.redirected) {
    location.reload() // login expired: the auth gateway shows its sign-in page
    throw new Error('Signed out')
  }
  const json = (await res.json().catch(() => null)) as { ok: boolean; data?: unknown; error?: string } | null
  if (!json) throw new Error(`Server error (${res.status})`)
  if (!json.ok) throw new Error(json.error || 'Unknown error')
  return json.data
}

function pickFiles(accept: string, multiple: boolean): Promise<File[]> {
  return new Promise((done) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = accept
    input.multiple = multiple
    input.style.display = 'none'
    input.onchange = () => {
      done(Array.from(input.files || []))
      input.remove()
    }
    input.oncancel = () => {
      done([])
      input.remove()
    }
    document.body.appendChild(input)
    input.click()
  })
}

async function upload(file: File): Promise<string> {
  const res = await fetch(`/api/upload?name=${encodeURIComponent(file.name)}`, {
    method: 'POST',
    headers: { 'x-bb-web': '1', 'content-type': 'application/octet-stream' },
    credentials: 'same-origin',
    body: file
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.error || `Upload failed (${res.status})`)
  return json.path
}

function saveDownload(d: { name: string; mime: string; b64: string }) {
  const bin = atob(d.b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  const url = URL.createObjectURL(new Blob([bytes], { type: d.mime }))
  const a = document.createElement('a')
  a.href = url
  a.download = d.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
  return d.name
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

async function pickJson(): Promise<unknown | null> {
  const [file] = await pickFiles('application/json,.json', false)
  if (!file) return null
  try {
    return JSON.parse(await file.text())
  } catch {
    throw new Error('That file is not valid JSON')
  }
}

const IMG = 'image/png,image/jpeg,image/webp,image/gif'

async function invoke(channel: string, ...args: unknown[]): Promise<unknown> {
  switch (channel) {
    case 'clipboard:write':
      await copy(String(args[0] ?? ''))
      return undefined
    case 'shell:openExternal': {
      const u = String(args[0] ?? '')
      if (!/^https?:\/\//i.test(u)) throw new Error('Only http(s) URLs can be opened')
      window.open(u, '_blank', 'noopener')
      return undefined
    }
    case 'browser:openProfile': {
      const u = args[0] ? String(args[0]) : ''
      if (/^https?:\/\//i.test(u)) window.open(u, '_blank', 'noopener')
      return undefined
    }
    case 'projects:pickImages': {
      const files = await pickFiles(IMG, true)
      return Promise.all(files.map(upload))
    }
    case 'projects:pickLogo': {
      const [file] = await pickFiles(IMG + ',image/svg+xml', false)
      return file ? upload(file) : null
    }
    case 'memory:import': {
      const data = await pickJson()
      return data === null ? null : call(channel, [args[0], data])
    }
    case 'recipes:import': {
      const data = await pickJson()
      return data === null ? null : call(channel, [data])
    }
    case 'tasks:open':
    case 'tasks:openManual': {
      // Open the tab now (inside the click), so pop-up blockers allow it; point it at the page once known.
      const tab = window.open('about:blank', '_blank')
      try {
        const r = (await call(channel, args)) as { __open?: { url: string; body: string } } & Record<string, unknown>
        if (r.__open) {
          if (tab) {
            tab.opener = null
            tab.location.href = r.__open.url
          } else window.open(r.__open.url, '_blank', 'noopener')
          if (r.__open.body) r.copiedToClipboard = await copy(r.__open.body)
          delete r.__open
        }
        return r
      } catch (err) {
        tab?.close()
        throw err
      }
    }
  }
  const data = await call(channel, args)
  if (data && typeof data === 'object' && '__download' in data) {
    return saveDownload((data as { __download: { name: string; mime: string; b64: string } }).__download)
  }
  return data
}

const subscribers = new Set<(e: AppEvent) => void>()
let source: EventSource | null = null
function connect() {
  source = new EventSource('/api/events', { withCredentials: true })
  source.onmessage = (m) => {
    try {
      const e = JSON.parse(m.data) as AppEvent
      subscribers.forEach((cb) => cb(e))
    } catch {
      /* ignore */
    }
  }
}

function onEvent(cb: (event: AppEvent) => void): () => void {
  if (!source) connect()
  subscribers.add(cb)
  return () => void subscribers.delete(cb)
}

;(window as unknown as { api: unknown }).api = { invoke, onEvent }
