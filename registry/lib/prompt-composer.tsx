'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Icon } from '@/components/ui/icon'
import { Spinner } from '@/components/ui/spinner'
import { AiMark } from '@/components/ui/ai-mark'
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle,
} from '@/components/ui/attachment'
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from '@/components/ui/command'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ModelModePicker, ModelPicker, modeFor, validChoice, type ModelOption } from '@/components/ui/model-picker'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

export type ComposerStatus = 'idle' | 'working' | 'disabled' | 'error'

// Safari delivers the word-confirming Enter just after the input pop-up closes; 100ms covers that
// gap and is far shorter than a deliberate second Enter to send.
const IME_SETTLE_MS = 100

export type ComposerAttachment = {
  id: string
  /** The file's name, or a link's site or page name. */
  name: string
  /** The line under the name: a size, or progress and errors in your own words ("Too large, 25 MB limit"). */
  meta?: string
  /** A short file type such as PDF or CSV, shown on the tile. */
  kind?: string
  /** Default `file`. */
  type?: 'file' | 'image' | 'link'
  /** An image's thumbnail. */
  src?: string
  /** A link's full address, shown on hover. */
  href?: string
  /** Default `done`. Send waits while any attachment is uploading or processing. */
  state?: 'uploading' | 'processing' | 'error' | 'done'
}
export type ComposerTool = { id: string; label: string }
export type ComposerCommand = { value: string; label: string; description?: string; trigger: '/' | '@'; ai?: boolean }

export type PromptComposerProps = {
  onSubmit: (value: string) => void
  onStop?: () => void
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  status?: ComposerStatus
  error?: string
  size?: 'lg' | 'sm'
  label?: string
  placeholder?: string
  onMic?: () => void
  leading?: React.ReactNode
  trailing?: React.ReactNode
  attachments?: ComposerAttachment[]
  onRemoveAttachment?: (id: string) => void
  /** Shows File and Image in the + menu. Dropped files arrive here too, unless you pass `onFilesDropped`. */
  onAddFiles?: (files: File[], kind: 'file' | 'image') => void
  /** Limits which files File offers, as in `<input accept>`. Check again on your server. */
  fileAccept?: string
  /** Shows Link in the + menu. The address is always http or https. */
  onAddLink?: (url: string) => void
  /** Enables the drop target. */
  onFilesDropped?: (files: File[]) => void
  /** The models your AI system offers, each with its own modes. Draws the model and mode buttons beside Send. */
  models?: ModelOption[]
  /** The option above the list, "Auto" by default; false leaves it out. */
  autoModel?: ModelOption | false
  /** The chosen model and mode, kept by your app. Run a saved pair through `validChoice` before you send it. */
  model?: string
  modelMode?: string
  /** Called for either button, always with a mode the model accepts, or none when it has no modes. */
  onModelChange?: (model: string, modelMode?: string) => void
  /** Active AI tools, shown as chips with the mark. */
  tools?: ComposerTool[]
  onRemoveTool?: (id: string) => void
  /** Items for the `/` and `@` menu. Picking one inserts `${trigger}${value} ` and calls onCommand. */
  commands?: ComposerCommand[]
  onCommand?: (command: ComposerCommand) => void
  /** `notebook`: ruled page, serif text, the AI gradient as a margin rule, and a word count — for prompts that are writing. */
  variant?: 'default' | 'notebook'
  /** Focus the textbox on mount (an AI home page, a chat that opens on demand). */
  autoFocus?: boolean
  /** The textbox, so a page can focus it (after a starter card fills it, say). */
  ref?: React.Ref<HTMLTextAreaElement>
  className?: string
}

/** The attachment and model settings, for a block that draws the composer for you and passes these on. */
export type ComposerSettings = Pick<PromptComposerProps,
  'attachments' | 'onRemoveAttachment' | 'onAddFiles' | 'fileAccept' | 'onAddLink' | 'models' | 'autoModel' | 'model' | 'modelMode' | 'onModelChange'>

/** The web address someone typed, with https:// added when they left it out. Null for anything that is not http or https. */
export function toWebAddress(text: string): string | null {
  const typed = text.trim()
  if (!typed || /\s/.test(typed)) return null
  // `localhost:3000` looks like a scheme too; a digit after the colon makes it a port.
  const hasScheme = /^[a-z][a-z\d+.-]*:(?!\d)/i.test(typed)
  try {
    const url = new URL(hasScheme ? typed : `https://${typed}`)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    // An email address parses as a sign-in name on a site, and a password in a link should not reach an AI.
    if (url.username || url.password) return null
    // A bare word is not an address unless its http:// was typed out.
    if (!hasScheme && url.hostname !== 'localhost' && !/[^.]\.[^.]/.test(url.hostname)) return null
    return url.href
  } catch {
    return null
  }
}

const stateWords = (a: ComposerAttachment) => a.meta ?? { uploading: 'Uploading', processing: 'Reading', error: "Couldn't upload", done: undefined }[a.state ?? 'done']

const isPending = (a?: ComposerAttachment) => a?.state === 'uploading' || a?.state === 'processing'

// What a screen reader should hear when the list changes. `removedId` is the one someone took off themselves:
// an app also empties the list after sending, and that is not news.
function attachmentNews(before: ComposerAttachment[], after: ComposerAttachment[], removedId?: string) {
  const previous = new Map(before.map((a) => [a.id, a]))
  const names = (list: ComposerAttachment[]) => list.map((a) => a.name).join(', ')
  const failed = after.filter((a) => a.state === 'error' && previous.get(a.id)?.state !== 'error')
  const added = after.filter((a) => a.state !== 'error' && !previous.has(a.id))
  // Send opens again when an upload finishes, and only the eye can see that.
  const ready = after.filter((a) => !isPending(a) && a.state !== 'error' && previous.has(a.id) && isPending(previous.get(a.id)))
  const removed = before.filter((a) => a.id === removedId && !after.some((b) => b.id === a.id))
  return [
    ...failed.map((a) => `${a.name}: ${stateWords(a)}`),
    added.length ? `${names(added)} added` : '',
    ready.length ? `${names(ready)} ready` : '',
    removed.length ? `${names(removed)} removed` : '',
  ].filter(Boolean).join('. ')
}

function AttachmentChip({ attachment, disabled, onRemove }: { attachment: ComposerAttachment; disabled?: boolean; onRemove?: () => void }) {
  const { name, kind, type, src, href, state = 'done' } = attachment
  const pending = isPending(attachment)
  const thumbnail = type === 'image' && src && state !== 'error' ? src : undefined
  const words = stateWords(attachment)
  return (
    // rounded-lg: stock is as round as the composer itself, too round for something inside it.
    <Attachment size="sm" state={state} className="w-full min-w-0 flex-nowrap gap-2 rounded-lg">
      <AttachmentMedia variant={thumbnail ? 'image' : 'icon'} className="rounded-md text-ink-soft">
        {thumbnail ? <img src={thumbnail} alt="" />
          : pending ? <Spinner aria-hidden role="presentation" />
          : state === 'error' ? <Icon name="error" />
          : type === 'link' ? <Icon name="link" />
          // The tile holds three letters at this size; "DOCX" spilled out of it.
          : kind && kind.length <= 3 ? <span className="text-2xs font-semibold">{kind}</span>
          : <Icon name="draft" />}
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle className="font-semibold" title={href ?? name}>{name}</AttachmentTitle>
        {/* Full-strength red: stock draws a failure at 80%, too faint for text this small. */}
        {words ? <AttachmentDescription className="mt-0 tabular-nums group-data-[state=error]/attachment:text-destructive">{words}</AttachmentDescription> : null}
      </AttachmentContent>
      {onRemove ? (
        <AttachmentActions>
          <AttachmentAction className="rounded-full text-muted-foreground" aria-label={`${pending ? 'Cancel' : 'Remove'} ${name}`} disabled={disabled} onClick={onRemove}>
            <Icon name="close" className="size-icon-sm" />
          </AttachmentAction>
        </AttachmentActions>
      ) : null}
    </Attachment>
  )
}

function LinkField({ onAdd, inputRef }: { onAdd: (url: string) => void; inputRef: React.Ref<HTMLInputElement> }) {
  const id = React.useId()
  const [typed, setTyped] = React.useState('')
  const [invalid, setInvalid] = React.useState(false)
  return (
    <form
      noValidate
      className="grid gap-1.5"
      onSubmit={(e) => {
        e.preventDefault()
        // React passes events up through the pop-up, so a form around the composer would submit as well.
        e.stopPropagation()
        const url = toWebAddress(typed)
        if (url) onAdd(url)
        else setInvalid(true)
      }}
    >
      <label htmlFor={id} className="text-sm font-medium">Paste a link</label>
      <div className="flex gap-1.5">
        <Input ref={inputRef} id={id} type="url" autoComplete="off" placeholder="example.com" value={typed}
          aria-invalid={invalid || undefined} aria-describedby={invalid ? `${id}-error` : undefined}
          onChange={(e) => { setTyped(e.target.value); setInvalid(false) }} />
        <Button type="submit">Add</Button>
      </div>
      {invalid ? <p id={`${id}-error`} role="alert" className="text-xs text-destructive">Enter a web address, like example.com</p> : null}
    </form>
  )
}

function AddContext({ onAddFiles, fileAccept, onAddLink, disabled, textareaRef }: Pick<PromptComposerProps, 'onAddFiles' | 'fileAccept' | 'onAddLink'> & {
  disabled: boolean
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
}) {
  const [linkOpen, setLinkOpen] = React.useState(false)
  const linkChosen = React.useRef(false)
  const linkAdded = React.useRef(false)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const linkRef = React.useRef<HTMLInputElement>(null)
  const fileRef = React.useRef<HTMLInputElement>(null)
  const imageRef = React.useRef<HTMLInputElement>(null)
  if (!onAddFiles && !onAddLink) return null
  const systemPicker = (kind: 'file' | 'image') => (
    <input
      ref={kind === 'file' ? fileRef : imageRef}
      type="file"
      multiple
      hidden
      accept={kind === 'file' ? fileAccept : 'image/*'}
      onChange={(e) => {
        const files = [...(e.target.files ?? [])]
        // Emptied so the same file can be picked again after it was removed; the browser reports only a change.
        e.target.value = ''
        if (!files.length) return
        onAddFiles?.(files, kind)
        textareaRef.current?.focus()
      }}
    />
  )
  return (
    <span className="relative inline-grid shrink-0">
      {onAddFiles ? <>{systemPicker('file')}{systemPicker('image')}</> : null}
      {/* The link field opens once the menu has gone: opening both at once makes them fight over focus. */}
      <DropdownMenu onOpenChangeComplete={(open) => { if (!open && linkChosen.current) { linkChosen.current = false; linkAdded.current = false; setLinkOpen(true) } }}>
        <DropdownMenuTrigger
          disabled={disabled}
          render={
            <Button ref={buttonRef} type="button" size="icon" variant="ghost" className="rounded-full border border-border" aria-label="Add context">
              <Icon name="add" />
            </Button>
          }
        />
        <DropdownMenuContent align="start" className="w-menu">
          {onAddFiles ? <DropdownMenuItem className="gap-2.5 py-1.5" onClick={() => fileRef.current?.click()}><Icon name="attach_file" />File</DropdownMenuItem> : null}
          {onAddFiles ? <DropdownMenuItem className="gap-2.5 py-1.5" onClick={() => imageRef.current?.click()}><Icon name="photo_library" />Image</DropdownMenuItem> : null}
          {onAddLink ? <DropdownMenuItem className="gap-2.5 py-1.5" onClick={() => { linkChosen.current = true }}><Icon name="link" />Link</DropdownMenuItem> : null}
        </DropdownMenuContent>
      </DropdownMenu>
      {onAddLink ? (
        <Popover open={linkOpen} onOpenChange={setLinkOpen}>
          {/* A stand-in the size of the + button, so the field opens where the menu was. */}
          <PopoverTrigger nativeButton={false} render={<span aria-hidden tabIndex={-1} className="pointer-events-none absolute inset-0" />} />
          <PopoverContent align="start" aria-label="Add a link" className="w-panel" initialFocus={linkRef}
            finalFocus={() => (linkAdded.current ? textareaRef.current : buttonRef.current)}>
            <LinkField inputRef={linkRef} onAdd={(url) => { linkAdded.current = true; setLinkOpen(false); onAddLink(url) }} />
          </PopoverContent>
        </Popover>
      ) : null}
    </span>
  )
}

// Controlled use: when you pass `value`, clear it yourself in `onSubmit`; the composer only empties its own state when uncontrolled.
/** The box people type to an AI in — grows with the text, sends on Enter, turns Send into Stop while the AI works, and takes files, images, links and a choice of model. */
export function PromptComposer({
  onSubmit, onStop, value, defaultValue = '', onValueChange, status = 'idle', error,
  size = 'lg', label = 'Message', placeholder, onMic, leading, trailing, className,
  attachments, onRemoveAttachment, onAddFiles, fileAccept, onAddLink, onFilesDropped, tools, onRemoveTool,
  models, autoModel, model, modelMode, onModelChange,
  commands, onCommand, variant = 'default', autoFocus, ref,
}: PromptComposerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const setText = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v) }
  const working = status === 'working'
  const disabled = status === 'disabled'
  const hasText = text.trim().length > 0
  const notebook = variant === 'notebook'
  const wordCount = hasText ? text.trim().split(/\s+/).length : 0
  const errorId = React.useId()
  const [dragging, setDragging] = React.useState(false)
  const receiveDrop = onFilesDropped ?? (onAddFiles ? (files: File[]) => { if (files.length) onAddFiles(files, 'file') } : undefined)
  const dropTarget = receiveDrop && !disabled
  const hasModels = Boolean(models?.length)
  // What the buttons show: a model or mode the app saved and the list no longer has is replaced by one that works.
  const choice = validChoice(models ?? [], { model, mode: modelMode }, autoModel)
  const currentModel = models?.find((m) => m.value === choice.model)
  const pendingNames = attachments?.filter(isPending).map((a) => a.name).join(', ')
  const waiting = Boolean(pendingNames)
  const [seenAttachments, setSeenAttachments] = React.useState(attachments)
  const [removedId, setRemovedId] = React.useState<string>()
  const [news, setNews] = React.useState({ text: '', count: 0 })
  // Counted, so the same words said twice are read twice: each one is drawn as a new element.
  const announce = (words: string) => setNews((last) => ({ text: words, count: last.count + 1 }))
  // Compared during render, not in an effect, like the / menu below.
  if (seenAttachments !== attachments) {
    setSeenAttachments(attachments)
    const latest = attachmentNews(seenAttachments ?? [], attachments ?? [], removedId)
    if (latest) announce(latest)
    // Forget it once it has gone, so adding the same thing back and sending it is not announced as removing it.
    if (removedId !== undefined && !attachments?.some((a) => a.id === removedId)) setRemovedId(undefined)
  }

  const match = /(^|\s)([/@])([\w-]*)$/.exec(text)
  const trigger = match?.[2] as '/' | '@' | undefined
  const query = match?.[3] ?? ''
  const matches = trigger ? (commands ?? []).filter((c) => c.trigger === trigger && c.value.startsWith(query.toLowerCase())) : []
  const [active, setActive] = React.useState(0)
  // Back to the first option whenever the match changes (reset during render, not in an effect).
  const matchKey = `${trigger ?? ''}|${query}|${matches.map((o) => o.value).join(',')}`
  // Escape closes the menu for this match only; typing changes the key and reopens it. The text is never touched.
  const [dismissedKey, setDismissedKey] = React.useState<string | null>(null)
  const [seenMatchKey, setSeenMatchKey] = React.useState(matchKey)
  if (seenMatchKey !== matchKey) { setSeenMatchKey(matchKey); setActive(0); setDismissedKey(null) }
  const options = dismissedKey === matchKey ? [] : matches
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  // Merge the caller's ref with ours: the menu, Send and pick all need the textbox too.
  const setTextareaRef = React.useCallback((node: HTMLTextAreaElement | null) => {
    textareaRef.current = node
    if (typeof ref === 'function') return ref(node)
    if (ref) (ref as React.RefObject<HTMLTextAreaElement | null>).current = node
  }, [ref])
  React.useEffect(() => { if (autoFocus) textareaRef.current?.focus() }, [autoFocus])
  // Clamp: the options can shrink between renders while `active` still points past the end.
  const activeIndex = Math.min(active, options.length - 1)
  const menuRef = React.useRef<HTMLDivElement>(null)
  const menuOpen = options.length > 0
  // cmdk gives the list and every option its own id (it ignores ours), so aria-controls and aria-activedescendant have to follow the option cmdk marks
  // selected. Watch the menu and mirror that id onto the textbox, so a screen reader announces the arrowing.
  React.useEffect(() => {
    const menu = menuRef.current
    const box = textareaRef.current
    if (!menuOpen || !menu || !box) return
    const sync = () => {
      const listId = menu.querySelector('[role="listbox"]')?.id
      if (listId) box.setAttribute('aria-controls', listId)
      const id = menu.querySelector('[role="option"][aria-selected="true"]')?.id
      if (id) box.setAttribute('aria-activedescendant', id)
      else box.removeAttribute('aria-activedescendant')
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(menu, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected'] })
    return () => { observer.disconnect(); box.removeAttribute('aria-activedescendant'); box.removeAttribute('aria-controls') }
  }, [menuOpen])
  // The menu opens upward, over the content above the composer. A composer near the top of the screen, or of a
  // panel that clips its content, has no room there, so the menu flips below it instead of opening out of sight.
  const [menuBelow, setMenuBelow] = React.useState(false)
  React.useLayoutEffect(() => {
    const menu = menuRef.current
    const anchor = menu?.parentElement
    if (!menuOpen || !menu || !anchor) return
    // The visible area is the window, cut down by the nearest ancestor that clips (a scrolling side panel, say).
    let areaTop = 0
    let areaBottom = window.innerHeight
    for (let el = anchor.parentElement; el && el !== document.body; el = el.parentElement) {
      if (getComputedStyle(el).overflowY === 'visible') continue
      const r = el.getBoundingClientRect()
      areaTop = Math.max(areaTop, r.top)
      areaBottom = Math.min(areaBottom, r.bottom)
      break
    }
    const { top, bottom } = anchor.getBoundingClientRect()
    const spaceAbove = top - areaTop
    const spaceBelow = areaBottom - bottom
    setMenuBelow(spaceAbove < menu.offsetHeight + 8 && spaceBelow > spaceAbove)
  }, [menuOpen, options.length])
  const pick = (c: ComposerCommand) => {
    setText(text.slice(0, text.length - query.length - 1) + `${c.trigger}${c.value} `)
    onCommand?.(c)
    textareaRef.current?.focus()
  }

  // Japanese and Chinese input open a pop-up of candidate words, and Enter confirms the chosen
  // word. That Enter must never send or pick a command. Browsers mark it differently — Chrome
  // sends it while the pop-up is open (isComposing), Safari just after the pop-up closes (keyCode
  // 229, isComposing false) — so the composer also tracks the pop-up itself and treats an Enter
  // within IME_SETTLE_MS of it closing as part of confirming the word.
  const composingRef = React.useRef(false)
  const compositionEndedAt = React.useRef(Number.NEGATIVE_INFINITY)
  const isConfirmingWord = (e: React.KeyboardEvent) =>
    e.nativeEvent.isComposing ||
    e.nativeEvent.keyCode === 229 ||
    composingRef.current ||
    e.timeStamp - compositionEndedAt.current < IME_SETTLE_MS

  const submit = () => {
    if (!hasText || working || disabled) return
    if (waiting) return announce(`Not sent yet. Waiting for ${pendingNames}`)
    onSubmit(text)
    if (value === undefined) setInner('')
    // Clicking Send disables it (the box is now empty), which would drop focus to the page.
    textareaRef.current?.focus()
  }

  return (
    <div className={cn('grid gap-1.5', className)}>
      <div className="relative">
        {attachments || onAddFiles || onAddLink ? <div role="status" className="sr-only">{news.text ? <span key={news.count}>{news.text}</span> : null}</div> : null}
        {options.length ? (
          <Command ref={menuRef} className={cn('absolute inset-x-0 z-dropdown h-auto rounded-xl border border-border shadow-lg', menuBelow ? 'top-full mt-2' : 'bottom-full mb-2')} data-side={menuBelow ? 'bottom' : 'top'} shouldFilter={false}
            value={options[activeIndex]?.value} onMouseDown={(e) => e.preventDefault()} onValueChange={(v) => setActive(Math.max(0, options.findIndex((o) => o.value === v)))}>
            <CommandList>
              <CommandEmpty>No matches</CommandEmpty>
              <CommandGroup heading={trigger === '/' ? 'Commands' : 'Add context'}>
                {options.map((c) => (
                  <CommandItem key={c.value} value={c.value} onSelect={() => pick(c)} className="gap-2.5">
                    {/* An empty slot the mark's width (the item draws every svg at 16px) keeps labels on one edge when only some commands carry it. */}
                    {c.ai ? <AiMark size="icon-md" /> : options.some((o) => o.ai) ? <span aria-hidden className="size-4 shrink-0" /> : null}
                    <span className="grid"><span>{c.label}</span>{c.description ? <span className="text-xs text-muted-foreground">{c.description}</span> : null}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        ) : null}
        <div
          data-slot="prompt-composer"
          data-size={size}
          // The whole box is off, attached files included, and a screen reader should know that too.
          role={disabled ? 'group' : undefined}
          aria-disabled={disabled || undefined}
          onDragOver={dropTarget ? (e) => { e.preventDefault(); setDragging(true) } : undefined}
          // dragleave also fires when the pointer moves onto a child (the textarea, the hint); only leaving the box ends the drag.
          onDragLeave={dropTarget ? (e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false) } : undefined}
          onDrop={dropTarget ? (e) => { e.preventDefault(); setDragging(false); receiveDrop([...e.dataTransfer.files]) } : undefined}
          className={cn(
            'shadow-md',
            notebook
              // The margin rule and border replace the AI edge; focus-within stands in for the textarea's cancelled ring.
              ? 'relative overflow-hidden rounded-l-sm rounded-r-xl border border-input bg-background focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40'
              : cn('rounded-xl', working ? 'ai-edge-working' : 'ai-edge'),
            // The box fades as one, so its buttons do not fade a second time on their own.
            disabled && 'cursor-not-allowed opacity-disabled [&_button:disabled]:opacity-100',
          )}
        >
          {notebook ? <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,var(--ai-from),var(--ai-via),var(--ai-to))]" /> : null}
          {/* The edge animation is off in notebook mode, so a sweeping top line carries the working cue. */}
          {notebook && working ? <span aria-hidden className="ai-line absolute inset-x-0 top-0" /> : null}
          {attachments?.length ? (
            <ul className={cn('flex flex-wrap gap-2', size === 'lg' ? 'px-3.5 pt-3' : 'px-2.5 pt-2')} aria-label="Attachments">
              {attachments.map((a) => (
                <li key={a.id} className="max-w-chip-lg">
                  {/* The button that was pressed goes with its chip, so focus moves to the text box, not to the page. */}
                  <AttachmentChip attachment={a} disabled={disabled} onRemove={onRemoveAttachment ? () => { setRemovedId(a.id); onRemoveAttachment(a.id); textareaRef.current?.focus() } : undefined} />
                </li>
              ))}
            </ul>
          ) : null}
          {dragging && dropTarget ? <p className="mx-3.5 mt-2 rounded-lg border border-dashed border-input p-2 text-center text-xs text-muted-foreground">Drop files to attach</p> : null}
          <Textarea
            aria-label={label}
            aria-invalid={status === 'error' || undefined}
            aria-describedby={status === 'error' && error ? errorId : undefined}
            disabled={disabled}
            placeholder={placeholder}
            ref={setTextareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onCompositionStart={() => { composingRef.current = true }}
            onCompositionEnd={(e) => { composingRef.current = false; compositionEndedAt.current = e.timeStamp }}
            onKeyDown={(e) => {
              // The menu goes first so Enter picks a command instead of sending. It honours the same IME guard.
              if (options.length) {
                if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => (i + 1) % options.length); return }
                if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => (i - 1 + options.length) % options.length); return }
                if (e.key === 'Enter') {
                  if (isConfirmingWord(e)) return
                  e.preventDefault(); pick(options[activeIndex]); return
                }
                if (e.key === 'Escape') { e.preventDefault(); setDismissedKey(matchKey); return }
              }
              if (e.key === 'Enter' && !e.shiftKey && !isConfirmingWord(e)) {
                e.preventDefault()
                submit()
              }
            }}
            className={cn(
              // aria-invalid:* cancel the stock textarea's red ring; the AI edge and the alert carry the error. disabled:* cancel
              // the stock grey fill and fade, which covered only the text area; the whole box fades as one instead.
              'max-h-area resize-none border-0 bg-transparent shadow-none focus-visible:ring-0 disabled:bg-transparent disabled:opacity-100 dark:disabled:bg-transparent aria-invalid:border-transparent aria-invalid:ring-0 dark:bg-transparent dark:aria-invalid:border-transparent dark:aria-invalid:ring-0',
              // md:text-* overrides the stock textarea's md:text-sm, which would shrink lg on desktop.
              notebook
                ? // The rules live on the textarea so they scroll with the text (bg-local) and follow its padding. Each 32px line (leading-8) starts
                // at the top padding (pt-3.5 = 14px) and its rule is the line's last pixel, so the background y offset must equal that padding.
                'font-heading text-lg leading-8 md:text-lg pt-3.5 pl-6 placeholder:italic bg-local bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_31px,var(--line-soft)_31px,var(--line-soft)_32px)] bg-[position:0_14px]'
                : size === 'lg' ? 'min-h-16 px-4 pt-3.5 text-base md:text-base' : 'min-h-touch px-3 pt-2.5 text-sm md:text-sm',
            )}
          />
          <div className="@container">
            <div className={cn('flex flex-wrap items-end gap-1.5', size === 'lg' ? 'px-2.5 pb-2.5' : 'px-1.5 pb-1.5')}>
              <div className="flex shrink-0 items-center gap-1.5 empty:hidden">
                <AddContext onAddFiles={onAddFiles} fileAccept={fileAccept} onAddLink={onAddLink} disabled={disabled} textareaRef={textareaRef} />
                {leading}
              </div>
              {tools?.length ? (
                // Under 448px there is no room beside a model name, so the chips take a row above and + keeps its corner.
                <div className={cn('flex min-h-8 min-w-0 flex-wrap items-center gap-1.5', hasModels ? '-order-1 basis-full @md:order-none @md:flex-1' : 'flex-1')}>
                  {tools.map((t) => (
                    <span key={t.id} className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-card pr-1 pl-2 text-xs font-semibold whitespace-nowrap text-foreground">
                      <AiMark size="icon-xs" />
                      {t.label}
                      {onRemoveTool ? (
                        <button type="button" aria-label={`Turn off ${t.label}`} onClick={() => onRemoveTool(t.id)}
                          className="grid size-5 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50">
                          <Icon name="close" className="size-icon-xs" />
                        </button>
                      ) : null}
                    </span>
                  ))}
                </div>
              ) : null}
              {/* flex-1 when narrow, so a long model name is cut to the space left instead of dropping to a second line. */}
              <div className={cn('ml-auto flex min-w-0 items-center justify-end gap-1.5', hasModels && 'flex-1 @md:flex-initial')}>
                {trailing}
                {models?.length ? (
                  <div className="mr-0.5 flex min-w-0 items-center gap-0.5">
                    <ModelPicker models={models} auto={autoModel} value={choice.model} disabled={disabled}
                      onValueChange={(next) => onModelChange?.(next, modeFor(models.find((m) => m.value === next), modelMode))} />
                    <ModelModePicker model={currentModel} value={choice.mode} disabled={disabled}
                      onValueChange={(next) => { if (currentModel) onModelChange?.(currentModel.value, next) }} />
                  </div>
                ) : null}
                {notebook ? (
                  // Plain text, not a live region: announcing every word as it is typed is noise.
                  <span className="shrink-0 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    {wordCount === 1 ? '1 word' : `${wordCount} words`}
                  </span>
                ) : null}
                {working ? (
                  <Button type="button" size="icon" className="rounded-full" aria-label="Stop" onClick={onStop}>
                    <Icon name="stop" />
                  </Button>
                ) : !hasText && onMic ? (
                  <Button type="button" size="icon" variant="ghost" className="rounded-full" aria-label="Dictate" onClick={onMic} disabled={disabled}>
                    {/* quill-check: allow icon-size — the mic glyph is drawn larger than the Button's 16px icons (approved 2026-10-02) */}
                    <Icon name="mic" className="size-icon-xl" />
                  </Button>
                ) : (
                  <Button type="button" size="icon" className="rounded-full" aria-label="Send" onClick={submit} disabled={!hasText || disabled || waiting}>
                    <Icon name="arrow_upward" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {status === 'error' && error ? (
        <p id={errorId} role="alert" className="flex items-start gap-1.5 px-1 text-sm text-destructive">
          <Icon name="error" className="size-icon-md mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  )
}
