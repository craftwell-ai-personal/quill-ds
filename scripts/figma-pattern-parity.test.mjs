import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

import { loadState, snapshotPattern, diffPattern } from './figma-drift.mjs'
import { expectations, textsOf } from './figma-pattern-expect.mjs'
import { sourcePath } from './figma-stamp.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// Do the pattern pages show what the blocks render?
//
// The Figma side is figma/pattern-baseline.json (texts, icon instances,
// top-level component instances per frame, read from the file). The code side
// is rendered from registry/blocks by figma-pattern-expect.mjs. A stamped page
// must match exactly on texts and icons — this is what catches a copy change
// like 2026-09-12's, or an icon a page never had. Stale pages are skipped
// until they are rebuilt and stamped.

const baseline = JSON.parse(readFileSync(join(root, 'figma/pattern-baseline.json'), 'utf8')).frames
const state = loadState()
const stamped = [...state.patterns, ...(state.templates ?? [])].filter((p) => p.status === 'mirrored' && p.codeHash)
const expected = await expectations(stamped.map((p) => p.block))

// A chart draws its ticks and legend in the browser; the server render has none, so the
// page may show more strings than the render — never fewer.
const clientDrawn = (block) => /from ['"]recharts['"]/.test(readFileSync(sourcePath(block), 'utf8'))

const count = (arr) => arr.reduce((m, s) => m.set(s, (m.get(s) || 0) + 1), new Map())
const minus = (a, b) => { const ca = count(a), cb = count(b); return [...ca].filter(([s, n]) => (cb.get(s) || 0) < n).map(([s, n]) => `${s}${n - (cb.get(s) || 0) > 1 ? ' ×' + (n - (cb.get(s) || 0)) : ''}`) }

// Figma cannot wrap a sentence around a source chip, so such a sentence is set as one text layer
// per line. Put the lines back together where they add up to a string the block renders, exactly.
export function joinLines(expected, drawn) {
  const texts = [...drawn]
  for (const want of expected) {
    if (texts.includes(want)) continue
    for (let start = 0; start < texts.length; start++) {
      let end = start + 1, line = texts[start]
      while (want.startsWith(line) && line !== want && end < texts.length) line += ` ${texts[end++]}`
      if (line === want) { texts.splice(start, end - start, want); break }
    }
  }
  return texts
}

test('lines of one sentence are read as that sentence, and nothing else is', () => {
  assert.deepEqual(joinLines([', so the quarter closed ahead.', 'Next'], ['Q3', ', so the', 'quarter closed ahead.', 'Next']), ['Q3', ', so the quarter closed ahead.', 'Next'])
  assert.deepEqual(joinLines([', so the quarter closed ahead.'], [', so the', 'quarter closed behind.']), [', so the', 'quarter closed behind.'])
  assert.deepEqual(joinLines(['Save'], ['Save', 'Cancel']), ['Save', 'Cancel'])
})

test('every stamped pattern page renders without error', () => {
  const broken = Object.entries(expected).filter(([, e]) => e.error).map(([b, e]) => `${b}: ${e.error}`)
  assert.deepEqual(broken, [])
})

test('every stamped pattern page shows exactly the strings its block renders', () => {
  const failures = []
  for (const p of stamped) {
    const e = expected[p.block]; const f = baseline[p.block]
    if (!f) { failures.push(`${p.block}: no entry in figma/pattern-baseline.json`); continue }
    const drawn = joinLines(e.texts, f.texts)
    const missing = minus(e.texts, drawn), extra = clientDrawn(p.block) ? [] : minus(drawn, e.texts)
    if (missing.length || extra.length) failures.push(`${p.block} (${p.page}):${missing.length ? '\n    missing in Figma: ' + missing.join(' | ') : ''}${extra.length ? '\n    only in Figma:    ' + extra.join(' | ') : ''}`)
  }
  assert.deepEqual(failures, [], 'Pattern copy differs from the block:\n  ' + failures.join('\n  ') + '\nFix the page (/figma-push <block>), re-read the baseline, then re-stamp.')
})

test('every stamped pattern page carries the icons its block names', () => {
  const failures = []
  for (const p of stamped) {
    const e = expected[p.block]; const f = baseline[p.block]; if (!f) continue
    const missing = minus(e.icons, f.icons)
    if (missing.length) failures.push(`${p.block}: ${missing.join(', ')}`)
  }
  assert.deepEqual(failures, [], 'Icons named in the block but not instanced on the page:\n  ' + failures.join('\n  '))
})

test('the expectation drops screen-reader-only text and a placeholder hidden behind a value', () => {
  // Base UI hides helper text with an inline clip-path span (Progress renders one); a radio's `value` is not drawn.
  const html = '<style>[data-chart] { --x: 1 }</style><th><span class="sr-only">Actions</span></th><input placeholder="Search…" value="token"/><input placeholder="Email"/><p>Hi &amp; bye</p><span role="presentation" style="clip-path:inset(50%);overflow:hidden;width:1px">x</span><button role="radio" value="card">Card</button><input type="radio" tabindex="-1" style="clip-path:inset(50%);width:1px" aria-hidden="true" checked="" value="card"/>'
  assert.deepEqual(textsOf(html), ['Hi & bye', 'Card', 'token', 'Email'])
  // A closed disclosure's panel stays in the markup with `hidden`; its text is not drawn.
  assert.deepEqual(textsOf('<button aria-expanded="false">2 sources</button><ul id="l" hidden="" class="grid"><li><span>Q3 board deck.pdf</span></li></ul><p>After</p>'), ['2 sources', 'After'])
})

// The daily half: the same snapshot from a REST nodes bundle, diffed against the baseline.
const bundle = {
  document: { id: '1:1', name: 'Hero', type: 'FRAME', visible: true, children: [
    { id: '1:2', name: 'Badge', type: 'INSTANCE', componentId: 'c-badge', children: [{ id: '1:3', name: 'Badge', type: 'TEXT', characters: 'New' }] },
    { id: '1:4', name: 'Title', type: 'TEXT', characters: 'The calm  design system' },
    { id: '1:5', name: 'Hidden', type: 'TEXT', characters: 'nope', visible: false },
    { id: '1:6', name: 'Button', type: 'INSTANCE', componentId: 'c-btn', children: [
      { id: '1:7', name: 'Icon start', type: 'INSTANCE', componentId: 'c-icon-add', visible: false, children: [] },
      { id: '1:8', name: 'Button', type: 'TEXT', characters: 'Get started' },
      { id: '1:9', name: 'Icon end', type: 'INSTANCE', componentId: 'c-icon-arrow', children: [] },
    ] },
  ] },
  components: { 'c-badge': { name: 'Variant=secondary', componentSetId: 's-badge' }, 'c-btn': { name: 'Variant=default, Size=lg', componentSetId: 's-btn' }, 'c-icon-add': { name: 'icon/add' }, 'c-icon-arrow': { name: 'icon/arrow_forward' } },
  componentSets: { 's-badge': { name: 'Badge' }, 's-btn': { name: 'Button' } },
}

test('a REST bundle snapshots to the same shape as the baseline', () => {
  assert.deepEqual(snapshotPattern(bundle), { texts: ['New', 'The calm design system', 'Get started'], icons: ['arrow_forward'], instances: ['Badge', 'Button'] })
})

test('diffing a pattern names changed copy, missing icons and moved instances', () => {
  const base = { texts: ['New', 'The calm design system', 'Get started', 'Read the docs'], icons: ['arrow_forward', 'menu_book'], instances: ['Badge', 'Button', 'Button'] }
  const live = snapshotPattern(bundle)
  const drift = diffPattern(base, live)
  assert.ok(drift.some((d) => /text.*Read the docs/.test(d)), drift.join('\n'))
  assert.ok(drift.some((d) => /icon.*menu_book/.test(d)), drift.join('\n'))
  assert.ok(drift.some((d) => /instances/.test(d)), drift.join('\n'))
  assert.deepEqual(diffPattern(live, live), [])
})
