# Prompt Composer: add context, switch model and mode

Date: 2026-12-28 · Status: awaiting approval · Target version: 1.32.0

## Goal

People can add a file, an image or a link to a prompt, and choose which model answers and how it works, without leaving the box. The choices come from whichever AI system the app runs on. Quill names no provider and hard-codes no list.

Today the composer has two empty slots in its toolbar. Each app fills them itself, so AI Home's + button opens nothing, only AI Chat shows a model picker by default, and attachments are file chips with no image, link or upload state.

## What people see

```
╭ Ask ╮ Agent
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

### Add context

- The + button is always first on the left. It opens a menu above the composer with File, Image and Link. A row appears only when the app handles it. With none handled, there is no + button.
- File and Image open the system file picker. Image is limited to images.
- Link closes the menu and opens a small field in the same place: "Paste a link", with an Add button. Enter adds, Escape returns to the + button. `example.com` becomes `https://example.com`. Anything that is not a web address, including `javascript:` links, shows "Enter a web address, like example.com" and is not added.
- Dropping files on the box still works and goes to the same place as File.

### Attachments

- Files, images and links use one chip, built on shadcn's `Attachment`. An image shows its thumbnail, a file its type, and a link the link icon with the site name.
- Chips keep today's 8px corners. Stock `Attachment` is 16px at this size, the same as the composer around it, which would look too round inside the box.
- A chip can be uploading, processing, failed or done. Send waits while anything is uploading or processing. A failed chip says so in words as well as colour, and can be removed.

### Model and mode

- Both sit at the far right, next to Send: model first, then mode.
- **Modes belong to a model.** Systems offer different levels, and so do models within one system (see Research). Each model in the list carries its own modes, default mode and heading, such as "Effort" or "Thinking".
- Choosing a model updates the mode button. The current mode is kept if the new model has it. Otherwise the new model's default is used.
- A model with no modes, and Auto, shows no mode button.
- An app with several providers can group the model list under provider names.
- Both stay usable while the AI is answering and apply to the next message. They are off when the composer is disabled.

### Ask and Agent tabs

Unchanged. The tabs say what kind of help the person wants, and the app defines them. In code the new setting is called `modelMode`, so it cannot be confused with the tabs' `mode`.

### Narrow panels

In a 384px side panel the right-hand group never wraps or shrinks. A long model name is cut with an ellipsis, and tool chips on the left wrap onto a second line.

## Approaches considered

| Approach | Good | Bad |
|---|---|---|
| **A. The composer draws the controls from data (chosen)** | Same order and place in every app. An agent passes a list and cannot assemble it wrongly. | The composer file grows and installs two more parts. |
| B. Separate parts the app puts in the slots | The composer barely changes. | This is today's setup, which is how AI Home got a + that opens nothing. |
| C. A new, second composer | No risk to existing apps. | Two composers to choose between and maintain. |

For chips, shadcn's `Attachment` was chosen over extending the composer's own chip: it already has thumbnails and upload states, and Quill's rule is to restyle stock parts before building new ones.

## What changes in code

Everything is optional and added, so apps on 1.31 keep working without edits.

- **`Attachment`** joins `src/components/ui` as a stock part with a usage guide and stories. Apps install it from shadcn, like Button. It is copied in by hand: shadcn's installer would also overwrite Quill's `button.tsx`, and its current files import a `cn` package Quill does not use.
- **`model-picker`**: `ModelOption` gains `group`, `modes`, `defaultMode` and `modesLabel`. The picker gains `disabled`. The mode menu ships in the same file.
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
- The composer is already about 400 lines, so its parts (tabs, command menu, attachments, toolbar) are separated first. That step changes nothing visible.
- **Blocks:** AI Home and AI Chat pass the new props through and show the full toolbar. AI Side Panel shows + only when the app handles it, and no model control by default. AI Home's `onAdd` keeps working.

Quill reads no files, fetches no links and stores no keys. The app uploads, checks size and type on its server, and calls the model.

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

1. A visual sketch in Quill's own colours is approved before any component code is written.
2. Stories cover the + menu, link field (valid, invalid, Escape), every chip type and state, switching to a model with and without the current mode, Auto, grouped providers, disabled, working and the 384px width. Existing composer stories pass unchanged.
3. The built composer is compared side by side with the approved sketch, in all five themes.
4. Usage guides, registry, `llms.txt`, agent reference pages and agent-selection cases are updated. New rules: modes belong to the model; never list a mode the model does not accept.
5. The version, changelog and generated files are updated, and CI passes.
6. Paper is redrawn, or recorded as pending if the app is closed.

## Research

| System | Levels | Source |
|---|---|---|
| Claude | low, medium, high, xhigh, max. Some older models lack xhigh or max. The default is medium or high depending on the model. | [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), page read 2026-12-28 |
| OpenAI | A subset of none, minimal, low, medium, high, xhigh, max, depending on the model. | [OpenAI docs](https://developers.openai.com/api/docs/guides/latest-model), from search results, page not opened |
| Gemini | A subset of minimal, low, medium, high, xhigh, depending on the model. | [Thinking](https://ai.google.dev/gemini-api/docs/thinking), from search results, page not opened |

Lists change with each release, so Quill's guide links to these pages and does not copy the values.
