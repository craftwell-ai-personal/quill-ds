import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@/components/ui/button'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { PromptComposer, toWebAddress, type ComposerAttachment } from '../../registry/lib/prompt-composer'
import { cn } from '@/lib/utils'
import { usage } from '@/usage/prompt-composer.usage.mjs'
import { renderUsageDocs } from '@/usage/render.mjs'
import { DoDontPair, unlessDoDont } from './DoDont'
import { SAMPLE_MODELS as MODELS, SAMPLE_PROVIDERS, emptyAttachments, useSampleComposer } from './sample-composer'
import { SAMPLE_IMAGE } from './sample-image'

const meta = {
  title: 'Components / PromptComposer',
  component: PromptComposer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', quillFitsInDocs: true, docs: { description: { component: renderUsageDocs(usage) } } },
  args: { onSubmit: fn(), onStop: fn() },
  argTypes: {
    size: { control: 'select', options: ['lg', 'sm'] },
    status: { control: 'select', options: ['idle', 'working', 'disabled', 'error'] },
  },
  // Every story frames the composer the same way: centred across and down the canvas at one width. On a story
  // page the frame fills the screen, less the preview's 24px padding; on the Docs page each example keeps its own
  // height. The / and @ menu has room to open upward from the centre: it opens inside the example's box, which cuts off
  // anything taller, so on the Docs page the examples that have one get a taller box.
  // The Do/Don't pair steps aside (unlessDoDont): it needs the whole canvas, not a max-w-xl column.
  decorators: [unlessDoDont((Story, { viewMode, args }) => (
    <div className={cn('grid place-items-center p-4', viewMode === 'story' ? 'min-h-[calc(100vh-3rem)]' : Boolean(args.commands) && 'min-h-96')}>
      <div className="mx-auto w-full max-w-xl"><Story /></div>
    </div>
  ))],
} satisfies Meta<typeof PromptComposer>

export default meta
type Story = StoryObj<typeof meta>

// The complete composer comes first, wired as an app would: + adds to the box, and the model and mode change.
export const Default: Story = {
  args: { placeholder: 'Ask anything' },
  parameters: { docs: { description: { story: 'The whole toolbar: + to add a file, image or link, then the model, its mode and Send. Each part appears when your app passes it: `onAddFiles` and `onAddLink` for the + menu, `models` for the other two.' } } },
  render: function Render(args) {
    const composer = useSampleComposer()
    return <PromptComposer {...args} {...composer} onSubmit={(text) => { args.onSubmit(text); emptyAttachments(composer) }} />
  },
  play: async ({ canvas }) => {
    // + in the left corner; model, mode and Send at the far right, in that order.
    const names = ['Add context', 'Model: Balanced', 'Effort: Medium', 'Send']
    const lefts = names.map((name) => canvas.getByRole('button', { name }).getBoundingClientRect().left)
    await expect(lefts).toEqual([...lefts].sort((a, b) => a - b))
  },
}

const popUpsGone = () => waitFor(() => expect(document.querySelector('[role="menu"], [role="dialog"]')).toBeNull())
const openAddMenu = async (canvas: ReturnType<typeof within>) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Add context' }))
  return within(await within(document.body).findByRole('menu'))
}
const chooseFrom = async (canvas: ReturnType<typeof within>, button: string, option: RegExp) => {
  await userEvent.click(canvas.getByRole('button', { name: button }))
  await userEvent.click(await within(document.body).findByRole('menuitemradio', { name: option }))
  await popUpsGone()
}

// Any AI system fits, because the menus are built from the list the app passes.
export const SeveralProviders: Story = {
  args: { placeholder: 'Ask anything' },
  parameters: { docs: { description: { story: 'Models from two AI providers in one menu, each under its provider\'s name (`group`). The mode button follows the model: North 1 has Effort, River 2 has Thinking, and River Lite has no modes, so the button goes away.' } } },
  render: function Render(args) {
    const composer = useSampleComposer(SAMPLE_PROVIDERS, { model: 'north-1', mode: 'high' })
    return <PromptComposer {...args} {...composer} onSubmit={(text) => { args.onSubmit(text); emptyAttachments(composer) }} />
  },
  play: async ({ canvas }) => {
    const page = within(document.body)
    await expect(canvas.getByRole('button', { name: 'Effort: High' })).toBeVisible()
    // The other provider names its modes its own way, and starts on its own default.
    await chooseFrom(canvas, 'Model: North 1', /River 2/)
    await expect(canvas.queryByRole('button', { name: /^Effort/ })).toBeNull()
    await chooseFrom(canvas, 'Thinking: Standard', /Extended/)
    await expect(canvas.getByRole('button', { name: 'Thinking: Extended' })).toBeVisible()
    // A model with no modes draws no mode button.
    await chooseFrom(canvas, 'Model: River 2', /River Lite/)
    await expect(canvas.queryByRole('button', { name: /^(Effort|Thinking)/ })).toBeNull()
    await chooseFrom(canvas, 'Model: River Lite', /North 1/)
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
    // Ends with the menu open, which is what Paper draws.
    await userEvent.click(canvas.getByRole('button', { name: 'Model: North 1' }))
    for (const provider of ['Northwind', 'Riverbed']) {
      await expect(within(await page.findByRole('group', { name: provider })).getAllByRole('menuitemradio')).toHaveLength(2)
    }
  },
}

export const AddContextMenu: Story = {
  args: { placeholder: 'Ask anything', onAddFiles: fn(), onAddLink: fn() },
  play: async ({ canvas, canvasElement }) => {
    const add = canvas.getByRole('button', { name: 'Add context' })
    const box = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    // Bottom left corner of the box.
    await expect(add.getBoundingClientRect().left - box.getBoundingClientRect().left).toBeLessThan(20)
    await expect(box.getBoundingClientRect().bottom - add.getBoundingClientRect().bottom).toBeLessThan(20)
    const menu = await openAddMenu(canvas)
    await expect(menu.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['File', 'Image', 'Link'])
    // Each row opens its own system picker. Stopping the click keeps a real dialog from opening in the test.
    const opened: string[] = []
    canvasElement.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) =>
      input.addEventListener('click', (event) => { event.preventDefault(); opened.push(input.accept) }, { once: true }))
    await userEvent.click(menu.getByRole('menuitem', { name: 'Image' }))
    await expect(opened).toEqual(['image/*'])
    await popUpsGone()
  },
}

export const Large: Story = { args: { size: 'lg', placeholder: 'Ask anything' } }
export const Small: Story = { args: { size: 'sm', placeholder: 'Ask about this account' } }

export const SendsOnEnter: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '   ')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled() // whitespace never sends
    await userEvent.clear(box)
    await userEvent.type(box, 'Summarize my week')
    await userEvent.keyboard('{Shift>}{Enter}{/Shift}')
    await expect(args.onSubmit).not.toHaveBeenCalled() // Shift+Enter is a new line
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledWith('Summarize my week\n')
  },
}

export const IgnoresEnterWhileComposing: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, 'ni')
    box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }))
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const IgnoresEnterKeyCode229: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, 'ni')
    // WebKit confirms an IME word with Enter, isComposing false and keyCode 229.
    const evt = new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true })
    if (evt.keyCode !== 229) Object.defineProperty(evt, 'keyCode', { get: () => 229 })
    box.dispatchEvent(evt)
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

// Real input methods announce their pop-up of candidate words with composition events, and the
// Enter that confirms a word must never send. Chrome delivers that Enter while the pop-up is
// open; Safari delivers it right after the pop-up closes. These replay both orders with a plain
// Enter (no isComposing, no keyCode 229), so the composer has to track the pop-up itself.
const pressEnter = (box: HTMLElement) =>
  box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export const IgnoresEnterWhilePopUpIsOpen: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, 'nihon')
    box.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }))
    pressEnter(box)
    await expect(args.onSubmit).not.toHaveBeenCalled()
    box.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: 'nihon' }))
    await wait(200)
    pressEnter(box) // pop-up closed a while ago: this Enter means send
    await expect(args.onSubmit).toHaveBeenCalledWith('nihon')
  },
}

export const IgnoresEnterRightAfterPopUpCloses: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, 'nihon')
    box.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }))
    box.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: 'nihon' }))
    pressEnter(box) // Safari's order: the confirming Enter lands just after the pop-up closes
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const SlashMenuIgnoresConfirmingEnter: Story = {
  args: {
    size: 'sm',
    commands: [{ value: 'summarize', label: '/summarize', description: 'Condense a doc or thread', trigger: '/', ai: true }],
    onCommand: fn(),
  },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/su')
    await canvas.findByRole('option', { name: /summarize/ })
    box.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }))
    pressEnter(box)
    box.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }))
    pressEnter(box)
    await expect(args.onCommand).not.toHaveBeenCalled()
  },
}

export const Working: Story = {
  args: { status: 'working', defaultValue: 'Draft the Q3 summary' },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('textbox', { name: 'Message' }))
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled() // never sends while working
    await userEvent.click(canvas.getByRole('button', { name: 'Stop' }))
    await expect(args.onStop).toHaveBeenCalledOnce()
  },
}

export const Disabled: Story = {
  args: { status: 'disabled', placeholder: 'Assistant is offline' },
  play: async ({ canvas }) => {
    // The whole box fades as one piece; the text area adds no grey patch or second fade of its own.
    const textbox = canvas.getByRole('textbox', { name: 'Message' })
    await expect(textbox).toBeDisabled()
    await expect(getComputedStyle(textbox).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(getComputedStyle(textbox).opacity).toBe('1')
    const box = textbox.closest('[data-slot="prompt-composer"]') as HTMLElement
    await expect(getComputedStyle(box).opacity).toBe('0.5') // opacity-disabled, like every disabled control (1.31.0)
  },
}

export const ErrorState: Story = {
  args: { status: 'error', error: "Couldn't reach the assistant. Try again in a moment.", defaultValue: 'Summarize this' },
  play: async ({ canvas }) => {
    const alert = canvas.getByRole('alert')
    await expect(alert).toHaveTextContent("Couldn't reach the assistant")
    // The message leads with the error icon (a circle with !).
    await expect(alert.firstElementChild?.tagName.toLowerCase()).toBe('svg')
  },
}

export const WithMic: Story = {
  args: { onMic: fn() },
  play: async ({ canvas }) => {
    // One Material size up from the 16px send arrow: the mic's thin outline reads small at 16px.
    const glyph = canvas.getByRole('button', { name: 'Dictate' }).querySelector('svg') as SVGElement
    await expect(glyph.getBoundingClientRect().width).toBe(20)
  },
}

export const WithAttachments: Story = {
  args: {
    defaultValue: 'Compare signups against the targets in the deck.',
    attachments: [
      { id: 'a1', name: 'Q3 board deck.pdf', meta: '2.4 MB', kind: 'PDF' },
      { id: 'a2', name: 'signups-sept.csv', meta: '812 rows', kind: 'CSV' },
    ],
    tools: [{ id: 't1', label: 'Analyze data' }],
    onRemoveAttachment: fn(),
    onRemoveTool: fn(),
    onFilesDropped: fn(),
  },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Q3 board deck.pdf' }))
    await expect(args.onRemoveAttachment).toHaveBeenCalledWith('a1')
    await userEvent.click(canvas.getByRole('button', { name: 'Turn off Analyze data' }))
    await expect(args.onRemoveTool).toHaveBeenCalledWith('t1')
  },
}

// Every kind of attachment, then every state one can be in. PDF fits the tile; DOCX does not, so it gets a file icon.
export const AttachmentTypesAndStates: Story = {
  args: {
    defaultValue: 'Turn these into a launch plan.',
    onAddFiles: fn(),
    onAddLink: fn(),
    onRemoveAttachment: fn(),
    attachments: [
      { id: 'a1', name: 'launch-hero.png', type: 'image', src: SAMPLE_IMAGE, meta: '1.2 MB' },
      { id: 'a2', name: 'Q3 board deck.pdf', kind: 'PDF', meta: '2.4 MB' },
      { id: 'a3', name: 'example.com', type: 'link', href: 'https://example.com/pricing', meta: 'Link' },
      { id: 'a4', name: 'research-notes.docx', kind: 'DOCX', state: 'uploading' },
      { id: 'a5', name: 'interviews.csv', kind: 'CSV', state: 'processing' },
      { id: 'a6', name: 'recording.mov', kind: 'MOV', state: 'error', meta: 'Too large, 25 MB limit' },
      { id: 'a7', name: 'budget.xlsx', kind: 'XLSX', state: 'error' },
    ],
  },
  play: async ({ canvas }) => {
    const chip = (name: string) => canvas.getByText(name).closest('li') as HTMLElement
    await expect(chip('launch-hero.png').querySelector('img')).toHaveAttribute('src', SAMPLE_IMAGE)
    await expect(within(chip('Q3 board deck.pdf')).getByText('PDF')).toBeVisible()
    await expect(within(chip('research-notes.docx')).queryByText('DOCX')).toBeNull()
    await expect(within(chip('research-notes.docx')).getByText('Uploading')).toBeVisible()
    await expect(within(chip('interviews.csv')).getByText('Reading')).toBeVisible()
    await expect(within(chip('recording.mov')).getByText('Too large, 25 MB limit')).toBeVisible()
    await expect(within(chip('budget.xlsx')).getByText("Couldn't upload")).toBeVisible()
    // The full address is there for anyone who hovers the short site name.
    await expect(canvas.getByText('example.com')).toHaveAttribute('title', 'https://example.com/pricing')
  },
}

export const OnlyLinks: Story = {
  tags: ['!autodocs'],
  args: { onAddLink: fn() },
  play: async ({ canvas, canvasElement }) => {
    const menu = await openAddMenu(canvas)
    await expect(menu.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Link'])
    await expect(canvasElement.querySelector('input[type="file"]')).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Add context' })).toHaveFocus())
    await popUpsGone()
  },
}

export const NothingToAddDrawsNoButton: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Add context' })).toBeNull()
  },
}

// The address is checked before the app sees it: only http and https pass, so a script or a file path never gets through.
export const LinkRules: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  play: async () => {
    await expect(toWebAddress('example.com')).toBe('https://example.com/')
    await expect(toWebAddress('  https://example.com/a?b=c#d  ')).toBe('https://example.com/a?b=c#d')
    await expect(toWebAddress('http://example.com')).toBe('http://example.com/')
    await expect(toWebAddress('example.com:8080/docs')).toBe('https://example.com:8080/docs')
    await expect(toWebAddress('localhost:3000')).toBe('https://localhost:3000/')
    // A one-word address counts when someone typed the http:// themselves, as with a company intranet.
    await expect(toWebAddress('http://intranet/handbook')).toBe('http://intranet/handbook')
    for (const refused of ['javascript:alert(1)', 'data:text/html,x', 'ftp://a.com', 'file:///etc/hosts', 'not a link', 'word', '', 'https://']) {
      await expect(toWebAddress(refused)).toBeNull()
    }
    // An email address, or a password inside a link, is not something to send to an AI as a page.
    await expect(toWebAddress('sam@example.com')).toBeNull()
    await expect(toWebAddress('https://sam:secret@example.com')).toBeNull()
  },
}

const openLinkField = async (canvas: ReturnType<typeof within>) => {
  const menu = await openAddMenu(canvas)
  await userEvent.click(menu.getByRole('menuitem', { name: 'Link' }))
  const field = await within(document.body).findByRole('textbox', { name: 'Paste a link' })
  await waitFor(() => expect(field).toHaveFocus())
  return field
}

export const AddsALink: Story = {
  tags: ['!autodocs'],
  args: { onAddLink: fn() },
  play: async ({ canvas, args }) => {
    await userEvent.type(await openLinkField(canvas), 'example.com{Enter}')
    await expect(args.onAddLink).toHaveBeenCalledWith('https://example.com/')
    await expect(args.onAddLink).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveFocus())
    await expect(args.onSubmit).not.toHaveBeenCalled()
    // Opening it again starts empty.
    await expect(await openLinkField(canvas)).toHaveValue('')
    await userEvent.keyboard('{Escape}')
    await popUpsGone()
  },
}

export const InvalidLink: Story = {
  tags: ['!autodocs'],
  args: { onAddLink: fn() },
  play: async ({ canvas, args }) => {
    const page = within(document.body)
    const field = await openLinkField(canvas)
    await userEvent.type(field, 'javascript:alert(1)')
    await userEvent.click(page.getByRole('button', { name: 'Add' }))
    await expect(await page.findByRole('alert')).toHaveTextContent('Enter a web address, like example.com')
    await expect(field).toHaveAccessibleDescription('Enter a web address, like example.com')
    await expect(args.onAddLink).not.toHaveBeenCalled()
    // Typing again clears the message.
    await userEvent.type(field, 'x')
    await expect(page.queryByRole('alert')).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Add context' })).toHaveFocus())
    await popUpsGone()
  },
}

export const PicksTheSameFileTwice: Story = {
  tags: ['!autodocs'],
  args: { onAddFiles: fn(), fileAccept: '.pdf,.csv' },
  play: async ({ canvas, canvasElement, args }) => {
    const [fileInput, imageInput] = canvasElement.querySelectorAll<HTMLInputElement>('input[type="file"]')
    await expect(fileInput.accept).toBe('.pdf,.csv')
    const deck = new File(['x'], 'deck.pdf', { type: 'application/pdf' })
    await userEvent.upload(fileInput, deck)
    await expect(args.onAddFiles).toHaveBeenLastCalledWith([deck], 'file')
    // Removed by mistake and picked again: the browser reports nothing unless the field was emptied in between.
    await userEvent.upload(fileInput, deck)
    await expect(args.onAddFiles).toHaveBeenCalledTimes(2)
    const hero = new File(['x'], 'hero.png', { type: 'image/png' })
    await userEvent.upload(imageInput, hero)
    await expect(args.onAddFiles).toHaveBeenLastCalledWith([hero], 'image')
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveFocus()
  },
}

export const SendWaitsForUploads: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  args: { size: 'sm', defaultValue: 'Summarize this', onAddFiles: fn(), onRemoveAttachment: fn() },
  render: function Render(args) {
    const [state, setState] = React.useState<ComposerAttachment['state']>('uploading')
    return (
      <div className="grid gap-3">
        <PromptComposer {...args} attachments={[{ id: 'a1', name: 'research-notes.docx', state }]} />
        <Button type="button" variant="outline" size="sm" className="justify-self-start" onClick={() => setState(state === 'uploading' ? 'processing' : 'done')}>
          Next step
        </Button>
      </div>
    )
  },
  play: async ({ canvas, args }) => {
    const status = canvas.getByRole('status')
    const box = canvas.getByRole('textbox', { name: 'Message' })
    const nextStep = () => userEvent.click(canvas.getByRole('button', { name: 'Next step' }))
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Cancel research-notes.docx' })).toBeVisible()
    await userEvent.click(box)
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).not.toHaveBeenCalled()
    await expect(box).toHaveValue('Summarize this')
    // Someone who cannot see the greyed Send button still hears why nothing happened, each time they try.
    await expect(status).toHaveTextContent('Not sent yet. Waiting for research-notes.docx')
    const first = status.firstElementChild
    await userEvent.keyboard('{Enter}')
    await expect(status).toHaveTextContent('Not sent yet. Waiting for research-notes.docx')
    await expect(status.firstElementChild).not.toBe(first)

    await nextStep() // uploaded, now being read: still not ready
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled()
    await expect(status).not.toHaveTextContent('ready')
    await nextStep()
    await expect(status).toHaveTextContent('research-notes.docx ready')
    await userEvent.click(box)
    await userEvent.keyboard('{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledWith('Summarize this')
  },
}

export const LongNameKeepsRemove: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'sm', onRemoveAttachment: fn(),
    attachments: [{ id: 'a1', name: `${'quarterly-board-report-'.repeat(5)}.pdf`, kind: 'PDF', meta: '2.4 MB' }],
  },
  render: (args) => <div className="mx-auto w-96 max-w-full"><PromptComposer {...args} /></div>,
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    const remove = canvas.getByRole('button', { name: /^Remove quarterly-board-report/ }).getBoundingClientRect()
    await expect(remove.right).toBeLessThanOrEqual(box.getBoundingClientRect().right)
    await expect(remove.width).toBeGreaterThanOrEqual(24)
    await expect(remove.height).toBeGreaterThanOrEqual(24)
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
  },
}

export const DropGoesToAddFiles: Story = {
  tags: ['!autodocs'],
  args: { onAddFiles: fn() },
  play: async ({ canvas, args }) => {
    const target = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    const deck = new File(['x'], 'deck.pdf', { type: 'application/pdf' })
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(deck)
    target.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }))
    await expect(args.onAddFiles).toHaveBeenCalledWith([deck], 'file')
    await expect(args.onAddFiles).toHaveBeenCalledTimes(1)
  },
}

// A working example: the app keeps the list, and the composer says once what was added, failed or removed.
export const AnnouncesAttachments: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  render: function Render(args) {
    const [attachments, setAttachments] = React.useState<ComposerAttachment[]>([{ id: 'deck', name: 'Q3 board deck.pdf', kind: 'PDF', state: 'uploading' }])
    return (
      <div className="grid gap-3">
        <PromptComposer {...args} attachments={attachments}
          onSubmit={(text) => { args.onSubmit(text); setAttachments([]) }}
          onAddLink={(href) => setAttachments((all) => [...all, { id: href, type: 'link', name: new URL(href).hostname, href, meta: 'Link' }])}
          onRemoveAttachment={(id) => setAttachments((all) => all.filter((a) => a.id !== id))} />
        <Button type="button" variant="outline" size="sm" className="justify-self-start"
          onClick={() => setAttachments((all) => all.map((a) => (a.id === 'deck' ? { ...a, state: 'error', meta: 'Too large, 25 MB limit' } : a)))}>
          Fail the upload
        </Button>
      </div>
    )
  },
  play: async ({ canvas, args }) => {
    const status = canvas.getByRole('status')
    await expect(status).toBeEmptyDOMElement() // what was there on arrival is not news
    await userEvent.type(await openLinkField(canvas), 'example.com{Enter}')
    await waitFor(() => expect(status).toHaveTextContent('example.com added'))
    await userEvent.click(canvas.getByRole('button', { name: 'Fail the upload' }))
    await expect(status).toHaveTextContent('Q3 board deck.pdf: Too large, 25 MB limit')
    // Removed with the keyboard: focus goes to the text box, never to the page.
    canvas.getByRole('button', { name: 'Remove Q3 board deck.pdf' }).focus()
    await userEvent.keyboard('{Enter}')
    await expect(status).toHaveTextContent('Q3 board deck.pdf removed')
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveFocus()
    // Sending empties the list too, and nobody removed anything.
    await userEvent.keyboard('Compare these{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledWith('Compare these')
    await expect(canvas.queryByText('example.com')).toBeNull()
    await expect(status).not.toHaveTextContent('example.com removed')
  },
}

// The whole toolbar working together. The app holds the choice and gets a model and a mode that go together.
// Default shows the same picture, so this one stays off the Docs page.
export const ModelAndMode: Story = {
  tags: ['!autodocs'],
  args: { placeholder: 'Ask anything', onAddFiles: fn(), onAddLink: fn(), models: MODELS, onModelChange: fn() },
  render: function Render(args) {
    const [choice, setChoice] = React.useState<{ model: string; mode?: string }>({ model: 'balanced', mode: 'high' })
    return (
      <PromptComposer {...args} model={choice.model} modelMode={choice.mode}
        onModelChange={(model, mode) => { setChoice({ model, mode }); args.onModelChange?.(model, mode) }} />
    )
  },
  play: async ({ canvas, args }) => {
    // Far right, in this order: model, mode, Send.
    const left = (name: string) => canvas.getByRole('button', { name }).getBoundingClientRect().left
    await expect(left('Add context')).toBeLessThan(left('Model: Balanced'))
    await expect(left('Model: Balanced')).toBeLessThan(left('Effort: High'))
    await expect(left('Effort: High')).toBeLessThan(left('Send'))

    await chooseFrom(canvas, 'Effort: High', /Low/)
    await expect(args.onModelChange).toHaveBeenLastCalledWith('balanced', 'low')
    await chooseFrom(canvas, 'Effort: Low', /High/)
    // Quick has no High, so it starts on its own default.
    await chooseFrom(canvas, 'Model: Balanced', /Quick/)
    await expect(args.onModelChange).toHaveBeenLastCalledWith('quick', 'medium')
    await chooseFrom(canvas, 'Model: Quick', /Auto/)
    await expect(args.onModelChange).toHaveBeenLastCalledWith('auto', undefined)
    await expect(canvas.queryByRole('button', { name: /Effort/ })).toBeNull()
    await chooseFrom(canvas, 'Model: Auto', /Balanced/)
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
  },
}

// A saved choice the provider has since retired: the picker falls back to its first option, and so does the mode.
export const UnknownModel: Story = {
  tags: ['!autodocs'],
  args: { models: MODELS, model: 'retired-model', modelMode: 'high', onModelChange: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Model: Auto' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /Effort/ })).toBeNull()
  },
}

export const UnknownModelWithoutAuto: Story = {
  tags: ['!autodocs'],
  args: { models: MODELS, autoModel: false, model: 'retired-model', modelMode: 'high', onModelChange: fn() },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole('button', { name: 'Model: Quick' })).toBeVisible()
    // Quick is what people see, so its modes are what they get.
    await chooseFrom(canvas, 'Effort: Medium', /Low/)
    await expect(args.onModelChange).toHaveBeenCalledWith('quick', 'low')
  },
}

// The next message can go to another model, so both stay usable while an answer is being written.
export const WorkingKeepsModel: Story = {
  tags: ['!autodocs'],
  args: { status: 'working', models: MODELS, model: 'balanced', modelMode: 'medium' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Stop' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: 'Model: Balanced' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeEnabled()
  },
}

export const DisabledTurnsToolbarOff: Story = {
  tags: ['!autodocs'],
  args: {
    status: 'disabled', models: MODELS, model: 'balanced', modelMode: 'medium', onAddFiles: fn(), onAddLink: fn(), onRemoveAttachment: fn(),
    attachments: [{ id: 'a1', name: 'Q3 board deck.pdf', kind: 'PDF', meta: '2.4 MB' }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('group')).toHaveAttribute('aria-disabled', 'true')
    for (const name of ['Remove Q3 board deck.pdf', 'Add context', 'Model: Balanced', 'Effort: Medium', 'Send']) {
      const button = canvas.getByRole('button', { name })
      await expect(button).toBeDisabled()
      // The box fades as one. A button that faded again on top of that left its label close to invisible.
      await expect(getComputedStyle(button).opacity).toBe('1')
    }
  },
}

// A side panel's width with everything on: the chip moves above, + and Send keep their corners, and the model's name gives way.
export const NarrowPanel: Story = {
  args: {
    size: 'sm', onAddFiles: fn(), onAddLink: fn(), tools: [{ id: 't1', label: 'Web search' }], onRemoveTool: fn(),
    models: [{ ...MODELS[1], label: 'Balanced for long documents and careful research' }], model: 'balanced', modelMode: 'medium',
  },
  render: (args) => <div className="mx-auto w-96 max-w-full"><PromptComposer {...args} /></div>,
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    const area = (name: string | RegExp) => canvas.getByRole('button', { name }).getBoundingClientRect()
    const add = area('Add context')
    const send = area('Send')
    await expect(Math.abs((add.top + add.bottom) / 2 - (send.top + send.bottom) / 2)).toBeLessThanOrEqual(1)
    await expect(Math.abs(area('Effort: Medium').top - area(/^Model: Balanced/).top)).toBeLessThanOrEqual(1)
    const chip = canvas.getByText('Web search').getBoundingClientRect()
    await expect(chip.bottom).toBeLessThanOrEqual(add.top)
    await expect(chip.height).toBeLessThan(32) // one line, not two
    await expect(send.right).toBeLessThanOrEqual(box.getBoundingClientRect().right)
    await expect(box.scrollWidth).toBe(box.clientWidth)
  },
}

// Pins the approved sketch's shape: Quill's radius scale is larger than Tailwind's default
// (xl = 16px, 2xl = 24px), and shipping 2xl made the box visibly rounder than approved.
export const MatchesApprovedShape: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    await expect(getComputedStyle(box).borderTopLeftRadius).toBe('16px')
    // The box stands alone: nothing sits on its top edge.
    await expect(canvas.queryByRole('tablist')).toBeNull()
  },
}

export const SlashCommands: Story = {
  args: {
    size: 'sm',
    commands: [
      { value: 'summarize', label: '/summarize', description: 'Condense a doc or thread', trigger: '/', ai: true },
      { value: 'remind', label: '/remind', description: 'Set a reminder', trigger: '/' },
      { value: 'q3-deck', label: 'Q3 board deck', description: 'Document', trigger: '@' },
    ],
    onCommand: fn(),
  },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/su')
    const option = await canvas.findByRole('option', { name: /summarize/ })
    await userEvent.keyboard('{Enter}')
    await expect(args.onCommand).toHaveBeenCalledWith(expect.objectContaining({ value: 'summarize' }))
    await expect(box).toHaveValue('/summarize ')
    await expect(args.onSubmit).not.toHaveBeenCalled() // Enter picked the command, it did not send
    void option
  },
}

export const MenuAnnouncesActiveOption: Story = {
  args: {
    size: 'sm',
    commands: [
      { value: 'summarize', label: '/summarize', trigger: '/' },
      { value: 'remind', label: '/remind', trigger: '/' },
    ],
  },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/')
    const options = await canvas.findAllByRole('option')
    await waitFor(() => expect(box).toHaveAttribute('aria-activedescendant', options[0].id))
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(box).toHaveAttribute('aria-activedescendant', options[1].id))
    await expect(options[1]).toHaveAttribute('aria-selected', 'true')
    await expect(box).not.toHaveAttribute('aria-expanded')
  },
}

// A composer at the top of a panel that clips its content (a side panel, say) has no room above, so the menu opens
// below instead of being cut off. The panel is unstyled (only its clipping matters here); its padding keeps the
// shadows inside the clip, and the negative margin keeps the composer the same width as every other story.
export const MenuFlipsBelowNearTheTop: Story = {
  render: (args) => (
    <div data-testid="panel" className="-mx-3 h-80 overflow-y-auto p-3">
      <PromptComposer {...args} />
    </div>
  ),
  args: {
    size: 'sm',
    commands: [
      { value: 'summarize', label: '/summarize', description: 'Condense a doc or thread', trigger: '/', ai: true },
      { value: 'remind', label: '/remind', description: 'Set a reminder', trigger: '/' },
    ],
  },
  play: async ({ canvas, canvasElement }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), '/')
    await canvas.findAllByRole('option')
    const menu = canvasElement.querySelector('[cmdk-root]') as HTMLElement
    await waitFor(() => expect(menu).toHaveAttribute('data-side', 'bottom'))
    const panel = canvas.getByTestId('panel').getBoundingClientRect()
    const box = menu.getBoundingClientRect()
    await expect(box.top).toBeGreaterThanOrEqual(panel.top)
    await expect(box.bottom).toBeLessThanOrEqual(panel.bottom)
  },
}

// With room above, the menu keeps its usual place over the content above the composer.
export const MenuOpensAboveWithRoom: Story = {
  args: MenuFlipsBelowNearTheTop.args,
  play: async ({ canvas, canvasElement }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), '/')
    await canvas.findAllByRole('option')
    const menu = canvasElement.querySelector('[cmdk-root]') as HTMLElement
    await waitFor(() => expect(menu).toHaveAttribute('data-side', 'top'))
    await expect(menu.getBoundingClientRect().top).toBeGreaterThanOrEqual(0)
  },
}

export const ClickingAnOptionKeepsFocus: Story = {
  args: {
    size: 'sm',
    commands: [{ value: 'summarize', label: '/summarize', trigger: '/' }],
    onCommand: fn(),
  },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/')
    await userEvent.click(await canvas.findByRole('option', { name: /summarize/ }))
    await expect(args.onCommand).toHaveBeenCalled()
    await expect(box).toHaveValue('/summarize ')
    await expect(box).toHaveFocus()
  },
}

const ALL_COMMANDS = [
  { value: 'summarize', label: '/summarize', trigger: '/' as const },
  { value: 'remind', label: '/remind', trigger: '/' as const },
  { value: 'search', label: '/search', trigger: '/' as const },
]

export const MenuShrinksUnderTheCursor: Story = {
  args: { size: 'sm', onCommand: fn() },
  render: (args) => {
    const [commands, setCommands] = React.useState(ALL_COMMANDS)
    return (
      <>
        <PromptComposer {...args} commands={commands} />
        <Button type="button" variant="outline" size="sm" className="w-fit" onClick={() => setCommands(ALL_COMMANDS.slice(0, 2))}>Fewer commands</Button>
      </>
    )
  },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/')
    await canvas.findAllByRole('option')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}') // last of three
    await userEvent.click(canvas.getByRole('button', { name: 'Fewer commands' }))
    box.focus()
    await userEvent.keyboard('{Enter}') // must not throw: the active index was past the end
    // The list changed, so the highlight went back to the first remaining option.
    await expect(args.onCommand).toHaveBeenCalledWith(expect.objectContaining({ value: 'summarize' }))
  },
}

export const EscapeClosesMenuKeepsText: Story = {
  args: { size: 'sm', commands: ALL_COMMANDS },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, '/su')
    await canvas.findByRole('option', { name: /summarize/ })
    await userEvent.keyboard('{Escape}')
    await expect(box).toHaveValue('/su') // the person's text is never changed to close the menu
    await waitFor(() => expect(canvas.queryByRole('option')).toBeNull())
    await userEvent.type(box, 'm')
    await expect(await canvas.findByRole('option', { name: /summarize/ })).toBeVisible() // typing reopens it
  },
}

export const SendKeepsFocus: Story = {
  args: { size: 'sm' },
  play: async ({ canvas, args }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.type(box, 'Summarize my week')
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }))
    await expect(args.onSubmit).toHaveBeenCalledWith('Summarize my week')
    // Send is now disabled (the box is empty); focus must come back to the box, not drop to the page.
    await expect(box).toHaveFocus()
  },
}

const drag = (target: Element, type: 'dragover' | 'dragleave', relatedTarget?: EventTarget | null) =>
  target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, relatedTarget: relatedTarget ?? null }))

export const DropHintSurvivesMovingOntoChildren: Story = {
  args: { onFilesDropped: fn() },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    const target = box.closest('[data-slot="prompt-composer"]') as HTMLElement
    drag(target, 'dragover')
    await expect(await canvas.findByText('Drop files to attach')).toBeVisible()
    // The pointer moved from the box onto the textarea inside it: still dragging over the box.
    drag(target, 'dragleave', box)
    await new Promise((resolve) => setTimeout(resolve, 50)) // let React re-render before looking
    await expect(canvas.getByText('Drop files to attach')).toBeVisible()
    // Leaving the box for the page ends it.
    drag(target, 'dragleave', document.body)
    await waitFor(() => expect(canvas.queryByText('Drop files to attach')).toBeNull())
  },
}

export const DisabledIgnoresDrops: Story = {
  args: { status: 'disabled', onFilesDropped: fn() },
  play: async ({ canvas, args }) => {
    const target = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    const accepted = !drag(target, 'dragover') // preventDefault on dragover is what makes an element a drop target
    await expect(accepted).toBe(false)
    await expect(canvas.queryByText('Drop files to attach')).toBeNull()
    await expect(args.onFilesDropped).not.toHaveBeenCalled()
  },
}

// Off the Docs page: there it takes the cursor as the page loads, and the page jumps to it, past every other example.
export const AutoFocus: Story = {
  tags: ['!autodocs'],
  args: { size: 'sm', autoFocus: true },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveFocus())
  },
}

export const Notebook: Story = {
  args: { variant: 'notebook', placeholder: 'Start writing what you need…' },
  play: async ({ canvas }) => {
    const box = canvas.getByRole('textbox', { name: 'Message' })
    const page = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    // Focus must be visible without the AI edge: the page's border or shadow changes.
    const before = getComputedStyle(page)
    const [borderBefore, shadowBefore] = [before.borderTopColor, before.boxShadow]
    await userEvent.type(box, 'Write a launch brief for the October release')
    await expect(canvas.getByText('8 words')).toBeVisible()
    // Visible, not announced: a live region would read the count after every word.
    await expect(canvas.getByText('8 words').closest('[aria-live]')).toBeNull()
    const after = getComputedStyle(page)
    await expect(after.borderTopColor !== borderBefore || after.boxShadow !== shadowBefore).toBe(true)
    // The ruling is drawn on the textarea: its offset must equal the top padding, and lines are 32px, or text and rules drift apart.
    const style = getComputedStyle(box)
    await expect(style.lineHeight).toBe('32px')
    await expect(style.backgroundPositionY).toBe(style.paddingTop)
    await expect(style.backgroundAttachment).toContain('local')
  },
}

export const DoDont: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-6">
      <DoDontPair usage={usage} id="edge-not-ring"
        doExample={<PromptComposer {...args} size="sm" />}
        dontExample={<div className="rounded-3xl p-1.5" style={{ background: 'linear-gradient(115deg, var(--ai-from), var(--ai-via), var(--ai-to))' }}><PromptComposer {...args} size="sm" /></div>} />
      <DoDontPair usage={usage} id="send-stays-solid"
        doExample={<PromptComposer {...args} size="sm" defaultValue="Draft a reply" />}
        dontExample={<div className="flex items-center gap-2 rounded-2xl border p-2"><span className="flex-1 text-sm">Draft a reply</span><span className="size-8 rounded-full" style={{ background: 'linear-gradient(115deg, var(--ai-from), var(--ai-via), var(--ai-to))' }} /></div>} />
    </div>
  ),
}
