# prompt-composer (component)

The box people type to an AI in — grows with the text, sends on Enter, turns Send into Stop while the AI works, and takes files, images, links and a choice of model.

### When to use
- People type a request to an AI: an assistant page, a chat thread, a side panel, or an "ask about this" bar.

### Reach for instead
- **ai-home** — when you need the whole AI start page around the composer, not just the box.
- **chat** — when two people are messaging each other and no AI is involved.
- **textarea** — when it is an ordinary form field whose text is saved, not sent to an AI.

### Rules
- **Do:** Let the composer draw its own AI edge: muted at rest, full on focus, sweeping while working. **Don't:** Wrap it in a thick glowing gradient ring or a second border — one thin line marks AI.
- **Do:** Keep Send and Stop solid ink in the same spot. **Don't:** Fill the Send button with the AI gradient — it competes with the edge and breaks the never-on-Send rule.
- **Do:** Use `lg` on an AI home page and `sm` in threads, side panels and inline bars. **Don't:** Put the large composer inside a narrow panel — use `sm`.
- **Do:** When you pass `value`, clear it yourself in `onSubmit` (set it to an empty string). **Don't:** Pass `value` and expect the composer to empty itself after sending — it only clears its own state when uncontrolled.
- **Do:** Pass `models` with each model's own `modes`, keep `model` and `modelMode` in your app, and save the pair `onModelChange` gives you. Start from `validChoice(models, saved)`, so what you send is what the buttons say. **Don't:** Put a model picker of your own in `trailing`, or send a saved model or mode the list no longer has. The provider rejects the request.
- **Do:** Keep the attachment list in your app: give every item its own `id`, send the list with the text in `onSubmit`, then empty it. Stop the upload when `onRemoveAttachment` fires. **Don't:** Use the file name as the `id`, or expect the composer to clear the chips. People add the same file twice, and `onSubmit` only carries the text.
- **Do:** Upload what `onAddFiles` gives you, set each attachment's `state`, and check size and type again on your server. Check a link there too before you fetch it, and refuse private and local addresses. **Don't:** Rely on `fileAccept` to keep a file out. It only filters the system file window, and dropped files skip it. Do not fetch a link because `onAddLink` passed it: that only means it is a well-formed http or https address.
- **Do:** Show active AI tools (Analyze data, Web search) as chips with the mark, and attached files as neutral file chips. **Don't:** Put the AI mark on attached files — the files are the person's, not the AI's.
- **Do:** Mark AI commands in the / menu with the AI sparkle and leave ordinary app commands unmarked. **Don't:** Mark every command — the mark is how people tell which actions call the AI.
- **Do:** Set `status="working"` while the AI answers and pass `onStop`. **Don't:** Disable the whole composer while the AI works — people should be able to stop it.
- **Do:** Use `variant="notebook"` where the prompt is a piece of writing — a brief, a spec, a long instruction. **Don't:** Use the notebook for quick questions or a help widget — its ruled page reads as "write at length".

### Accessibility
- The text box has an accessible name (`label`, default "Message").
- Enter sends, Shift+Enter adds a line. The Enter that confirms a word in a Japanese or Chinese input method never sends or picks a command, in every browser — including Safari, which delivers that Enter just after the word pop-up closes.
- While working, the send button becomes "Stop" and keeps focus position; the edge animation stops under reduced motion.
- Errors are announced with `role="alert"` under the box.
- The `/` and `@` menu: Arrow Up and Down move through the options, Enter picks one, and Escape closes the menu without changing the text. Focus stays in the box; the active option is announced through `aria-activedescendant`.
- The + button is named "Add context" and opens a menu with a row for each thing your app accepts. After a file, image or link is added, focus goes to the text box; Escape returns it to the + button.
- The link field says what is wrong in words, "Enter a web address, like example.com", and is announced with `role="alert"`.
- An attachment that is added, finishes, fails or is removed is announced once. Percentages are not, so an upload does not keep interrupting. Pressing Enter during an upload says which file Send is waiting for.
- The model and mode buttons are named with their current value ("Model: Balanced", "Effort: Medium").
- The notebook word count is visible text, not a live region, so a screen reader is not interrupted after every word.

### Design tokens
`--ai-from` · `--ai-via` · `--ai-to` · `--background` · `--line-control` · `--line-soft` · `--input` · `--ring` · `--muted-foreground` · `--card` · `--primary` · `--primary-foreground` · `--destructive`

