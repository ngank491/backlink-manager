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

function lookup(dict: Record<string, string>, raw: string): string | null {
  const key = raw.replace(/\s+/g, ' ').trim()
  if (!key) return null
  const hit = dict[key]
  if (!hit) return null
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
