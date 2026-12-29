# Prompt Composer: add context, switch model and mode

Date: 2026-12-28 · Status: look and behaviour approved 2026-12-29, with the tabs removed · Target version: 1.32.0

## Goal

People can add a file, an image or a link to a prompt, and choose which model answers and how it works, without leaving the box. The Ask and Agent tabs above the box are removed. The choices come from whichever AI system the app runs on. Quill names no provider and hard-codes no list.

Today the composer has two empty slots in its toolbar. Each app fills them itself, so AI Home's + button opens nothing, only AI Chat shows a model picker by default, and attachments are file chips with no image, link or upload state.

## What people see

```
╭───────────────────────────────────────────────────────╮
│ [▣ hero.png ×] [PDF Q3 deck ×] [🔗 example.com ×]     │
│ Compare these against last quarter                    │
│                                                       │
│ (+)                       Balanced ▾   Medium ▾   (↑) │
╰───────────────────────────────────────────────────────╯

 + menu            Model menu                     Mode menu
 ┌─────────────┐   ┌───────────────────────────┐  ┌──────────────────────┐
 │ ⎘ File      │   │ ✓ Auto                    │  │ Effort               │
 │ ▣ Image     │   │ Provider A                │  │   Low     Fastest    │
 │ 🔗 Link     │   │   Quick     Fast answers  │  │ ✓ Medium  Balanced   │
 └─────────────┘   │   Balanced  Most work     │  │   High    Thinks more│
                   │ Provider B                │  └──────────────────────┘
                   │   Deep      Hard problems │
                   └───────────────────────────┘
```

The approved picture is the working [prototype](https://claude.ai/artifact/QnikhqeSubRgsgSAn7Cohw). Where this document and the prototype differ on looks, the prototype wins.

### Add context

- The + button is always first on the left. It opens a menu with File, Image and Link, below the button when there is room and above it when there is not. A row appears only when the app handles it. With none handled, there is no + button.
- File and Image open the system file picker. Image is limited to images.
- Link closes the menu and opens a small field in the same place: "Paste a link", with an Add button. Enter adds, Escape returns to the + button. `example.com` becomes `https://example.com`. Anything that is not a web address, including `javascript:` links, shows "Enter a web address, like example.com" and is not added.
- Dropping files on the box still works and goes to the same place as File.

### Attachments

- Files, images and links use one chip, built on shadcn's `Attachment`. An image shows its thumbnail and a link shows the link icon with the site name. A file shows its type when that is three letters or fewer (PDF, CSV), otherwise a file icon, because "DOCX" does not fit the tile.
- Chips keep today's 8px corners. Stock `Attachment` is 16px at this size, the same as the composer around it, which would look too round inside the box.
- A chip can be uploading, processing, failed or done. Send waits while anything is uploading or processing. A failed chip says so in words as well as colour, and can be removed.

### Model and mode

- Both sit at the far right, next to Send: model first, then mode.
- **Modes belong to a model.** Systems offer different levels, and so do models within one system (see Research). Each model in the list carries its own modes, default mode and heading, such as "Effort" or "Thinking".
- Choosing a model or a mode closes its menu. Today's picker stays open after a choice.
- Choosing a model updates the mode button. The current mode is kept if the new model has it. Otherwise the new model's default is used.
- A model with no modes, and Auto, shows no mode button.
- An app with several providers can group the model list under provider names.
- Both stay usable while the AI is answering and apply to the next message. They are off when the composer is disabled.

### Tabs removed

The tabs above the box, their styling and their settings are removed from the composer: `modes`, `showModes`, `mode`, `onModeChange` and the `ComposerMode` type. AI Home keeps the Ask placeholder as its only one. An app that needs an Ask or Agent switch puts Quill's Tabs above the composer.

### Narrow panels

When the box is narrower than 448px and has a model control, active tool chips such as "Web search" take their own row above the toolbar. The + button keeps its corner, and the model, mode and Send buttons stay on one line. A model name that still does not fit is cut with an ellipsis.

## Approaches considered

| Approach | Good | Bad |
|---|---|---|
| **A. The composer draws the controls from data (chosen)** | Same order and place in every app. An agent passes a list and cannot assemble it wrongly. | The composer file grows and installs two more parts. |
| B. Separate parts the app puts in the slots | The composer barely changes. | This is today's setup, which is how AI Home got a + that opens nothing. |
| C. A new, second composer | No risk to existing apps. | Two composers to choose between and maintain. |

For chips, shadcn's `Attachment` was chosen over extending the composer's own chip: it already has thumbnails and upload states, and Quill's rule is to restyle stock parts before building new ones.

## What changes in code

Removing the tabs takes five exports away. No installed app uses the composer, so nothing breaks and this ships as a minor version, 1.32.0. Everything else is optional and added.

- **`Attachment`** joins `src/components/ui` as a stock part with a usage guide and stories. Apps install it from shadcn, like Button. It is copied in by hand: shadcn's installer would also overwrite Quill's `button.tsx`, and its current files import a `cn` package Quill does not use.
- **`model-picker`**: `ModelOption` gains `group`, `modes`, `defaultMode` and `modesLabel`. The picker gains `disabled`. The mode menu ships in the same file, as `ModelModePicker`, with `modeFor(model, current)`, which returns a mode the model accepts.
- **`prompt-composer`** gains:

| Prop | Purpose |
|---|---|
| `onAddFiles(files, kind)` | Shows File and Image. `kind` is `'file'` or `'image'`. Also receives dropped files when `onFilesDropped` is not set. |
| `fileAccept` | Limits which files can be picked. |
| `onAddLink(url)` | Shows Link. Receives a checked `http` or `https` address. |
| `models`, `autoModel`, `model`, `modelMode` | The list and the current choice. |
| `onModelChange(model, modelMode)` | One callback for both controls, so the app always gets a pair the model accepts. |

- `ComposerAttachment` gains `type` (`file` by default, `image`, `link`), `src`, `href` and `state`.
- `leading` and `trailing` still work and sit beside the new controls.
- The composer stays one file, like the other Quill components. Removing the tabs makes room for the new parts.
- Installing the composer now also installs `model-picker` and shadcn's `attachment`, `dropdown-menu`, `popover`, `input` and `spinner`.
- **Blocks:** AI Home, AI Chat and AI Side Panel take one new prop, `composer`, holding the settings above, and hand it to the box. AI Chat's sample model picker is not drawn when `composer.models` is passed. AI Home's `onAdd` keeps working when `composer` adds nothing to the + menu.

Quill reads no files, fetches no links and stores no keys. The app uploads, checks size and type on its server, and calls the model.

## Effect on the rest of the system

| Piece | Effect |
|---|---|
| AI Home | The only piece with the tabs. They go, and it gains the + menu, model and mode. |
| AI Chat, AI Side Panel | They use the composer without tabs. They gain the new settings and look the same until an app passes them. |
| Model Picker | Gains modes, provider groups and a disabled state. Its menu closes on a choice. |
| Attachment | New to Quill. |
| Every other component, block and example page | None. Nothing else imports the composer or the picker. |
| Installed apps | None in use. The apps that receive Quill updates carry the written guides for these pieces and none of the components. |

Checked 2026-12-29 against the registry's dependency list, every import in this repository, and the main branch of each installed app.

## Accessibility

- The buttons are named with their current value: "Add context", "Model: Balanced", "Effort: Medium".
- Menus open with Enter, Space or Arrow Down, and Escape returns focus to the button. After something is added, focus goes to the text box.
- Adding, failing and removing an attachment is announced once.
- Targets are at least 24px, and text and outlines meet WCAG 2.1 AA in all five themes. The uploading shimmer stops under reduced motion.

## Not included

- Sending with an attachment and no text. Send still needs text, because apps rely on that today.
- Pasting a screenshot into the box, connectors such as cloud drives, and showing attachments in sent messages. Each can be added later without changing this design.
- Link previews. The chip shows the site name, and the app can replace it with a page title.

## Done when

1. No tab code, story, guide line or type remains in the composer or AI Home.
2. Stories cover the + menu, link field (valid, invalid, Escape), every chip type and state, switching to a model with and without the current mode, Auto, grouped providers, disabled, working and the 384px width. Composer stories that do not involve tabs pass unchanged.
3. The built composer is compared side by side with the approved prototype, in all five themes.
4. Usage guides, registry, `llms.txt`, agent reference pages and agent-selection cases are updated. New rules: modes belong to the model; never list a mode the model does not accept.
5. The version, changelog and generated files are updated, and CI passes.
6. Paper is redrawn for Attachment, Model Picker, Prompt Composer, AI Home, AI Chat and AI Side Panel, checked, and looked at. If the Paper app is closed, the redraw is recorded as pending.

## Research

| System | Levels | Source |
|---|---|---|
| Claude | low, medium, high, xhigh, max. Some older models lack xhigh or max. The default is medium or high depending on the model. | [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), page read 2026-12-28 |
| OpenAI | A subset of none, low, medium, high, xhigh, max, depending on the model. | [Models](https://developers.openai.com/api/docs/models), model pages read 2026-12-29 |
| Gemini | A subset of minimal, low, medium, high, xhigh, depending on the model. | [Thinking](https://ai.google.dev/gemini-api/docs/thinking), page read 2026-12-29 |

Lists change with each release, so Quill's guide links to these pages and does not copy the values.
