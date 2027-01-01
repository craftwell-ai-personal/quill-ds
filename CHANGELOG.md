# Changelog

All notable changes to the Quill Design System. Follows [semver](https://semver.org):
breaking token/API changes bump major, new features bump minor,
fixes bump patch.

**Release routine (every feature/fix PR):** bump `version` in `package.json`, add an
entry here, and run `npm run build:check && npm run build:registry && npm run build:llms`
(llms.txt and the check script both embed the version). **Never tag or
publish a release by hand.** After the PR merges, the release bot
(`.github/workflows/release.yml`) tags the commit and publishes the GitHub release
within a minute, and that release is what triggers `library-sync` into the apps; a
manual tag races the bot and can leave a tag with no release behind it. The homepage
footer reads `package.json` directly, so the displayed version updates with the bump.

## [1.33.2] — 2026-12-31

### Changed
- **The Paper file shows every component, block and template in Classic Light**, the theme Storybook opens in. All 131 pages and the Foundations page are redrawn. Token names are the same; 37 colour values changed.
- **One setting picks the theme for both**: `SHOWCASE_MODE` in `src/tokens/themes.mjs`. Changing it marks every Paper page as out of date, and the next sync redraws them.

Design file and Storybook only. Nothing an app installs has changed, and apps still get Dawn by default. Figma's pages are still in Dawn.

## [1.33.1] — 2026-12-31

### Changed
- **Storybook shows components in Classic Light when it opens.** The sidebar, toolbar and docs pages stay in Dawn, and the theme menu in the toolbar still switches a component to any of the five themes.

### Fixed
- **The Theme Selector page in Storybook no longer freezes the browser tab.** It froze in every theme but Dawn, and sometimes in Dawn. Two property descriptions mentioned the `html` tag unquoted, and the page tried to draw it.

Storybook only, apart from those two comments in `theme-selector`. Apps still get Dawn by default, and the story tests still run in Dawn.

## [1.33.0] — 2026-12-31

### Added
- **Figma is a kept mirror again, beside Paper.** The Figma library was retired in 1.26.0. It is back, brought in step with the code: all 194 variables match in four themes, and 54 block and template pages were compared with Storybook and corrected. A visual change is now finished when the code, Figma and Paper all show it (see AGENTS.md, "Design files: Figma and Paper").
- **Four see-through colours are named in the guidance**, each already used by a component: `destructive/30` (a failed attachment's outline), `input/10` and `input/15` (the empty part of a track), `foreground/75` (a tab that is not selected).
- The Figma export also carries sizes, opacity and layers.

### Fixed
- **The Paper check works with Paper's latest update**, which changed how it reports styles, borders and empty boxes. Without this, every drawing would be reported as wrong.
- **Paper cuts long text where the browser does.** Item's description stops after two lines with "…", as in the code; it used to run on.
- **Open menus are measured the same way every time.** The empty room Storybook leaves under an open menu was sometimes counted and sometimes not, which reported Dropdown Menu as changed when it was not.

Design files, checks and guidance only. No component and no theme value changed.

## [1.32.1] — 2026-12-29

### Changed
- **The Prompt Composer page opens with the whole toolbar**: the + menu, model, mode and Send, all working. It used to open with a plain box, so the switchers were easy to miss.
- **A new example with models from two AI providers** in one menu. The mode button follows the model: one provider has Effort, the other Thinking, and a model with no modes shows no button.
- **AI Chat's main example** now has the + menu and the mode button beside the model.

### Fixed
- **The Prompt Composer page no longer jumps to the bottom when it opens.** One example took the cursor as the page loaded, so people landed past all the others.
- **Examples on that page are as tall as what is in them.** Each one used to take a whole screen, mostly empty, so the page is now less than half as long.

Examples and Paper drawings only. No component changed.

## [1.32.0] — 2026-12-29

### Added
- **Prompt Composer: a + menu.** Pass `onAddFiles` and `onAddLink`, and a + button in the bottom left corner offers File, Image and Link. Links are checked first: only http and https addresses reach your app. Dropped files arrive in `onAddFiles` too.
- **Prompt Composer: model and mode.** Pass `models` and two buttons appear beside Send. Each model carries its own modes ("Effort", "Thinking"), so people only see what that model accepts, and `onModelChange` always hands back a pair that works together. Both stay usable while the AI is answering.
- **Prompt Composer: images, links and upload states.** An attachment can now be a file, an image with a thumbnail, or a link, and can be uploading, processing or failed. Send waits until uploads finish.
- **Model Picker:** `ModelModePicker` and `modeFor` for a model's modes, `validChoice` to check a saved model and mode against today's list, `group` for lists from several providers, and `disabled`.
- **Attachment**, shadcn's part for a file, image or link someone has added, with a guide and stories. Its failure text is full-strength red here; the stock 80% was too faint to read at that size.
- **AI Home, AI Chat and AI Side Panel** take `composer`, which passes all of the above to their message box.

### Changed
- Model Picker's menu closes once a model is chosen. It used to stay open.
- A disabled composer fades as one box. Its buttons used to fade a second time on their own.
- In a composer narrower than 448px with a model button, tool chips such as "Web search" move to a row above, so + and Send keep their corners.

### Removed
- **Prompt Composer's mode tabs** (Ask, Agent): the `modes`, `showModes`, `mode` and `onModeChange` props and the `ComposerMode` type. No installed app used them. To switch between modes of your own, put Quill's Tabs above the composer.

### Fixed
- **Paper sync works with Paper 0.5.18**, which renamed a command and changed what its ids look like. A sync that breaks off halfway is now finished by the next one, with no stray page left behind.
- **Paper drawings follow the order people see.** Command and Command Palette were drawn with the search icon after the text; it is back in front of it, as in the code.

## [1.31.14] — 2026-11-30

### Changed
- chore(deps): bump the storybook group across 1 directory with 7 updates
- chore(deps): bump @types/react from 19.3.0 to 19.3.3 in the react group

## [1.31.13] — 2026-11-24

### Changed
- chore(deps): bump the storybook group with 7 updates

## [1.31.12] — 2026-11-16

### Changed
- chore(deps): bump the next group across 1 directory with 2 updates
- chore(deps): bump the storybook group with 7 updates

## [1.31.11] — 2026-11-13

### Changed
- chore(deps): bump hono from 4.13.13 to 4.13.18
- chore(deps): bump @hono/node-server from 2.1.5 to 2.1.8

## [1.31.10] — 2026-11-09

### Changed
- chore(deps): bump the storybook group across 1 directory with 7 updates
- chore(deps): bump the next group with 2 updates

## [1.31.9] — 2026-11-02

### Changed
- chore(deps): bump the next group with 2 updates

## [1.31.8] — 2026-11-01

### Changed
- chore(deps): bump systeminformation from 5.33.0 to 5.33.19
- chore(deps): bump ip-address from 10.7.2 to 10.7.5
- chore(deps): bump @hono/node-server from 2.1.0 to 2.1.5
- chore(deps): bump body-parser from 2.3.0 to 2.4.0
- chore(deps): bump undici from 7.30.0 to 7.30.1

## [1.31.7] — 2026-10-31

### Changed
- chore(deps): bump the storybook group across 1 directory with 7 updates
- chore(deps): bump fast-uri from 3.1.8 to 3.1.9

## [1.31.6] — 2026-10-21

### Changed
- chore(deps): bump @modelcontextprotocol/server from 2.2.0 to 2.3.1

## [1.31.5] — 2026-10-21

### Changed
- chore(deps): bump vite from 8.3.2 to 8.3.4

## [1.31.4] — 2026-10-20

### Changed
- chore(deps): bump hono from 4.13.7 to 4.13.13

## [1.31.3] — 2026-10-20

### Changed
- chore(paper): redraw AI Feedback and the marketing page after 1.31.0's leading moves

## [1.31.2] — 2026-10-20

### Changed
- chore(deps): bump pixelmatch from 7.2.0 to 8.0.0

## [1.31.1] — 2026-10-20

### Changed
- chore(deps): bump brace-expansion to 5.0.12 and 1.1.21 (security)

## [1.31.0] — 2026-10-19

### Added
- **Motion, opacity and layers are named utilities, and every value reads a Quill token.** Until now no class or block used Quill's motion variables: every transition ran on Tailwind's 150ms default and its raw curve.
  - **Durations:** `duration-instant` 100ms · `duration-quick` 150ms · `duration-fast` 200ms · `duration-normal` 300ms · `duration-slow` 500ms. Each compiles to `var(--duration-*)`, a new alias of `--dur-*`. `--dur-fast`, `--dur` and `--dur-slow` keep working, and `--dur-instant` and `--dur-quick` are new: they are what the code already ran on, so no timing changes. A bare `transition-*` now reads `--duration-quick` and `--ease-out`, the same 150ms and the same curve as before.
  - **Curves:** `ease-out` (the house curve) and `ease-soft`, both reading Quill's variables.
  - **Opacity:** `opacity-disabled` 50% · `opacity-muted` 80%.
  - **Layers:** `z-base` 0 · `z-above` 1 · `z-raised` 10 · `z-dropdown` 20 · `z-overlay` 50. The values are the ones the stock parts use, so nothing changes what covers what; every popup, menu, dialog, sheet and tooltip shares `overlay` and stacks in the order it opened.
  - **The stock parts read them with no edit.** A stock name whose value equals a Quill step points at it: `opacity-50` → `var(--opacity-disabled)`, `z-50` → `var(--z-index-overlay)`, `duration-100` → `var(--duration-instant)`, `leading-normal` → `var(--leading-ui)`, `tracking-widest` → `var(--tracking-label)`, `ease-in-out` → `var(--ease-out)`. A test holds every redirect to an exactly equal value.
  - The leading and tracking roles now compile to their variables (`leading-reading` → `var(--leading-reading)`), not the bare number.
- **`quill-check` rule 9.** A number, a bracket or one of Tailwind's own steps is a finding, with the Quill name as the fix:
  - `duration-200 → duration-fast (the same 200ms)` and `ease-in-out → ease-out (the same curve)`.
  - `leading-relaxed → leading-reading (1.7), the nearest Quill step`.
  - `opacity-50 → opacity-disabled` and `z-50 → z-overlay`.
  - Switches pass: `duration-0`, `ease-linear`, `opacity-0` / `opacity-100` and `z-auto`, plus the type resets `leading-none` and `tracking-normal`.

### Changed
- **Quill's own blocks use Quill's leading steps.** 9 `leading-relaxed` (1.625) moved to `leading-reading` (1.7), so body copy gains about 1px per line. Of the 3 `leading-snug` (1.375), the activity feed's rows moved to `leading-ui` (1.5), and the two pull quotes (the testimonial and the login split panel) to `leading-heading` (1.2), the step for display type.
- **The prompt composer's disabled state is `opacity-disabled` (50%),** like every other disabled control; it was 60%.
- The composer's z-indexes, the activity feed's avatar and the login split panel's attribution line moved to the named steps at the same values; nothing changes on screen. The Do/Don't stories' copies of the blocks moved with them.
- The agent rules carry motion, opacity and layers as one line each; what each is for is in llms.txt, Effects.

## [1.30.0] — 2026-10-19

### Added
- **An icon scale, the same as Mantis's.** Nine steps, named for their size: `icon-3xs` 8 · `icon-2xs` 10 · `icon-xs` 12 · `icon-sm` 14 · `icon-md` 16 · `icon-lg` 18 · `icon-xl` 20 · `icon-2xl` 24 · `icon-3xl` 28. An icon takes one as a class, `<Icon name="info" className="size-icon-lg" />`, which compiles to `var(--size-icon-lg)`; with no class it stays `1em` and follows the text beside it. The values live in `tokens.size.icon`, and each step's job in `src/usage/sizes.mjs`.
- **`<AiMark size="icon-md" />`.** The AI mark takes the step as a prop, because it picks its drawing from its size (one star at `icon-md` and under, two above). Its default is `icon-lg` (18px, as before). A number still works.
- **`quill-check` rule 8, icon sizes.** A typed size on an icon (`size={18}`) or a spacing class (`size-4`) is a finding, with the icon step as the fix (`→ className="size-icon-lg"`). An icon sized inside a part that sizes its icons (a Button, a menu item, a select, a tab, an Alert, a Badge…) is a finding too: `→ no size: Button sets the size of the icons inside it`. The parts are read from the stock primitives' own rules, and a test re-derives the list. An icon step used as padding (`p-icon-md`) is an off-scale finding.

### Changed
- **Quill's own icons are on the scale.** Of the 79 icon sizes typed as numbers, 43 sat inside a part that sets the size anyway (23 of them never showed), so they are gone; nothing changes on screen. Of the 36 that decide a size, 27 were already on a step and 9 move by 2px or less: four 13px icons to 12, four AI marks in card and message headers 15 → 16, the feature-section icons 22 → 24. The AI mark in the composer's command list keeps its 16px but now draws its one-star cut (it was typed 18, so it drew two stars, shrunk to 16). Seven icons sized with spacing classes moved to the icon classes; the composer's mic keeps its larger 20px glyph as `size-icon-xl`, with a written exception. The Do/Don't stories' copies of the blocks moved with them.
- The Icon guide's sizing rule now teaches the icon scale (`size-from-the-icon-scale`, replacing `size-with-the-prop`), and a new rule, `no-size-inside-a-part`, says to leave an icon's size to the part it sits in.

### Not changed
- `<Icon size={16}>` still works, so apps that pass numbers keep rendering; `quill-check` flags them in each app's own check. Removing number support would be a breaking change, kept for a later major version.

## [1.29.1] — 2026-10-19

### Changed
- chore(deps): bump the storybook group across 1 directory with 7 updates
- chore(deps): bump the react group across 1 directory with 2 updates
- chore(deps): bump the next group with 2 updates

## [1.29.0] — 2026-10-17

### Added
- **A Quill size scale: widths and heights, named for their job**, like the colour roles. Drawn from all 89 widths and heights Quill's shipped code used, and approved as a proposal first.
  - **13 widths** (`w-`, `max-w-`, `min-w-`, `basis-`): `chip` 160 · `menu` 192 · `chip-lg` 224 · `rail` 240 · `panel` 288 · `card-sm` 320 · `card` 384 · `card-lg` 448 · `card-xl` 560 · `measure` 672 · `thread` 768 · `page` 880 · `page-wide` 1400.
  - **7 heights** (`h-`, `min-h-`, `max-h-`, `size-`): `touch` 44 · `bar` 56 · `area-sm` 128 · `area` 224 · `frame-sm` 480 · `frame` 560 · `frame-lg` 640.
  - Each compiles to its variable (`w-card` → `width: var(--size-card)`); the values live in `tokens.size`, and each step's job in `src/usage/sizes.mjs`, rendered into DESIGN.md, llms.txt and the agent rules.
  - **Spacing step `4.5` (18px)**: the AI mark's size in buttons, menus and mode tabs.
- **`quill-check` enforces widths and heights.** What 1.28.0 listed as size gaps are now findings, with the nearest step as the fix: a Tailwind step (`w-64` → `w-rail` or `w-panel`), Tailwind's own width scale (`max-w-md` → `max-w-card-lg`, the same 448px), a bracket length (`w-[317px]`), a size typed into an inline style or a stylesheet (`width: 317` → `var(--size-card-sm)`). A height step used as padding (`p-frame`) or as a width (`w-frame`) is a finding too.

### Changed
- **Quill's own code is on the size scale.** 44 of the 89 values were already a step; 30 move by 24px or less (the five 380px sign-in cards to 384, the 440px forms to 448); 12 move more, the largest being the checkout page (820 → 880). The sign-in-with buttons (`login-oauth`) line their logos up with a shared grid instead of a 140px minimum label width. Paper redrawn.
- The agent rules file lists the spacing and size steps in a compact form, so it stays under its size cap; llms.txt and DESIGN.md keep each size's job in full.

## [1.28.0] — 2026-10-16

### Changed
- **The inspector shows Quill tokens.** Every spacing, radius, type and border-width utility now compiles to a Quill variable instead of Tailwind's own math or a raw number: `p-4` → `padding: var(--space-4)` (was `calc(var(--spacing) * 4)`), `rounded-md` → `var(--radius-md)` (was `0.375rem`), `text-sm` → `var(--text-sm)` with `var(--text-sm--line-height)`, `border-2` → `var(--border-width-2)`. Bare `border`, `ring` and `outline` read `--border-width-1`; ring and outline widths and offsets read the border-width tokens. The radius and type values now live in `:root` as Quill variables, with `@theme inline` pointing each utility at them, through both install routes (the theme file and the CLI). No computed value changes: every class the repo uses, plus each scale's steps (1,597 classes), was rendered in Chromium before and after, through the theme file, the CLI-merged stylesheet and the site's stylesheet, in all five themes — 0 of 34.3 million computed values differ.
- The theme's own rules use the tokens too (the AI edge and line, the forced-colours focus outline, the avatar-count nudge), so a stylesheet the CLI merged Quill into holds no hand-typed sizes.

### Added
- **Spacing step `3.5` (14px, `--space-3_5`).** The AI kit's inset: message, popover, panel and composer padding already sat on it 19 times. Pushed to Paper as `--spacing-3_5`.
- **`quill-check` enforces the size scales** (rules 6 and 7):
  - a Tailwind step outside Quill's spacing, border-width or type scale (`p-13`, `p-3.25`, `border-5`, `text-6xl`) or a bare `rounded` is a finding, with the steps either side and their sizes (`p-13` → `p-12 (48px) or p-16 (64px)`);
  - a bracket length on a spacing or border-width utility (`p-[13px]`, `gap-[22px]`, `border-[3px]`) is a finding with the nearest step, or the exact one when the bracket is a step;
  - a number typed into `style={{ … }}` (`padding: 13`, `borderRadius: 7`) and a hand-typed length in an app `.css` file (`padding: 13px`) get the Quill variable (`var(--space-3)`). `@apply` classes go through the class rules. The theme file, custom-property definitions and `@theme` blocks are skipped, so a CLI-merged stylesheet scans clean. An allow above a selector covers its block.
  - Widths and heights have no Quill scale yet: a value outside the spacing steps (`w-64`, `max-w-md`, `w-[317px]`) is a **size gap**, listed with file and line but never failing the check, so a size scale can be drawn from real use.
  - Fixed along the way: the check never read `p-`, `w-`, `h-` and the other spacing and size prefixes at all, so an off-scale `w-64` or `p-13` reached no rule.

### Fixed
- **Quill's radii could lose to shadcn's, silently.** `shadcn init` writes its own radius lines (`--radius-md: calc(var(--radius) * 0.8)`) and `--radius: 0.625rem`. The CLI install replaces them, but a theme FILE imported where the docs said, below the `@custom-variant dark` line, sits above them, and the last definition wins: in a fresh Next app, `rounded-sm/md/lg/xl/2xl` rendered 6/8/10/14/18px instead of Quill's 4/6/8/16/24 (measured in Chromium, and confirmed with a real `next build`). The docs now say to import the theme as the **last line** of the stylesheet, which wins for the radii and the dark variant alike (proven the same two ways), and a new `quill-check` rule, `radius-override`, names each overriding line with what it renders against Quill's value and the fix. The dark-variant fix text says "last line" too.
- **Quill's own code is on the scales** (the check runs clean on it): Activity Feed's timeline line `left-[15px]` → `left-4`; AI Chat's follow-ups `pl-[2.375rem]` → `pl-10`; Agent Steps' detail `ml-[1.875rem]` → `ml-8`; Error 404's figure `text-6xl` (Tailwind's 60px) → `text-4xl` (64px); the composer's drop hint `border-[1.5px]` → `border` (Chrome already drew it at 1px); the marketing page and the homepage use `py-12` on phones (was the off-scale `py-14`), and the docs say so. Conversation History's rows take the nearest steps (`px-2.5 py-1 mr-1`, was `px-[9px] py-[5px] mr-[3px]`): titles sit 1px further in and the ⋯ button 1px further from the edge, and the rows stay 32px tall (their `min-h-8` holds them). Paper redrawn.

## [1.27.1] — 2026-10-13

### Changed
- chore(deps): bump the next group with 2 updates

## [1.27.0] — 2026-10-12

### Added
- **Usage guides for the three example pages** (`example-app-page`, `example-auth-page`, `example-marketing-page`). Every registry piece now has a guide: when to pick each page, how to tell the three apart (and from `dashboard`, `list-detail`, `tabs-page`, `ai-home`, `error-404`, `login`, `login-minimal` and `signup`), do/don't rules with ids, accessibility notes and the tokens each page leans on. The accessibility notes were measured on the pages in Storybook (landmarks, headings and tab order at desktop and phone width), not written from memory. They are published like the other 127 at `/usage/<name>.md` and `.json`, listed in `/usage/index.json`, linked from `llms.txt`, shipped as reference files in the agent-rules skill, and shown in each example's Storybook docs.
- **MCP `get_component`** answers an example page with its guide followed by its composition order.
- The registry entries' install docs are unchanged: they still open with the composition line (`Composition, top to bottom: …`).

## [1.26.1] — 2026-10-11

### Fixed
- **AI edge is 1px, not 1.5px** (`ai-edge`, `ai-edge-working`). Chrome and Firefox drew the 1.5px border at 1px, so the selected composer tab's curved feet (drawn at 1.5px) looked thicker than the lines they join and stepped off them. The feet are now 1px, centred on the tab's side and the box's top edge, and the tab row overlaps the box by 1px. Carried over from #302, which has not merged.
- **Carousel · Vertical story:** the cards now fill the 256px slide, so the Next button sits the same 20px below the card as the Previous button sits above it. Before, each card was only as tall as its number, leaving a large empty gap above the bottom button. Story-only change; the shipped carousel is unchanged.
- **Carousel stories:** each card now sits in 4px of padding (`p-1`, as shadcn's own carousel examples do). The track crops at the slide edge, which cut off the card's 1px outer ring along its straight edges and left only the curved corners showing as dark crescents.
- **Citations:** the source chip now keeps 6px clear on both sides (`mx-1.5`, was `ml-0.5`), so its 3px focus ring never touches the words around it.
- **AI Thinking:** the "Thought for …" toggle has 4px either side (`-mx-1 px-1`), so its focus ring no longer touches the chevron or the last letter; the chevron stays in line with the steps below.
- **Approval card:** each detail row reads as a line, one space after the colon ("To: growth@example.com"), not as two aligned columns.
- **Login with OAuth:** the Apple logo's drawing area is cropped to the glyph, so it is as tall as the Google and GitHub logos (16px, was 12px); each label is at least as wide as the longest, so the three logos line up in one column.
- **Wizard:** only steps followed by a connector stretch, so the stepper spans the whole header instead of stopping short.
- **Collapsible story:** the "(3)" count uses lining figures, so the 3 sits level with its brackets (Raleway's default old-style 3 dips below them).
- **AI Home · Agent Tab story:** the page with the Agent tab chosen, so the design file shows both modes (it showed only Ask).
- **AI Chat story (Agent pieces in one thread):** the page scrolls to the end after the feedback form opens, as an app does for a new turn, so the form is no longer hidden under the pinned composer.
- **Paper sync, from review comments in Paper:**
  - Recharts draws its lines and bars in with a script that the CSS freeze misses; the sync now waits it out, so a line chart no longer stops short of its last point.
  - A margin on a chip sitting in a line of text (a citation) is kept, as padding around it.
  - A margin across a box's main direction (the combobox search field's `m-1` inside its panel) is kept, as a padded wrapper, instead of dropped.
  - A masked shape (the prompt composer's tab-base curves) is drawn from a photo of itself; Paper has no mask, so it showed as a solid square.
  - Quill's gradient edge (`ai-edge`, a fill clipped to the padding box over a gradient) is drawn as a gradient frame around a fill frame; it used to vanish.
  - A one-cell grid centres its item top to bottom too (`grid place-items-center`: checkmarks, sparks, initials in their circles).
  - Gradient text (AI Thinking's shimmer) keeps its gradient on the text layer, where Paper clips it to the letters; it was a solid block.
  - An icon turned to show state (an open disclosure's chevron) keeps its turn.
  - A highlight that wraps across lines, or a chip inside a paragraph that wraps, is traced line by line, each run and chip where the browser put it.
  - A space between two inline elements (a button and the sentence after it) is kept as a gap.
  - A grid cell spanning rows (an alert dialog's icon beside its title and text) is pinned in place instead of pushing the next row down.
  - Masked shapes are photographed on their own at 4x with a see-through background.
  - The composer's tab-base curve (a ring cut by a mask) is drawn as vector paths with its real colours instead of a photo, so it stays sharp at any zoom and meets the tab's edge. Its fill bleeds 1px into the tab and the box, so the box edge's last half-covered pixel row no longer shows under it as a hairline; the right foot is pinned to the tab's right side.
  - Focus a story's play leaves behind is let go before the capture (and given back if letting go changed more than styling), so focus-lit looks, such as the composer's bright AI edge, are drawn at rest as Storybook shows them.
  - A positioned `::before`/`::after` is placed from inside its parent's border, as the browser places it; the strip under the selected tab sat 1px up and left, hiding the foot of the tab's side.
  - A gradient edge's fill frame always reaches the bottom, as a padding box does; a 0.4px band of edge showed across the selected tab's base.
  - Balanced text (`text-wrap: balance`) keeps the width the browser's lines took, so it breaks at the same words (Feature Section's headline wrapped differently).
  - Keyboard focus rings left by a story's play are not drawn: in Storybook the story frame is not focused, so they do not show there.
  - Overlapping layers are ordered by z-index, so the composer's selected tab covers the box edge under it (the faint line across the tab) and its base curve sits over the neighbouring tab.
- **Paper sync:** a rotated layer that is positioned absolutely is now placed correctly. Paper turns such a layer about its top-left corner (and ignores `transform-origin` there), while the browser turns it about its centre, so the Carousel's vertical buttons were drawn 28px left of centre and the Tooltip arrows a few pixels off. The converter now moves the layer to compensate. Carousel and Tooltip redrawn.

## [1.26.0] — 2026-10-11

Figma is retired. Paper is Quill's design file, drawn from the code one way (code → Paper); nothing connects to, reads from or updates Figma any more.

### Removed
- The Figma tooling: the `/figma-push` and `/figma-pull` skills, the `figma-parity` daily bot, the `figma/` folder (sync state, baselines, plugin scripts), the Figma scripts and their eight checks in `test:tokens` (re-stamp guard, pattern parity and coverage, component coverage, names, text styles, AI edge, drift), the Figma type audit, `npm run figma:visual`, and the `/ftc` (Figma-to-code) command.
- The Figma token export: `npm run build:tokens` no longer writes `tokens/quill.figma.json`, and the theme list drops its Figma mode names. The tint list keeps its opacities and drops the Figma-only `text` flag.

### Changed
- Paper's tooling owns what it shared with Figma: the content hashes (`scripts/lib/source-hash.mjs`, byte-identical, so the Paper record stays in step) and the picture comparison (`scripts/paper/png-diff.mjs`).
- Rules and docs: AGENTS.md says Figma is retired and must not be reconnected; README, DESIGN.md, the drift-audit notes, the Paper README and the Storybook Tokens and Typography pages no longer mention a Figma sync. The Tokens page drops its Figma-name column.
- Sample copy in the hero and feature-section blocks says "code and design files alike" instead of naming Figma; the footer's "Figma kit" link is "Design kit".
- `npm run test-storybook:theme` writes its reports to `.theme-qa/`.

### Kept
- Guards the Figma checks carried that still matter: every role colour reads a declared variable, and every tint is cut from a real colour (both in `build-tokens.test.mjs`).

## [1.25.2] — 2026-10-11

### Fixed
- Storybook (site only): a tab opened before a deploy no longer stops at "Failed to fetch dynamically imported module". Each deploy renames Storybook's story files; when one fails to load, Vite raises `vite:preloadError`, and the preview now reloads to the current deploy (at most once a minute, so a genuinely broken file still shows its error). Vercel Skew Protection was already on for the project, but it cannot cover Storybook's static files, and pinning them by cookie would keep a reload on the old deploy. Nothing ships to apps.

## [1.25.1] — 2026-10-11

### Fixed
- Avatar group: the +N count is centred in its circle. Its old-style digits sat low and the + floated above the 4; the count now uses lining digits, and 2px of top padding offsets the room its line box keeps above cap height, measured on-centre at all three sizes. Theme rule, so apps get it with the stock avatar component.

## [1.25.0] — 2026-10-11

Three design calls from the 1.24.0 sweep, chosen by Ryan from side-by-side pictures.

### Changed
- Numbers that are data sit on the line at one width. Raleway's default old-style digits bounced and their columns did not align, so the theme sets lining, equal-width digits in calendars, tables, one-time-code fields, charts and progress values, and wherever `tabular-nums` is used (now added to the prices in pricing, order summary and checkout, and the profile card's stats). Running text keeps old-style digits. Figma's plugin API cannot set number style, so the Figma pages keep the default digits; Paper shows the change.
- Page titles in Dashboard, Page header and 404 are Fraunces (the text cut, regular weight), like Quill's other headings. They had been Raleway with the display letter-spacing tuned for Fraunces, which crowded the letters.
- The tinted Indigo tone badge washes at 30% (was 20%), so it reads as a cool colour beside Neutral and Muted instead of matching them. Text contrast measured in all five themes: 4.61–6.53 : 1. The Figma variable is renamed in place to `tint/indigo/30`, so bound instances follow.

## [1.24.0] — 2026-10-11

A visual-defect sweep of every Storybook story (714, in Dawn): each one captured and measured, then read by eye.

### Added
- `UsageMeter` takes `unitOne`, the word for exactly one ("credit"); it defaults to `unit` without its final "s", so one left reads "1 credit left", not "1 credits left".

### Fixed
- Keyboard focus showed the browser's own ring, not Quill's, on: the prompt composer's mode tabs (now an inset ring, so it never lays a bar over the box edge the tab joins), its attachment Remove and tool Turn off buttons, highlighted text that opens an AI popover, and links and buttons in the footer, navbar, dashboard, kanban, list-detail, search-results and signup blocks.
- Conversation history: a row's focus ring wraps the whole row, ⋯ included, instead of stopping at the title.
- Agent steps: the header lines up with the rows (the mark over the dots, the count over the times); it sat 4px outside both.
- Prompt composer: in the / menu, a command without the AI mark keeps its label on the same edge as one with it.
- AI side panel: the header keeps one height with or without History and Close (it lost 8px without them).
- Sidebar navigation (and the app page example): the sidebar sits inside the shell, not fixed to the window, so it ends where the page does and keeps the page margin; the two header rules now meet.
- Mail shell: the toolbar divider is centred on the icons, and Send matches the height of the reply field.
- Separator: a vertical separator with a set height is centred in its row instead of sitting at the top (sidebar navigation, mail shell, the separator stories).
- Notifications: a read row keeps the unread dot's space, so every time sits in one column.
- Checkout: the order summary is a default-size card like Payment, so the two titles share a top edge and size.
- Profile card: one divider above the footer, not two.
- Badge on card and team section: no doubled top padding over the content.
- Login (minimal, OAuth, split panel): small `h1` headings use the Fraunces text cut; the display cut crushed the word spaces at 18–20px.
- Headings and short copy no longer leave one word on the last line (hero, feature section, testimonial, newsletter, footer, 404, chat bubbles).
- Copy: the stats band counts five themes; the Engagements chart says engagements, not sales.
- Figma twins follow: Analytics charts and Stats band copy, the Checkout order summary at default size, Mail inbox Send at default size, Profile card without the doubled divider, Team section without the extra top padding, and Notifications times in one column (the copy now fills the row, as in code). All 26 changed blocks re-stamped; the pattern content baseline re-read from the file. Paper redrawn for every changed piece.

### Changed (Storybook only)
- Do/Don't frames: the coloured cap follows the frame's corner instead of mitring into the side border; captions show `code` as code, not as literal backticks.
- Tooltip, hover card and popover Do/Don't: the open overlay stays inside its frame.
- Resizable: every story renders at its set height (the panel library's inline height had overridden it, leaving Vertical empty).
- Select With value shows "Calligraphy", not the raw value "calligraphy".
- Icon › Core set breaks long names after an underscore, not mid-word.
- Chart Do/Don't: three y-axis ticks that always fit (it skipped 45).
- Story helper buttons ("Stop", "Remove", "Leave", "Finish the running step"…) are Quill buttons, not unstyled browser buttons.
- Tabs and activity feed stories lose the doubled top padding; the wizard Do/Don't stepper fits its card; accordion copy describes Quill (Raleway, not Inter; no product name).

## [1.23.4] — 2026-10-10

### Changed
- fix(paper): an ::after under positioned children is drawn under them (calendar range ends)
- fix(paper): draw and check every story on a fixed date; accept combobox's new measure

## [1.23.3] — 2026-10-10

### Changed
- chore(paper): daily sync

## [1.23.2] — 2026-10-10

### Changed
- fix(paper): delete numbered exports too; Paper puts the counter after the scale

## [1.23.1] — 2026-10-10

### Changed
- **Slider and progress tracks are light again.** The empty part of a slider, a progress bar and the onboarding block's progress bar was the control line colour (`bg-input`) since July, which made the bar heavy and brought the filled part within 3.8:1 of the empty part. It is now the muted fill with 10% of the line colour mixed in (`bg-[color-mix(in_oklab,var(--input)_10%,var(--muted))]`): the filled part stands out at 10:1 again. The empty part sits at about 1.3:1 against the page, a deliberate choice: what a person reads is how much is filled. Apps get it through `onboarding` (re-add the block); the stock slider and progress bar in apps already had a light track. The Figma twins bind `semantic/muted`, a shade lighter than code, as the usage meter's track does.

## [1.23.0] — 2026-10-09

### Added
- **The source of every stock piece with a guide is published as data.** Quill restyles 54 stock pieces (button, input, dialog, card, breadcrumb, sidebar…) without shipping their files, so a tool that reads Quill had their rules but not their anatomy. `/code/<name>.json` is `{ name, files: [{ path, content }] }`, holding the site's copy from `src/components/ui`, and each entry in `/usage/index.json` gains `"code": true` when that file exists. Nothing an app installs changes: apps still get these pieces from shadcn. The site's copies are not byte-for-byte what `npx shadcn add` writes today: they use Quill's `Icon` (Material Symbols) where shadcn uses the app's icon library, carry a doc comment, set the heading font on six titles (card, dialog, alert dialog, sheet, drawer, empty) and, in a few menus, add a focus ring and accessibility fixes; `drawer` is still the earlier vaul-based version.
- **The icons Quill ships are published as drawings.** `/icons/index.json` lists the 98 icons the `icon` item carries, with their shared viewBox and what `Icon` renders with (Material Symbols Outlined, weight 400, fill 0, grade 0, `1em`, `currentColor`), and `/icons/<name>.svg` is each one. Generated by `build:icons` from the same map as the component.
- **Each guide has a fingerprint.** Every entry in `/usage/index.json` gains `hash`, the SHA-256 of that guide's JSON, so a tool can tell when one guide changed.
- **Look-alike pieces name each other.** `empty` and `empty-state`, and `command` and `command-palette`, now list each other under alternatives with when to pick which.

### Fixed
- **`quill-check` no longer passes without checking when run through a symlink.** It compared its own path with the path it was started by as plain text; through a symlinked folder (macOS temp folders are one) they differ, so it printed nothing and exited 0. It now compares real paths. Every build and bot script had the same check and now shares one helper (`scripts/lib/is-main.mjs`), which also covers folder names with spaces.

## [1.22.5] — 2026-10-09

### Changed
- fix(paper): the daily job force-stops a stuck step, says so, and runs at normal priority

## [1.22.4] — 2026-10-08

### Changed
- chore(paper): daily sync

## [1.22.3] — 2026-10-07

### Changed
- fix(paper): the daily job generates icons before building Storybook

## [1.22.2] — 2026-10-07

### Fixed
- **Keyboard focus is visible in Windows High Contrast.** In that mode the browser removes every box-shadow, and the stock fields, dropdowns, buttons, checkboxes and switches draw their focus ring as one while their own `outline-none` removes the outline. A focused control looked the same as an unfocused one, apart from a 1px border changing shade. The theme now carries one rule that applies only in that mode (`@media (forced-colors: active)`): every element with keyboard focus gets a 2px outline in the system's highlight colour, 2px off the control. Nothing changes outside that mode: the 3px accent ring is what it was. The rule is written outside Tailwind's layers, which is what lets it win over `outline-none` without `!important`. An app's own plain CSS rule outside any layer overrides it; a Tailwind utility (including a `forced-colors:` variant) does not, because utilities sit in a lower layer. Apps get it by updating the theme: `npx shadcn@latest add @quill/quill --overwrite`. Installing through the CLI replaces an app's own identical `:focus-visible` rule in that media query with Quill's, as the CLI does for any rule it merges.
- **An outline that would be cut off is drawn inside instead.** An element that fills a parent which clips (the suggestion scroll area in `ai-popover`, a message row in `mail-shell`) now carries `data-focus-inset`, and in the same mode the theme draws its outline 2px inside it. Put the attribute on a focusable element of your own that sits flush inside an `overflow-hidden` or scrolling parent. Re-add `ai-popover` as well as the theme (`npx shadcn@latest add @quill/ai-popover --overwrite`) to keep its scroll area's inset ring in this mode; with the new theme and the old component, that ring is cut off.
- **A story measures it.** Foundations / Forced Colours puts the stock controls in a form; the test run turns the mode on in the browser, tabs to each one and fails if any has no outline, and checks that nothing changes with the mode off.

## [1.22.1] — 2026-10-07

### Changed
- test(paper): neutral sample name in the converter test
- docs(paper): name the rehearsal-only notification switch
- fix(paper): drop a story whose end state differs between builds; clearer folder refusal
- docs(paper): record, baseline and README after the review round
- fix(paper): daily job fails loudly, proves its folder, and reads status safely
- fix(paper): only touch pages and artboards the sync owns; reconcile the record offline
- fix(paper): draw a story's end state, panel shells, and four layout rules
- feat(paper): accepted picture baseline for 124 pieces
- docs(paper): README for the Paper mirror and a Paper section in AGENTS.md
- feat(paper): record of all 130 pieces and the CI coverage check
- fix(paper): converter fixes found by looking at the full sync
- feat(paper): daily job and its launchd schedule (not installed)
- feat(paper): paper:sync, paper:check and paper:status for every piece
- feat(paper): converter handles overlays, images, charts, fields and placed layers
- feat(paper): read Paper back and compare it with Storybook
- feat(paper): one page per piece, plus a Foundations page drawn from tokens
- feat(paper): convert a rendered story to Paper-safe HTML
- feat(paper): push Quill's tokens into Paper, idempotently
- feat(paper): MCP-over-HTTP client for the Paper desktop app

## [1.22.0] — 2026-10-07

### Added
- **Every usage guide is also published as data.** `/usage/<name>.json` is the guide as JSON, and `/usage/index.json` lists every guide with its kind and summary. Tools that read Quill get each rule's id and its `visual` flag, which the markdown page leaves out, and no longer have to find the list of guides by reading `llms.txt`. The pages themselves are unchanged. Both forms come from the same usage module in the same build step, and the test that keeps the pages current covers the JSON too.

## [1.21.1] — 2026-10-07

### Changed
- chore(figma): visual baselines for ai-side-panel and conversation-history, from a CI run
- fix(visual-diff): judge a block by its own stories when other blocks' stories import it

## [1.21.0] — 2026-10-07

### Added
- **`ai-side-panel` takes your app's own conversation.** Pass your turns (`UserMessage`, `AiMessage`, cards) as `children` of `AiSidePanel` or `AiPanel` and they replace the sample conversation: no sample messages, no sample follow-up, and sending adds nothing by itself. `status` (`'idle'` or `'working'`) and `onStop` drive the composer, and `onSubmit` is where you add the turn. `null`, `false` or an empty list is your thread with nothing in it yet; only `undefined` shows the sample. The panel opens on the newest turn and brings it into view when a turn is added or a reply starts. With no `children` the panel is exactly what it was.
- **`ai-side-panel`: the composer's text can be yours.** `value` and `onValueChange` control it; a value you control is yours to clear after `onSubmit`. Left out, the panel keeps its own, as before.
- **`ai-side-panel`: History can show its list in the panel.** `body` is shown in place of the thread (the scope chip and the messages) for as long as it is passed, with the header and the composer staying put: pass `<ConversationHistory … />` while History is open and stop passing it once a chat is chosen. Anything React draws nothing for (`undefined`, `null`, `true`, `false`, an empty string) means no body, so `open ? <List /> : null` and `open && <List />` both work. The thread stays on the page, hidden, and comes back scrolled where it was; if the cursor was on a row of the list it lands in the message box (on a touch screen, on the panel itself, so the on-screen keyboard stays down).
- **`ai-chat` takes your app's own conversation, sidebar and composer control.** `children`, `status`, `onStop`, `value` and `onValueChange` mean what they do in the side panel, with one difference: the chat page does not scroll to a new turn. The page itself is what scrolls, so that is the app's to do. `sidebar` replaces the sample list of chats in the left column (pass `<ConversationHistory … />`; `null`, or anything else React draws nothing for, removes the column, so `cond && <List />` gives no column while `cond` is false), and `composerTrailing` replaces the sample model picker (the same values show none). With nothing passed the page is exactly what it was.
- **`ai-popover` can sit beside a text selection.** In a text box or an editor the selection is a range, with no element to wrap. Pass `anchor` (the selection's `Range`, an element, or any object with `getBoundingClientRect`, which is how a `<textarea>` selection is done), drive `open` yourself, and pass `returnFocus` (the editor) to say where the cursor goes when the popover closes; left out, it goes back to whatever had it. The popover follows the anchor as the text scrolls or the page moves. `children` is optional once `anchor` is passed; with both, `children` still opens the popover and `anchor` only says where it sits, and the keyboard moves between that control and the popover as it does around a wrapped anchor. Nothing is wrapped around the text, so it is not turned into a button. An anchor inside a scaled ancestor is followed at its size on screen, and one that cannot say where it is (an empty box, or an error) leaves the popover where it last was. Tab past the popover's last button closes it and goes to the next Tab stop after where it is rendered, so render it just after the editor. Rotated, skewed and mirrored ancestors are not supported: the popover then sits near the selection and holds still.
- **Stories for each:** a side panel with an app's thread, an empty one, a controlled composer and History in the panel; a chat page with an app's conversation, its own sidebar, no sidebar, a controlled composer, and the agent pieces (steps, an approval, a question, feedback) as turns of one thread; a popover on a selection in an editor, on one that scrolls, in a `<textarea>`, and opened by a button beside a selection.

### Changed
- **Usage guides say how to pass your own.** `ai-side-panel` and `ai-chat` replace "the conversation is sample content, edit your copy" with "pass your conversation as children" (an edited copy is overwritten on update); `ai-chat` adds that the built-in list of chats is a sample; `conversation-history` says the list can be shown in the side panel through `body`; `ai-popover` replaces "cannot anchor to a selection" with how to.
- **Figma:** the records for ❖ AI side panel and ❖ AI chat are re-stamped. Their frames show the default render, which did not change, so nothing was redrawn.

## [1.20.1] — 2026-10-07

### Fixed
- **`usage-meter`: the gradient is laid across the whole bar and the fill reveals it, so a nearly empty bar is plain gold.** Before, the fill carried all three colours however short it was, so at 120 of 5,000 it was a multi-coloured dot. A fill at 30% now runs from gold into terracotta; a full bar looks exactly as it did. When the amount changes only the fill's width eases, so the colours are right for the whole move. The compact ring already worked this way and is unchanged.
- **`conversation-history`: a confirmed delete is also sent when the page is hidden.** A phone that closes a tab in the background may never tell the page it is closing, so switching to another tab or app now counts too. `onDelete` is called at most once for each confirmed delete: when the Undo time has passed, or sooner if another delete is confirmed, the list is removed, or the page is hidden or closed. Undo goes away at the same moment, as it does on every other path.
- **`conversation-history`: pressing Shift, Control, Alt or Meta on its own no longer drops keyboard focus** when the app then moves the row being pinned, or the Undo line, to another group. Any other key still counts as moving on.
- **`approval-card` and `question-card`: the focus ring on the outcome line hugs its words.** After a decision, keyboard focus moves to the line that replaces the buttons ("Sent to 6 people."); its ring ran the full width of the card with the text flush against it. The ring is now as wide as the words, with a little room inside. The words and the card's height do not move. A long outcome with nowhere to break (a link) still wraps inside the card.
- **`ai-feedback`: a long thank-you line stays inside the form.** Its line has hugged its words since 1.20.0, so a `sentMessage` holding a long link could run past the form's edge. It now stops at the edge and wraps.

### Changed
- **README says what Quill is built on:** the Base UI flavour of the stock shadcn components (the `base-*` styles), `@base-ui/react` 1.8 or newer, and the Quill theme for the AI pieces' colours.
- **Figma: the UsageMeter twin's fills follow.** Each bar fill shows the left part of a gradient that spans its track; `figma/components/README.md` says how it is laid out.
- **Housekeeping:** `figma/pattern-baseline.json` no longer carries the `vars` lists, which nothing read and the snapshot script never wrote.

## [1.20.0] — 2026-10-06

### Added
- **The last AI pieces (AI kit Phase 4).**
  - **`usage-meter`** — how much AI credit is left: the number, a bar, when it renews, what the rest will buy, and a breakdown. A card for settings, the bar on its own, and a compact ring for a composer footer. The gradient stays when the meter is low; "Running low" appears in words beside the amount on the bar and card, and the total ("of 5,000") always shows. The compact ring looks the same low or not (screen readers still hear "Running low"). In the light themes the track takes a little of the control line's colour so it can be seen on the card (the muted surface alone all but matched it); the fill stands apart by colour, and the amount is always in numbers above the bar. The compact ring always draws at least a sliver when anything is left.
  - **`ai-feedback`** — asks what was wrong after a thumbs-down: one reason to choose from a dropdown, an optional note, and Send, which waits for one or the other. It opens under the answer, and after sending it becomes one line of thanks. After Send, keyboard focus moves to the thank-you line; inside a reply, closing the form returns focus to the thumbs-down.
  - **`conversation-history`** — a block: past chats grouped by Pinned, Today, Yesterday, Previous 7 days and earlier months, with a menu on each row to rename, pin or delete. The list is `ConversationHistory`; `ConversationSidebar` docks the same list in the stock Sidebar.
    - Rename happens in place: Enter saves, Escape cancels, and neither key closes a sheet around the list.
    - Delete asks first, then leaves Undo (with an undo arrow) in the list for a few seconds.
    - The open chat has a fill and a thin outline.
    - `onDelete` is called at most once per confirmed delete: after the Undo time, or sooner when another delete is confirmed, the list is removed, or the page is closed (best effort on phones). Send your request with `keepalive` so one made as the page closes is not dropped.
    - An optional `timeZone` (with `now`) makes a server and a browser put each chat in the same group.
    - It takes an app's own chats; without them it shows a sample. With your own `conversations`, only the actions you wired are offered.
- **`ai-meter`**, an eighth AI utility: the still, left-to-right gradient fill of a usage bar.
- `AiMessage` takes `feedbackForm`, drawn under the reply's actions only while thumbs-down is pressed. Nothing changes for a reply that does not pass it.
- Two new icons in the core set, `keep` and `undo` (98 names).
- Figma twins for all three.

### Changed
- **The AI gradient rule has a seventh placement: the fill of an AI usage meter.**
- The agent rules file counts Quill's shipped components in its first line instead of listing them; the names are still in its Primitives section.
- `ai-side-panel`'s usage guide points to `conversation-history` for the History button.

## [1.19.1] — 2026-10-06

### Changed
- chore(deps): Bump proxy-addr from 2.0.7 to 2.0.8

## [1.19.0] — 2026-10-06

### Changed
- **Quill is version 1.** The design system has been live since launch, so the version now says so: 0.19.0 becomes 1.19.0. The 19 carries over on purpose, counting the rounds of features added since the first release. Nothing in the components, tokens or blocks changes with this release.
- **What the first number means from here on.** A change that breaks an app using Quill (a renamed token, a removed prop, a component that needs different wiring) bumps the first number. New features bump the second, fixes the third. Before this release such changes only moved the second number.

## [0.19.0] — 2026-10-05

Six design calls on the AI kit, chosen from a side-by-side review of each piece as it was and its alternative.

### Added
- **`AiMessage` can hide its name.** A new option, `hideName` (off by default), takes the reply's name out of view where something nearby already says who is answering. Screen readers still read it: the avatar is decoration, so the name is the reply's only speaker label. With the name hidden the first row beside the avatar (the answer, the "Thinking" row or "You stopped this answer.") starts level with the avatar and shares its centre line, with no empty row where the name was.
- **A rule for outlines in the AI kit:** read-only content tiles use the divider line (`border-border`); things people press, remove or type in use the control line (`border-input`). Written into the approval card's and the popover's usage guidance and the Figma notes.

### Changed
- **AI side panel: scrolled messages fade out under the header** instead of being cut in a straight line. The fade is a mask, so it has no colour of its own and works on the wash in every theme. It only appears while something is scrolled above: at the top of the thread the first message is drawn in full. It takes no presses, and a control reached by keyboard is scrolled clear of it. The fade is 28px deep and switches on once the thread has moved more than 4px (its own top padding, so a small nudge fades nothing); it does not grow gradually.
- **AI side panel: replies no longer repeat "Assistant".** The header already says it, so the block passes `hideName` on every reply. `ai-chat` is unchanged: on the full chat page replies keep their name.
- **AI side panel: full width on a phone.** Below 640px the panel's Sheet covers the whole screen instead of three quarters of it. From 640px up it is the same 24rem as before. The stock Sheet is untouched.
- **AI side panel: opens with the cursor in the message box,** not on the first button (History). Opened by a touch on its trigger, focus goes to the panel itself, as the stock Sheet does, so the on-screen keyboard does not cover the panel before anything has been read. When the app opens the panel itself (the `open` prop), the Sheet cannot tell what was pressed, so the device decides: where the main pointer is a finger (`pointer: coarse`) focus goes to the panel, anywhere else to the message box. Closing still returns focus to whatever opened the panel. `AiPanel` takes an optional `composerRef` for this.
- **Read-only tiles have a softer outline.** The approval card's proposal tile and the popover's suggestion tile move from the control line to the divider line; their fill is unchanged, and the fill is now what tells them apart from the surface. The question card's option rows and the side panel's scope chip are controls and keep the control line. The two tests that held these outlines to 3:1 and 2:1 now check the fill and the 1px divider line instead, and record the measured contrast in all five themes (fill against the surface 1.07 to 1.41:1, line against the surface 1.25 to 1.45:1).
- **Approval card: detail labels end with a colon.** "To" and "Subject" read "To:" and "Subject:". The card adds it, so apps keep passing the bare word; a label that already ends in a colon or a question mark is left as it is ("Qty." becomes "Qty.:").
- **Figma:** the AiMessage twin gains a `Name` property (on by default) and the side panel frame turns it off; the two tiles bind the divider-line variable; the approval card's labels carry their colons. Not drawn: the fade (it only exists while scrolling), the phone width and where focus lands.

### Fixed
- **AI popover: a long suggestion can be scrolled from the keyboard.** When the suggestion is taller than the space left on screen, its scrolling area is now a Tab stop named "Suggested text" with the usual 3px focus ring, so the arrow and Page keys scroll it in every browser (Safari does not make a scrolling area focusable on its own). A suggestion that fits adds no Tab stop. This also settles an accessibility check that failed now and then on the tall-suggestion example.
- **Text kept for screen readers scrolls with the thread.** A reply, and the side panel's thread itself, are now positioned boxes, so the hidden text inside a reply or inside another kit piece placed in the thread (agent steps, an approval card, a question card) moves with it. It was left at its unscrolled place, which could make the page itself scroll.
- **Do/Don't examples in Storybook are no longer squeezed.** In 26 story files the Do and the Don't were squeezed side by side into half of a column meant for a single component (down to 120px each). The pair now takes the full width of the canvas (up to 75rem), centred, with each example at the width the component normally has, and stacks on a narrow screen. 13 AI-kit Do/Don't stories also now use the same padded canvas as the rest. A check in the test run fails any Do/Don't story whose pair is squeezed, off-centre or overflowing, so a new story file cannot bring the problem back. Storybook only; nothing shipped to apps changes.

## [0.18.3] — 2026-10-05

### Changed
- **The homepage footer shows only the version.** The `llms.txt` link is gone from the footer. The file itself is unchanged and still served at `/llms.txt`.

## [0.18.2] — 2026-10-05

### Changed
- **The homepage masthead shows the version.** "The Quill design system · Issue 001" now reads "The Quill design system · Version 0.18". The number comes from `package.json` (major.minor), so it follows each release; the footer still carries the full version.

## [0.18.1] — 2026-10-05

### Fixed
- **The AI side panel's examples are centred, evenly spaced and never cut off.** In Storybook the panel, the long-conversation example and the "Ask the assistant" button used to sit in the top-left corner of the canvas and of each preview box on the Docs page; they are now exactly centred on both axes with the same 24px margin on all four sides. In a window shorter than the panel (a laptop with the sidebar and addons panel open) the panel shrinks to fit, keeping that margin, so the header and composer are both on screen, the page does not scroll and the thread scrolls inside it. On the Docs page each preview box fits its example. The Sheet button no longer sits half a pixel off-centre, and opening the Sheet no longer nudges it.
- **The long-conversation example looks like the real panel:** the same rounded, bordered, shadowed frame as the other examples, a more believable height, and a one-line description saying the thread scrolls while the header and composer stay put.
- **The tall-suggestion popover example is no longer cut off on the Docs page.** Its anchor is fixed to the window, so the inline preview box squashed it to 128px; it now renders in its own frame on that page. The other popover examples were checked and none were clipped.
- **Guards:** every side-panel example is checked, after its own steps have run, to be inside the window, centred within half a pixel and at least 16px from every edge. Story framing and the Figma visual diff only (the diff gives stories tagged `framed` their 24px margin back, so it still captures the 560px panel): the block itself is unchanged.

## [0.18.0] — 2026-10-05

### Added
- **The AI agent pieces (AI kit Phase 3).** Five new pieces, each with usage guidance, stories, Figma twin and agent-selection cases.
  - **`agent-steps`** — the steps an AI agent is working through: done, running, waiting or failed, with a count in the header. A row with detail opens to show it; a failed row offers Retry, its own small button beside the row. Every state is also said in words for screen readers, and progress is announced as it changes. Ticks and the spinner stay moss.
  - **`approval-card`** — asks before an agent acts. The card sits in the conversation, shows exactly what will happen, and lets people edit the text in place; the edited text is what gets approved. The main button names the action ("Send email"), which the app supplies; there is no generic "Approve". Destructive actions use the destructive Button. When the person presses the card's own main or decline button, the buttons go and keyboard focus moves to the outcome line inside the card instead of dropping to the page, without scrolling. An outcome that arrives on its own, with nothing in the card pressed, leaves focus where it was.
  - **`question-card`** — the agent asks the person to choose. Options are full rows with the recommended one first, there is always a free-text row, Continue waits for an answer, and Skip lets the agent decide. It is a real radio group: one Tab stop, arrow keys choose. In the free-text field the arrow keys move the caret and never change the choice, and the field is named by the question and the option it belongs to. The card is named by its title and the options by the question, so a screen reader reads the question once. After Continue, Skip or Enter in the field, focus moves to the outcome line as on the approval card.
  - **`ai-popover`** — an AI suggestion beside the text it is about, on the AI wash: Discard and Replace, plus Try again and Insert below when the app passes a callback for each. Replace is a plain solid Button. It anchors to an element the app renders (a button or wrapped text), not to a selection inside a text box or editor; after Replace the app places focus in the new text. On a short screen the popover is capped to the space left and the suggestion scrolls while the buttons stay in view. Focus lands on the popover itself when it opens, so a held Enter cannot press Discard. While the AI is writing it shows a shimmering label and switches the buttons off, and says so to screen readers.
  - **`ai-side-panel`** — a block: an AI assistant docked beside the page on the stock Sheet, with a "Looking at" chip the person can remove, a short thread and the small composer on one top-to-bottom wash. It exports two things: `AiSidePanel` (the panel inside a Sheet) and `AiPanel` (the panel on its own, for a layout that gives it a column). The History button only calls `onHistory` and is not drawn without it; the past-chats view is a later release. The conversation shown is sample content: the block does not yet take an app's own messages.
- **New icon `history`** in the core set (95 → 96 names).
- **Figma twins** for all five pieces.
- **Repo guard `scripts/stories-no-test-imports.test.mjs`.** No story may import or re-export a test-runner-only module (such as `vitest/browser`) at the top level, on one line or several, because that shows an error page in a plain Storybook. An `import()` inside a function is allowed.
- **Story helper `washedTop`** in `src/stories/contrast.ts`, which measures a line against the AI wash's strongest point, read from the computed gradient.

### Changed
- **The AI wash is lighter at the top, so small grey text on it meets WCAG AA. This changes a shipped treatment:** `ai-wash` has been in the theme since 0.16.0, and its top stop moves from 16% to 12% of `--ai-from` (the 8% middle stop and the fade to transparent are unchanged). Small `text-muted-foreground` text at the very top of the wash measured 4.42:1 in Dawn and 4.48:1 in Dusk, under the 4.5:1 that AA asks; it now measures 4.55 (Dawn), 4.88 (Dusk), 5.47 (Classic Light), 5.90 (Classic Dark) and 5.34 (Intelligent), and a story holds it there. The outlines measured on the wash got slightly stronger (2.78 to 2.86 in Dawn, 2.18 to 2.38 in Dusk). An app that uses `ai-wash` on its own surfaces gets the lighter top with this release. The Figma twins follow.
- **Outlines on washed surfaces use the control line and are measured on the wash.** The popover's suggestion tile and the side panel's scope chip use `border-input`, and their stories measure the outline against the wash with a 2:1 floor (it is a grouping outline, not a control).
- **The AI gradient rule says "AI panel or popover".** The top-to-bottom wash placement now covers popovers, as the AI kit spec always had it. It is still six placements.
- `ai-message`'s usage guide lists `ai-popover` as the alternative for edits to selected text.
- `ai-chat`'s usage guide says its conversation is sample content: the block does not yet take an app's own messages.
- The generated agent-rules file's size cap moved from 20,000 to 21,000 characters (it stays under the 200-line guidance) to make room for the four new names.
- Hand-written counts in `AGENTS.md`, `README.md`, `DESIGN.md` and `PRODUCT.md` now say sixteen components and 54 blocks.

## [0.17.2] — 2026-10-04

### Fixed
- **Matching focus rings on the AI pieces' plain buttons and links.** The `ai-notice` link, the `ai-thinking` toggle, citation chips, the Sources pill and its links, the suggested-prompt chips, cards and rows, and the `ai-chat` sidebar links fell back to the browser's default outline. They now show the stock Button's ring; the ones with a visible border also colour it. List rows and plain links keep their border as it was.
- **Replies and the working state are announced to screen readers.** The `ai-chat` thread is a `role="log"` named "Messages" inside the existing "Conversation" region. `ai-thinking` keeps one status region on the page in both states: it paints empty, is filled a moment after mount and follows the activity as it changes, while the visible label is hidden from screen readers so nothing is read twice; a finished reply restored from history is not announced. `ai-message`'s "You stopped this answer." lands in a status region that was already there. Both regions are real boxes that take no space. The three usage accessibility sections were corrected to match.
- **Small hardening of the AI pieces.**
  - `model-picker` renders nothing when it has no Auto option and no models.
  - Suggested prompts with the same label no longer share a key.
  - Copy's "Copied" timer is cleared on a second click and when the reply unmounts.
  - An answer that is empty (`''`, whitespace, an empty fragment or an empty paragraph) counts as no answer: no caret, no Copy, no empty body.
  - A thinking time that is not a number, is infinite or is negative no longer prints nonsense: `ai-thinking` reads "Thought it through", and the `formatThoughtFor` helper returns "1 s", the shortest it says.
  - A web source with no detail and no link reads "Web page".
  - An answer given as raw HTML (`dangerouslySetInnerHTML`) counts as an answer, as do `input`, `object`, `embed` and `math` elements.
  - The answer body now carries `data-slot="reply-body"`.
  - Copy does nothing if the reply unmounted while the clipboard write was pending.
  - The focus rings use `outline-hidden`, so a visible outline remains in Windows High Contrast (forced-colors) mode.
- **Figma: the model picker menu's parity record matches the file again.** The menu twin's "New" badge became a live Tone badge instance, but the record still named the old text layer, so the daily Figma parity check reported a removed text. The record was re-read from the file; nothing in Figma or in code changed.

### Changed
- **Visual baseline refreshed.** Re-stamping the baseline moved every pair's date and `pricing` from 3.63 to 3.67.
- **Figma: `ai-home` and `ai-chat` have visual baselines** (0.72 % and 1.59 %, from a CI run of 52 pairs with 0 regressions). `figma/README.md` now says so in place of the two "pending" notes.

### Removed
- **The Test card fixture (CRA-267).** It was the stand-in used to prove the Figma ↔ code round trip and was never part of the design system; the daily parity check covers every real twin. Gone: `src/components/ui/test-card.tsx`, its `Sandbox / Test` story, its parity record, the usage-coverage exemption that existed only for it, and in Figma the Test component and its `❖ Test` page. It was never a registry item, so nothing an app installs changes. The Figma notes and the `/figma-pull` and `/figma-push` skills now use Button and ToneBadge as their worked example.

## [0.17.1] — 2026-10-04

### Fixed
- **Pressing a citation chip that has no link now opens its preview.** It did nothing before, so a tap on a phone or a screen-reader activation went nowhere. A press keeps the preview open, even if hover or focus had already opened it; a second press, Escape, a press outside, or moving focus away closes it. The chip reports its state with `aria-expanded`. Chips that link to a source are unchanged.

## [0.17.0] — 2026-10-04

### Added
- **The AI conversation pieces (AI kit Phase 2).**
  - **`ai-message`** — an AI reply with the mark on its avatar, plain answer text, and Copy, Try again and thumbs; ships `UserMessage` for the person's side. Streams with a caret and holds its actions until the answer is done.
  - **`ai-thinking`** — "Thinking" with a live activity line while the AI works, folding into "Thought for 8 s" that opens the reasoning.
  - **`citations`** — source chips after each claim, named for their source (hover or focus previews it), and an "N sources" list.
  - **`suggested-prompts`** — chips, cards and list layouts; picking one fills the composer. `ai-home`'s starters now use it, so `ai-home` now depends on `suggested-prompts`.
  - **`model-picker`** — choose the AI model from the composer, Auto first; its "New" badge is a moss tone badge.
  - **`ai-notice`** — the AI-can-be-wrong line under a composer.
  - **`ai-chat`** — a full AI conversation page block built from the pieces above.
- The `icon` core set grew from 93 to 95 (`thumb_up`, `thumb_down`).
- Figma twins for all seven. The PromptComposer twin gained a `Model picker` boolean.

### Changed
- The shipped-component count in `README.md`, `AGENTS.md` and `DESIGN.md` is now twelve, with the full list.
- The `ai-*` reachability guard now derives component names from the registry instead of a hand-typed list, so a new `ai-` item needs no test edit (an undefined `ai-*` utility still fails).
- The Figma pattern-parity helper skips `hidden` elements.

### Fixed
- `ai-badge`'s outline uses the control line colour so the pill is visible in the dark themes.

## [0.16.5] — 2026-10-02

### Fixed
- **Composer: the selected mode tab now curves into the box.** Where its sides met the box's top edge there was a hard corner, and the ends of a thin bottom border poked past it (`ai-edge`'s border shorthand outranked `border-b-0`, so the tab kept a bottom border). Each base corner now has an inward curve the size of the tab's own corner radius, coloured from the tab side into the box edge, at rest and lit. The selected tab draws above its neighbour so the curve is never covered, and the tab row starts 24px in (the box's 16px corner plus the 8px curve) so the curve meets the box's straight edge. Figma twin matches.

## [0.16.4] — 2026-10-02

### Fixed
- **Figma: the AI home twin is now a component, so it goes out with a library publish.** It was a plain frame (1073:3); it is now component 1108:41, visually identical (same screenshot). Every other block twin was already a component.
- **Figma: the composer's unselected tab no longer covers the box edge.** It hung 1px over the box's top edge (in all 7 variants, and so on AI home); it now ends at the edge, 1.5px shorter than the selected tab, so the edge runs unbroken in front of it as in code.
- **Figma notes: block twin ids corrected.** The block table in `figma/components/README.md` still listed the frame ids from before the blocks became components (46 of 51 rows); it now matches `figma/pattern-baseline.json`, which the Figma tests check against the live file.

## [0.16.3] — 2026-10-02

### Changed
- **Composer mode tabs: an unselected tab keeps a subtle muted fill and a hairline outline** with the same 8px top corners, so it still reads as a tab (as in ClickUp). It stops just above the box, so the AI edge runs in front of it; only the selected tab joins the box. The outline (the soft card line) is there because the fill alone almost vanished on Dusk, Classic Dark and Intelligent. Label contrast on the fill is AA in every theme (lowest 4.60:1, Dawn).

### Fixed
- **Composer `/` and `@` menu no longer opens off-screen.** It opens upward when there is room and flips below the composer when there is not (a composer near the top of a panel or page). `MenuFlipsBelowNearTheTop` and `MenuOpensAboveWithRoom` pin both placements.
- **Composer stories are framed the same way:** every story page centres the composer across and down the canvas at one width. `MenuFlipsBelowNearTheTop` now shows the flip inside a centred panel.
- **The menu's flip also respects a clipping panel**, not just the window: a composer at the top of a scrolling side panel opens its menu below instead of having it cut off.
- **Disabled composer fades as one piece.** The stock text area added its own grey fill and a second fade over only the text area, so the box looked half-filled.
- **Composer error message leads with the error icon** (a circle with !).
- **Composer mic icon is one Material size up** (20px), so its thin outline no longer reads small next to the send arrow.

## [0.16.2] — 2026-10-02

### Changed
- **The monthly Figma ↔ Storybook visual diff now fails on a regression.** It ran report-only
  while the tolerance for font rasterisation proved itself; the 1 October run came back 50 pairs,
  0 regressions, 0 errors, so `figma-parity.yml` drops `continue-on-error` and passes `--strict`.
  A deliberate visual change is accepted by rebuilding `figma/visual-baseline.json` from the run.
  Pairs with no baseline yet (ai-home) report as unbaselined and do not fail it.

## [0.16.1] — 2026-10-02

### Fixed
- **The composer and AI home now match the approved sketch.** Quill's radius scale is larger than Tailwind's default (`xl` = 16px, `2xl` = 24px), and 0.16.0 shipped the composer at 24px and its tab at 16px; they are now 16px and 8px (the notebook's right corners 16px). A story pins both.
- **AI home's heading** is the sketch's calmer Fraunces text cut at 24px with no AI mark in front; the page gains the + button and the mic (`onAdd`, `onMic`).

### Added
- **Composer mode icons and an on/off switch for the tabs.** A mode takes its own `icon` (Agent shows a person); `showModes={false}` hides the tabs without dropping the modes.

## [0.16.0] — 2026-10-02

### Added
- **The AI gradient.** A new colour family, `--ai-from/via/to` and three text stops, in all five themes (Ember: gold → terracotta → indigo; Dawn/Dusk at 1.5x chroma, Classic and Intelligent their own pigments), and seven utilities that ship to both install channels: `ai-text`, `ai-edge`, `ai-edge-working`, `ai-wash`, `ai-glow`, `ai-line`, `ai-shimmer`. DESIGN.md's gradient ban gains its one exception: the gradient that means AI.
- **`ai-mark`**, the AI sparkle (two stars, a one-star cut at 16px and under).
- **`ai-button`** and **`ai-badge`**.
- **`prompt-composer`**: large and small sizes; send, Stop, disabled and error states; attachments with a drop target; AI tool chips; Ask/Agent mode tabs that share the AI edge; a `/` and `@` menu; a notebook style with its own ruled-page details. It takes `autoFocus` and forwards its ref. The Enter that confirms a word in Japanese or Chinese input never sends, in every browser including Safari (the composer tracks the input pop-up itself; tested in WebKit).
- **`ai-home`**, an AI assistant start page block.
- **Figma:** AI gradient variables and styles, and five AI twins.

### Changed
- The composer edge's gold end is darkened (55% `ai-from` + 45% `ai-text-from`) so the edge clears 3:1 (WCAG 1.4.11) in every theme.
- The agent rules and `llms.txt` now list Quill-shipped components straight from the registry and send agents to `@quill/` for them.
- The consumer-reachability guard now understands side-prefixed utilities.

## [0.15.2] — 2026-09-30

### Changed
- chore(ci): Bump actions/upload-artifact from 4 to 7
- chore(deps): Bump fast-uri from 3.1.7 to 3.1.8

## [0.15.1] — 2026-09-29

### Fixed
- **The release bot's version PRs pass CI again.** Since v0.11.0 the `check` script embeds the
  version, but `release.yml` only rebuilt `llms.txt`, so every automatic release PR (#242,
  #251) failed the generated-files gate. The bot now runs `build:check` and `build:registry`
  too and commits `registry/check` and `public/r` with the bump.

### Changed
- chore(deps): Bump undici from 7.29.0 to 7.30.0

## [0.15.0] — 2026-09-29

### Added
- **Quill MCP server** at `https://www.quilldesignsystem.com/mcp/`, so Cursor, Claude Desktop,
  claude.ai and any other MCP client get Quill's guidance without installing anything. Four
  read-only tools: `find_component` (describe the job, get the best-fitting components),
  `get_component` (the published usage guide verbatim plus its install command), `get_setup`
  and `get_foundations`. Answers are read from the usage modules and registry, so they cannot
  drift from the guides. New dependencies: `mcp-handler`, `@modelcontextprotocol/server`, `zod`.

## [0.14.4] — 2026-09-28

### Fixed
- **The eval's prompt now reads as the thing to build.** Haiku took a bare request that opens
  with a clause ("Before a project is permanently deleted, …") as background and asked what to
  build, on five cases, in both arms. That scored as a wrong pick when it was no pick at all.
  The request is now framed "Here is what I'm adding to the app: …", and the report counts
  sessions with no pick apart from wrong ones.

### Added
- **Eval runs on Sonnet and Haiku, both sets** (reports in `docs/audits/2026-09-28-*`):

  | Model | Before (names only) | After (rules + skill) |
  |---|---|---|
  | Opus 5.5 | 39/41 | 41/41 |
  | Sonnet | 39/41 | 41/41 |
  | Haiku 4.5 | 35/41 | 41/41 |

  The smaller the model, the more the skill matters: without it Haiku mixed up toast and
  notifications, switch and the settings block, drawer and sheet, checkbox and the signup
  block. Opus and Sonnet ran with the earlier prompt wording, which gave them no trouble.

## [0.14.3] — 2026-09-28

### Added
- **A harder eval set** (`npm run eval:selection -- --set hard`): 21 requests that each sit on
  a line a usage guide draws, where the obvious pick is wrong (discarding unsaved work is
  destructive, a wait with no known end is not progress, a short list on a phone wants the
  OS picker, a rich-text editor is not something Quill has). The eval also gains `--repeat`,
  which asks each case several times so a one-case gap can be told from chance.
  First run (Opus 5.5, $6.07): before 20/21, after 21/21, skill loaded 21/21. The one miss
  without the skill was again a Quill-specific block (`settings` for `tabs-page`); generic
  choices such as context menu against dropdown menu came out right either way. Report in
  `docs/audits/2026-09-28-agent-selection-eval-hard.md`.

## [0.14.2] — 2026-09-28

### Added
- **An agent-selection eval** (`npm run eval:selection`). It asks 20 everyday UI requests,
  each describing the job rather than naming a component, of fresh Claude Code sessions in
  a throwaway app, and checks each pick against the component Quill's usage guides call
  right. Every request runs twice: with the rules file as of 0.13.2 (block names only, no
  skill) and with this checkout's rules file and `quill-components` skill. Sessions see only
  the app's project files, no personal instructions or plugins, and can read but not write.
  It is a paid model run, so it stays out of CI. A tested list of cases guards its inputs:
  every right answer must still have a usage guide, and no request may name its own answer.
  First run (Opus 5.5, $5.80): before 19/20, after 20/20, skill loaded in 20/20 sessions.
  Report in `docs/audits/2026-09-28-agent-selection-eval.md`.

## [0.14.1] — 2026-09-28

Three errors in the usage guides, found when the new `quill-components` skill put them in
front of a code reviewer (Greptile, on the tech-careers sync). Each was already live in
Storybook, llms.txt and the web guides; the fix is in the usage files, so every one updates.

### Fixed
- **Button suggested a `link` component that does not exist.** "Reach for instead" named
  `link`, which is a Button variant, not a component with a guide, so an agent following the
  skill opened a file that is not there. It is now a rule: navigate with a real anchor (or the
  router's Link), styled with the link variant if it should look like a button.
- **Chart said "four themes".** Quill has five since Intelligent. The guide now says "every
  Quill theme", so the count cannot go stale again.
- **Login (minimal) was described as code entry.** Its field is email; the code is typed on
  the next screen (`otp-verification`). "When to use" now says so.

### Added
- **A test that every "reach for instead" names a component with its own usage guide.**

## [0.14.0] — 2026-09-28

Agents in an app can now tell which component to use, not just which ones exist.
Apps that carry the rules file receive all of this with the next library-sync; others
run `npx shadcn@latest add @quill/agent-rules --overwrite`.

### Added
- **The `quill-components` skill ships with `@quill/agent-rules`**, installed to
  `.claude/skills/quill-components/`. `SKILL.md` gives the way to choose (block first, then
  primitives, then what to do when nothing fits) and one line per block and primitive: when to
  use it and which components it is most often confused with. Beside it, `reference/<name>.md`
  carries each of the 107 usage guides, so an agent reads the two or three it is deciding
  between rather than all of them. It is generated from the same usage files as Storybook and
  llms.txt, so nothing is written twice. Claude Code loads a skill's body only when it is used,
  which is its documented home for long reference material; the rules file, loaded every
  session, keeps only foundations and names.
- **A "nothing fits" rule.** "Reach for a block before building one" now says what to do when no
  block or primitive fits: compose from primitives and semantic tokens within the rules and name
  the gap, rather than inventing a new pattern. It reaches DESIGN.md, llms.txt and the rules file
  from one source.

### Changed
- **The rules file is 168 lines, down from 219**, under Claude Code's 200-line target for files
  loaded every session. The block index is one line per intent instead of one per block, every
  name kept, and it tells the agent to load the skill before choosing a block or primitive. A
  test now holds the file to 200 lines and the skill to 500.

## [0.13.2] — 2026-09-23

### Fixed
- **Pricing: the Starter card's footer band stopped short of the card's bottom edge.** The grid
  stretches the three cards to one height, but nothing inside the card absorbed the extra space,
  so on the shorter plan (three features against four) it collected below the footer — a 27px
  bare strip under the button band, visible since the band gained its fill in 0.12.3. `CardFooter`
  now carries `mt-auto`, which pins the band to the bottom of every card whatever its feature
  count; stock shadcn's Card is already a flex column, so it holds in consumer apps too.

## [0.13.1] — 2026-09-23

Two `@quill/check` fixes found by running it on a live app (tech-careers, 2,197 findings).
Reinstall the item (`npx shadcn add @quill/check`) to get them.

### Fixed
- **`--json` reports past ~64 KB arrived truncated.** The CLI ended with `process.exit(code)`;
  on macOS a pipe is asynchronous, so the tail was dropped and an agent parsing the report got
  "Unterminated string in JSON". It now sets `process.exitCode` and lets the pipe drain. A test
  pipes a 1,500-finding report through and parses it.
- **The `dark-variant` finding assumed the theme was imported from the stylesheet.** When the
  theme is imported from `layout.tsx` instead — colours apply, the variant is invisible to
  Tailwind — the fix text said the stock line "sits below Quill's". It now says the theme is not
  imported from this stylesheet and to add the `@import` directly below that line.

## [0.13.0] — 2026-09-23

The names retired in 0.10.0 leave the CSS. Breaking for any app still on one of them —
`@quill/check` names every use, so run it before updating.

### Removed
- **Eleven variables**: `--surface-page`, `--surface-card`, `--surface-well`, `--text-strong`,
  `--text-body`, `--text-muted-color`, `--text-on-ink`, `--border-card`, `--border-field`,
  `--border-divider`, `--danger`. Each was an alias of a name the contract already has —
  `var(--text-strong)` is `var(--ink)` (or the role that owns it: `text-foreground`),
  `--surface-card` is `--card`, `--border-field` is `--input`, `--danger` is `--destructive`.
  They stopped appearing in docs, Figma's picker and this repo's code in 0.10.0 and kept
  emitting so a consumer on one kept its colour; the one live app has none. The theme file
  and the CLI `cssVars` both drop them.
- **Two utility spellings**: `indigo-brand` and `indigo-brand-deep` (renamed to `indigo` /
  `indigo-deep` in 0.9.60). `bg-indigo-brand` now compiles to nothing.

### Changed
- `@quill/check`'s `retired` rule keeps every one of the 13 names and now says so: the fix
  reads "renamed in 0.9.60; the old name compiles to nothing since 0.13.0" for a class and
  "retired in 0.10.0 and gone since 0.13.0, so it resolves to nothing; it was `var(--ink)`"
  for a variable. Reinstall the item (`npx shadcn add @quill/check`) to get the new text.
- The token source keeps the list as `tokens.retired` (was `deprecated`) — read by the
  check and by the Figma export, which still parks each one under `deprecated/*`, hidden
  from publishing: the Icon vector fill is bound to `deprecated/text-strong`, and a file
  that consumes the library may be too. No Figma change, nothing to publish.
- `scripts/retired-tokens.test.mjs` (was `deprecated-tokens.test.mjs`) now asserts the
  names are **absent** from the built CSS, and still keeps them out of this repo's code
  and every agent-facing document.

## [0.12.3] — 2026-09-23

The 14 visual drifts settled; the visual diff goes monthly. One real Storybook defect found
on the way. Nothing an app receives changes.

### Fixed
- **Storybook never applied shadcn's custom variants.** Vite inlines CSS `@import`s before
  Tailwind runs and drops the block-form `@custom-variant` definitions in
  `shadcn/tailwind.css` (`data-horizontal { &:where(…) { @slot } }`), so Tailwind fell back to
  its generic `data-*` form — `data-active:`, `data-open:`, `data-checked:`, `data-horizontal:`
  and the rest were dead in Storybook while the Next site (Turbopack) rendered them correctly:
  Tabs laid out sideways, active triggers unstyled. Found by the visual diff (`tabs-page`).
  `.storybook/main.ts` now splices that file into the entry before Vite's CSS stage. Quill's
  own one-line `@custom-variant dark (…)` and its `@theme` block survive Vite's inlining
  (measured), so the file channel is unaffected. The type audit and the first visual baseline
  were made against the broken Storybook; both are rebuilt by the runs below.
- **Visual diff: exports cropped to the frame.** Figma renders a frame's drop shadow into
  the export, so `cookie-consent` read 12 px larger than it is. Exports are now cropped to
  the frame's bounding box from the nodes endpoint.

### Changed
- **11 Figma pages reconciled to code** (code is the source of truth): `faq` accordion
  triggers `py-2.5` (was 16/16); `calendar-page` and `calendar-range` month grids (no 16 px gap
  between weeks, 18 px weekday row — both now exact); `feature-section` header pinned to
  `max-w-xl` so the headline wraps as it does in code; `notifications` rows fill the card (the
  first description no longer wraps two pixels early); `settings`, `contact-form` textareas
  `min-h-16`; `profile-card` content `pt-6`; `checkout` payment tiles 90 px; and the
  `CardFooter` band (`bg-muted/50` + `border-t`) on `settings`, `profile-card`, `checkout`,
  `contact-form`. `example-marketing-page` follows `feature-section` through its instance.
  All 50 pairs are within the 8 px size tolerance; median diff 2.9 %.
- **`theme-selector` story split.** The block is the trigger and the Figma page draws exactly
  that; the story named for the block now renders the bare block, and the scene around it is
  the `Scene` story.
- **Visual diff runs monthly** (the 1st, 13:00 UTC) or on demand; the daily cron runs the
  structural parity job only.
- Figma gotcha recorded in `figma/README.md`: a freshly built paint bound to a variable renders
  its literal colour — copy a paint that already carries the variable's resolved colour and
  alpha, or set them yourself.

## [0.12.2] — 2026-09-23

### Fixed
- **The visual-diff baseline is Linux numbers, from CI.** The first nightly-shaped run on
  ubuntu reported 5 regressions against the baseline captured on macOS: text rasterises
  differently there (median +0.2 points, `chat` +3.0, and `team-section` / `notifications` wrap
  to a different height). `--baseline-from <summary.json>` builds the baseline from a run's
  artifact; `summary.json` records the platform; the baseline is rebuilt from run 35881241310
  (50 pairs, median 3.52 %, max 7.61 %). A local `--update-baseline` now warns.

## [0.12.1] — 2026-09-23

Parity 6 (CRA-224): the nightly picture check. Nothing an app receives changes.

### Added
- **`scripts/figma-visual-diff.mjs` + a `visual` job in `figma-parity.yml`.** For every
  mirrored pattern page and template (50 pairs): export the Figma frame at 2×, render the
  block's canonical story in a desktop viewport with the block pinned to the frame's width
  (the pages are drawn at their desktop layouts and Tailwind's breakpoints read the viewport,
  not the container), flatten the transparent export onto paper, freeze animations, and diff
  with `pixelmatch` (anti-aliasing ignored). Per pair: `diffPct`, sizes, and a
  Figma | Storybook | diff strip; a summary table in the job summary and the strips as an
  artifact. `figma/visual-baseline.json` holds the accepted numbers; a **regression** is more
  than 1.0 point above the accepted `diffPct` or more than 8 px of size drift. Report-only
  (`continue-on-error`) until the tolerance has held; then `--strict`. Spec:
  `docs/superpowers/specs/2026-09-23-figma-visual-diff-design.md`.
- **First baseline:** 50 pairs, median 3.16 %, max 7.51 % (`signup`), 0 errors; a strict
  re-run against it is clean. The residual is font rasterisation. **Real differences it
  surfaced, for a human to settle** (size drift > 8 px, Figma → Storybook, CSS px):
  `calendar-range` 557 → 451 tall, `calendar-page` 444 → 354, `feature-section` 368 → 427
  (the headline wraps to two lines in code's `max-w-xl`; Figma draws it on one), `tabs-page`
  256 → 212, `faq` 457 → 420, `footer` 304 → 274, `profile-card` 327 → 348,
  `example-marketing-page` 2403 → 2427, `notifications` 285 → 266, `checkout` 446 → 462,
  `contact-form` 481 → 466, `settings` 400 → 386, `cookie-consent` 532×124 → 520×112, and
  `theme-selector`, whose Figma page is the 91×28 trigger while the story shows the open
  panel (521×367) — a pair to re-cut.
- Dev dependencies: `pixelmatch`, `pngjs` (the latter was only transitive before).

## [0.12.0] — 2026-09-23

The file channel works. An app that installs the theme as a file now gets every Quill
utility from one import line — and the trap it sat in is a test, not a memory.

### Changed
- **The shipped theme file carries the utility layer.** `registry/themes/quill.css` now opens
  with the dark variant (`@custom-variant dark (&:is(.dark *, [data-theme=…] *))`, stock class
  kept) and the `@theme inline { … }` block — the same keys the CLI channel merges. Imported from
  **inside** the stylesheet that holds `@import "tailwindcss"` (`@import "./quill-theme.css"` on
  the next line), the block is honoured and `font-heading`, `text-2xs`, the pigments, the role
  and status classes and `dark:` all exist (measured: 950 of 950 utilities). Imported from a
  layout — the only wiring the docs used to describe, and the one tech-careers is on — both are
  inert, exactly as before: nothing changes for an existing app, its colours still apply, and
  its utilities are still dead until the import moves. Public API: the file grows by the
  variant and ~110 theme keys; `library-sync` carries it downstream as usual.
- **Docs say the one wiring.** A "Wiring" paragraph in theme-docs (→ `llms.txt`, the `quill`
  item's install-time docs, the rules file) and the file's own header; the `dark:` paragraph
  shrinks to "nothing to add by hand". The self-check's "theme not wired" fix names the exact
  line.

### Added
- `scripts/file-channel.test.mjs`: compiles the built file both ways — inside the Tailwind
  entry every Quill utility must resolve and `dark:` must fire on the three dark themes with
  the stock class kept; from outside, `font-heading`, `text-2xs` and `bg-background` must stay
  inert. The channel is proven, permanently. A fourth case pins the order rule below.
- **Order rule, and a check for it.** `shadcn init` writes its own `@custom-variant dark
  (&:is(.dark *))` into the stylesheet, and Tailwind keeps the *last* dark definition — so if
  Quill's import lands above that line, `dark:` silently stops following `data-theme` while
  everything else works. The docs say "below any `@custom-variant dark` line shadcn wrote", and
  `@quill/check` gains rule `dark-variant`: when Quill's theme is wired but `dark:` ignores
  `data-theme`, it names the stock line and the move. (Regenerate the check in an app with
  `npx shadcn@latest add @quill/check --overwrite`.)

## [0.11.1] — 2026-09-23

Agent-readiness: every block now says what it is *not* for, at the moment an agent picks one.

### Added
- **`meta.not_for` on every block, and a `Not for:` list on every block line in `llms.txt`.**
  Picking the wrong block is the most common selection error, and the block list an agent
  scans showed only intent and `use_when`. Each usage module already carried the answer as
  `alternatives` ("reach for X instead when…", 208 entries across 105 modules), so the new
  field is derived from them — `when → name`, joined by semicolons — never written a second
  time, and cannot drift from the usage guide. Example (pricing): *Not for: you're describing
  capabilities in general, not comparing specific paid tiers against each other →
  feature-section; the user has already chosen a plan and is now reviewing a specific purchase
  → order-summary.* Guards: `registry-meta.test` fails on a block without one (add an
  `alternatives` entry to its usage module); `build-llms.test` checks every block line carries
  its list. `llms.txt` grows 53 → 65 KB; the rules file installed in apps is unchanged (its block
  index is names + titles by budget).

## [0.11.0] — 2026-09-23

`@quill/check` — a self-check agents run in their own app. Spec:
`docs/superpowers/specs/2026-09-23-quill-check-design.md`.

### Added
- **`npx shadcn@latest add @quill/check` → `scripts/quill-check.mjs`.** Quill's rules were
  reading material; nothing told an agent when it broke one. `node scripts/quill-check.mjs`
  lists every place the app's code stepped outside the system, each with the fix to write:
  stock Tailwind colours (`bg-white` → `bg-background` or `bg-card`, with the role's intent
  line), raw colour values (the nearest Quill colours named), bracket values where a token
  exists (`text-[13px]` → `text-sm`; `text-[var(--accent-pigment-text)]` →
  `text-accent-pigment-text`), retired names (`indigo-brand` → `indigo`, with the version that
  renamed it), and classes that produce no CSS in *this* app — asked of the app's own Tailwind
  v4, so the file-channel trap ("installed the rules, not the styles") reads as "theme not
  wired", not as typos, and a typo gets its nearest Quill class. Layout brackets (`w-[420px]`)
  are counted, never flagged: Quill does not own composition. Exceptions:
  `// quill-check: allow <rule> — <why>` on the same line, or on its own line above the element;
  a reason is mandatory and every allow is counted in the summary. Exit 1 on findings; `--json`
  for tools; `--dir`, `--css`, `--include-ui`, `--quiet`. Dependency-free; generated from the
  token source and the role intents by `build:check`, so it cannot disagree with the system.
  Guards in `scripts/quill-check.test.mjs`: the generated file must be in sync; a fixture with
  one of each violation must be flagged with the expected fix; and Quill's own blocks, lib and
  examples must run clean.
- The agent-rules file, the registry docs and `llms.txt` tell agents to run it after every
  UI change.

### Changed
- `kanban` avatar initials: `text-[10px]` → `text-2xs` (11.2 px) — the check's first finding on
  Quill's own code; six Figma layers updated, page re-stamped. The Google "G" mark's four brand
  hex fills in `login-oauth` and `signup-social` carry allows with their reason.

## [0.10.14] — 2026-09-22

One rule for Fraunces: every Fraunces text is soft. Decided 2026-09-22 after the axes audit
(`docs/audits/2026-09-22-fraunces-axes-audit.md`, "Follow-up").

### Changed
- **`font-heading` text takes the text preset.** A CardTitle, a stat figure, a wordmark — Fraunces
  set by class on a div or span, 88 of the 109 Fraunces texts in the shipped blocks — rendered
  the font's stock shapes while the `h2` beside them was soft (SOFT 50). A base-layer rule in both
  CSS cuts, `.font-heading:not(h1, h2, h3, h4, h5, h6) { font-variation-settings:
  var(--fraunces-text) }`, gives them the same preset; `h1–h6` keep their element rules (`h1` =
  display), and `.fraunces-accent` / `.fraunces-caption` still win. The theme file carries it, so
  it reaches the file and CLI channels alike with no payload change. Guard:
  `repo-invariants.test.mjs` fails if either cut loses the rule.
- **`--fraunces-text` no longer pins optical size.** It was `"opsz" 24`, and it now serves every
  Fraunces text from a 15 px card title to a 48 px section headline; optical size follows the
  render size instead (what Figma does too). Display, accent and caption keep their pins.
- **Text and caption set `WONK 0` explicitly.** The font defaults WONK — the off-kilter glyph
  set — to 1, and neither preset named it, so every `h2–h6` and caption had it on while DESIGN.md
  says "accents only". Visible mainly in the swash ampersand and a few widened glyphs. Guard in
  `quill.tokens.test.mjs`: every preset names WONK, and only the accent turns it on.
- **Figma follows.** The 7 Fraunces text styles (Display/XL·L·M, Heading/L·M·S → SOFT 50 ·
  WONK 0; Accent → SOFT 100 · WONK 1) and 56 main-component layers set; the five overlay titles
  re-attached to `Heading/S`. Read back across all 45 Fraunces-bearing roots, instances included:
  911 of 911 matched layers exact, 0 off on axes. Unpublished — publish after merge.

## [0.10.13] — 2026-09-22

Fraunces axes: the four presets now render everywhere, not only on the site. Audit:
`docs/audits/2026-09-22-fraunces-axes-audit.md`.

### Fixed
- **`SOFT` and `WONK` were silently ignored in every app and in Storybook.** The token
  presets (`--fraunces-display` opsz 144 · SOFT 50 · WONK 0, `--fraunces-text` opsz 24 ·
  SOFT 50, `--fraunces-accent` SOFT 100 · WONK 1, `--fraunces-caption` opsz 14 · SOFT 100)
  set two axes that the theme's Google Fonts import never asked for
  (`Fraunces:ital,opsz,wght`), so the served font file had no `SOFT` or `WONK` axis (read from
  the woff2's `fvar` table) and `font-variation-settings` for them did nothing. Only the site,
  which self-hosts Fraunces through next/font with all four axes, showed the presets; the shipped
  theme, the CLI payload and Storybook rendered the font's defaults, SOFT 0 / WONK 1 — which is
  also what the Figma library carried, so Figma matched what shipped and the site was the odd
  one out. Chromium-proven on a fixed element: under the old import `SOFT 0` and `SOFT 100`
  render pixel-identical; under the new one they differ. The import in `registry/themes/quill.css`
  (and so the CLI payload), `.storybook/preview-head.html` and `.storybook/manager.ts` now
  loads `Fraunces:ital,opsz,wght,SOFT,WONK@…`. Cost: about 15 KB more per Fraunces subset file
  a page loads (20 → 34 KB). Guard: `repo-invariants.test.mjs` fails when any Fraunces import
  omits an axis a preset names.
- **The site's Fraunces had no italic faces.** `Fraunces()` in `src/app/layout.tsx` declared no
  `style`, so next/font shipped the upright faces only and the accent word and captions
  rendered a synthesised italic on quilldesignsystem.com while apps got the true italic. Now
  `style: ["normal", "italic"]`.

### Changed
- **Figma text carries the presets, per element.** Code applies a preset by element — `h1`
  → display, `h2–h6` → text, `.fraunces-accent`, `.fraunces-caption` — and a `font-heading`
  div such as CardTitle gets none (the font defaults). The type-audit harness now records the
  browser's computed `font-variation-settings` per text and each Figma layer's
  `variationSettings`, and compares SOFT/WONK on every Fraunces layer (`opsz` is not exposed by
  Figma, which runs optical sizing itself). Run on 94 roots / 1,363 layers: 911 matched, 14 off
  on axes — every one an `h1`/`h2`/`h3` — plus the five overlay titles (AlertDialog, Dialog,
  Drawer, Sheet ×2: `font-heading` on an `h2`, closed in the stories so the DOM never saw them).
  16 layers set (`h1` → SOFT 50 · WONK 0; `h2`/`h3` → SOFT 50); the two template instances
  inherit; the 5 overlay titles detach that property from `Heading/S`, which the Card title
  (a `div`) keeps at the defaults. Re-dumped: 911 of 911 matched layers exact, 0 off on axes.
  Storybook proven live: the hero `h1` renders differently with SOFT or WONK forced.
  `scripts/figma-type-audit/README.md`.

## [0.10.12] — 2026-09-22

Four block-vs-docs design calls, decided 2026-09-22, applied to the blocks and written into
the role source so the docs, `llms.txt` and the agent-rules file say one thing.

### Changed
- **One card-outline rule.** Anything that reads as a card — a `bg-card` surface, a floating
  panel, a hand-built tile — takes the Card primitive or its ring, `ring-1 ring-foreground/10`;
  `border-border` is for list, table and Calendar wrappers, the dashed edge of a dropzone, and
  a selectable tile whose checked state swaps to `ring`. The docs disagreed with themselves
  (`input` said card outlines are `border`; the ring tint said the ring is "around a Card"),
  which is how 3 hand-built cards got the ring and 12 blocks got a border. Reclassified: six
  move to the ring — `kanban` (task cards), `testimonial`, `announcement-banner`, `chat`,
  `cookie-consent`, `command-palette` (a floating panel, as Popover) — and six keep
  `border-border` on purpose: `data-table`, `search-results`, `calendar-range`,
  `calendar-page`, `checkout` (selectable tiles), `empty-state` (dashed). The Do/Don't stories'
  27 hand-built tiles follow. Figma: the ten frames' strokes rebound from `semantic/border` to
  `tint/foreground/10` (1px inside, the Card twin's paint, copied); pages re-stamped.
- **`feature-section` eyebrow is the quiet recipe.** It was `text-primary` — which in Quill is
  *ink*, not the accent (`primary` is the action role; its intent line says never brand colour
  or emphasis) — so it rendered a full-ink uppercase kicker where `faq`, `team-section` and
  `stats-band` use `text-ink-muted`. Now `text-ink-muted`. Figma eyebrow rebound.
- **`hero` and `feature-section` no longer force `text-foreground` on the section root.** The
  base layer already sets body copy to `--ink-soft` and headings to `--ink`; the override made
  their paragraphs darker than every other block's. Every visible text in both blocks names
  its own colour, so nothing rendered changes; the Figma pages carry explicit bindings and
  needed no edit.
- **`stats-band` figures take a named class.** `text-[var(--accent-pigment-text)]` →
  `text-accent-pigment-text`, a new utility for the accent's AA text cut (spelled like its
  variable, as the naming guard requires). DESIGN.md's own eyebrow recipe told agents to write
  the bracketed form; it now names the class. Same value, same Figma binding
  (`semantic/text-accent-color`).

## [0.10.11] — 2026-09-22

Dusk / Classic / Intelligent QA sweep — every story rendered with axe under each of the
four non-default themes (395 stories × 4). Classic Light and Classic Dark were clean; one
token moved for Dusk and Intelligent.

### Fixed
- **Placeholder text failed AA on dark-theme fields.** In every dark colour scheme the
  stock field primitives (Input, Select, InputGroup, Combobox, OTP, outline Button) paint a
  30 % wash of `--input` (`line.control`) over the surface they sit on, and placeholder
  text and InputGroup addons are `--muted-foreground` on that wash. `ink.muted` cleared
  4.5:1 on the page, card and well — the grounds the contracts checked — but not on the
  wash: 4.19:1 in Dusk inside a card, 4.29:1 on the Intelligent page and 3.88:1 in an
  Intelligent card. A Select renders its placeholder as real text, so axe caught it in 11
  stories. `ink.muted` is lifted the least that clears the wash over the card, hue kept:
  Dusk `#A89880 → #AFA08A` (+8 % toward white), Intelligent `#93927C → #A09F8C` (+12 %);
  every other ground gets more contrast (6.3–7.1:1 on page and card). `line.control`
  could not move instead — it sits 0.34 above its own 3:1 boundary rule. Muted text in
  those two themes reads a shade lighter; nothing else changes. Figma `color/ink-muted`
  Dark updated in place (Intelligent is not a Figma mode by decision). New contract in
  `quill.tokens.test.mjs` guards muted ink on the field wash over the card in every dark
  scheme.
- **`HoverCard` "Link Preview" story used `text-blue-600`.** A stock Tailwind blue that
  ignores the theme — 3.34:1 on Dusk, 3.64:1 on Intelligent, 4.0:1 on Classic Dark. Now
  `text-link`. Story-only; nothing shipped changes.

### Added
- **`npm run test-storybook:theme`** — the story suite with axe under a forced theme
  (`QUILL_THEME=dark|classic-light|classic-dark|intelligent`), plus
  `scripts/theme-qa/summarise.mjs` to read the reports. Each story also asserts the wrapper
  carries the requested `data-theme`, so a run that quietly rendered Dawn fails. Not in CI
  (four extra passes); run it after any token change. `scripts/theme-qa/README.md`.
- `.storybook/preview.tsx` is now inside the `tsc` program (the harness imports it; TypeScript's
  `**/*` skips dot-folders, so it never was) — one latent index type fixed.

## [0.10.10] — 2026-09-22

State axis, tranche 4 — the axis is complete (CRA-221). Nothing an app receives changes.

### Added
- **Figma: the list twins carry their item states.** DropdownMenu and ContextMenu (Focus,
  Disabled on an item), Menubar (Hover, Open on a trigger), Combobox (Highlighted, Disabled),
  Command (Disabled), Accordion (Hover, Focus, Disabled on a trigger), Table (Hover,
  Selected on a row), Breadcrumb (Hover on a link) — 23 variants, each state from the
  classes, shown on the second member so every child stays a frame and the parity
  signature holds. With this, every twin whose code carries state styling has every state
  the code styles, one to one: 36 primitives enumerated, 14 sets built across four
  tranches (0.10.7 – 0.10.10), 8 tints declared for the rings and washes. ToggleGroup and
  Pagination compose Toggle and Button instances, whose sets carry the states; the
  overlays' `data-open` is the twin itself; the remaining primitives with state styling
  have no twin. Build log: `figma/components/README.md`.

## [0.10.9] — 2026-09-22

State axis, tranche 3 (CRA-221). Nothing an app receives changes.

### Added
- **Figma: Badge, Tabs, Slider, Input OTP, Input group and Label carry every state the code
  styles** — 51 new variants. Badge: Hover (as a link, per variant), Focus, Invalid. Tabs:
  Hover, Focus, Disabled on the inactive trigger. Slider: Hover, Focus and Active (each
  `ring-3` on the thumb — identical by design, three variants because the code names
  three states) and Disabled. Input OTP: Focus on the active slot, Invalid, Disabled. Input
  group: Focus, Invalid, Disabled on both layouts. Label: Disabled. Defaults keep their
  ids. `tint/secondary/80` declared for the secondary badge's link hover. Build log:
  `figma/components/README.md`.

## [0.10.8] — 2026-09-22

State axis, tranche 2 (CRA-221). Nothing an app receives changes.

### Added
- **Figma: Button and Toggle carry every state the code styles.** Button's 48 variants
  gain Hover · Focus · Invalid · Active · Disabled (288 variants); Toggle's 12 gain Hover ·
  Focus · Invalid · Disabled (60). Each state is derived from the cva per variant — the
  default button hovers to `bg-primary/80`, outline and ghost to `bg-muted`, secondary to a
  5% ink mix, destructive to `bg-destructive/20`, link to an underline; the destructive
  button's focus uses its own `border-destructive/40` + `ring-destructive/20`; Active is
  the 1px `translate-y-px`. Defaults keep their ids. Three tints declared for it:
  `tint/primary/80`, `tint/foreground/5` (the `color-mix`, rendered as a stacked fill),
  `tint/destructive/40`. Build log: `figma/components/README.md`.

## [0.10.7] — 2026-09-22

State axis, tranche 1 (CRA-221). Nothing an app receives changes; this is the Figma library
and its build log.

### Added
- **Figma: the six form controls carry every state the code styles.** Input, Textarea and
  Select (trigger) became component sets with State = Default · Focus · Invalid · Disabled;
  Checkbox, Radio and Switch cross their Checked axis with the same State (2 → 8 variants
  each). 36 variants, derived from the classes: Focus = `border-ring` + `ring-ring/50`,
  Invalid = `border-destructive` + `ring-destructive/20` (a checked box keeps
  `border-primary`), Disabled = `opacity-50` and `bg-input/50` on fields. Every default
  keeps its node id and children, so the daily parity check is unaffected. The ring is
  geometry, not an effect — a drop shadow with spread draws nothing on a fill-less frame,
  verified by pixel sampling; a locked `Ring` child with a 3px outside stroke bound to the
  tint renders exactly as a CSS box-shadow ring does. Recipe and the remaining tranches in
  `figma/components/README.md`.

## [0.10.6] — 2026-09-22

Groundwork for the State axis (CRA-221: every state the code styles exists on its Figma
twin, one to one). Nothing an app receives changes.

### Added
- **Three sanctioned tints for control states.** Every form control shares one recipe in
  code — focus is `border-ring` plus a 3px `ring-ring/50` (22 uses), invalid is
  `border-destructive` plus `ring-destructive/20` (16), a disabled field washes with
  `bg-input/50` (6) — and none of those opacities existed as a Figma variable, so a
  focus ring drawn in Figma would have died inside the first nested instance. `tint/ring/50`,
  `tint/destructive/20` and `tint/input/50` are declared in the token source with their
  use-for / never-for lines, created in the library by the sync (3 created, 13 updated in
  place) and recorded for the parity bot. Not declared: the dark-theme-only `/40` and
  `/80` variants — a tint carries one alpha across modes.

## [0.10.5] — 2026-09-22

Pass 2 of the Figma type audit: the per-layer work. Nothing an app receives changes.

### Changed
- **Figma: every text layer now carries the type metrics its code twin renders.** Where
  pass 1 fixed four shared styles, this pass settled the layers a style cannot — by
  fixing main components first so their instances follow, then the pattern pages'
  own layers, then the few instance overrides a context demands:
  - **Styles:** `Label/Form` added (Raleway Medium 13.6px on a 100% line — the Label
    primitive's `text-sm leading-none font-medium`; 34 form labels rendered that while
    their twin bound `Label/Default`), and `Eyebrow` takes its size's paired line
    (100% → 133.333%). `TYPED_METRICS` now holds six styles; `Label/Form` is the one
    typed value that agrees with code.
  - **Main components (38 texts):** Label → `Label/Form`; Avatar fallback → `Text/sm`;
    Button `xs` → `Label/Small` (code is `text-xs`; the audit could not isolate it, every
    variant says "Button"); Button `sm` → 12.8px on the body's 170% line, Medium — code is
    stock shadcn's `text-[0.8rem]`, which sets no line height, and stock primitives are
    not edited; Tone badge labels → 11.2px / 170% / 10% tracking; Tabs triggers →
    `Label/Default`.
  - **Pattern pages (104 own layers):** card titles to Fraunces weight 500 through the
    variation axis (the file has no Medium instance; SOFT and WONK untouched), text inside
    `h1`–`h6` to −3% tracking, `leading-relaxed` copy to 162.5%, stat numerals, the
    responsive headlines at their desktop step (hero 48 → 88px, feature-section 32 → 48),
    kanban avatar initials to 10px.
  - **Instance overrides (14):** Button-sm and Tone-badge labels sitting in `text-sm`
    contexts inherit a 142.857% line in code, not the body's 170%; small avatars in the
    sidebar are `text-xs`.
  Re-audited on a fresh dump of all 94 roots: **867 of 871 matched layers exact (99.5%)** — 206 (24%) before pass 1, 657 (75%) after it. The four layers still off at measurement time were single instance overrides (a plain-weight label, a button in a `text-sm` context, a badge, a footer link) and were set afterwards, each verified by read-back. The 206 unmatched layers are placeholder copy in component twins that no story renders; they are unchanged.
- **The audit reads the rendered weight.** A variable-font axis does not change the
  style name, so Fraunces at weight 500 read as "Regular" and 38 correct layers scored as
  off; the dump snippet now records `fontWeight` and the comparison prefers it. The
  browser side is re-captured from the post-0.10.3 build, so the seven blocks that
  rendered Georgia no longer count as family mismatches.

## [0.10.4] — 2026-09-22

Pass 1 of the Figma type audit. Nothing an app receives changes.

### Changed
- **Figma: four text styles take the line height their size renders in code.** The audit
  (0.10.3) found the code's answer nearly uniform per style — 207 of 227 matched `Body/S`
  layers render exactly `text-sm`'s 13.6px on a 142.857% line, while the style held
  160% — so these are style-level changes, not a layer-by-layer pass:

  | style | was | now |
  |---|---|---|
  | `Body/S` | 160% | 142.857% (`text-sm`) |
  | `Body/XS` | 150% | 133.333% (`text-xs`) |
  | `Label/Default` | 140% | 142.857% (`text-sm`, Medium) |
  | `Label/Small` | 140% | 133.333% (`text-xs`, Medium) |

  In the sync snippet they say `leading: 'paired'` — the size's own line height from the
  export — which clears three of the ten hand-typed values in `TYPED_METRICS` and corrects
  `Body/XS`, which had been given the `ui` role (150%) though nothing at `text-xs` renders
  it. Run in the library: those four styles moved, nothing else; the 445 layers bound to
  them (all auto-height, none fixed) reflowed 2–3 px shorter per line. Re-audited on a fresh dump of all 94 roots: **657 of 871 matched layers now exact (75%), up from 206 (24%)**; line-height mismatches 631 → 156. A QA pass compared every pattern and template page against its Storybook capture after the reflow: 49 of 50 clean — no clipped text, no overlap, no frame that failed to shrink. The one flag (the app-page template's stat-card delta row, 159 px in a 154 px card) is a horizontal overflow from the 672 px composition, present before this change; it is on the pass-2 list.

## [0.10.3] — 2026-09-21

### Fixed
- **Seven shipped blocks rendered their display type in Georgia, not Fraunces.** `hero`,
  `navbar`, `footer`, `error-404`, `testimonial`, `feature-section` and `dashboard` set
  the face with `font-[family-name:var(--font-fraunces,Georgia,serif)]`. `--font-fraunces`
  is set by next/font in the Quill **site's** layout and nowhere else — not the shipped
  theme file, not the CLI payload, not Storybook — so everywhere but quilldesignsystem.com
  the fallback won: the hero headline, the wordmark and the 404 numeral were Georgia in
  every app and in every story. They use `font-heading` now, as the other 14 display
  uses in the blocks already did. Browser-checked before and after: Georgia → Fraunces on
  each. The Do / Don't pair stories for Testimonial and Error 404 hand-built the same
  class and moved with them, and the Typography docs page drew its "Fraunces" specimens
  through the same variable. Found by the Figma type audit: Figma had it right.
- **Guard: shipped code reads no CSS variable an app never receives.** The utility check
  could not see this — a bracketed value with a fallback always "resolves". Quill-shipped
  code reads eight variables in all; the only ones outside the theme are the
  `--color-<series>` names a `ChartContainer` defines at runtime.

### Added
- **The Figma type audit** (`scripts/figma-type-audit/`, report in
  `docs/audits/2026-09-21-figma-type-audit.md`): every Figma text layer's size, line
  height, tracking, weight, family and case against the browser's computed style for the
  same words. First run: 1,077 layers in 94 roots, 871 matched, **206 exact (24%)**, 631
  off on line height. The answer is nearly uniform per style — 207 of 227 matched
  `Body/S` layers render exactly `text-sm`'s 13.6px / 142.857% — so four style-level
  changes settle most of it. No Figma layer is changed by this release.

## [0.10.2] — 2026-09-21

### Fixed
- **`dark:` follows Quill's dark themes in an app.** Stock shadcn primitives carry 71
  `dark:` tweaks (`dark:bg-input/30`, `dark:aria-invalid:ring-destructive/40`…). A stock
  app defines that variant as `.dark *`, so on `data-theme="dark"` none of them fired:
  Dusk, Classic Dark and Intelligent rendered differently in an app than in Storybook,
  where the site defines the variant. The `quill` item now ships
  `@custom-variant dark (&:is(.dark *, [data-theme="dark"] *, …))` in its `css` field —
  the CLI writes the at-rule into the app's main stylesheet, where Tailwind processes it.
  The rule keeps `.dark *` on purpose: Tailwind honours the last definition of a custom
  variant (compiled: stock then ours → ours), and an app toggling shadcn's stock class
  must keep working. Derived from the theme list, so a new dark theme joins by itself.
  The theme **file** cannot carry it (it is imported outside the Tailwind entry), so the
  theming docs now give file-channel apps the one line to add. None of Quill's own
  blocks uses `dark:`; they re-cut through the tokens.
- **`onboarding`: the progress track was invisible to WCAG 1.4.11.** The block
  hand-builds its bar, and drew the empty track in `muted` — 1.07 to 1.25:1 against the
  page and the card in every theme, where a non-text boundary needs 3:1. It is `input`
  now (3.04 to 4.56:1), the role the Progress primitive took for the same reason in
  0.9.39 and the one the role guidance names for "the empty track of a switch, slider or
  progress bar". The only hand-built track in the shipped blocks; the Figma twin's track
  (`585:80`) is rebound to `semantic/input` to match.

## [0.10.1] — 2026-09-21

Closes step 5 of the token-unification plan, and fixes what a dry run of the CLI
install into tech-careers turned up. An app on the file channel receives nothing new
but one sentence in the agent rules; an app installing through the CLI receives a far
smaller, cleaner merge.

### Changed
- **The sanctioned tints are declared in the token source.** Which opacities the system
  uses on purpose (`destructive` at 10%, `muted` at 50%, the four ToneBadge washes…)
  was a table inside the Figma sync snippet — a design decision the token source knew
  nothing about. It is now `tokens.tints`; the export resolves each to the variable it
  is cut from (`Tints`), the sync reads that, and `roles.test.mjs` fails if the snippet
  grows a table of its own again. Re-run in the library: 0 created, 13 updated, no
  value or scope changed.

### Fixed
- **A CLI-installed app got 271 classes nobody asked for.** The shadcn CLI registers
  every colour in `cssVars.light` as a `--color-*` theme key, and Quill put all of
  `:root` there — so `npx shadcn add @quill/quill` wrote `bg-dk-paper`,
  `bg-cd-indigo-deep`, `bg-int-ink` and 268 more into the stylesheet an app's agents
  read (measured with the real CLI in a scratch clone of tech-careers: 103 theme keys
  asked for, 374 written). `cssVars.light` now carries only the contract roles — the
  keys the CLI is built to map — and every other `:root` declaration rides in
  `css[':root']`, which the CLI writes verbatim and registers nothing for. Same
  install, re-run: 134 keys (the 103 asked for plus the CLI's 31 harmless
  self-references for the contract), **no unasked `--color-*`**, every variable still
  declared, theme switching intact.
- **`--space-0_5`, `--space-1_5` and `--space-2_5` never reached a CLI-installed
  app.** The payload builder's pattern did not allow an underscore, so the three
  half-steps were silently dropped from `cssVars`. Found by the new "nothing dropped on
  the way" assertion; they ship now.
- **library-sync would have migrated a file-channel app unasked.** It decided an app
  was CLI-installed by counting `cssVars.light` names in its stylesheet. With that
  field reduced to the contract roles, every stock shadcn stylesheet matches — checked
  against tech-careers' real `globals.css`: 32 of 32 — and the bot would have run
  `shadcn add --overwrite` on it, rewriting its fonts and radii. Detection now counts
  Quill's own variables (`css[':root']`), which no stock app carries: tech-careers as it
  is → not merged; the same app after a CLI install → 270 of 270. Items released before
  the split fall back to the old field.

### Decided
- **`--space-*` stays.** Nothing reads it — not shipped code, not the site, not
  tech-careers — because components write `p-4`. It stays because it is the CSS name
  behind Figma's `space/*` and the documented scale, and dropping a public variable
  buys nothing. What makes that honest is now a test: every `--space-N` must equal the
  step Tailwind renders for `p-N` (0.25rem × N), so the variable and the class can
  never disagree. The docs say to write the class in a component.
- **The six bracketed motion values stay.** All six (`duration-[0.35s]`,
  `ease-[cubic-bezier(0.22,1,0.36,1)]`, three of each) sit in one file,
  `src/components/ui/navigation-menu.tsx` — a stock shadcn primitive Quill restyles
  through tokens and does not ship. Rewriting stock primitive internals is how a system
  drifts off upstream; no shipped block or example uses a motion utility at all.

## [0.10.0] — 2026-09-21

One token, one name. A colour had three spellings — `color/paper/base` in Figma,
`--paper` in CSS, `bg-paper` as a class — and the colour contract every component
speaks was labelled with the name of the library its role names came from. **No CSS
name, class or value changes in this release**: the shipped stylesheet holds the same
473 declarations. What moved is what things are called in Figma, in the token source
and in the docs.

### Added
- **Every colour role says what it is for.** The agent docs named 3 to 12 of the 31
  roles and said when to use none of them — and the names do not explain themselves:
  seven surface roles are three colours (`card` = `popover` = `sidebar`; `secondary` =
  `muted` = `accent`), `primary` is ink, and `accent` is the pale highlight rather than
  the accent. `src/usage/roles.mjs` now carries one *use for / never for* line per role,
  per status role and per sanctioned tint, grounded in how shipped code uses each
  (842 class uses measured; counts and examples in `docs/drafts`). One source, four
  outputs: a generated span in DESIGN.md, the Tokens section of llms.txt, a compact
  1.8 KB form in the agent-rules file apps install (its budget moves 18 → 19.5 KB for
  this and nothing else), and Storybook's Colors page. Two rules the names hide are
  now written down: list and menu items highlight with `accent` while standalone
  controls and table rows wash with `muted`; a prose link follows the accent while a
  link-styled Button is ink. `ring` has a second sanctioned job: the one selected or
  featured item in a set.
- **Status roles have classes: `text-success`, `text-warning`, `text-info`,
  `text-working`, `text-queued`, `text-link`.** Six of the eight status roles were read
  nowhere in the repo and no utility reached them, so an agent had no way to write a
  success or warning colour. Each clears 4.5:1 as text on page, card and well in all
  five themes (the existing contrast test); none is sanctioned as a fill.
  `--text-accent-color` stays a variable — the theme applies it to `a` and
  `.fraunces-accent`.

### Changed
- **The colour contract is named `semantic`.** The 31 roles components speak
  (`bg-background`, `text-muted-foreground`, `border-border`) stay shadcn-compatible,
  so stock primitives and third-party blocks still land on Quill's palette with no
  edits — but the contract is Quill's own and is now named for what it is. Token source
  `shadcn` → `semantic`; Figma `shadcn/*` → `semantic/*`; the export's five
  `Theme` buckets → one `semantic` group of 39 (the 31 roles plus the eight status and
  accent roles: `text-accent-color`, `link`, `success`, `warning`, `danger`, `info`,
  `working`, `queued`, now `tokens.status` in the source).
- **A Figma variable is its CSS name with one group level.** `color/pigment/terracotta/deep`
  → `color/terracotta-deep`, `color/line/base` → `color/line`, `spacing/2_5` →
  `space/2_5`, `corner-radius/lg` → `radius/lg`, `type/sm` → `text/sm`. The rule lives
  in `build-tokens.mjs`: the export carries every variable's `name` and, where it
  differs, its `legacyName`. 121 variables were renamed **in place** in the library —
  the same 155 ids before and after, so every binding survives. The sync now finds a
  variable under its legacy name and renames it rather than creating a twin beside it
  (it upserts by name, so a re-run under new names would have orphaned every binding);
  re-run against the library: 0 created, 0 renamed.
- The parity bot reads names from `figma/sync-state.json`, never from Figma, so the
  repo's tables moved with the rename: 181 names there, 694 in
  `figma/pattern-baseline.json`, the three name shapes `classFor()` parses, the drift
  fixtures, both Figma skills and the build log.

### Deprecated
- **Eleven aliases that duplicated the contract** (ten surface, text and border aliases, and `--danger`, which is `--destructive`). No shipped component and no utility
  ever used them. They are still emitted, so an app that wrote `var(--text-strong)`
  keeps its colour; they are gone from the docs, parked in Figma as `deprecated/*`
  (hidden from publishing, never deleted — a consuming file may be bound to one), and
  `deprecated-tokens.test.mjs` (now `retired-tokens.test.mjs`) keeps them out of this repo's code. Removal in a later
  minor. Use instead:

  | retired | use |
  |---|---|
  | `--surface-page` | `--background` · `bg-background` |
  | `--surface-card` | `--card` · `bg-card` |
  | `--surface-well` | `--muted` · `bg-muted` |
  | `--text-strong` | `--foreground` · `text-foreground` |
  | `--text-body` | `--ink-soft` · `text-ink-soft` |
  | `--text-muted-color` | `--muted-foreground` · `text-muted-foreground` |
  | `--text-on-ink` | `--primary-foreground` · `text-primary-foreground` |
  | `--border-card` | `--border` · `border-border` |
  | `--border-field` | `--input` · `border-input` |
  | `--border-divider` | `--line-faint` |
  | `--danger` | `--destructive` · `text-destructive` |

### Fixed
- **DESIGN.md told agents to "reach for" tokens that do nothing.** Its semantic-alias
  list named three variables that never existed (`--text-muted`, `--text-accent`,
  `--accent-pressed`), called `--accent` terracotta when it is the pale hover surface
  (`paper-deep`), and listed the ten aliases above, which no class can reach. The
  section is now generated from `roles.mjs`; a guard fails on a retired or
  never-existing name in DESIGN.md, PRODUCT.md, AGENTS.md, README.md, llms.txt or the
  agent-rules file. `token-truth.test.mjs` now reads DESIGN.md and PRODUCT.md as well,
  and on its first run found five more variables defined in neither stylesheet:
  `--focus-ring`, `--focus-ring-danger`, `--scrim`, `--shadow-btn-hover` and
  `--grain-noise` (plus `--tracking-wide`, now `tracking-label`). Focus is `--ring`, the
  accent's text cut, in every theme. DESIGN.md also listed CTAs under moss (actions are
  ink) and links under indigo (links follow the accent).
- **Figma: every icon was bound to a retired variable.** The icon sync preferred
  `text/strong` for the 91 glyph fills and `surface/page` for the gallery ground —
  the Icons page was outside the earlier binding audit. Both now bind
  `semantic/foreground` / `semantic/background` (the same ink and paper, so nothing
  moved), in the library and in `figma/sync-icons.figma.js`.
- `mail-shell` hovered its thread rows with `muted`; list items highlight with `accent`
  (the same colour, the right name).
- The site's own page used six of the retired aliases through bracketed values
  (`text-[var(--text-strong)]`); it speaks the contract now (32 swaps, each to the same
  primitive).

## [0.9.61] — 2026-09-21

### Added
- **Every type size declares the line height its class renders.** `text-sm` has always
  drawn 13.6px on a 142.857% line, `text-base` on 150%: Tailwind's default pairings,
  inherited silently when Quill re-cut the sizes and written down nowhere. They now
  live in the token source (`textLeading`) and ship under Tailwind's own key
  (`--text-sm--line-height`), so the `text-*` utilities read them with no new class to
  learn. **Nothing renders differently** — a before/after compile of all ten sizes
  resolves to the same ratios; `2xs` still inherits. The type table in DESIGN.md,
  llms.txt and the agent-rules file gained a generated Line column.

- **Leading and tracking roles: `leading-display / -heading / -ui / -reading`,
  `tracking-display / -label / -eyebrow`.** The scale was documented as numbers to type
  (`leading-[1.7]`, `tracking-[0.15em]`) under the names snug / tight / wide — names
  Tailwind already owns with other values (`leading-snug` is 1.375, `tracking-wide`
  0.025em) and that shipped components use, so redefining one would re-space text that
  never asked. Roles are named for the text they set, which also tells an agent when to
  reach for one. Each ships as a class and as a variable. The base layer (`body`,
  `h1`–`h6`) now reads them instead of typing 1.7 / 1.2 / 1.05 / −0.03em in two
  stylesheets, and the 8 bracketed values in shipped code (hero, faq, feature-section,
  stats-band, team-section, invoice, ToneBadge) plus 12 on the site became roles. **Every
  swap is value-identical** (compiled side by side), and Tailwind's own names still hold
  Tailwind's values. Only values shipped code uses earned a token: the documented
  −0.02em and 0.2em had no user and are gone from the docs. Guards:
  `build-tokens.test.mjs` (roles ship; none reuses a Tailwind name) and
  `type-metrics.test.mjs` (no bracketed value where a role names it; no typed number in
  the base layer).

### Fixed
- **Figma's text styles read their family and size from tokens.** They were the one
  layer typed by hand beside the tokens, and had drifted where nothing checked:
  Heading/S and Body/L sat at 18px while `lg` is 18.4, and the Eyebrow at 11 while
  code and DESIGN.md both say `text-xs` (12). The sync snippet now names token keys
  and resolves them from the export; all three are corrected in the library. It also
  generates one `Text/<size>` style per `text-*` utility (size + line height), so a
  layer whose code twin is a bare `text-sm` has an exact style to bind to instead of
  Body/S at 160%. `scripts/figma-text-styles.test.mjs` runs the resolution against the
  real export. Curated styles take a leading or tracking role wherever their value
  already equals one (re-run in the library: 23 updated in place, none moved). Still
  typed, in a list that may only shrink: nine values that are no role and mostly
  disagree with code (every h1–h6 tracks at −0.03em, not −2 or −1; `text-sm` draws a
  142.857% line, not 160 or 140) — moving them re-spaces bound layers, so they wait for
  a visual pass — and `Accent` at 28px (no token holds an inherited size).

## [0.9.60] — 2026-09-21

### Changed
- **The indigo utilities are spelled like their variable: `bg-indigo`,
  `text-indigo-deep`.** Every other pigment's class already matched its CSS variable
  (`--moss` → `bg-moss`, `--teal` → `bg-teal`); indigo alone shipped as
  `bg-indigo-brand` for `--indigo`, on the 0.8.29 reasoning that the plain name belonged
  to Tailwind. It does not: Tailwind defines only numbered shades (`indigo-500`), and a
  compile holding both shows `bg-indigo` reading `var(--indigo)` with `bg-indigo-500`
  untouched, which is how `teal` has always shipped. The mismatch had already cost one
  bug (0.8.29: ToneBadge asked for `bg-indigo` and rendered an unstyled chip).
  `indigo-brand` and `indigo-brand-deep` stay as deprecated aliases, so an app on the
  old spelling keeps its colour. ToneBadge, the theme selector's accent swatch and its
  story use the new names, and `build-tokens.test.mjs` now fails on any colour utility
  named differently from the variable it reads.
- **Dependencies.** The two Dependabot merges the release bot had queued as 0.9.59 ride
  in this release, which supersedes that proposal: `next` and `eslint-config-next`
  16.3.4 → 16.3.5, `@material-symbols/svg-400` 0.47.2 → 0.47.4, `tailwind-merge`
  3.6.0 → 3.7.0, `@types/node` 24.13.4 → 24.13.5.

## [0.9.58] — 2026-09-19

### Fixed
- **Figma: Accordion twin re-cut to the code's anatomy.** A property-level check of
  the Accordion (computed styles from the live story vs the twin's node dump) found the
  twin still off in nine ways the screenshot pass had accepted: trigger text at
  Body/Base 15.2 px Regular instead of text-sm 13.6 px Medium with the h3-inherited
  −0.03em tracking; item padding 16 instead of `py-2.5` (10); a hand-drawn 18 px
  chevron beside the label instead of a 16 px `icon/keyboard_arrow_down` at the right
  edge; content in muted-foreground instead of the shipped body colour (`ink-soft`);
  a bottom rule under the last item (`not-last:border-b`); and placeholder copy. Fixed
  in place; the baseline text map follows. Remaining, by design of the tools: Figma
  rounds line height to whole pixels (19 vs 19.43), so ruled items measure ≤ 1 px
  shorter than the DOM.

## [0.9.57] — 2026-09-19

### Changed
- **Figma: every pattern page and template is a master component.** The 47 mirrored
  pattern frames were converted in place to main components (same pages, new node ids,
  code-twin descriptions), and the three page examples in `registry/examples` now exist
  as `❖ Example: app page / auth page / marketing page` template components composed
  from the block components as instances. `figma/sync-state.json` gained a `templates`
  map and the pattern guards (coverage, content parity, re-stamp, the daily presence
  check) cover templates exactly like blocks (`scripts/figma-stamp.mjs sourcePath`).
- **Figma: tint variables.** The opacity modifiers code puts on tokens
  (`bg-destructive/10`, `ring-foreground/10`, `bg-muted/50`, the ToneBadge pigment
  tints, …) are now 13 alpha-carrying `tint/*` variables in the Primitives collection,
  derived per mode by `syncTints()` in `figma/sync-foundations.figma.js`; 97 tinted
  paints bind them. A paint-level opacity on a bound colour is dropped when a component
  is instanced inside another component — the template pages drew every tinted badge
  and card ring solid until this change.

### Fixed
- **Figma ↔ Storybook visual parity sweep** (44 twins, 47 pattern pages, 3 templates,
  compared by screenshot against the Storybook render, then re-verified by an
  independent QA pass with pixel samples). Drift found and fixed in Figma: destructive
  Badge drawn solid (label invisible) and its stat-cards instance; unchecked Checkbox and
  Radio had no border; checked Radio drawn inverted; checked Checkbox glyph thin and
  grey; destructive Alert had a destructive border; InputGroup send arrow drawn
  ink-on-ink; Breadcrumb, Pagination, search-result titles and the sidebar-nav crumb
  drawn muted although they are links; Pagination active cell filled instead of
  outlined and missing its Previous/Next labels; Dialog and both Sheet variants had no
  close button; Command search row drawn as a plain row instead of the input-group
  field; Badge link variant underlined at rest; Sheet footer order reversed; Popover,
  Dropdown menu, Context menu and Combobox rings at full strength; every ❖ component
  page on a grey canvas instead of paper.
- `notifications` block: `flex-row` on the grid `CardHeader` was inert, so "Mark all
  read" wrapped under the title — now `flex flex-row`; page re-stamped.

## [0.9.56] — 2026-09-18

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline

## [0.9.55] — 2026-09-18

### Fixed
- **Adopt matcher anchors on a real class string** (CRA-221). When the only class a
  twin derives sits in a one-class cva variant value (Tabs: `default: "bg-muted"`),
  the entry now anchors on the file's first class string instead of giving up; a
  directive such as `'use client'` is never taken for one, so a later repair can
  never rewrite it. Tabs adopts on the next run — 29 of 29.

## [0.9.54] — 2026-09-18

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline

## [0.9.53] — 2026-09-18

### Changed
- **Every mirrored pattern page is now stamped** (CRA-223). The 22 pages built
  in July were rebuilt in Figma from today's blocks — copy, icons, component
  instances and the shipped Card anatomy (16 px spacing, foreground ring at
  10 %, Fraunces titles at weight 500, a muted footer band) — and stamped with
  their block hash, so `figma-restamp.test.mjs` holds 47 of 47 and the content
  check in `figma-pattern-parity.test.mjs` covers every page. Thirteen earlier
  pages still on the old card recipe were patched to the same anatomy.
- **The Figma parity workflow takes a `snapshot` input** that re-reads every
  mirrored frame into `figma/pattern-baseline.json` and opens a PR — the step
  after pages are rebuilt, runnable without a local Figma token.

### Fixed
- **Adopt matcher** (CRA-221): a spacing variable takes its unprefixed
  definition (`[--card-spacing:--spacing(4)]`, not the `data-[size=sm]:`
  override), a left padding is accepted as `pl-N`, and a one-class cva variant
  value (`default: "bg-muted"`) counts as a class string — Card, Tabs and
  Select adopt on the next run.
- **Pattern content expectation** drops Base UI's inline clip-path helper text
  (Progress rendered an "x"), reads `placeholder`/`value` only from fields, not
  from radios or buttons, and lets a chart block (recharts) show more strings
  than the server render, never fewer.

## [0.9.52] — 2026-09-18

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline


## [0.9.51] — 2026-09-18

### Changed
- **Adopt matcher reads code the way it is written** (CRA-221). A class counts
  when it sits behind a variant prefix (`data-unchecked:bg-input`), on an axis
  (`gap-x-2` for `gap-2`), behind a spacing variable the file defines
  (`gap-(--card-spacing)` = `gap-4`), or as `rounded-full` for `rounded-4xl`.
  A candidate may name the base component's file (`alsoIn`) for inherited
  classes, or declare itself detection-only with an `anchor` when its code is
  styled by CSS variables. Thirteen twins were pushed to today's code in Figma
  (Card, Alert, Tabs, Select, Pagination, InputGroup, Dialog, AlertDialog,
  HoverCard, Menubar, Command, ToggleGroup, InputOTP) and Switch's track padding
  unbound, so the remaining sixteen candidates can adopt.

## [0.9.50] — 2026-09-18

### Added
- **Pattern content parity** (CRA-223). `figma/pattern-baseline.json` records
  what every mirrored Figma frame shows (texts, icon components, top-level
  instances, bound variables); the daily run diffs all 47 frames against it
  and names the page when Figma moves. `scripts/figma-pattern-expect.mjs`
  renders every block with react-dom/server, and
  `scripts/figma-pattern-parity.test.mjs` requires each stamped page to show
  exactly the block's strings and carry its icons — the check that would have
  caught the 2026-09-12 copy change on its own. All 25 stamped pages pass.

### Changed
- **Icons on pattern pages are instances** of the `icon/*` components (36
  composed vectors replaced), the Feature section eyebrow reads "Why Quill"
  with the style doing the uppercasing, and `error-404` names `arrow_back`
  instead of rotating `arrow_forward` (page re-stamped).

## [0.9.49] — 2026-09-18

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline (#193)

## [0.9.48] — 2026-09-18

### Added
- **Component coverage guard** (CRA-221). `figma/sync-state.json` now declares a
  status for every file in `src/components/ui`: 15 under the daily check, 29
  candidates (every Wave B / Wave C twin joins ToneBadge and Switch), 13
  declined with reasons (the twelve July deferrals plus the Icon wrapper and
  the ToneBadge site shim). `scripts/figma-component-coverage.test.mjs` fails
  when a primitive has none of the three.

## [0.9.47] — 2026-09-18

### Added
- **Button icon slot in Figma** (CRA-222). The Button twin gains Icon start /
  Icon end booleans and instance-swap properties over the full icon set, with
  the icon colour following each variant; the 24 icon-only variants swap their
  glyph the same way. Every icon button across the 47 mirrored pattern pages is
  now a real instance with its icon on — including the Invoice "Download PDF"
  button that started this — and the buttons the July pages never had were
  added. The daily check's Button baseline carries the new start / text / end
  structure.

### Changed
- **Icon sync is an upsert** (`figma/sync-icons.figma.js`): existing `icon/*`
  components keep their ids (17 had live instances in the Wave B/C twins), new
  ones are created, orphans reported. Re-run 2026-09-18: 91 icons, 40 refreshed
  in place, 51 created.

## [0.9.46] — 2026-09-18

### Added
- **Figma re-stamp guard** (CRA-219). Each mirrored pattern page now records the
  hash of its block source at the last sync (`codeHash` + `syncedAt`) or a
  `stale` reason; the token source records its hash at the last foundations
  sync. `scripts/figma-restamp.test.mjs` fails when a block or the token source
  changes without Figma being re-synced, naming `node scripts/figma-stamp.mjs`.
  25 pages are stamped (the 24 built 2026-09-18 plus Invoice, repaired the same
  day); 22 July pages are declared stale pending CRA-223.

### Fixed
- **Foundations sync writes all four modes** (CRA-220). `sync-foundations.figma.js`
  hard-coded Light and Dark, so Classic Light / Classic Dark values never
  reached Figma after their first build. Re-run 2026-09-18 against the current
  export; the token source is stamped.
- **Figma-side repairs recorded** (CRA-218): ToneBadge tint opacity (the
  bound-paint opacity rule, now in the build log), Kanban column fills, four
  stale pigment values, and the ❖ Invoice page brought to parity with its
  Storybook render.

## [0.9.45] — 2026-09-18

### Added
- **The last four pattern pages in Figma (session C: flows)** — ❖ Signup,
  ❖ Login — OAuth (provider marks inlined from the source; GitHub and Apple
  bound to foreground), ❖ Wizard, ❖ Onboarding. Every block now has a declared
  Figma status: 47 of 51 mirrored, 4 declined with reasons, 0 missing. The
  daily parity run checks all 47 pages are still in place.

## [0.9.44] — 2026-09-18

### Added
- **Ten more pattern pages in Figma (session B: app pages)** — ❖ Dashboard,
  ❖ Data table, ❖ List detail, ❖ Settings, ❖ Tabs page, ❖ Profile card,
  ❖ Notifications, ❖ Search results, ❖ Kanban, ❖ Chat — composed from the
  component twins and now `mirrored` in `figma/sync-state.json`. Coverage:
  43 of 51 blocks mirrored, 4 not built yet, 4 declined.
- **ToneBadge Figma twin** (`❖ Tone badge`, set 577:75): Tone × Size × Solid =
  24 fully token-bound variants matching `registry/lib/tone-badge.tsx`. Data
  table uses it, and the ❖ Invoice "Paid" chip (a plain Badge since July)
  was swapped in place. Listed as a parity-baseline candidate.

### Fixed
- The Figma build log's "Accent" heading, dropped by the 0.9.43 edit, is back.

## [0.9.43] — 2026-09-18

### Added
- **Ten pattern pages in Figma (session A: marketing and shells).** ❖ Hero,
  ❖ Navbar, ❖ Footer, ❖ Feature section, ❖ Testimonial, ❖ Pricing, ❖ Page
  header, ❖ Error 404, ❖ Empty state and ❖ Cookie consent, each composed from
  the component twins (Button, Badge, Separator, Breadcrumb instances) with
  container tokens bound. They are now `mirrored` in `figma/sync-state.json`,
  so the daily parity run checks they stay in place. Coverage: 33 of 51 blocks
  mirrored, 14 not built yet, 4 declined.

## [0.9.42] — 2026-09-18

### Added
- **Block-to-Figma coverage guard.** The block folder has 51 blocks; Figma held
  pattern pages for 23 of them, and nothing said so — the daily parity bot
  watches atoms, and the only record of the pattern pages was a build log.
  `figma/sync-state.json` now carries `patterns`: one entry per block,
  `mirrored` (❖ page + pattern frame ids), `missing` (24, not built yet) or
  `declined` (4, reason recorded). `scripts/figma-pattern-coverage.test.mjs`
  fails when a block has no entry or an entry has no reason; the daily
  `figma-parity` run fetches the mirrored pages at depth 1 and fails when a
  page is gone, renamed, or has lost its frame.

## [0.9.41] — 2026-09-16

### Changed
- **`@quill` is listed in shadcn's registry directory** (shadcn-ui/ui#11915,
  merged 2026-09-16), so `npx shadcn@latest add @quill/<item>` works with no
  `components.json` entry. README and the llms.txt quick start now lead with
  that and keep the URL pin as the fallback. The README's "list everything"
  line said `view @quill/registry`, which fails because the index is not an
  item; it now says `search @quill`, which lists all 58. (CRA-213)

## [0.9.40] — 2026-09-15

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline

## [0.9.39] — 2026-09-15

### Changed
- **Adopted parity entries no longer carry the keys the REST response could
  not fill.** A property with neither a binding nor a raw value (Separator's
  stroke, radius, padding and gap, for instance) warned "not verifiable" on
  every daily run without saying anything. `pruneSnapshot` drops such keys —
  and a null effect style — from every adopted entry, and the ten entries
  already in `figma/sync-state.json` are cleaned the same way once. The check
  skips absent keys, so nothing that could be verified is lost. (CRA-179)

## [0.9.38] — 2026-09-15

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline

## [0.9.37] — 2026-09-15

### Changed
- **Parity adoption matches code the way shadcn writes it, and covers the
  twins the first pass could not name.** The first adoption run brought one
  of fifteen Wave A components under the daily check; the other fourteen fell
  to three causes, all fixed here. A padding binding is now accepted in the
  `px-N` form code writes; derived classes may sit in more than one class
  string (cva keeps variant classes apart from the base — Badge's `bg-primary`
  lives in its `default` variant); a component with no binding that maps to a
  class is adopted for Figma-side detection, anchored on its first class
  string. `figma/sync-state.json` now names all 136 variables in the file
  (read from Figma; the 35 it already named all agreed), and the Button and
  Toggle candidates point at the component sets rebuilt after the August
  audit (`359:267`, `356:183`). A padding re-binding repairs the `px-` form
  in kind. (CRA-179)

## [0.9.36] — 2026-09-15

### Changed
- chore(figma-sync): adopt Figma twins into the parity baseline

## [0.9.35] — 2026-09-15

### Added
- **The Figma parity check can adopt the twins that already exist.**
  `figma/sync-state.json` now lists `candidates` — Wave A's 15 component sets,
  from `figma/components/README.md` — and the Figma parity workflow gains an
  `adopt` input that runs `figma-drift.mjs --adopt`: each candidate is read
  over the REST API (a variant set through its default variant), its bindings
  are translated to classes, and it enters the baseline only when one class
  string in its code file carries all of them. Candidates that disagree are
  listed in the run summary instead — that disagreement is real drift for a
  human to settle with `/figma-pull` or `/figma-push`, never adopted blind.
  Adoption PRs land on `auto/figma-adopt` and do not self-merge. Five unit
  tests cover variant choice, class derivation, the literal match, and both
  adoption outcomes. (CRA-179)

## [0.9.34] — 2026-09-15

### Added
- **Three page compositions, shipped as registry examples.**
  `@quill/example-app-page` (sidebar-nav shell → page-header → stat-cards →
  data-table), `@quill/example-marketing-page` (navbar → hero → feature-section
  → pricing → testimonial → footer) and `@quill/example-auth-page`
  (login-split-panel alone) install to `components/examples/` and pull their
  blocks in as dependencies. Their `docs` carry the composition order and the
  spacing, layout and composition rules from the token source — the same span
  DESIGN.md, llms.txt and the agent-rules file render — so "how do these fit
  together" now reaches an agent through shadcn's own examples channel.
  Described once in `src/usage/examples.mjs`; listed under "Examples" in
  llms.txt and the agent-rules file; rendered in Storybook under Examples.
  They ship as `registry:component` because shadcn's published schema has no
  `registry:example` type (the CLI keeps it internal). (CRA-205, spec W5; D4
  taken as the spec's own three pages)

### Changed
- **`sidebar-nav` is a real shell now.** It accepts `children`; the demo card
  grid stays the default, and when a page is passed in the top bar keeps to
  the trigger and the workspace name so the page owns its breadcrumb.
- **`testimonial`** caps at 520px instead of fixing that width, so it no
  longer overflows a phone inside a page.
- The site resolves `@/components/quill/*` to `registry/blocks/*` (tsconfig
  paths), so the examples compile here through the same imports an app uses.

## [0.9.33] — 2026-09-15

### Changed
- **Every story names its component, and every component carries its
  description.** `LoginVariants.stories.tsx` documented two blocks in one file,
  so the Storybook MCP manifest had no `component` to key its entry on; it is
  now `LoginSplitPanel` and `LoginMinimal`. The manifest takes a component's
  description from react-docgen — the JSDoc directly above its definition, not
  the story's docs parameters — so every documented component (the blocks, the
  two shipped components, and the site's primitives) now carries its usage
  summary as that one-line JSDoc, kept equal to `src/usage` by
  `component-descriptions.test.mjs`. llms.txt links the manifest. (CRA-212)

## [0.9.32] — 2026-09-15

### Changed
- chore(deps): Bump @storybook/addon-mcp from 0.7.0 to 10.6.0

## [0.9.31] — 2026-09-14

### Changed
- **Dead-file sweep.** `scripts/build-manifest.mjs` takes its in-use icon list
  from the same scanner `build:icons` uses (the inline `git grep` it carried had
  a branch that could never match) and is exposed as `npm run
  build:icon-manifest`; the manifest is regenerated with it. `figma/sync-icons.figma.js`
  names the modules that exist (`icons.core.mjs`, weight 400) and `figma/README.md`
  gains the re-run procedure it pointed at. The unused `@chromatic-com/storybook`
  addon, five create-next-app SVGs and the unreferenced `quill-logo.svg` are
  removed. `icon.tsx` drops an unused catch binding, so lint is warning-free for
  it. The Figma-parity fixture story stays published, with a comment saying
  why and how to hide it. (CRA-211)

## [0.9.30] — 2026-09-14

### Changed
- **Two blocks now render their status through ToneBadge.** `invoice` marks
  "Paid" on the moss tint and `data-table` maps Active → moss and Invited → gold
  through one `STATUS_TONE` table, so the shipped `tone-badge` finally has
  in-repo consumers: a copyable single-status example and a copyable
  status-column mapping, both rendered in Storybook and covered by the
  accessibility run. The two items declare `@quill/tone-badge` as a registry
  dependency in place of `badge` (ToneBadge brings Badge in itself), and their
  usage docs name the tones they use. (CRA-210)

## [0.9.29] — 2026-09-14

### Fixed
- **The Dependabot unstick run fired by a push to `main` could never act.** A push
  is exactly the moment GitHub is still recomputing every open PR's
  mergeability, so the first listing reported UNKNOWN for all of them and the
  run left them alone — seen on its first live run, minutes after the previous
  release landed. `scripts/dependabot-unstick.mjs` now re-lists while any state
  is UNKNOWN, up to eight times fifteen seconds apart, and leaves whatever is
  still undetermined to the six-hourly run. Three tests cover the poll, its
  budget, and the no-poll case.

## [0.9.28] — 2026-09-14

### Fixed
- **Dependabot pull requests no longer strand after the regenerate step.** Once
  `dependabot-regenerate.yml` pushes rebuilt files onto a dependency PR,
  Dependabot stops rebasing that branch. Every release then moves `main`, the
  PR turns BEHIND (protection requires up-to-date branches) or DIRTY, GitHub
  runs no `pull_request` workflow on a conflicting PR, and auto-merge waits
  forever — #135 sat that way for days and its recreation #162 was conflicting
  again within hours. New `dependabot-unstick.yml` runs after every push to
  `main` and six-hourly: for each open Dependabot PR that is BEHIND or DIRTY,
  settled for ten minutes and not already asked since its last commit, it
  comments `@dependabot recreate` with `AUTOMATION_TOKEN` (Dependabot honours
  commands only from a user with write access). Comments only; the decision
  logic is pure and tested. (CRA-207)

## [0.9.27] — 2026-09-14

### Fixed
- **Published usage pages no longer print `&lt;`.** The Storybook escaper,
  which must turn `<button>` into `&lt;button>` so MDX does not swallow it, was
  reused for `public/usage/*.md`, so 26 of 106 pages read "Native &lt;button>
  semantics" to every agent that fetched them. The renderer now takes a
  target: `mdx` keeps the entity, `markdown` wraps tag-like text in backticks.
  A test fails if an entity ever reaches a published page again.

### Changed
- **The four shadcn-studio commands ship with the repo.**
  `.claude/commands/{cui,rui,iui,ftc}.md` were gitignored, so `AGENTS.md`
  documented commands that existed on one machine only. They are committed,
  and `AGENTS.md` now says what they need: the shadcn-studio MCP server in your
  own Claude Code settings, and a licence for the `@ss-*` registries in
  `components.json`.
- **Pattern-scan decisions are recorded.** `scripts/pattern-scan.decided.json`
  had been empty since July, so the weekly report re-raised the same six
  candidates every Monday. All six (`shell`, `queue`, `crew`, `link`, `logo`,
  `brand`) are declined with a reason and move to the report's "Already
  decided" section. The "already in Quill but rebuilt" findings are a
  findability problem, which the agent-rules file (0.9.24) now addresses inside
  each app.

## [0.9.26] — 2026-09-14

### Added
- **MIT license.** The repo had no LICENSE file, which made it "all rights
  reserved" by default even though the registry model copies code into every
  consuming app. `LICENSE` (MIT, Ryan Phillips / Craftwell), `"license": "MIT"`
  in `package.json`, a line in the README, and a License entry in llms.txt's
  Links so agents can see the terms. Required for listing in the shadcn
  registry directory, which only accepts open-source registries.

## [0.9.25] — 2026-09-14

### Changed
- **The registry is named `quill`, matching its `@quill` namespace.** shadcn
  derives a listed registry's namespace from `registry.json`'s `name` and its
  health check scores a "matching registry name", so `quill-ds` (the repo's
  name) would have listed as `@quill-ds` and failed that check. Both consumer
  apps already install from `@quill`. llms.txt's title no longer depends on the
  slug. Groundwork for listing Quill in the shadcn registry directory.

## [0.9.24] — 2026-09-14

### Added
- **`@quill/agent-rules` — Claude Code rules for the app, installed by the CLI**
  (spec item W10). `npx shadcn@latest add @quill/agent-rules` writes
  `.claude/rules/quill.md` at the project root, where Claude Code loads it in
  every session: the theming contract, the foundations and principles, the
  icon core names, a block index grouped by intent, the primitives that have
  Quill-specific rules, and the update and verify commands. The shadcn MCP
  strips `docs` and `meta` before an agent sees an item, so until now nothing
  inside an app told its agent Quill's rules or even which blocks exist — the
  weekly pattern scan kept finding shipped blocks rebuilt by hand. Generated by
  `scripts/build-agent-rules.mjs` from the same sources as llms.txt and the
  base item's install docs; nothing is written twice, and there is no version
  stamp, so the file changes only when its content does. Verified with the
  real CLI in a scratch app.
- **The release bot refreshes it.** `library-sync` now treats a `~/` target as
  the project root (never relocated under `src/`), so an app that carries the
  rules file gets it rewritten on every release that changes it (spec F17).
  Consumer apps have to install it once; the downstream `qa-review` write
  surface in command-center needs `.claude/rules/quill.md` added before its
  sync PRs will pass.

### Changed
- llms.txt's quick start gains the rules-file step, and `## Links` the item.
- `npm run build:agent-rules` runs before `build:registry` in every chain
  (package.json, AGENTS.md, CI, self-heal, dependabot-regenerate);
  `registry/agent-rules/` joins the generated-files gate.

## [0.9.23] — 2026-09-14

### Added
- **llms.txt now carries Foundations, Principles and an Agent quick start**
  (spec items W7, W8, W9). An agent reading Quill from outside got the
  mechanics — themes, tokens, blocks — and none of the point of view; the
  2026-09-09 cold-read test had it guess six of twelve design decisions and
  build the hero-metric-row dashboard the system exists to avoid. The new
  sections give it type, spacing, layout, radii, elevation and motion; the
  three named principles (paper first, one italic word, a gentle settle) with
  the rules underneath them; the do/don't list and the anti-references; and a
  six-step quick start that ends with the update rule (`--overwrite`, never
  `--yes`) and the verification commands.
- **Those sections are rendered from the token source, not typed.**
  `src/usage/foundations.mjs` is the one renderer, and it now also fills the
  generated spans in `DESIGN.md` (§4 Typography, §5 Spacing & layout, §6 radii /
  elevation / motion, §11 principles) on `npm run build:llms`, so the human doc
  and the agent doc cannot disagree. The hand-written prose it replaces named
  `--text-md`, `--container`, `--gutter*`, `--radius-pill` and a whole
  `--leading-*` / `--tracking-*` scale that never shipped, and said hover and
  accent italics were terracotta when the accent axis owns them. Only rules
  that transfer to an app built with Quill are included; Quill's own product
  identity stays in PRODUCT.md.
- **A token-truth test** (`scripts/token-truth.test.mjs`, spec W17): every
  `--token` named in the usage modules, the foundations, the principles and
  llms.txt must be a custom property the built theme item actually delivers.
- **llms.txt is discoverable**: `public/robots.txt` points at it, the page head
  carries `<link rel="alternate" type="text/plain" href="/llms.txt">`, and the
  homepage footer links it. The spec's optional root content negotiation
  (serving the registry index at `/` to the shadcn user agent) is deliberately
  not done: it costs CDN cache fragmentation on the homepage for a convenience
  the documented `@quill/<name>` and `/r/<name>.json` paths already cover.

### Changed
- `DESIGN.md` joins the generated-files gate in CI, self-heal and
  dependabot-regenerate (only the marked spans are rewritten; the prose around
  them stays hand-written).

## [0.9.22] — 2026-09-14

### Changed
- chore(deps): Bump the react group with 4 updates

## [0.9.21] — 2026-09-14

### Fixed
- **The sync now refreshes the token layer in apps that hold it merged into
  their main stylesheet.** `library-sync` rewrote only the shipped
  `app/quill-theme.css`. An app installed with `npx shadcn add @quill/quill`
  also carries the `cssVars`/`css` layer merged into its `globals.css`, and that
  copy — which wins the cascade — went stale on every release. The sync now
  detects that shape from the app's `components.json` and stylesheet (at least
  half of the item's `cssVars.light` properties declared there; never assumed)
  and, when the theme file changed, runs the real CLI against the released
  `public/r/quill.json` with `--overwrite`, which upserts every value in place
  (a tampered stylesheet comes back byte-identical). Neither current app holds
  the merged layer, so their syncs are unchanged; a dry run against the real
  fleet confirmed it.
- **The "apps are falling behind" alarm can fire now.** It read `app.full_name`,
  a key the app discovery never sets, so every run since 0.9.10 asked GitHub for
  `/repos/undefined/pulls`, logged "could not read sync history" for each app,
  and stayed silent. It reads `app.full`; the fetcher is injectable and a test
  pins the URL. The first dry run with the fix reported command-center two
  releases behind — its sync PRs were superseded by the next release before
  that app's checks could finish.

## [0.9.20] — 2026-09-14

### Fixed
- **A CLI install could not switch theme or accent: the registry `css` blocks
  shipped keys without `--`.** shadcn's CLI prepends `--` to `cssVars` keys but
  writes `css` keys verbatim, and `scripts/build-tokens.mjs` reused the same
  stripped-key helper for both. In an app installed with
  `npx shadcn add @quill/quill`, every declaration inside the four `[data-theme]`
  and four `[data-accent]` blocks landed as `paper: var(--dk-paper);` — invalid
  CSS that browsers drop — so `data-theme` and `data-accent` did nothing through
  the merged stylesheet; only the still-shipped `app/quill-theme.css` file made
  them work, and only when the app imported it. The blocks now carry proper `--`
  keys. Verified with the real CLI in a scratch app, including that re-running
  with `--overwrite` upserts every value in place and leaves the stylesheet
  byte-identical. A new test pins the two key shapes. Neither existing app was
  affected: both predate the `cssVars` delivery and import the file.

## [0.9.19] — 2026-09-14

### Added
- **The `icon` item now ships install-time docs, a usage page and the list of
  names it actually contains** (spec item W3). It was the only registry item
  with no `docs` and no usage module, so an agent installing `@quill/icon` had
  no guidance and no way to know which names exist — and the consumer `<Icon>`
  draws an unknown name as a blank box. `src/usage/icon.usage.mjs` derives the
  core-set list from `icons.core.mjs` (never hand-typed), so
  `public/usage/icon.md`, the item's `docs` and llms.txt always name exactly
  what ships; `src/stories/icon.stories.tsx` adds the story the usage system
  requires plus a gallery of the core set.
- **Every registry item must carry install-time docs.** `scripts/registry-meta.test.mjs`
  now fails on any item without a substantive `docs` field (the W14 half that
  would have caught the undocumented `icon` item).

## [0.9.18] — 2026-09-14

### Fixed
- **`DESIGN.md` described a component library that does not exist.** §7 cited
  `components/forms/Button.jsx` and four more `.jsx` files, a `window.QuillDesignSystem_…`
  bundle, and props (`withArrow`, `accent`, `label`/`invalid`/`multiline`,
  `initials`, `interactive`) that the stock shadcn primitives never had; §4 named
  `tokens/fonts.css`; §6 said hover turns terracotta and focus is a 2px ink
  outline, which `button.tsx` and `input.tsx` contradict; §3 listed four themes.
  `AGENTS.md` sends every agent to this file before a visual change, and no test
  read it. §7 now documents the real Button, Input, Avatar and Card APIs at their
  paths, Eyebrow as the recipe it is, States and Cards match the shipped
  classes, Activation names Intelligent (with `--int-*` alongside `--dk-*` /
  `--cl-*` / `--cd-*`), the fonts line points at the theme's `@import`, and the
  "related files" block points at the token source, the shipped theme, the
  registry and the usage pages instead of five files that were never here.
  Spec item W13; this was the precondition for W5, W7 and W10.

### Added
- **A path guard for the agent-facing docs.** `scripts/repo-invariants.test.mjs`
  now fails when `DESIGN.md`, `PRODUCT.md` or `AGENTS.md` names a path (in
  backticks) that neither exists in the repo nor is a registry install target —
  the same hand-maintained-list failure that `theme-enumeration` and
  `consumer-reachability` guard elsewhere.

## [0.9.17] — 2026-09-14

### Fixed
- **`file-upload` rendered a blank where its pending-file icon should be, in
  every consumer app.** The core icon set that ships with the `icon` item was
  derived from `name="literal"` props only, so the block's
  `name={done ? 'check' : 'draft'}` never registered `draft`, and the consumer
  `<Icon>` draws an unknown name as an empty, size-reserved box. The site never
  noticed because it lazy-loads the whole library. The scanner
  (`scripts/build-icons.mjs`) now sees every quoted name inside a `name={…}`
  expression, `draft` is in `icons.core.mjs` and `public/r/icon.json`, and a new
  test fails whenever a shipped file references an icon the core set lacks.

### Added
- **The consumer `<Icon>` warns once per unknown name in development**
  (`registry/lib/icon.tsx`, spec decision D5). Production still renders the
  size-reserved blank; developers now see
  `[quill] <Icon name="…"> is not in the bundled core set` in the console
  instead of hunting for a missing glyph.

## [0.9.16] — 2026-09-14

### Fixed
- **The changelog header told contributors to tag releases by hand.** It said to
  `git tag vX.Y.Z && git push --tags` and publish a GitHub release after merge,
  which `AGENTS.md` forbids: the release bot tags and publishes within a minute of
  a merge, skips a version whose tag already exists, and `library-sync` only fires
  on a *published release*. An agent following the header would either race the
  bot or leave a tag with no release and no downstream sync. The header now
  describes the bot-owned routine (bump, entry, `build:llms`, nothing else).
- **The documented regenerate order built the registry before the icons.**
  `AGENTS.md` and the `prebuild-storybook` script ran `build:registry` before
  `build:icons`, while CI and self-heal run icons first. The `icon` registry item
  inlines `icons.core.mjs`, so the documented order shipped a stale
  `public/r/icon.json` after any icon-set change and cost a red CI run. Both now
  use the CI order: tokens → icons → usage → registry → llms.

## [0.9.15] — 2026-09-13

### Added
- **The base `quill` item now ships install-time docs** (W2 of the agent-readability
  spec). This is the one item every consuming app installs and the only moment the
  shadcn CLI prints guidance — and it shipped with no `docs` field at all. Apps
  received the token layer with nothing said about the five `data-theme` values, the
  four `data-accent` values and which is default, the chart-token rule, the fonts
  already being `@import`ed, or where `llms.txt` is.
  Generated from `src/tokens/themes.mjs` and the token source by
  `src/usage/theme-docs.mjs`, never hand-written: DESIGN.md's own Activation section
  had drifted a whole theme out of date, which is the failure this avoids.
  **It also states the update rule.** `--yes` does not overwrite a changed file —
  only `--overwrite` does; `--yes` prompts in a terminal and silently skips when
  non-interactive. A consumer app's CLAUDE.md has been telling agents to update
  Quill with `--yes`, so those updates have been no-ops that reported nothing.
- **Every block publishes its intent through `categories`** (W4), shadcn's own
  schema-level field, alongside the existing `meta.intent`. The shadcn MCP strips
  `meta` before search, so `meta.intent` alone never reaches an agent browsing the
  registry. `meta.intent` stays the source; a test guards the copy from drifting.

### Notes
- **W1 was considered and skipped.** The spec has `description` become
  `summary + " Use when: " + useWhen[0]`. Measured against the real data, the two
  fields are near-paraphrases for most items ("The standard email-and-password
  sign-in card…" vs "You need the standard email-and-password sign-in…"), so
  appending would roughly double every description — printed on every MCP `list`
  call — for almost no added signal. The existing descriptions already discriminate
  between siblings. Worth revisiting only as a hand-picked subset where `use_when`
  states a criterion the description does not.

## [0.9.14] — 2026-09-13

### Changed
- **"Sepia" retired; "ink-toned" is the word.** The token is `--ink` and §2 groups
  them as Inks, so "sepia" was only a qualifier meaning *warm brown-black, not
  neutral black*. Six references are gone — the colour table now says "warm
  near-black", and the Storybook Colors, Elevation and Brand pages describe ink
  rather than a sepia formula.
- **`ink-toned type` is now consistent across all six surfaces.** The base registry
  item's description said "ink-toned text" while DESIGN.md, PRODUCT.md, README, the
  site metadata and the homepage all said "type" — and the registry description is
  the one consumer apps and their agents actually read. It ships, so `public/r/*`
  and `llms.txt` are regenerated.

### Removed
- **The rest of the tier ladder.** 0.9.13 deleted the §2 table but missed three
  more: the §3 Dusk tier-tints table, and the `Badge` and `ProductCard` component
  entries that carried `tier="heirloom"`. Both of those entries documented files
  that do not exist (`components/display/Badge.jsx`,
  `components/surfaces/ProductCard.jsx`) and `ToneBadge` — the component that does
  ship — sits directly below with the correct `tone` vocabulary. Two of the seven
  stale `.jsx` paths in §7 go with them.
- **Six numero glyphs in `scripts/figma-drift.test.mjs`** fixture strings, missed
  because earlier sweeps covered `src/` and `registry/` but never `scripts/`.

## [0.9.13] — 2026-09-12

### Changed
- **Retired the artisanal brand voice for the editorial one.** The brand moved
  from maker to curator — an exclusive, premium and trusted product agency
  rather than a letterpress shop. DESIGN.md led the change; PRODUCT.md, README,
  the site metadata, the homepage copy and `registry.json`'s description still
  carried handcrafted / parchment / botanical / sepia / drawn-by-hand, and
  PRODUCT.md cited DESIGN.md for a line that had been deleted. The base item's
  description ships to consumers, so `public/r/quill.json` and `llms.txt` are
  regenerated with it.
- **Documented what the pigments have always done.** The colour table said
  terracotta was "the signature" and later "optional tier" while
  `quill.tokens.mjs` had moss as the default accent and terracotta as
  `danger`/`destructive` all along. Moss is now named as the signature and
  terracotta as danger/destructive, with both diverging chart poles noted.
- **Deleted the tier ladder** (Everyday/Featured/Signed/Heirloom). No tokens
  backed it, `ToneBadge` takes `tone` rather than `tier`, and a commerce
  taxonomy is product content — the design system is product-agnostic.
- **§9 imagery rewritten.** It named three portrait assets that do not exist
  and banned photography; both are gone, replaced by the illustration sourcing
  rule. The "never photographic" and stock-photo bans are lifted.

### Removed
- **Product and personal identifiers from the docs.** A retired product's name,
  the owner's name, and another app's name appeared across eight spec files,
  this changelog, and `scripts/DRIFT-AUDIT.md`. Decision attributions keep every
  date and decision and now read "the owner"; a candidates table's per-app
  columns became App A / App B, matching the generic placeholders
  `pattern-scan.mjs` already documents. One more repo slug was removed from
  five comments and spec lines describing the origination gate — the gate keys
  off the presence of `app/quill-theme.css`, never a name, so nothing changed
  behaviourally. The sync target in `library-sync.test.mjs` stays, as do the
  consumer apps named as verification evidence in the agent-readability spec,
  where the names *are* the finding rather than a for-instance.

## [0.9.12] — 2026-09-11

### Changed
- **Recorded the Figma theme-mode decision** in `figma/README.md`. The DTCG export
  is generated from `MODES` and now carries five modes; a Figma variable collection
  on the Professional plan holds four. Figma mirrors the four editorial themes and
  Intelligent stays code-only — it was built from an approved Mission Control comp
  rather than designed in the library, and has never depended on a Figma mode.
  Written down so the next person treats it as a deliberate line rather than drift,
  and so the foundations sync skips the fifth mode instead of failing on it.

## [0.9.11] — 2026-09-11

### Added
- **Dependency bumps that move generated output now heal themselves.** Some
  dependencies are *inputs* to the generators — `@material-symbols/svg-400` is
  the icon library, so bumping it changes `icons.core.mjs` and the `IconName`
  union. Dependabot only edits `package.json` and the lockfile, so the
  "Generated files in sync" gate reported drift, correctly refused to merge, and
  the PR sat red permanently. PR #135 has been stuck that way since 2026-09-09,
  and every future icon bump would have been too.

  Nothing else could reach it: `dependabot-auto-merge` only flips the switch,
  `self-heal.yml` regenerates on `main` only, and `claude-repair.yml` triggers on
  `main` too (and is disabled). Three tiers of automation, none applicable.

  `.github/workflows/dependabot-regenerate.yml` rebuilds on the dependabot branch
  and pushes — **but only when the resulting diff is confined to the generated
  paths**. Anything outside them means the bump changed real behaviour, and it
  says so and stops rather than committing over a genuine failure.

### Fixed
- **`registry.json` was missing from the generated-files gate.** v0.9.8 made
  `build-tokens.mjs` write the `cssVars`/`css` payload onto it, which quietly made
  a committed file generated without the gate knowing. Drift would only have been
  caught indirectly, via the `public/r` output built from it. Added to the path
  list in both `ci.yml` and `self-heal.yml`.

## [0.9.10] — 2026-09-11

### Added
- **library-sync now shouts when an app falls behind.** Delivering a release is
  not the same as an app taking it, and until now the only record of the
  difference was a pull request in someone else's repository. `tech-careers` was
  delivered six consecutive releases and merged none of them; every run reported
  "auto-merge armed", every PR was closed by the next release as superseded, and
  nobody looked for seventeen days.

  `staleness()` reads an app's own `quill-sync/*` pull requests — no state file
  and no commit-back, because that history *is* the record — and reports the last
  version it actually merged plus how many releases since were delivered and not
  taken. Two consecutive misses raises a `> [!WARNING]` block in the run summary
  naming the app, the last version it took, and every version it skipped.

  One miss stays quiet: the PR may still be in flight. The run is never failed
  for it either — a red check in an app is the safety net working, and failing
  the release for that is the recurring false alarm `scripts/DRIFT-AUDIT.md`
  exists to prevent.

  Replayed against tech-careers' real pull-request history, it would have fired
  at **v0.9.1** on 2026-09-09 — the second miss — and stays correctly silent at
  the first, and today.

## [0.9.9] — 2026-09-11

### Added
- **A guard against half-propagated theme changes.** `scripts/theme-enumeration.test.mjs`
  asserts that every hand-typed theme or accent list agrees with the token
  source. The Intelligent theme shipped on 2026-08-26 and was still missing from
  five such lists sixteen days later — everything *generated* from `MODES` had it
  from day one, only the typed copies lagged, and nothing failed.

  Three checks, each verified by deliberately breaking it:
  - the four remaining lists (`quillThemes`, `quillAccents`, `THEME_OPTIONS`,
    `ACCENT_OPTIONS`) must match `ALL_MODES` / `tokens.accents` exactly. These
    four cannot be derived — each entry carries an icon name, a swatch class or
    an inlined SVG path the token source does not own.
  - no default theme or accent may be restated as a literal in the Storybook
    preview config. That is how every story previewed on terracotta for months
    after the shipped default became moss.
  - **an unregistered list naming 2+ members of a known set must name them all.**
    A guard that only checks the sites someone remembered to register would miss
    the next one, so this sweeps `src/`, `registry/` and `.storybook/` for any
    partial enumeration.

## [0.9.8] — 2026-09-11

### Fixed
- **The token layer now actually reaches consumer apps.** The `quill` registry
  item carries `cssVars.theme` (79 entries), `cssVars.light` (292) and `css`
  (the five `[data-theme]` and four `[data-accent]` blocks), so the shadcn CLI
  merges them into the app's *main* stylesheet. Until now the site's
  `@theme inline` block was never shipped at all: 17 Quill-only pigments,
  `font-heading` (used in 10 blocks) and `text-2xs` compiled to nothing
  downstream, so `ToneBadge` — one of only two components Quill ships — rendered
  unstyled in every consumer app.

  Spec item **W19**, decision **D8**. The obvious cheaper fix does not work and
  was ruled out by experiment first: a Tailwind v4 `@theme` block only produces
  utilities when it sits in the same stylesheet as `@import "tailwindcss"`, and
  the theme file is imported separately from the consumer's `layout.tsx`. Adding
  `@theme` to `registry/themes/quill.css` leaves it inert. `cssVars` does not
  have that problem because the CLI merges it into the main stylesheet.

  `cssVars` offers only three buckets (`theme`/`light`/`dark`) and Quill has five
  themes and four accents, so the mode and accent blocks ride in `css`, which
  takes arbitrary selectors. All nine survive intact.

  Verified end-to-end, not inferred: the generated item was installed into a
  scaffolded Next 16 + Tailwind v4 app with the real `shadcn add`, and every
  previously-dead utility compiles — `font-heading` → `Fraunces, Georgia, serif`,
  `text-2xs` → `.7rem`, `bg-moss/20` → `color-mix(in oklab, var(--moss) 20%,
  transparent)`. `consumer-reachability.test.mjs`'s known-gap list went from 20
  entries to **empty**, which is the machine-checkable version of the same claim.

  The item still ships `app/quill-theme.css` as well, so apps that already have
  that file keep receiving updates through `library-sync`. Retiring the file, and
  the hand-written token mirror in `craftwell-command-center`, is follow-up work.

## [0.9.7] — 2026-09-11

### Added
- **A guard for the gap between what Quill renders and what Quill ships.**
  `scripts/consumer-reachability.test.mjs` enumerates every Tailwind utility used
  in `registry/**` and asserts each one resolves from what a consumer actually
  receives — the built `public/r/quill.json`, Tailwind v4's own theme, and the
  variables `shadcn init` writes. It deliberately never reads
  `src/app/globals.css`: reading the site's stylesheet is precisely the mistake
  that let the ToneBadge fix be declared done while reaching no consumer.

  It reads the **built registry item** rather than `registry/themes/quill.css`
  so that it survives the cssVars/css migration untouched — and so turning its
  known-gap list empty becomes the proof that migration worked.

  20 utilities are unreachable today and are recorded in a `KNOWN_UNREACHABLE`
  list that may only shrink: the 17 Quill-only pigments, `font-heading` (used in
  10 blocks) and `text-2xs`. Both directions were verified by deliberately
  breaking them — injecting a bogus utility fails the first test naming the file,
  and simulating a fixed token fails the staleness test until the entry is
  deleted. A stale entry cannot silently stop guarding.

## [0.9.6] — 2026-09-11

### Added
- **The Intelligent theme is now selectable in both theme pickers.** It shipped
  in v0.8.25 but neither picker knew about it, so no user could reach it without
  hand-writing `data-theme="intelligent"` — `registry/blocks/theme-selector.tsx`
  (the block consumers install) and the homepage's own `THEME_OPTIONS`. Both now
  offer all five. Icon is `star_shine`, Material's sparkle — the glyph older
  releases called `auto_awesome` — chosen as the AI cue for the cockpit theme.
  Verified in a browser in both pickers.

  No new icon plumbing was needed: `coreNames()` in `scripts/build-icons.mjs`
  derives the sync core map by grepping `icon: '…'` across `src` **and**
  `registry`, so adding it to a block pulled it into the map consumers receive
  (89 → 90 icons). The homepage keeps hand-inlined weight-500 paths, so its
  sparkle was taken at the same weight rather than the 400 the repo installs —
  a 400-weight glyph would have sat visibly lighter beside its four neighbours.

### Fixed
- `theme-selector`'s usage doc described "the four Quill themes" in its summary
  and `use_when`. That summary is also the registry item's `description` and its
  llms.txt entry, so the miscount reached consumers and agents both.

## [0.9.5] — 2026-09-11

### Fixed
- **Storybook could not show the Intelligent theme, and the catalog previewed
  every story on the wrong accent.** `.storybook/preview.tsx` kept three separate
  hand-typed copies of the theme set — the canvas-ground map, the toolbar items,
  and the `ThemeProvider` list — and all three stopped at four when the fifth
  theme shipped in v0.8.25. So it could not be selected, and would have rendered
  on Dawn cream if it had been. Separately, the accent default still read
  `terracotta` after the shipped default became `moss` at v0.2.6, so the entire
  catalog had been previewing a variant rather than the default for months.
  All four lists now derive from the token source. Verified in a browser: the
  toolbar offers five themes and a story renders on the cockpit ground.
- **The stats band failed WCAG on its headline numbers, in every consumer app.**
  `registry/blocks/stats-band.tsx` colored them with `--accent-pigment`, the
  *decorative* cut. On a Dawn card that is 2.9:1 for moss — the default accent —
  and 2.1:1 for gold, against a 3:1 large-text minimum. It passed review only
  because Storybook was previewing terracotta, the one accent that squeaks by at
  3.07:1. Now uses `--accent-pigment-text`, the same cut `--link` and `--ring`
  already take, which clears 5.97:1 on moss. The usage guidance said to use the
  decorative cut too; corrected, with the reason recorded.

### Changed
- Theme and accent metadata moved from `scripts/build-tokens.mjs` to
  `src/tokens/themes.mjs`, and `MODES.label` is now the short human name with
  prose composing its own qualifiers. `build-tokens.mjs` imports `node:fs`, so it
  could never be read by a browser — which is precisely why five hand-typed
  copies of the theme list grew up around it. The new module is pure data and is
  imported directly by Storybook; `build-tokens.mjs` re-exports it, so every
  existing caller is unchanged.

## [0.9.4] — 2026-09-11

### Fixed
- **`llms.txt` published `intelligent → undefined` for sixteen days.** The
  Intelligent theme shipped in v0.8.25 and `MODES` gained it, but `THEME_NAMES`
  in `build-llms.mjs` was a hand-typed object with four keys sitting beside the
  generator — so the fifth theme interpolated as the literal string `undefined`
  into the file every coding agent reads to learn how to theme Quill. The same
  line also still described a "four-theme" token layer. Theme display names now
  live on `MODES` itself as `label`, and both the theme list and the spelled-out
  counts are derived rather than restated. Three guards added, each confirmed to
  fail against the pre-fix output: every mode must carry a non-empty label,
  `llms.txt` must contain no `undefined` and must name every mode, and the prose
  count must match the real number of themes.
- **The theme file told consumers the wrong install URL.** `registry/themes/quill.css`
  line 2 — the copy-paste command at the top of the file every consumer installs —
  still named `quill-ds.vercel.app` after the move to `www.quilldesignsystem.com`.
  The header sits above the `@quill-tokens` markers, so no generator was ever
  going to correct it. Fixed, and pinned to `registry.json`'s `homepage` by a test.

### Changed
- **README replaced.** It was untouched `create-next-app` boilerplate — it told
  readers to edit `app/page.tsx` (the file is at `src/app/page.tsx`) and described
  the Geist font (Quill uses Fraunces and Raleway). Now documents what Quill is,
  how to install it from the registry, the five themes and four accents, the
  generated layer and its build commands, and the repo's conventions. Every URL
  in it was checked live.

### Removed
- `src/components/ui/direction.tsx` — a six-line re-export of Base UI's
  `DirectionProvider` with no importer, no story, no usage file, and no registry
  entry. Stock shadcn scaffolding that was never used; the only orphaned file in
  the repo.
- `~/.claude/commands/quill-setup.md` and `quill-app.md` (outside this repo,
  archived to `~/.claude/commands-archive/`) — retired per decision D3 in
  `docs/superpowers/specs/2026-09-08-agent-readability-design.md`. Both loaded
  Inter as the body font where the theme ships Raleway, and both pointed at the
  retired `quill-ds.vercel.app` registry domain, so any new app scaffolded with
  them started miswired. `/web-app-setup` is the current path.

## [0.9.3] — 2026-09-09

### Fixed
- **The force-with-lease fix in 0.9.1 was incomplete.** Fetching the sync branch
  into a tracking ref is not enough: the bare `--force-with-lease` still rejects
  with **"stale info"**, because it wants a reflog it considers authoritative and
  a shallow explicit-refspec fetch does not give it one. Verified against a real
  clone of an app — the tracking ref was present, the reflog had an entry, and
  the push was still refused. The lease is now taken against the exact object
  fetched (`--force-with-lease=<branch>:<oid>`), which is deterministic and does
  not depend on reflog interpretation. The same clone accepts that push. The
  bare form is kept for the case where the branch is new upstream, where it is
  correct.
- **The per-app summary truncated the error to its first line**, which threw away
  the stderr `run()` had just been taught to capture. That is why a "stale info"
  rejection was reported as a bare "Command failed: git … push" with no reason
  attached, and why 0.9.1 looked like it had worked. The whole message is now
  reported, newlines collapsed, capped at 400 characters.

## [0.9.2] — 2026-09-09

### Fixed
- **An app the sync cannot merge is no longer treated as a failed sync.** Two of
  the four Quill-styled apps require no checks at all. That gives GitHub nothing
  to wait for, so `gh pr merge --auto` is refused, and the poll it falls back to
  cannot read `CheckRun` results because **fine-grained PATs can no longer be
  granted `Checks: read`** — verified 2026-09-09 against the live permission
  picker, which offers no such permission and jumps from "Attestations" straight
  to "Code quality". Neither route being open was fatal, so every release turned
  red for those two apps forever. The update is still written, pushed and
  proposed; only the merge waits for a human, which is exactly what the script's
  own contract already says about a red check: "reported, never fatal". Those
  apps now report `PR open — no auto-merge available and check status
  unreadable, left for review` and are counted in a separate
  "delivered but waiting on a human" line rather than failing the run.

### Notes
- The real fix for an affected app is to make one of its existing checks
  required; that restores `--auto` and the sync completes unattended. Applied to
  `tech-careers` (branch protection) and `craftwell-command-center` (ruleset) by
  enabling auto-merge — both now report "auto-merge armed". `god-sent` and
  `commanddeck` require nothing and are deliberately left as review-only.

## [0.9.1] — 2026-09-09

### Fixed
- **The library sync could not push to an app whose sync branch already existed.**
  `--force-with-lease` needs a remote-tracking ref to lease against, and the app
  is cloned `--depth 1` of its default branch only — so on a re-run, or when a
  previous release left its PR open, there is no
  `refs/remotes/origin/quill-sync/vX.Y.Z` and git rejects the push with
  **"stale info"** without comparing anything. Reproduced directly: the same push
  is rejected before a fetch and succeeds after one. The branch is now fetched
  into a tracking ref first, with the failure path covering the ordinary case
  where the branch is new upstream. (Same defect class the 2026-09-09 audit found
  in `self-heal.yml` and `figma-parity.yml`, which check out without
  `fetch-depth` and then force-push.)
- **`run()` dropped the reason a command failed.** `execFileSync`'s error message
  is only the command line; the cause lives in stderr, which was discarded. A
  push rejected for "stale info" and one rejected for "permission denied" read
  identically in the per-app summary — that ambiguity cost a debugging cycle
  today. stderr is now attached to the thrown error, first four lines.

## [0.9.0] — 2026-09-09

Minor, not patch: this changes the colour of every chart in every consuming app.
Per the routine above, a breaking token change bumps minor while pre-1.0.

### Fixed
- **The categorical chart palette called itself colourblind-safe and was not.**
  `quill.tokens.mjs` stated the UI pigments were rejected for series duty partly
  because "terracotta↔moss adjacency fails deuteranopia separation (ΔE 3.2 on
  Dawn; target ≥8)", and that the replacement cuts were "validated against all
  six palette checks per theme". Simulating protanopia, deuteranopia and
  tritanopia across all 5 themes × 10 pairs says otherwise:

  | Theme | Deficiency | Pair | ΔE2000 |
  |---|---|---|---|
  | classic-dark | protanopia | 3 ↔ 5 | **0.34** |
  | classic-light | protanopia | 3 ↔ 5 | **0.88** |
  | classic-light | deuteranopia | 1 ↔ 5 | **0.98** |
  | classic-dark | deuteranopia | 1 ↔ 5 | **2.00** |
  | Dawn | protanopia | 3 ↔ 5 | 3.93 |
  | Dawn | deuteranopia | 1 ↔ 5 | 4.78 |

  Two things follow. The documented fix never reached its own target — it moved
  terracotta↔moss from 3.2 to 4.78, not to 8. And it introduced a worse gold↔moss
  collision, invisible in a 2-series chart and certain in a 5-series one.

  **Cause.** Three of the five hues — terracotta 35°, gold 84°, moss 128° — sit in
  the red-yellow-green arc, which is exactly the arc red-green deficiency
  collapses. The cuts held all five at roughly ONE lightness (Dawn: 0.606 / 0.605 /
  0.584 for series 1/3/5) and separated them by hue alone. Beautiful for normal
  vision; identical for roughly 8% of men.

  **Fix.** The series are now a lightness ramp as well as a hue wheel, because
  under dichromacy hue collapses and lightness is what survives. Worst pair across
  all 5 themes × 3 deficiencies × 10 pairs is now **ΔE 8.53**, against the target
  of 8. Constraints held throughout:
  - **hues unchanged** — max drift 0.4°, so the brand identity is untouched
  - **chroma never raised** above each cut's previous value, so nothing gets louder
  - **contrast ≥ 3:1** on page, card and well in every theme (worst 3.05)
  - **normal-vision separation improves** in 4 of 5 themes

### Added
- **Colour-vision simulation in the token tests** (Viénot–Brettel–Mollon 1999 +
  ΔE2000), covering 10 pairs × 3 deficiencies × 5 themes = 150 assertions. The
  previous chart tests checked contrast and ramp monotonicity only, so no amount
  of running them could have caught this. Confirmed to fail against the pre-fix
  palette before being committed.

## [0.8.30] — 2026-09-09

### Fixed
- **One app's failure no longer aborts the whole library sync.** The per-app
  body sat bare inside `main`'s outer `try`, so the first throw unwound the
  entire loop. When `LIBRARY_SYNC_TOKEN` lost its `Checks: read` permission,
  app #1 threw and apps #2-4 were never touched — 29 consecutive releases
  failed this way since 2026-08-24, each reporting "4 Quill-styled repos
  examined" followed by zero per-app result lines. Each app is now attempted
  independently (`syncApps`, exported and tested); failures are collected,
  named together in the summary, and the run still exits non-zero so a broken
  sync is never mistaken for a clean one.
- **The status-check poll no longer converts a permissions error into a fatal.**
  `mergeWhenGreen`'s poll called `gh pr view --json statusCheckRollup` bare, so
  "I cannot READ the checks" and "the checks are RED" were indistinguishable —
  the former killed the run. It now throws a diagnosis naming the likely cause
  (a token missing `Checks: read`) instead of a raw GraphQL error, which the
  per-app handler records against that app before moving on.
- **A failed `--auto` arm is no longer discarded.** The bare `catch {}` around
  `gh pr merge --auto` could not tell "this repo has no branch protection" (the
  intended case) from "this token cannot merge here". The reason is now kept and
  included in the poll's error if that also fails, so both causes surface
  together rather than one masking the other.

### Notes
- This is the script half of the fix. The other half is an account action: the
  `LIBRARY_SYNC_TOKEN` PAT still needs the **Checks: read** permission. Until
  that is granted, syncs will continue to fail — but they will now fail per app,
  with a message naming the cause, instead of silently stopping after the first.

## [0.8.29] — 2026-09-09

### Fixed
- **ToneBadge's `gold` and `indigo` tones produced no styling at all.** Both
  referenced Tailwind colour names the theme never defined, so the utilities
  were never generated. `indigo` asked for `bg-indigo`/`text-indigo-deep`; the
  registered names are `indigo-brand`/`indigo-brand-deep` (the plain `indigo`
  name is deliberately left to Tailwind's own palette). `gold` asked for
  `text-gold-text`, which had no `--color-*` entry despite `--gold-text`
  existing as a variable. The two solid variants were the worst case:
  tailwind-merge dropped `Badge`'s default `bg-primary` because `bg-gold-text`
  *looks* like a background utility, then that utility compiled to nothing —
  leaving cream `text-paper` on an unstyled chip, ~1.06:1 on a Dawn card.
  The comment at `tone-badge.tsx:23` explaining why `gold-text` carries text
  duty was correct all along; only the plumbing was missing.
- **`--warning` and `--info` failed WCAG AA as text on light grounds.**
  `--warning` pointed at `gold-deep` (3.33:1 on Dawn paper, 3.08:1 on a card,
  2.85:1 on a well; 3.91/3.65/3.40 on Classic Light) even though `gold-text`
  exists precisely because gold's deep cut cannot carry text duty on light
  grounds. `--info` was the only status token on a base pigment cut rather than
  a deep one (4.26:1 on a Dawn card, 3.94:1 on a well). Now `gold-text` and
  `indigo-deep` respectively — eight failures resolved, and no visual change on
  any dark theme, where `gold-text` and `gold-deep` are the same hex.
- **80 `dark:` utilities were dead on the `intelligent` theme.** The
  `@custom-variant dark` selector in `globals.css` was hand-kept and still named
  only two of the three dark themes, so `dark:bg-input/30`, `dark:hidden` and
  every other `dark:` utility silently rendered its *light* treatment on a
  near-black ground. The selector is now generated from `MODES`, so a sixth
  theme joins automatically. (Site-only: the registry cut is imported from a
  layout rather than the Tailwind entry, so an `@custom-variant` there would
  never be processed. Consumers still get no `data-theme`→`dark:` bridge until
  the token layer ships through shadcn's `cssVars`/`css` fields.)

### Added
- Three regression guards for the class of bug all three fixes share — a value
  added to the token source but not to a hand-kept list beside it:
  - every status token must clear 4.5:1 on page, card **and** well in all five
    themes (90 combinations). The previous contrast tests only checked the page
    ground, which is exactly how `--warning` shipped failing on cards and wells.
  - every pigment cut must have a `--color-*` utility mapping, so a cut like
    `gold-text` can never again exist as a variable with no class.
  - the `dark:` variant must name every theme whose `color-scheme` is dark, and
    no light one.
  All three were confirmed to fail against the pre-fix values before being
  committed.

## [0.8.28] — 2026-09-07

### Changed
- chore(deps): Bump the storybook group across 1 directory with 6 updates
- chore(deps): Bump the next group across 1 directory with 2 updates
- chore(deps): Bump @types/react-dom in the react group

## [0.8.27] — 2026-09-03

### Changed
- chore(deps): Bump qs from 6.15.3 to 6.16.0
- chore(deps): Bump browserslist from 4.28.6 to 4.28.8
- chore(deps): Bump fast-uri from 3.1.5 to 3.1.7

## [0.8.26] — 2026-08-31

### Changed
- chore(deps): Bump the next group across 1 directory with 2 updates
- chore(deps): Bump @types/react-dom in the react group

## [0.8.25] — 2026-08-26

### Changed
- fix(generated): restore generated files to match source
- feat(tokens): Intelligent theme — cockpit grounds, teal working status, instrument fonts

## [0.8.24] — 2026-08-24

### Changed
- chore(deps): Bump the minor-and-patch group across 1 directory with 6 updates
- chore(deps): Bump the next group across 1 directory with 2 updates
- chore(deps): Bump the storybook group with 6 updates

## [0.8.23] — 2026-08-24

### Changed
- chore(docs): commit the local context files — PRODUCT.md + impeccable live config

## [0.8.22] — 2026-08-23

### Changed
- test(library-sync): pin the registry's non-block write surface

## [0.8.21] — 2026-08-22

### Fixed
- `src/components/ui/icons.generated.d.ts` was stale on `main`. The
  `@material-symbols/svg-400` bump to 0.46.0 (v0.8.19, Dependabot) changed the
  icon set — `display_add`, `drive_fusiontable`, `globe_clock` and `terminal_add`
  arrived, `file_map` went away — but Dependabot only edits `package.json` and
  the lockfile, so the `IconName` union was never rebuilt. Regenerated here
  (3896 → 3899 names). Nothing referenced `file_map`, so no call site changed.
- The generated-files gate could not catch it. `ci.yml` and `self-heal.yml` both
  diffed `icons.core.mjs` but not `icons.generated.d.ts`, even though
  `scripts/build-icons.mjs` writes both and both are committed. Added the path to
  both lists, so an icon-library bump that skips the rebuild now fails CI and
  self-heal repairs it. (The script's three other outputs — the per-icon
  directory, `icons.tail.mjs`, `icons.all.generated.mjs` — are gitignored by
  design and correctly stay out of the gate.)

## [0.8.20] — 2026-08-17

### Changed
- chore(deps): Bump the minor-and-patch group across 1 directory with 3 updates

## [0.8.19] — 2026-08-17

### Changed
- chore(deps): Bump the next group across 1 directory with 2 updates
- chore(deps): Bump the storybook group with 6 updates

## [0.8.18] — 2026-08-13

### Changed
- `/figma-pull`: designer text edits on `❖ Test` landed in `test-card.tsx` —
  title, body and both button labels now read as they do in Figma. Token
  bindings needed no translation; the pull read fill, stroke × border-width,
  radius, padding, gap, elevation and both Button instance variants straight off
  the node and every one already matched code. Baseline re-stamped.
- The fixture's body copy is deliberately kept on ONE source line. The daily
  `figma-parity` bot can only auto-repair a text change when the old value
  appears exactly once in the file, and JSX line-wrapping had been hiding the
  body string from that check — so text drift on this component previously fell
  through to a manual `/figma-pull`. It can now self-repair.

## [0.8.17] — 2026-08-13

### Fixed
- fix(drift): the parity checker read only the uniform `strokeWeight` binding, so
  a node whose stroke weight is bound per-side (`strokeTopWeight` and friends —
  which is how `❖ Test` is built) always extracted `var: null`. Drift on those
  nodes could only ever be reported as a bare number; it is now named by
  variable (`expected border-width/1, found border-width/2`). Detection itself
  is unchanged — `diffComponent` still passes a property when either the binding
  or the raw value matches.

### Changed
- `❖ Test` pushed back into parity with `test-card.tsx`: the Figma twin's title,
  body and button labels had drifted back to placeholder copy. Bindings were
  never lost (the per-side reading above was the confusion). Baseline
  `lastSynced` → 2026-08-13.
- `Sandbox / Test` docs description now says what the fixture demonstrates.
- `/figma-push` skill records the per-side stroke-weight gotcha, so a future run
  doesn't misread it as a dropped binding and "repair" a no-op.

## [0.8.16] — 2026-08-13

### Added
- feat(drift): auto-pull tier — Figma component parity moves to its own daily
  workflow (`figma-parity.yml`) and now REPAIRS value-level drift itself: a
  re-bound token or changed text is translated deterministically
  (binding→class) and opened as an auto-merging `auto/figma-pull` PR,
  self-heal style. Structural drift and code-side drift still fail the run
  naming the interactive command to use (`/figma-pull` / `/figma-push` — the
  push direction can never be a bot; Figma has no headless node-write API).
  The weekly drift audit no longer carries the parity job.

## [0.8.15] — 2026-08-13

### Added
- feat(drift): scheduled Figma↔code component parity — the `figma-parity` job
  in the weekly drift audit runs `scripts/figma-drift.mjs` against the
  committed baseline (`figma/sync-state.json`), failing with "run
  /figma-pull <name>" when Figma moved and "run /figma-push <name>" when code
  moved. Detection is scheduled; repair stays on-demand (Figma has no headless
  node-write API on any plan). Skips cleanly until a `FIGMA_TOKEN` secret
  exists. `/figma-pull` and `/figma-push` now rewrite the baseline as their
  final step.

## [0.8.14] — 2026-08-12

### Added
- feat(skills): `/figma-pull` and `/figma-push` project commands — the
  bi-directional component sync procedure (code is the ultimate source of
  truth) as repeatable slash commands under `.claude/skills/`, encoding the
  binding→class translation table and the upsert-never-recreate rules proven
  on the Test fixture.

## [0.8.13] — 2026-08-12

### Added
- feat(figma): bi-directional component sync, proven both directions — `TestCard`
  sync fixture (`Sandbox / Test` story ↔ Figma `❖ Test` page, node 371:7) and the
  documented pull/push procedure in `figma/README.md`. Code is the ultimate source
  of truth: Figma edits land as reviewable code changes; code changes upsert the
  Figma twin in place.

## [0.8.12] — 2026-08-10

### Changed
- chore(deps): Bump the minor-and-patch group across 1 directory with 4 updates
- chore(deps): Bump the storybook group with 4 updates

## [0.8.11] — 2026-08-10

### Changed
- docs(figma): record 2026-08-10 sync audit — Button/Toggle/Tabs fixed

## [0.8.10] — 2026-08-10

### Changed
- fix(usage): escape raw <tag> text in renderUsageDocs, fixes 26 docs pages

## [0.8.9] — 2026-08-10

### Changed
- docs(stories): link Menubar/Combobox a11y exemptions to upstream Base UI issues

## [0.8.8] — 2026-08-10

### Changed
- fix(deps): bump next + eslint-config-next to 16.3.0, clears postcss/sharp advisories

## [0.8.7] — 2026-08-10

### Changed
- fix(stories): DoDont stories no longer overflow/mis-center under layout:'centered'

## [0.8.6] — 2026-08-09

### Changed
- chore(registry): rebuild public/r snapshots after tabs-page rule rewrite
- fix(stories): DoDont content fixes — separator, sonner, tabs, tabs-page, login-minimal

## [0.8.5] — 2026-08-09

### Changed
- fix(stories): DoDont content fixes — accordion, tone-badge, navigation-menu, input-otp, collapsible

## [0.8.4] — 2026-08-09

### Changed
- fix(usage): revert 5 rules to visual:false — no static visual signature (checkbox, item, radio-group, switch, data-table)

## [0.8.3] — 2026-08-09

### Changed
- fix(stories): DoDont stories no longer inherit the single-example narrow decorator (empty, skeleton, slider)

## [0.8.2] — 2026-08-09

### Changed
- fix(stories): DoDont popup-overlap fix — 7 defaultOpen components no longer cover their own caption

## [0.8.1] — 2026-08-09

### Fixed
- **Bumped `nanoid` and `brace-expansion`** to clear 3 Dependabot security
  advisories (1 high DoS via zero-size custom generators in `nanoid`, 2 high
  DoS via unbounded expansion in `brace-expansion`). Lockfile-only change,
  no direct dependency version pins moved.

## [0.8.0] — 2026-08-09

### Added
- **Usage documentation and Do/Don't visual pairs for the entire catalog
  (Wave 3).** All 53 remaining top-level primitive components (accordion,
  badge, button-group, calendar, card, checkbox, dialog's siblings, select,
  tabs, tooltip, and the rest) now have a `src/usage/<name>.usage.mjs`
  entry, closing the last gap after Wave 1's pilots (v0.6.0) and Wave 2's
  pattern blocks (v0.7.0). Every one of the catalog's 105 documented
  items — primitives, patterns, and blocks alike — now also has at least
  one rule rendered as a live, side-by-side `DoDont` story wherever a rule
  is genuinely showable as two rendered instances, not just described in
  prose.

### Fixed
- **Nine already-shipped `DoDont` stories no longer fail the Storybook
  accessibility gate.** Their "Don't" examples are intentional a11y
  violations (an unlabeled toggle, a nameless icon-only button) — exactly
  the kind of thing worth showing as a Don't — so they're now explicitly
  exempted from the automatic axe assertion instead of failing CI.
- **input-otp's `DoDont` "Do" example is now actually accessible.** Its a11y
  exemption was masking a real gap — neither OTP field had an accessible
  name — rather than the intended comparison. Both fields now carry a
  proper `aria-label`, and the exemption was removed since there's no
  longer a violation to suppress.
- **navigation-menu's `DoDont` landmarks are now individually labeled**,
  removing a `landmark-unique` violation that came from having two
  unlabeled `<nav>` elements side by side.
- **badge's documented `--radius-full` token corrected to `--radius-4xl`**,
  the token the component actually consumes.

### Known issues
- Opening the Menubar or Combobox in the new `DoDont` stories surfaced two
  real, pre-existing accessibility defects in those primitives themselves
  (`aria-required-children` in both; `aria-hidden-focus` in Combobox) —
  not introduced by this release, but newly visible because these are the
  first stories in the catalog to actually open either component. Left
  unfixed and exempted from the a11y gate with a traceability comment;
  needs a dedicated follow-up.

## [0.7.2] — 2026-08-08

### Changed
- docs(figma): Code Connect is not on the roadmap (no org plan) (#70)

## [0.7.1] — 2026-08-08

### Changed
- chore(deps): Bump js-yaml from 4.3.0 to 4.3.1

## [0.7.0] — 2026-08-07

### Added
- **Usage documentation for all 50 remaining pattern blocks (Wave 2).**
  Every registry block now has a `src/usage/<name>.usage.mjs` entry — the
  Auth, Data, Forms, Marketing, Nav, Shells, and State categories are fully
  covered, closing the gap Wave 1 (v0.6.0) left after its three pilots.
  `src/usage/modules.d.ts` is now generated by `npm run build:usage`
  instead of hand-maintained.

### Fixed
- **Analytics charts' two-series area chart no longer fails
  colorblind-distinguishability.** It colored its Readers/Subscribers
  series with raw `--terracotta`/`--moss` pigments — a pairing the token
  test suite documents as failing deutan contrast (ΔE 3.2). Switched to
  the CVD-safe `--chart-1`/`--chart-2`/`--chart-3` series tokens.
- **Stats band's headline numbers now follow the page's accent** instead
  of a hardcoded `--terracotta`, matching every other accent-driven
  emphasis element in the catalog.

## [0.6.2] — 2026-08-05

### Fixed
- **Docs-page table rows on a dark theme no longer show a stray light
  background.** Storybook's docs addon zebra-stripes every other `<table>`
  row for readability in authored markdown tables; Quill overrides its
  default color with `--paper-warm`, but the selector couldn't distinguish
  a prose table from a live-rendered story that happens to use `<table>`
  markup (Calendar, and Quill's own Table component). That hardcoded,
  non-theme-aware color showed through even when the story's own theme was
  switched to Dusk or Classic Dark. Reverted to transparent specifically
  inside the live-story preview container, so genuine markdown tables keep
  the intended warm stripe and rendered components show their own correct,
  theme-aware background instead.

## [0.6.1] — 2026-08-04

### Fixed
- **Storybook canvases no longer force a full-viewport minimum height.**
  Every non-fullscreen story (95 of 105 — everything except the deliberate
  full-page patterns like Dashboard shell, Navbar, Login) now hugs its own
  content with equal top and bottom margin, instead of sitting in a box
  hundreds of pixels taller than the component itself.
- **Opening a dropdown/popup (Select, Combobox, DropdownMenu, Popover,
  HoverCard, Tooltip, Command, Menubar, NavigationMenu, ContextMenu) now
  reserves real space below the component**, so the open overlay no longer
  visually overlaps whatever renders after it on the page — the same
  margin that appears above the story also appears below the open overlay.
- **`SelectSeparator` no longer renders an invalid ARIA role.** It used
  Base UI's generic `Separator` primitive, which defaults to
  `role="separator"` — not a permitted child of `role="listbox"` per
  WAI-ARIA. Now renders `role="presentation"` instead; purely a semantics
  fix, no visual change.

## [0.6.0] — 2026-08-04

### Added
- **Single-source component usage documentation.** A component's usage
  guidance — when to use it, what to reach for instead, do/don't rules,
  accessibility notes, tokens — now lives in one `src/usage/<name>.usage.mjs`
  file and is derived everywhere else: the Storybook docs page renders it, a
  `public/usage/<name>.md` page publishes it, the registry item's `docs`
  field carries it into the shadcn CLI at install time, and llms.txt links
  it for AI consumers. Visual Do/Don't pairs render in stories with
  test-enforced pairing to their written rule. Pilots: Button, Dialog, and
  the Alerts pattern; staleness + coverage fences guard the rest of the
  catalog for Waves 2–4.

## [0.5.3] — 2026-08-04

### Changed
- chore(deps): Bump hono from 4.12.31 to 4.12.34
- chore(deps): Bump undici from 7.28.0 to 7.29.0
- chore(deps): Bump fast-uri from 3.1.4 to 3.1.5
- chore(deps): Bump ip-address from 10.2.0 to 10.4.0

## [0.5.2] — 2026-08-03

### Changed
- chore(deps): Bump the minor-and-patch group across 1 directory with 2 updates
- chore(deps): Bump the react group with 2 updates

## [0.5.1] — 2026-07-31

### Fixed
- **The consumer icon component stopped exporting `IconName`, breaking the
  first real library sync.** `craftwell-command-center` imports
  `type IconName` from its copy of `icon.tsx`; the registry's standalone cut
  had dropped that export, so the v0.5.0 sync PR failed the app's build —
  caught exactly as designed (red PR, app untouched). The cut now exports
  `type IconName = string` again: permissive on purpose, because the
  standalone cut cannot know the full library union.
- Stale rationale comment in the theme: links resolve through the accent
  alias (default moss-deep), not `terracotta-deep`. Flagged by Greptile on
  the `commanddeck` sync PR.

## [0.5.0] — 2026-07-31

### Added
- **Library-sync bot — a release now reaches the apps by itself.** The registry
  copies code into each app at install time, so until now a release changed
  nothing downstream until every app re-pulled by hand. `library-sync.yml` runs
  on every published release: it finds every Quill-styled app in the account
  (same marker rule and loud denominator as the pattern scan), rewrites the
  items each app already has from the released `public/r/*.json`, and opens one
  PR per app that merges itself once that app's own checks pass. Red checks
  leave the PR open for a human; an app with no Quill items is never touched;
  a stale sync PR from an earlier release is closed as superseded. Requires a
  new `LIBRARY_SYNC_TOKEN` secret (fine-grained PAT, All repositories,
  Contents + Pull requests read/write) — `AUTOMATION_TOKEN` is scoped to
  quill-ds only and cannot reach the apps.

## [0.4.0] — 2026-07-31

### Changed
- **Icon weight bumped two steps: 200 → 400.** The source package is now
  `@material-symbols/svg-400` (Outlined, Fill 0 — style unchanged), and every
  generated artifact (core map, per-icon modules, tail, registry `icon` item)
  is rebuilt at the heavier cut. The icon *names* are identical between the two
  packages (verified: the generated `IconName` union did not change), so no
  consumer code changes — apps pick up the new weight by re-pulling the `icon`
  registry item. The homepage theme selector keeps its hand-inlined weight-500
  glyphs, now only one step heavier than the system set.

## [0.3.2] — 2026-07-30

### Fixed
- **"No apps found" was indistinguishable from "the token cannot see them."**
  The first successful run reported `None — no repo reachable by the token
  carries the Quill token layer` and exited 0, looking like a clean result. Both
  apps do carry the marker at `app/quill-theme.css`; the token simply could not
  reach them. The report now always prints the denominator — *"0 Quill-styled of
  N repo(s) examined (M visible to the token)"* — so zero-of-eight and
  zero-of-one are never confused, and names the likeliest cause when the reach is
  near zero (a fine-grained token defaults to **Only select repositories**).
- A repo whose file list cannot be read is now **named** in the report rather
  than silently skipped. Unreadable is not the same as not-Quill-styled, and the
  loop was quietly collapsing the two.

## [0.3.1] — 2026-07-30

### Fixed
- **The pattern scan could not see any app.** Its first real run failed with
  `404 on /orgs/craftwell-ai/repos`: `craftwell-ai` is a **user account, not an
  organisation**. The 404 was the lucky outcome. The neighbouring endpoint,
  `/users/craftwell-ai/repos`, answers **200 with only the public repos** — here
  just `quill-ds` — so a scan pointed at it would have reported a confident,
  clean-looking result having examined nothing. Discovery now uses
  `/user/repos?affiliation=owner`, the *authenticated* user's own repos, which is
  the only form that includes the private ones; `PATTERN_SCAN_TOKEN` must
  therefore belong to the account that owns the apps.
- A run that lists **zero** repositories now fails loudly instead of reporting no
  findings. Zero repos means the token is wrong, not that there is nothing to
  scan — and "nothing found" is exactly what this scan must never say by accident.
- The tracking issue is addressed via `GITHUB_REPOSITORY` rather than a
  hardcoded owner, so the repo name is not duplicated in two places.

## [0.3.0] — 2026-07-30

### Added
- **The drift system now looks outward.** Tiers 1–3 all watch Quill against
  itself. Nothing watched the apps *styled with* Quill, so a pattern built by
  hand in two of them went unnoticed, and a block Quill already ships got
  rebuilt from scratch without anyone knowing it existed. A hand survey found
  four of the first and seven of the second across three apps.
  - `scripts/pattern-scan.mjs` + `.github/workflows/pattern-scan.yml` — Mondays
    14:00 UTC, posting to one tracking issue whether or not anything is new,
    because silence is indistinguishable from a broken scan. Documented as
    Tier 4 in `scripts/DRIFT-AUDIT.md`.
  - The app list is built by checking each org repo for Quill's token layer,
    which makes the origination rule mechanical rather than a convention. It
    also excludes the repos that merely *mention* Quill: `scaffold` carries
    its script lineage but no styling, and 3 of 7 naive matches were false
    positives.
  - Candidates need two independent builds. Without that rule one app's
    trading-card artwork qualifies — real Quill-styled work with no business in
    a design system.
  - **It reports, and promotes nothing.** All three apps have an "agent avatar"
    and the three are 94/137/46 lines built from `lucide-react`,
    `node:fs`+`next/image`, and `next/image` respectively — so name matching
    cannot tell whether there is one component there. The report puts line
    counts and imports side by side and leaves the judgement to a human. No AI,
    so none of the confident-wrong-answer risk that keeps `claude-repair.yml`
    fenced.
  - **The rebuilt list states its own limit in every report.** It matches on
    names, so `update-feed` (for `activity-feed`) and `vitals-strip` (for
    `stat-cards`) are invisible to it. A floor, not a total — an incomplete list
    that reads as complete is worse than no list.
  - Red means the scan broke, never "there is news".

### Fixed
- Two false alarms the first real run produced, both closed before shipping.
  Craftwell's correctly-**installed** `components/ui/tone-badge.tsx` and
  `ui/icon.tsx` were reported as rebuilds; the registry declares where each item
  installs, so a file at its declared target is Quill's own rather than a copy,
  and reading those targets from `registry.json` makes this honest by
  construction instead of a path guess. And `app` clustered `app-shell` with
  `AppBar` while `button` clustered `SignOutButton` with `google-button` — shape
  words, now stopwords, which also stopped `app-shell` appearing in two clusters
  at once.
- The read and write tokens are separate variables, because they are not
  interchangeable: the org PAT is `Contents: read` and cannot create an issue,
  and `GITHUB_TOKEN` can comment here but cannot read the other repos. One
  variable silently lost half the job.

## [0.2.25] — 2026-07-29

### Changed
- fix(generated): restore generated files to match source
- icons: add attach_file to the sync core set

## [0.2.24] — 2026-07-28

### Fixed
- **`self-heal` and `release` could race and orphan a PR.** Found by deliberately
  drifting `main` to exercise the repair path for the first time. Self-heal
  worked — it detected the hand-edited `public/llms.txt` and opened a PR with
  exactly the right one-line fix. But the same push also triggered `release`,
  which bumped the version and, because the version string is embedded in
  `llms.txt`, regenerated the same line and merged first. The repair PR was left
  conflicting and unmergeable, with nothing to ever clean it up.
  - Both workflows now share one `auto-maintenance` concurrency group, so they
    take turns instead of acting on the same commit simultaneously.
  - Serialization alone is not sufficient — `release` merges asynchronously via
    auto-merge, so it can still repair a file moments after `self-heal` opened a
    PR for it. `self-heal` therefore closes its own repair PR when it finds no
    drift left: if nothing is broken, an open repair is by definition obsolete.
    The loop now self-corrects instead of leaving a permanently red PR.

## [0.2.23] — 2026-07-28

### Changed
- test(drift): deliberately stale llms.txt version to exercise self-heal

## [0.2.22] — 2026-07-28

### Changed
- chore(ci): Bump dependabot/fetch-metadata from 2 to 3

## [0.2.21] — 2026-07-28

### Fixed
- **Dependabot security updates failed three times on their first cycle**, and
  would have kept failing every cycle. Enabling them in 0.2.20 was right — they
  immediately caught and auto-merged a real `@hono/node-server` advisory (#39) —
  but the updater also attempts advisories it cannot resolve and errors out when
  it can't. `postcss`, `sharp` (both via `next`) and `brace-expansion` (via
  `eslint-config-next`) are transitive and only fixable inside a held major, so
  each produced a failed run. That is the same recurring false alarm
  `scripts/DRIFT-AUDIT.md` exists to prevent, reintroduced through a different
  door. All three are now in `ignore`, which governs security updates as well as
  version updates.
- Safe because none is a direct dependency: the real fix always ships inside a
  `next` or `eslint-config-next` release, and neither of those is ignored. They
  also stay visible — the weekly audit still lists every high/critical it cannot
  resolve, so the bot that can't act is silenced without silencing the report
  that says when that changes.

### Changed
- `@hono/node-server` and `@modelcontextprotocol/sdk` bumped by the first
  autonomous security merge (#39) — opened, verified, and merged with no human
  in the loop.

## [0.2.20] — 2026-07-27

### Added
- **The drift loop now closes itself.** Four workflows turn the watch tiers into
  action. The original rule is not relaxed, only automated — *fixes still go
  through the normal PR flow*; what changed is that a bot opens the PR and merges
  it once the required check is green. **Nothing writes to `main` directly**, so
  an automated fix that is wrong surfaces as a red PR rather than a broken
  `main`.
  - `dependabot-auto-merge.yml` — minor/patch dependency PRs merge themselves
    once green; majors get a comment and wait for a human, matching
    `dependabot.yml`'s grouping rule.
  - `self-heal.yml` — rebuilds the generated files and opens a repair PR when the
    committed output has drifted. This is the failure that left `public/llms.txt`
    advertising 50 blocks for a day (0.2.18); it now fixes itself. Runs on push to
    `main`, plus every 6h as a backstop.
  - `release.yml` — tags and publishes a version that has no tag, and opens a
    patch-bump PR when commits accumulate on `main` without one. Without this the
    version would freeze while dependencies moved beneath it, and both the
    homepage footer and `llms.txt` read `package.json`.
  - `claude-repair.yml` — on a red `main`, Claude diagnoses and opens a fix PR.
    **Off by default**, and its PRs are never auto-merged.
- `scripts/release.mjs` (+ tests) — CHANGELOG-section extraction and patch-bump
  preparation, kept testable rather than smeared across YAML. Publishing fails
  loudly rather than cutting a release with empty notes.

### Changed
- Repo settings required by the above: auto-merge enabled, workflow
  `GITHUB_TOKEN` raised to write, Dependabot alerts + **security** updates
  enabled (the latter is a separate toggle from the version updates added in
  0.2.18, and was off — transitive CVEs were never being PR'd).

### Notes
- **`AUTOMATION_TOKEN` is required or the loop stalls.** A PR opened with the
  default `GITHUB_TOKEN` does not start a workflow run, so CI never reports and
  auto-merge waits forever. `self-heal` and `release` use a fine-grained PAT and
  fall back to `GITHUB_TOKEN` with a warning in the run summary. Dependabot's own
  PRs are unaffected.
- The deterministic tiers automate work with a right answer; Claude repair
  automates judgement, which fails differently — see the reasoning in
  `scripts/DRIFT-AUDIT.md`.

## [0.2.19] — 2026-07-27

### Fixed
- **The drift audit's "actionable advisory" test was a false-alarm generator**,
  and would have emailed a red run every Monday from here on. It trusted npm's
  per-advisory `fixAvailable` flag, which is wrong two ways. It is *not
  deterministic*: when several advisories share one root cause (a `minimatch`
  ReDoS reaching us through `eslint-config-next`), npm marks an arbitrary one
  `fixAvailable: true` and the rest major-only — three consecutive runs on an
  unchanged lockfile blamed `eslint-plugin-react`, then `eslint-plugin-import`,
  then `eslint-plugin-react`. And `fixAvailable: true` does not mean fixable: a
  real `npm audit fix` churned 22 packages and cleared none of the 17
  advisories. Actionability is now *measured* — the fix is simulated against a
  throwaway copy of the manifest + lockfile (`npm audit fix
  --package-lock-only`), then re-audited there, and the run fails only if the
  high/critical count actually drops. Deterministic across runs, leaves the repo
  untouched, and reports "couldn't measure" as an unknown rather than as
  success. Note `npm audit fix --dry-run --json` is not usable for this: despite
  the flag it emits a plain-text `add <pkg>` list, so parsing it as JSON silently
  measures zero remaining advisories every time.
- **Dependabot's `actions` group had no `update-types` filter**, so majors were
  batched instead of arriving individually for a human read — the npm groups had
  the filter, this one didn't. Its first run bundled `actions/checkout` and
  `actions/setup-node` v4 → v7 together; both are included here (CI green), and
  the group is now restricted to minor/patch like the rest.

### Changed
- Dependency bumps from Dependabot's first run, consolidated into one release
  (PRs #34–#37, each independently CI-green): Storybook 10.5.3 → 10.5.5 across
  all six packages, `next` + `eslint-config-next` 16.2.11 → 16.2.12,
  `@material-symbols/svg-200` 0.45.9, `playwright` 1.62.0, `recharts` 3.10.1,
  `shadcn` 4.13.1 → 4.16.0, and the two GitHub Actions pins to v7. The
  registry-build bump is the notable one: the generated-files gate confirms
  `shadcn` 4.16 emits byte-identical `public/r` output. Held as before:
  `@types/node`, `eslint` 9, `typescript` 5.9.

## [0.2.18] — 2026-07-27

### Added
- **Dependabot (`.github/dependabot.yml`) — the "act" arm of the drift loop.**
  Tier 2 already *reported* dependency staleness weekly; nothing opened the PR
  that fixed it (0.2.17's bumps were done by hand). Dependabot now files them on
  the same Monday 13:00 UTC window as the audit, and required CI proves each
  bump before it can merge. Carries the audit's zero-false-alarm rule two ways:
  the three deliberately held majors (`@types/node` pinned to the Node 24
  runtime, `eslint` 9, `typescript` 5.9 — the latter two blocked by
  `eslint-config-next` 16.2) are *ignored* rather than retried into a red PR
  every week, and lockstep families are grouped so they cannot be split — all
  Storybook packages as one PR, `next` + `eslint-config-next` as another.
  GitHub Actions pins (`actions/checkout`, `actions/setup-node`) are now watched
  too; nothing in the repo tracked them before.

### Fixed
- **`main` had been red since 0.2.17 and nothing stopped it.** The three commits
  after PR #32 (`f2f9912`, `be3da66`, `4233d5c`) were pushed straight to `main`,
  skipping the PR flow; CI ran on each push and failed on all three. Two real
  defects had been sitting on `main` for a day:
  - `public/llms.txt` was never regenerated after `login-oauth` was added, so
    the published AI-consumption file advertised 50 blocks and omitted the new
    one entirely — an LLM reading it could not know the block existed.
  - `scripts/build-tokens.test.mjs` pinned `--gold-text` to the literal
    `#826637`, which two legitimate AA retunes (`#755C32`, then `#68522D`) left
    behind. The assertion now derives the expected value from the token source;
    the real 4.5:1 contrast guarantee is owned by the 16-combo WCAG test, which
    passed throughout. A frozen hex there only duplicated that check badly and
    turned CI red for a correct design change.

### Changed
- **`main` is now genuinely protected.** The `Lint · types · tests · build`
  check was running on every PR but was never *required* — the branch had no
  protection rule and no ruleset, so a red PR merged as easily as a green one.
  It is now a required status check (strict), with force-pushes and branch
  deletion blocked. Admin enforcement is off, preserving the documented
  emergency-push path.

## [0.2.17] — 2026-07-22

### Changed
- Patch-bumped `next` and `eslint-config-next` 16.2.10 → 16.2.11, and
  `react`/`react-dom` 19.2.7 → 19.2.8 (surfaced by the weekly drift audit).
  Held as before: `@types/node` (pinned ^24 to the runtime), `eslint` 9, and
  `typescript` 5.9 — `eslint-config-next` 16.2 still rejects ESLint 10 / TS 7.
  The two upstream `next`→`sharp`/`postcss` high advisories did not clear in
  16.2.11 and remain held (drift audit reports but does not fail on them).

## [0.2.16] — 2026-07-22

### Added
- **Drift audit (self-healing "watch" layer), de-risked into three tiers**
  (`scripts/DRIFT-AUDIT.md`):
  - **Tier 1 — CI invariants:** new `scripts/repo-invariants.test.mjs` (current
    version has a CHANGELOG entry; every registry item's files exist), and the
    CI "Generated files in sync" step now also regenerates the registry and
    `llms.txt` and diffs `public/r` + `public/llms.txt` — so a forgotten
    `build:registry`/`build:llms` fails CI. Deterministic, per-PR, no noise.
  - **Tier 2 — scheduled report:** `npm run drift-audit`
    (`scripts/drift-audit.mjs`) reports dependency freshness, security
    advisories, and release housekeeping. Runs weekly via
    `.github/workflows/drift-audit.yml` (native GitHub Actions — no cloud cost,
    no interactive auth), failing only on an *actionable* high/critical advisory
    (a real, non-major fix), so upstream-held advisories don't trigger weekly
    false alarms.
  - **Tier 3 — Figma↔code parity:** an on-demand interactive check (documented,
    kept out of the headless path). Baseline run confirms the live Figma file is
    in sync — accent aliases → moss.deep, `shadcn/chart-1..5` → the series cuts,
    all 20 series hexes match.

## [0.2.15] — 2026-07-22

### Added
- **`llms.txt`** — a machine-readable reasoning layer served at
  `/llms.txt`, generated by `scripts/build-llms.mjs` from the token source,
  registry, and intent vocabulary (so it can't drift). Covers the theming
  contract (`data-theme`/`data-accent`), token vocabulary, the chart
  fixed-order rule, the intent taxonomy, and all 50 blocks with their
  `use_when` and install URLs — the "when/why/how" layer AI agents read to build
  with Quill correctly. Wired into the build (`build:llms`) and guarded by
  `scripts/build-llms.test.mjs`.

## [0.2.14] — 2026-07-21

### Added
- **Registry intent metadata.** All 50 blocks now carry a `meta` object with an
  `intent` array (from a controlled 14-tag vocabulary in
  `scripts/registry-intent-tags.mjs`) and a `use_when` sentence — the semantic
  layer that lets the catalog be searched by meaning and lets AI agents pick the
  right block. `meta` is schema-native to shadcn and passes through
  `shadcn build` into `public/r/*.json`. Convention documented in
  `registry/README.md`; enforced by `scripts/registry-meta.test.mjs`.
- `DEFAULT_ACCENT` constant in `scripts/build-tokens.mjs` — single source of
  truth for the default accent (moss), consumed by the drift guard below.
  Generated output is byte-identical.

### Fixed
- Registry base description said "terracotta accents" — stale since v0.2.6 made
  moss the default. Corrected to "moss accents", and a new test ties the copy to
  `DEFAULT_ACCENT` so this class of drift fails CI instead of shipping.

## [0.2.13] — 2026-07-21

### Changed
- Foundations docs pages (Colors, Typography type scale, Spacing, Elevation)
  now render live from `src/tokens/quill.tokens.mjs` instead of hardcoding
  values — the same no-drift pattern as the Tokens page. This retires real
  drift: Typography claimed `text-4xl` was 36px (it's 64px), Colors listed a
  wrong `--terracotta-deep` hex, called terracotta "the single accent"
  (moss has been the default since v0.2.6), and said the ring is ink (it
  follows the accent). Colors gains a **Data visualization** section
  documenting the series palette and the seq/div ramps.
- Chart story uses `var(--chart-1/2)` instead of raw pigments (the exact
  CVD-failing pair v0.2.12 replaced) and documents the fixed-order rule.
- `chart.tsx`: the `ChartConfig` theme selector now targets Quill's
  `data-theme` attribute (both dark-scheme themes) instead of a `.dark` class.
- Lint output de-noised: generated icon modules are excluded (1,004
  machine-written `import/no-anonymous-default-export` warnings gone), two
  stale `eslint-disable` directives removed — 1,009 warnings → 3 real ones.
- Figma: ❖ Analytics charts re-bound from pigment fills to
  `color/chart/series/*` (two-series chart = series 1+2 in fixed order with
  matching legend; bar chart = series 3).

## [0.2.12] — 2026-07-20

### Added
- **Chart color system.** New `color.chart` token group with three ramps per
  theme: `--chart-series-1..5` (categorical — terracotta/indigo/gold/plum/moss,
  chart-only cuts re-stepped above the OKLCH 0.10 chroma floor),
  `--chart-seq-1..5` (sequential moss ramp, monotonic emphasis), and
  `--chart-div-1..5` (diverging terracotta↔indigo around a neutral midpoint).
  Figma gains the 15 matching `color/chart/*` primitives (4 modes, Dev Mode
  code syntax); `shadcn/chart-1..5` re-aliased to the series cuts in both code
  and Figma.

### Fixed
- The old chart palette (raw pigments + ink-soft) failed colorblind-safety
  checks in every theme — terracotta↔moss adjacency scored ΔE 3.2 (deuteranopia)
  on Dawn, and most slots sat below the data-mark chroma floor. Every new
  series palette passes all six palette checks (CVD ≥ 8, normal-vision ≥ 15,
  lightness band, chroma floor, 3:1 contrast) per theme ground, enforced by a
  new token test.

## [0.2.11] — 2026-07-20

### Added
- Figma Wave C complete (16/16 overlays/compounds), each token-bound on its own
  `❖` page: Dialog, Alert Dialog, Sheet (Right/Bottom), Drawer, Popover,
  Hover Card, Dropdown Menu, Context Menu, Menubar, Command, Combobox,
  Toggle Group, Slider, Input OTP, Table, Toast (Default/Success/Destructive).
  Composes existing component instances (Button, Badge, Avatar, Label, Input,
  Kbd, icons) throughout; deferrals and build lessons recorded in
  `figma/components/README.md`.

## [0.2.10] — 2026-07-20

### Added
- Figma Wave B complete (11/11 composites): new token-bound component sets
  **❖ Field** (Orientation × State, composing Label/Input/Switch instances),
  **❖ Button group** (horizontal/vertical fused outline segments), and
  **❖ Input group** (inline search shell with Kbd instance; block prompt box).
  Wave C scope locked in `figma/components/README.md` (16 overlays/compounds,
  deferrals noted).

## [0.2.9] — 2026-07-20

### Fixed
- Figma accent drift: the live Figma file's `status/link`, `shadcn/ring`, and
  `shadcn/sidebar-ring` variables still aliased `color/pigment/terracotta/deep`
  from before v0.2.6 made moss the default accent — re-aliased to
  `color/pigment/moss/deep` to match code and the DTCG export. The ❖ Theme
  selector pattern page now lists Moss first with the selected check (matching
  the v0.2.6 dropdown order). `figma/components/README.md` accent section
  updated to document the moss pinning.

## [0.2.8] — 2026-07-20

### Changed
- Dependency sweep: all runtime and dev dependencies updated to latest —
  notably @base-ui/react 1.6, shadcn 4.13 (registry rebuilt), Storybook 10.5.3,
  react-day-picker 10, Next 16.2.10, React 19.2.7, Tailwind 4.3.3, vitest 4.1.10,
  Playwright 1.61.
- Calendar: `table` classNames key renamed to `month_grid` for react-day-picker
  10 (the old key was removed upstream; visual output unchanged).
- Held back: TypeScript stays on 5.9 and ESLint on 9.39 — `eslint-config-next`
  16.2 (typescript-eslint, eslint-plugin-import/react/jsx-a11y) does not yet
  support TS 7 / ESLint 10. `@types/node` pinned to ^24 to match the Node 24
  runtime used locally and in CI.

## [0.2.7] — 2026-07-13

### Changed
- Foundations color plate swatches use theme vars (`var(--paper)`,
  `var(--ink)`, `var(--terracotta)`, …) instead of hardcoded Dawn hexes, so
  the plate re-cuts with the active theme. Caption drops the contradicted
  "no pure white, no pure black" claim and fixes the "papers tones" typo.

## [0.2.6] — 2026-07-13

### Changed
- **Default accent is Moss** (was Terracotta) — `--accent-pigment` /
  `--accent-pigment-text` now resolve to moss/moss-deep in `:root` and every
  theme block; the Figma token export pins to `moss.deep`. Stored user choices
  still win; `data-accent` switching is unchanged.
- Moss moved to first position in the accent list of the theme dropdown (both
  the `theme-selector` registry block and the homepage nav).
- Hero content sits 20px lower on desktop (`lg:` and up); tablet and mobile
  unchanged.

## [0.2.5] — 2026-07-13

### Changed
- "Paper first" principle card reads "Every surface, a texture you can almost
  feel with a typeset that has an unhurried editorial rhythm." — the old copy
  claimed "no pure white, no pure black," which the Classic themes now
  contradict.
- DESIGN.md caught up with the four-theme reality: themes are named Dawn and
  Dusk, the no-pure-white/black rule is scoped to the brand themes with the
  Classics documented as the sanctioned exception, the paper metaphor is
  explicitly digital paper, and the token source of truth points to
  `src/tokens/quill.tokens.mjs` instead of dead paths.

## [0.2.4] — 2026-07-11

### Changed
- Hero caption reads "Optimized for agentic development."

## [0.2.3] — 2026-07-11

### Changed
- Hero caption reads "Architected for agentic deployments." (was "Curated for
  AI-powered products.").

## [0.2.2] — 2026-07-11

### Changed
- Footer drops the nav links (Storybook / GitHub / Foundations) — logo and
  tagline left, version stamp right.

## [0.2.1] — 2026-07-11

### Changed
- Footer version stamp reads `v0.2.1` instead of `Quill v0.2.1`.

## [0.2.0] — 2026-07-11

### Added
- **Two new themes** — Classic Light (`data-theme="classic-light"`, pure white) and
  Classic Dark (`data-theme="classic-dark"`, pure black), running the pigments at
  +50% OKLCH chroma. Dawn stays the default; Dusk stays `data-theme="dark"`.
- **User-selectable accent** — `data-accent="terracotta | moss | indigo | gold"`
  drives eyebrows, accent italics, links, and focus rings. New `gold-text` primitive
  carries gold's AA text cut. A token test enforces 4.5:1 across all 16
  theme × accent combinations.
- **Theme selector pattern** — `theme-selector` registry block + Storybook story:
  a dropdown with Theme and Accent sections, persisted to localStorage. Storybook
  toolbar gains Theme and Accent menus.
- Nested theme islands: `[data-theme]`/`[data-accent]` on any subtree now re-resolves
  aliases (previously only an `<html>`-level switch worked).

### Changed
- **Links follow the accent** — default link color is now terracotta-deep
  (was fixed indigo). Focus rings follow the accent too (were ink).
- Homepage theme switch replaced with the selector dropdown; hero declaration
  watermark is grayscale, inverted on dark themes.

## [0.1.0] — 2026-07-10

Baseline: token pipeline (Dawn/Dusk), 30+ components, 49 installable pattern blocks,
shadcn registry at `/r/*`, Storybook, homepage, Figma foundations + pattern pages,
CI quality gate (drift, lint, types, token tests, a11y, build).
