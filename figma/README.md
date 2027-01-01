# Quill → Figma sync

**Target file:** Quill Design System — `Dcf8lEB7Ash71iNl7WN4Jq`
(<https://www.figma.com/design/Dcf8lEB7Ash71iNl7WN4Jq>) · Figma Pro team, project 98994984

**Status:** live again since 2026-12-31, beside Paper (it was retired from 2026-10-11 until then). Both files mirror the code; see AGENTS.md, "Design files: Figma and Paper".

**Source of truth:** code. `src/tokens/quill.tokens.mjs` → `npm run build:tokens` → `tokens/quill.figma.json` (DTCG) → this sync. Figma is a generated mirror.

## Re-run the foundation sync

1. Ensure `tokens/quill.figma.json` is current: `npm run build:tokens`.
2. Load the `figma-use` skill, then call the Figma MCP `use_figma` on file `Dcf8lEB7Ash71iNl7WN4Jq` with:
   - `const DTCG = <contents of tokens/quill.figma.json>;` prepended, followed by the contents of
     `figma/sync-foundations.figma.js`, then `await syncFoundations(DTCG)`.
3. The sync **upserts by name**: existing variables/styles update in place; nothing duplicates.
   Running it a second time creates zero new objects. Since 2026-09-18 it writes all four modes
   the file has (Light, Dark, Classic Light, Classic Dark); Intelligent is skipped by decision.
4. Stamp the token source: `node scripts/figma-stamp.mjs --tokens`. `scripts/figma-restamp.test.mjs`
   fails whenever `src/tokens/quill.tokens.mjs` changes without this re-sync.

**Payload size.** Pasted as written, step 2 is far over the 50,000 characters `use_figma` takes.
`node scripts/figma-sync-payload.mjs > <file>` prints the call already trimmed: the export minified, its
`$description` keys and Intelligent mode values dropped (the sync reads neither), and the script without
whole-line comments or indentation. Nothing the sync reads changes. It prints the size to stderr and exits 1 when
the result is still over (about 41,000 on 2026-12-31). If it ever goes over, split the run into two calls (the
colour, scalar and semantic steps, then the rest): each step upserts by name, so either half can re-run.

## Re-run the icon sync

1. Build the icon modules: `npm run build:icons` — `src/components/ui/icons.core.mjs` is the sync core.
2. Load the `figma-use` skill, then call the Figma MCP `use_figma` on file `Dcf8lEB7Ash71iNl7WN4Jq` with:
   - `const ICONS = <the `icons` export of src/components/ui/icons.core.mjs>;` prepended, followed by the
     contents of `figma/sync-icons.figma.js`, then `await syncIcons(ICONS)`.
3. The sync **upserts**: an existing `icon/*` component keeps its node id and gets fresh geometry (so
   the instances inside Toast, Command, Dropdown Menu, Toggle Group… stay live); new names are created;
   names no longer in code are reported, never removed. Every icon is one vector named `Vector`, fill
   bound to `deprecated/text-strong`, constraints SCALE so it resizes cleanly inside a slot.
   Last run: 2026-09-18 — 91 icons (40 refreshed in place, 51 created). 2026-10-02: `stop` (1071:4) and
   `mic` (1071:7) created for the prompt composer — the run passed just those two names; the other 91 were
   unchanged in code, so nothing else needed refreshing. 2026-10-04: `thumb_up` (1131:4) and `thumb_down` (1131:7)
   created the same way for the AI reply actions (95 icons). 2026-10-04: `history` (1171:4) created the same way for the
   AI side panel's History button (96 icons). 2026-10-05: `keep` (1210:4) created the same way for the conversation
   history's Pin item (97 icons). 2026-10-06: `undo` (1220:4) created the same way for the conversation history's Undo
   button (98 icons).

## Visual diff (nightly, CRA-224)

The picture check, monthly (the 1st, 13:00 UTC) or on demand. `scripts/figma-visual-diff.mjs` exports every mirrored pattern page and
template from Figma at 2x, renders the block's canonical story in a desktop viewport with the
block pinned to the frame's width, and diffs the two (`pixelmatch`, anti-aliasing ignored —
Figma and Chromium rasterise glyphs differently). Each pair gets a Figma | Storybook | diff
strip; the run writes a table (`summary.md`) and, in CI, uploads the strips as an artifact.

`figma/visual-baseline.json` holds the accepted `diffPct` and sizes per pair. A run reports a
**regression** only when a pair is more than 1.0 point above its accepted value or its size
drifted by more than 8 px. CI runs with `--strict`, so a regression fails the job; a local
run is report-only unless you pass it. **The baseline is Linux numbers from a
CI run** — text rasterises differently on macOS (median 0.2 points, up to 3, and two pairs wrap
differently), so refresh it from the artifact, never from a laptop: download
`figma-visual-diff` from the run and `node scripts/figma-visual-diff.mjs --baseline-from
<that>/summary.json`. First CI baseline 2026-09-23: 50 pairs, median 3.5 %, max 7.6 %. The
residual is font rasterisation; the size drifts listed in the CHANGELOG are real content
differences for a human to settle, not noise.

**Baselined 2026-10-04: ai-home and ai-chat.** Both were accepted from CI run 37235315497 (52 pairs,
0 regressions): ai-home at 0.72 % (1024×512), ai-chat at 1.59 % (1024×640). What is left is expected, not
drift: the stories' play steps (text typed into the box; on ai-chat a second turn, where the Figma frame
shows the first render) and one answer line that wraps a word earlier in Figma. A new pair starts the same
way: it reports `unbaselined`, which never fails the job, even with `--strict`, until a CI run of the
**Figma parity** workflow is read and accepted with the last command below. Baselined 2026-10-07 from CI run
37573692270 (54 pairs, 0 regressions): `ai-side-panel` at 1.98 % (384×560; its answer's first line wraps a word earlier
in Figma) and `conversation-history` at 2.11 % (300×350). Only those two entries were added; the other pairs keep the
numbers they were accepted at. A block that other blocks' stories import (the chat page shows `conversation-history`
as its sidebar) is judged by the stories in its own file (`canonicalStory`).

```bash
npm run build-storybook -- -o .visual/sb --quiet
npm run figma:visual                        # FIGMA_TOKEN from .env; --pairs a,b to narrow
gh run download <run id> -n figma-visual-diff -D .visual/ci && node scripts/figma-visual-diff.mjs --baseline-from .visual/ci/summary.json   # accept, after reading the strips
```

## Binding a colour on a NEW paint (gotcha, 2026-09-23)

A paint built from a literal and then bound — `setBoundVariableForPaint({ type: 'SOLID', color: {0,0,0} }, 'color', v)` — keeps the binding but RENDERS the literal (solid black), in the plugin export and the REST export alike. Every binding that works carries the variable's resolved `color` and, for a `tint/*`, `opacity` = its alpha. So either copy a paint from a node that already uses the variable (`JSON.parse(JSON.stringify(node.fills[0]))`) or set `color`/`opacity` to the light-mode value yourself before binding. Proven with a 1×1 slice export: black → (235, 224, 199).

## AI gradient (2026-10-01)

Code paints AI surfaces with `linear-gradient(115deg, ai-from, ai-via 50%, ai-to)`. Figma has **one** paint style for it,
`AI/Gradient`, and it follows the theme on its own: each of its three colour stops (0, 0.5, 1) is bound to a variable
(`color/ai-from`, `color/ai-via`, `color/ai-to`), the same way a solid fill binds a colour. Switch a frame to Dark and the
gradient switches with it — no per-theme copies. The Plugin API accepts this: a stop carries
`boundVariables: { color: { type: 'VARIABLE_ALIAS', id } }` alongside its Light colour (the colour matters, see the gotcha
above). The fallback in the plan — four styles `AI/Gradient/Light|Dark|Classic Light|Classic Dark` with typed hex values —
was **not needed** and does not exist.

The foundations sync upserts the style by name (`syncAiGradient`), so a re-sync keeps it. The 115° angle is converted to
Figma's gradient matrix with CSS's own gradient-line length, so on a square it lands corner to corner exactly as the
browser draws it; on a wide frame it is close, not identical (CSS re-fits the line to each box, a style cannot). The text
colours (`color/ai-text-*`) are variables only — no paint style, since gradient text is a CSS clip with no Figma style twin.

## AI edge (2026-10-02)

The prompt composer's border is not the raw gradient. To clear 3:1 against the paper, code mixes its gold end toward the
gold text cut (`color-mix(in oklab, var(--ai-from) 55%, var(--ai-text-from))`), and at rest mixes every stop 45% toward
`--line-control` (`AI_RULES` in `scripts/build-tokens.mjs`). A gradient stop can bind a variable but not a mix, so the
sync (`syncAiEdge`) computes each mix per mode, in OKLab as the browser does, into four **derived** variables —
`ai-edge/from`, `ai-edge/rest-from`, `ai-edge/rest-via`, `ai-edge/rest-to` (Primitives, four modes, scope stroke, code
syntax = the color-mix) — the same idea as `tint/*`: derived from the base variables on every run, never typed. Three
paint styles bind them:

| Style | Code | Stops |
|---|---|---|
| `AI/Edge` | `ai-edge` lit (`:focus-within`, `[data-lit]`) | 115° · ai-edge/from, ai-via 50 %, ai-to |
| `AI/Edge (rest)` | `ai-edge` | 115° · ai-edge/rest-from, rest-via, rest-to |
| `AI/Edge (working)` | `ai-edge-working` | 90° · from, via, to, via, from — the full sweep, as code shows it under reduced motion |

Apply one as a 1px INSIDE stroke (`setStrokeStyleIdAsync`), the width code draws. So every stop is bound and follows the theme — nothing is
a typed per-mode value. The recipe is a second copy of `AI_RULES`; `scripts/figma-ai-edge.test.mjs` reads both and fails
when a percentage, stop or angle parts. Light values on 2026-10-02 matched a Node recomputation exactly
(`#9E752B` · `#937B54` · `#B36F51` · `#717783`).

Two Plugin-API facts found on the way: a **bound gradient stop loses its alpha** (a stop bound at `a: 0.18` reads back
`a: 1`), so `ai-glow` on ❖ AI home binds only each radial's centre stop and carries the 18 % as the paint's opacity, with
a literal transparent end stop; and a nested instance inside the ❖ Button twin's icon slot **cannot be resized**
("This property cannot be overridden in an instance: size"), which is why AiButton's variants are detached Buttons
(see `components/README.md`).

## Names

A variable is its CSS name with one group level: `--paper-warm` is `color/paper-warm`, `--space-2_5` is `space/2_5`,
`--radius-lg` is `radius/lg`, `--text-sm` is `text/sm`. The colour contract is `semantic/*` (31 roles + 8 status roles).
`shadow/*` layers and `tint/*` alphas have no CSS name and keep their own. The rule lives in `scripts/build-tokens.mjs` —
the export carries each variable's `name` and, where it was called something else before 0.10.0, its `legacyName`; the sync
renames a variable found under the legacy name **in place** (ids and bindings survive) and never creates a twin.
`scripts/figma-names.test.mjs` holds the rule, and fails if `sync-state.json` records a name the export does not produce.
Retired variables are parked as `deprecated/*`, hidden from publishing, and never deleted.

## What this manages

- Variables: `Quill Primitives` collection (modes: Light, Dark) + `Quill Semantic` collection (aliases → Primitives).
- Text styles, in two kinds. **Curated** (`Display/*`, `Heading/*`, `Body/*`, `Label/*`, `Accent`, `Eyebrow`): family and size are
  token keys resolved from the export when the sync runs (`size: 'lg'`, never `18`); line height and tracking name a role
  (`leading: 'reading'`, `tracking: 'eyebrow'`) wherever the value is one, or `leading: 'paired'` for the line height the
  size's own utility renders (`text-sm` → 142.857%) — what the type audit found most bound layers already are in code. The values that are no role sit in `TYPED_METRICS`
  in the snippet — an exact list the tests pin; change it only with the type audit in hand (`scripts/figma-type-audit/`), never
  by changing a number blind. `Label/Form` is the Label primitive's `leading-none` (100%), the one typed value that agrees with code. **Generated** (`Text/xs` … `Text/5xl`): one per `text-*` utility, size
  and line height both from tokens (`Text/sm` = 13.6px on 142.857%) — bind a layer here when its code twin is a bare `text-sm`.
  `Accent` is the one style with a typed size (28px): in code the accent word inherits its heading's size, so no token holds it.
  `scripts/figma-text-styles.test.mjs` runs the resolution against the real export without Figma.
- Effect styles (`Elevation/xs·sm·base·lg·pop`, light values).
- **Tint variables** (`tint/<token>/<pct>`, Primitives, four modes; which ones exist is declared in `quill.tokens.mjs` → `tints`, never in the sync) — the opacity modifiers code puts on tokens (`bg-destructive/10`, `ring-foreground/10`, `bg-muted/50`, the ToneBadge pigment tints) as alpha-carrying variables, derived per mode from the base variable by `syncTints()`. Every tinted paint in the file binds one of these: a paint-level opacity on a bound colour does not survive an instance nested in another component (the template pages proved it on 2026-09-19).

**Not managed here:** dark-mode elevation (Figma effect styles can't hold modes) — deferred to the component phase. Components, Code Connect, and patterns are later phases.

## Re-synced 2026-07-10

Re-run after the a11y token overhaul: created `color/line-control` (the solid
field-border primitive added after the last sync), updated 18 colors / 44
scalars / 47 semantic aliases / 14 text styles / 5 elevation styles in place.
`deprecated/border-field` and `semantic/input` now alias `line/control`. Zero new objects
besides the one genuinely new variable — idempotency verified.

## Built (verified 2026-07-02)

- `Quill Primitives` collection, modes **Light/Dark** — **67 variables**:
  18 color, 12 `space/*`, 8 `radius/*`, 5 `border-width/*`, 10 `text/*`, 4 `font/*`, 10 `shadow/*/*`.
- `Quill Semantic` collection, single mode — one `semantic/*` group of 39 aliases (the 31 contract roles + 8 status roles); the 10 names retired in 0.10.0 are parked as `deprecated/*`, hidden from publishing.
- 12 text styles (`Display/*`, `Heading/*`, `Body/*`, `Accent`, `Eyebrow`).
- 5 **mode-aware** effect styles (`Elevation/xs·sm·base·lg·pop`): each shadow's color is bound to a
  `shadow/*/*` variable, so the same style adapts Light↔Dark automatically (no separate dark set).
- `Foundations Specimen` frame (node `10:2`) — swatches, type, and elevation bound to the variables/styles; verified in both Light and Dark.
- **Idempotency verified:** re-running the full sync reports 0 created / all updated (no duplicates).

### Not representable in Figma (genuine platform limits — stay CSS-only)
- **Motion** (easing/duration/transform) — Figma has no motion variable type.
- **Fraunces optical size** (`opsz`): the Plugin API does not accept it. Weight, softness (`SOFT`) and the
  quirky letterforms (`WONK`) do carry over: every serif text style sets them from its `--fraunces-*` preset
  (`cut` in `sync-foundations.figma.js`). Without the optical size, a very large heading is about 2% wider in Figma.
- **Lining, even-width digits** (`font-variant-numeric`): `openTypeFeatures` is read-only to a plugin.
Both are marked `$type: other` / CSS-only in the DTCG and documented on the Storybook Tokens page.

## Theme modes: Figma mirrors four, code has five (decided 2026-09-11)

`tokens/quill.figma.json` is generated from `MODES` and now carries **five** modes on
all 42 themed tokens — Light, Dark, Classic Light, Classic Dark and **Intelligent**.
The Figma file can hold **four**: that is the Professional-plan ceiling on a variable
collection (see `components/README.md`, "Variable modes").

**Decision: accept the gap. Figma mirrors the four editorial themes; Intelligent is
code-only.** It was built from an approved Mission Control comp rather than designed
in the library, it exists for one internal app, and it has never depended on a Figma
mode. This is a deliberate line, not drift — do not "fix" it by adding a fifth.

The foundations sync (`sync-foundations.figma.js`) should therefore skip the
Intelligent mode rather than fail on it, and a parity checker must not report its
absence as drift.

Revisit only if a second app adopts Intelligent, or if Code Connect returns to the
roadmap — both need an Org plan, so they pay for the ceiling together. The
alternative that stays on the current plan is a second single-mode collection
(`Quill Intelligent`), at the cost of designers picking from two collections.

## Publish as a library (manual — required)

The Plugin API / MCP cannot publish a team library. In Figma, open the file → **Assets** panel → **Publish** (or the file menu → Publish library) → confirm. Later phases (components, patterns) consume the published library.

## Component sync — pull & push (bi-directional, code is the ultimate SOT)

Beyond the foundation sync above, individual components round-trip between Figma and
code. The philosophy: **bi-directional transport, one-way authority** — edits may
originate on either side, but when they disagree, code wins. Proven end-to-end
2026-08-12 on a Test card, a fixture built only for that round trip. The fixture
was retired on 2026-10-04 (CRA-267): it was never part of the design system, and
the daily parity run now checks every twin in `sync-state.json` → `components`,
so nothing needs a stand-in.

**A worked pair** (every entry in `components` reads the same way):

- Code: `src/components/ui/button.tsx`, story `Components / Button`
- Figma: `❖ Button` page, component set `359:267`, tracked through its default
  variant `76:4` (`Variant=default, Size=default`)

### Pull (a designer changed a component in Figma → land it in code) — ~2 min

1. Read the component node via `use_figma` (works on the Pro plan; load the
   `figma-use` skill first). Capture per property: the **bound variable name**
   (`boundVariables` + resolve IDs to names) and the raw value, plus text styles,
   effect style, characters, and child structure.
2. Diff against the code twin. Bound variables map 1:1 to classes
   (`semantic/card`→`bg-card`, `radius/xl`→`rounded-xl`, `space/8`→`p-8`,
   `Elevation/lg`→`shadow-lg`, `border-width/1`→`border`). Unbound values that
   match a token (12px→`gap-3`) translate too — bound is certain, unbound is inferred.
3. Apply **surgical edits** to the existing source file. Component INSTANCES in the
   Figma design (e.g. ❖ Button) map to the real code components (`<Button variant=…>`),
   never hand-rolled markup.
4. Verify in Storybook (HMR) against a Figma screenshot of the node.
5. Ship through the normal branch → PR → CI → merge flow.
6. For a pattern page, re-stamp its entry: `node scripts/figma-stamp.mjs --block <name>`. The
   re-stamp guard fails when a block's source changes without its page being synced.
7. Refresh the page's content baseline: run the **Figma parity** workflow with its `snapshot`
   input on (it runs `node scripts/figma-drift.mjs --snapshot-patterns` with the CI token,
   rewrites `figma/pattern-baseline.json` from REST for every mirrored frame, and opens a PR
   on `auto/figma-snapshot` that does not self-merge); the parity test then compares the
   baseline to what the block renders. The same command runs locally with `FIGMA_TOKEN=…`.

Out of scope by design (code-side judgment fills these in): behavior, responsive
rules, accessibility semantics, edge cases. Figma under-describes them; that's
expected, not a bug.

### Push (code changed → update the Figma twin) — ~1 min

1. Edit code first; verify in Storybook.
2. One `use_figma` script updates the **existing** node in place: `setBoundVariable`
   for radius/padding/gap/stroke-weight, `setBoundVariableForPaint` for fills/strokes,
   `setEffectStyleIdAsync` for elevation, font-load → `characters` for text. Update the
   component `description` binding map to match.
3. **Upsert, never recreate** — same rule as the foundation sync. Recreating breaks
   node identity and orphans instances. The push doubles as parity repair: re-assert
   bindings that Figma-side hand-editing dropped.

### Adopting existing twins into the daily check

The parity baseline started with one entry — the Test card fixture, retired on
2026-10-04 — so its daily green proved the pipeline, not the library. `figma/sync-state.json` now also lists
`candidates`: Figma twins built earlier that are not yet under the check — since
2026-09-18 every Wave B / Wave C twin plus ToneBadge and Switch (29). `declined`
lists the 13 primitives that get no twin, each with its reason, and
`scripts/figma-component-coverage.test.mjs` fails when a file in
`src/components/ui` has no status at all. Run the **Figma
parity** workflow by hand with the `adopt` input on, and it:

1. reads each candidate over the REST API (a variant set is tracked through its
   default variant — every property `default` or `off`);
2. translates the node's bindings to classes and matches them against the code
   file: the class string carrying most of them becomes `code.classes` (it must
   occur exactly once), the rest may sit in another string (cva keeps variant
   classes apart from the base), and a padding binding is accepted in the
   `px-N` form code usually writes; a component with no binding that maps to
   a class is adopted for Figma-side detection only, anchored on its first
   class string;
3. adopts the ones that agree into `components`, and lists the ones that do not
   in the run summary — that disagreement is real drift, settled by a human with
   `/figma-pull` or `/figma-push`, never adopted blind;
4. opens a PR on `auto/figma-adopt` that does **not** self-merge: read the
   summary, then merge.

A candidate may carry `alsoIn: [file, …]` when the twin inherits classes from a base
component (ToneBadge wraps Badge), or `detectionOnly: true` + `anchor: '<string
present once in the file>'` when the code is styled by CSS variables and has no
class strings to match (sonner's Toast). The matcher reads a class through its
variant prefix (`data-unchecked:bg-input` carries `bg-input`), through an axis
(`gap-x-2` satisfies `gap-2`), through a spacing variable the file defines
(`gap-(--card-spacing)` with `[--card-spacing:--spacing(4)]` is `gap-4` — the
unprefixed definition, not a `data-[size=sm]:` override), as the `pl-N` form of
a left padding, in a one-class cva variant value (`default: "bg-muted"` — when
that is all the twin derives, the entry anchors on the file's first real class
string; a directive such as `'use client'` never counts as one), and treats
`rounded-full` as `rounded-4xl` on a control.

Variables the REST response names only by id (the id map in `sync-state.json`
is partial — the variables endpoint is Enterprise-gated) are tracked by id: a
re-binding still reads as drift, it just cannot be auto-repaired until the
name is added to the map.

### Why there is no fully-automatic version

Headless (no-Figma-open) variable reads/writes need the Variables REST API, which is
Enterprise-only. On this plan the Plugin API via MCP requires a live session — so both
directions run on request ("pull it" / "push it") rather than on a schedule. Detection
of drift is still automated at the token level (Tier 1/2 in `scripts/DRIFT-AUDIT.md`);
component-level parity is the on-demand Tier 3 sweep (see `figma/components/README.md`,
"Sync audit").
