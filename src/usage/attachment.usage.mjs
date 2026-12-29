export const usage = {
  name: 'attachment',
  kind: 'component',
  summary: 'A file, image or link someone has added, with its name, a thumbnail or icon, and its upload state.',
  useWhen: [
    'Someone has added a file, image or link to a message, a form or a record, and needs to see it, follow its upload or remove it.',
  ],
  alternatives: [
    { name: 'prompt-composer', when: 'the file goes to an AI with a prompt. The composer draws its own attachments from a list you pass.' },
    { name: 'file-upload', when: 'you need the area people drop files on, with a queue of uploads below it.' },
    { name: 'badge', when: 'it is a short label with no file, image or link behind it.' },
  ],
  rules: [
    {
      id: 'say-why-it-failed',
      do: 'Set `state="error"` and say what went wrong in `AttachmentDescription` ("Too large, 25 MB limit").',
      dont: 'Turn the card red and leave the file size in place. Colour alone does not tell people what to do next.',
      visual: true,
    },
    {
      id: 'name-the-remove-button',
      do: 'Name each `AttachmentAction` with the file it acts on: `aria-label="Remove Q3 board deck.pdf"`.',
      dont: 'Give every remove button the same name, "Remove". In a list of five files a screen reader hears it five times.',
      visual: false,
    },
  ],
  a11y: [
    'The state is not announced by itself. Put the words in `AttachmentDescription`, and use a live region where an upload can finish or fail while people are elsewhere on the page.',
    '`AttachmentTrigger` covers the whole card and needs its own `aria-label` ("Open Q3 board deck.pdf"). Actions sit above it, so both can be pressed.',
    'The copy shadcn installs draws the failure text at 80% strength, which is too faint for small text on Quill\'s cards. Add `group-data-[state=error]/attachment:text-destructive` to `AttachmentDescription`.',
    'An image thumbnail next to its file name is decoration: give it `alt=""`.',
    'The moving highlight on a name that is uploading stops under reduced motion.',
  ],
  tokens: ['--card', '--card-foreground', '--border', '--muted', '--muted-foreground', '--destructive', '--ring'],
}
