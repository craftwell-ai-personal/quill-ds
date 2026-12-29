# attachment (component)

A file, image or link someone has added, with its name, a thumbnail or icon, and its upload state.

### When to use
- Someone has added a file, image or link to a message, a form or a record, and needs to see it, follow its upload or remove it.

### Reach for instead
- **prompt-composer** — when the file goes to an AI with a prompt. The composer draws its own attachments from a list you pass.
- **file-upload** — when you need the area people drop files on, with a queue of uploads below it.
- **badge** — when it is a short label with no file, image or link behind it.

### Rules
- **Do:** Set `state="error"` and say what went wrong in `AttachmentDescription` ("Too large, 25 MB limit"). **Don't:** Turn the card red and leave the file size in place. Colour alone does not tell people what to do next.
- **Do:** Name each `AttachmentAction` with the file it acts on: `aria-label="Remove Q3 board deck.pdf"`. **Don't:** Give every remove button the same name, "Remove". In a list of five files a screen reader hears it five times.

### Accessibility
- The state is not announced by itself. Put the words in `AttachmentDescription`, and use a live region where an upload can finish or fail while people are elsewhere on the page.
- `AttachmentTrigger` covers the whole card and needs its own `aria-label` ("Open Q3 board deck.pdf"). Actions sit above it, so both can be pressed.
- The copy shadcn installs draws the failure text at 80% strength, which is too faint for small text on Quill's cards. Add `group-data-[state=error]/attachment:text-destructive` to `AttachmentDescription`.
- An image thumbnail next to its file name is decoration: give it `alt=""`.
- The moving highlight on a name that is uploading stops under reduced motion.

### Design tokens
`--card` · `--card-foreground` · `--border` · `--muted` · `--muted-foreground` · `--destructive` · `--ring`

