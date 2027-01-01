// Prints the foundations-sync script for one `use_figma` call, trimmed to fit.
//
// figma/README.md, "Re-run the foundation sync": the call is `const DTCG = <export>;`
// + figma/sync-foundations.figma.js + `return await syncFoundations(DTCG)`. Sent as
// written that is ~81k characters, over use_figma's 50,000-character limit. Nothing
// the sync reads is lost by trimming: the DTCG is minified with its `$description`
// keys and its Intelligent mode values dropped (the sync reads neither — Intelligent
// is code-only by decision), and the script loses whole-line `//` comments and its
// indentation (it has no multi-line template strings, so no string changes). The
// token groups with no Figma side (motion, layers, Fraunces presets) are left out, and
// the keys that repeat on every token are written short and spelled out again by the
// first line of the call. The size goes to stderr so the payload itself can be piped or
// copied; exit 1 if over.
//
//   node scripts/figma-sync-payload.mjs > /tmp/sync.js   # then paste it as the `code`

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { isMain } from './lib/is-main.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
export const LIMIT = 50000

const dropDescriptions = (node) => {
  if (Array.isArray(node)) return node.map(dropDescriptions)
  if (!node || typeof node !== 'object') return node
  return Object.fromEntries(Object.entries(node).filter(([k]) => k !== '$description' && k !== 'Intelligent').map(([k, v]) => [k, dropDescriptions(v)]))
}

// CSS-only groups: the sync never reads them, because Figma has nowhere to put them.
const CSS_ONLY = ['motion', 'layer', 'fraunces']
// Repeated JSON fragments, each written as one character that no token uses.
const SHORT = { '\u00a1': '"$extensions":{"com.figma":{', '\u00a2': '"$type":"', '\u00a3': '"$value":"', '\u00a4': '"legacyName":"', '\u00a5': '"name":"', '\u00a6': '"modes":{"Light":"', '\u00a7': '","Dark":"', '\u00a8': '","Classic Light":"', '\u00a9': '","Classic Dark":"' }

export const shorten = (json) => {
  for (const mark of Object.keys(SHORT)) if (json.includes(mark)) throw new Error(`the export already uses "${mark}": pick another mark`)
  return Object.entries(SHORT).reduce((text, [mark, full]) => text.replaceAll(full, mark), json)
}
export const spellOut = (text) => Object.entries(SHORT).reduce((json, [mark, full]) => json.replaceAll(mark, full), text)

export function syncPayload() {
  const dtcg = dropDescriptions(JSON.parse(readFileSync(join(root, 'tokens/quill.figma.json'), 'utf8')))
  for (const group of CSS_ONLY) delete dtcg.Primitives[group]
  const json = JSON.stringify(dtcg)
  const short = shorten(json)
  if (spellOut(short) !== json) throw new Error('the shortened export does not read back the same')
  const script = readFileSync(join(root, 'figma/sync-foundations.figma.js'), 'utf8')
    .split('\n')
    .filter((line) => !/^\s*\/\//.test(line))
    .map((line) => line.trimStart())
    .join('\n')
  return `const DTCG = JSON.parse(Object.entries(${JSON.stringify(SHORT)}).reduce((t, [m, f]) => t.replaceAll(m, f), ${JSON.stringify(short).replaceAll('\\"', '"').replace(/^"|"$/g, "'")}));\n${script}\nreturn await syncFoundations(DTCG)\n`
}

if (isMain(import.meta.url)) {
  const payload = syncPayload()
  process.stdout.write(payload)
  const headroom = LIMIT - payload.length
  process.stderr.write(`${payload.length} characters (use_figma limit ${LIMIT}) — ${headroom >= 0 ? `${headroom} to spare` : `OVER THE LIMIT by ${-headroom}; split the run (figma/README.md, "Payload size")`}\n`)
  if (payload.length > LIMIT) process.exitCode = 1
}
