// Interface language (English / Tiếng Việt) without touching every component:
// the rendered English text nodes and a few attributes are swapped for their translation from vi.json.
// Text the user types or the AI writes is left alone (inputs, textareas, editors, [data-no-i18n]).
import vi from './vi.json'

export type Lang = 'en' | 'vi'
const DICTS: Record<Exclude<Lang, 'en'>, Record<string, string>> = { vi: vi as Record<string, string> }
const KEY = 'bb-lang'
const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']
const SKIP = 'input, textarea, select, [contenteditable], [contenteditable] *, .ProseMirror, .ProseMirror *, pre, code, [data-no-i18n], [data-no-i18n] *'

export function getLang(): Lang {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'en' || v === 'vi') return v
  } catch {
    /* storage blocked */
  }
  return 'vi'
}

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* storage blocked */
  }
  location.reload() // simplest way to re-render every English string
}

const originals = new WeakMap<Text, string>() // English text of nodes we changed
const written = new WeakMap<Text, string>() // what we wrote, so our own change is not translated twice

// Keys with {placeholders} are patterns for text built at runtime ("Remove {name} from the catalog?").
// A placeholder matches any text; one named msg/error/msg2... is itself translated (an error inside a sentence).
interface Pattern {
  re: RegExp
  names: string[]
  value: string
  needle: string // longest literal part, a cheap test before the regex
}
const PH = /\{([A-Za-z][A-Za-z0-9_]*)\}/g
const patternCache = new WeakMap<Record<string, string>, Pattern[]>()

function patterns(dict: Record<string, string>): Pattern[] {
  let list = patternCache.get(dict)
  if (list) return list
  list = []
  for (const [key, value] of Object.entries(dict)) {
    if (!PH.test(key)) continue
    PH.lastIndex = 0
    const names: string[] = []
    const literals = key.split(PH).filter((_, i) => i % 2 === 0)
    const body = key.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{([A-Za-z][A-Za-z0-9_]*)\\?\}/g, (_, n: string) => {
      names.push(n)
      return '([\\s\\S]*?)'
    })
    const re = new RegExp('^' + body.replace(/\s+/g, '\\s+') + '$')
    const needle = literals.map((l) => l.trim()).sort((a, b) => b.length - a.length)[0] ?? ''
    list.push({ re, names, value, needle: needle.split(/\s+/)[0] ?? '' })
  }
  // more literal text first, so a specific pattern wins over a generic "{name}: {msg}"
  list.sort((a, b) => b.re.source.length - a.re.source.length)
  patternCache.set(dict, list)
  return list
}

function translateCore(dict: Record<string, string>, text: string, depth = 0): string | null {
  const key = text.replace(/\s+/g, ' ').trim()
  if (!key) return null
  const hit = dict[key]
  if (hit) return hit
  if (depth > 2) return null
  const trimmed = text.trim()
  for (const p of patterns(dict)) {
    if (p.needle && !trimmed.includes(p.needle)) continue
    const m = p.re.exec(trimmed)
    if (!m) continue
    const vals: Record<string, string> = {}
    p.names.forEach((n, i) => {
      const v = m[i + 1]
      vals[n] = /^(msg|error)\d*$/.test(n) ? translateCore(dict, v, depth + 1) ?? v : v
    })
    return p.value.replace(PH, (whole, n: string) => (n in vals ? vals[n] : whole))
  }
  return null
}

function lookup(dict: Record<string, string>, raw: string): string | null {
  const hit = translateCore(dict, raw)
  if (hit === null) return null
  const lead = raw.match(/^\s*/)?.[0] ?? ''
  const trail = raw.match(/\s*$/)?.[0] ?? ''
  return lead + hit + trail
}

function skip(el: Element | null): boolean {
  return !!el && !!el.closest(SKIP)
}

function translateText(node: Text, dict: Record<string, string>) {
  if (written.get(node) === node.data) return
  if (skip(node.parentElement)) return
  const t = lookup(dict, node.data)
  if (t === null) return
  originals.set(node, node.data)
  written.set(node, t)
  node.data = t
}

function translateAttrs(el: Element, dict: Record<string, string>) {
  if (el.closest('[data-no-i18n]')) return
  for (const a of ATTRS) {
    const v = el.getAttribute(a)
    if (!v) continue
    const t = lookup(dict, v)
    if (t !== null && t !== v) el.setAttribute(a, t)
  }
}

function walk(root: Node, dict: Record<string, string>) {
  if (root.nodeType === Node.TEXT_NODE) return translateText(root as Text, dict)
  if (root.nodeType !== Node.ELEMENT_NODE) return
  const el = root as Element
  translateAttrs(el, dict)
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) translateText(n as Text, dict)
    else translateAttrs(n as Element, dict)
  }
}

export function startTranslator() {
  const lang = getLang()
  document.documentElement.lang = lang
  if (lang === 'en') return
  const dict = DICTS[lang]
  const run = (root: Node) => walk(root, dict)
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') translateText(m.target as Text, dict)
      else if (m.type === 'attributes') translateAttrs(m.target as Element, dict)
      else m.addedNodes.forEach(run)
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS })
  run(document.body)
}

/** Translate a string in code (toasts, confirm dialogs). */
export function tr(text: string): string {
  const lang = getLang()
  if (lang === 'en') return text
  return lookup(DICTS[lang], text) ?? text
}
