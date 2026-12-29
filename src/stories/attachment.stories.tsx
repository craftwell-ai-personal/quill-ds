import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent } from 'storybook/test'
import {
  Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup,
  AttachmentMedia, AttachmentTitle, AttachmentTrigger,
} from '@/components/ui/attachment'
import { Icon } from '@/components/ui/icon'
import { Spinner } from '@/components/ui/spinner'
import { usage } from '@/usage/attachment.usage.mjs'
import { renderUsageDocs } from '@/usage/render.mjs'
import { DoDontPair } from './DoDont'
import { SAMPLE_IMAGE } from './sample-image'

const meta = {
  title: 'Components / Attachment',
  component: Attachment,
  tags: ['autodocs'],
  parameters: { layout: 'centered', docs: { description: { component: renderUsageDocs(usage) } } },
  argTypes: {
    state: { control: 'select', options: ['idle', 'uploading', 'processing', 'error', 'done'] },
    size: { control: 'select', options: ['default', 'sm', 'xs'] },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

const onRemove = fn()
const Remove = ({ name }: { name: string }) => (
  <AttachmentActions>
    <AttachmentAction aria-label={`Remove ${name}`} onClick={onRemove}><Icon name="close" /></AttachmentAction>
  </AttachmentActions>
)

export const Default: Story = {
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia><Icon name="draft" /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Q3 board deck.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <Remove name="Q3 board deck.pdf" />
    </Attachment>
  ),
  play: async ({ canvas }) => {
    onRemove.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Q3 board deck.pdf' }))
    await expect(onRemove).toHaveBeenCalledTimes(1)
  },
}

export const Image: Story = {
  render: (args) => (
    <Attachment {...args}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a data URL in a story; next/image has nothing to optimise */}
      <AttachmentMedia variant="image"><img src={SAMPLE_IMAGE} alt="" /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>launch-hero.png</AttachmentTitle>
        <AttachmentDescription>1.2 MB</AttachmentDescription>
      </AttachmentContent>
      <Remove name="launch-hero.png" />
    </Attachment>
  ),
}

// The whole card opens the link; the remove button sits above it and stays its own target.
export const Link: Story = {
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia><Icon name="link" /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>example.com</AttachmentTitle>
        <AttachmentDescription>Link</AttachmentDescription>
      </AttachmentContent>
      <Remove name="example.com" />
      <AttachmentTrigger aria-label="Open example.com" />
    </Attachment>
  ),
  play: async ({ canvas }) => {
    onRemove.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove example.com' }))
    await expect(onRemove).toHaveBeenCalledTimes(1)
    await expect(canvas.getByRole('button', { name: 'Open example.com' })).toBeEnabled()
  },
}

// Motion stops under reduced motion. The test cannot switch the browser's setting, so it reads the stylesheet: the rule
// that moves the name must carry a reduced-motion rule that turns the animation off.
export const Uploading: Story = {
  args: { state: 'uploading' },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia><Spinner aria-hidden role="presentation" /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>research-notes.docx</AttachmentTitle>
        <AttachmentDescription>Uploading 64%</AttachmentDescription>
      </AttachmentContent>
      <Remove name="research-notes.docx" />
    </Attachment>
  ),
  play: async ({ canvas }) => {
    const title = canvas.getByText('research-notes.docx')
    await expect(getComputedStyle(title).animationName).toBe('tw-shimmer')
    const stillRules = [...document.styleSheets].flatMap((sheet) => { try { return [...sheet.cssRules] } catch { return [] } })
      .map((rule) => rule.cssText).filter((text) => text.includes('tw-shimmer') && /prefers-reduced-motion: reduce\)[^}]*animation: (none|auto)/.test(text))
    await expect(stillRules.length).toBeGreaterThan(0)
  },
}

export const Failed: Story = {
  args: { state: 'error' },
  render: (args) => (
    <Attachment {...args}>
      <AttachmentMedia><Icon name="error" /></AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>recording.mov</AttachmentTitle>
        <AttachmentDescription>Too large, 25 MB limit</AttachmentDescription>
      </AttachmentContent>
      <Remove name="recording.mov" />
    </Attachment>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Too large, 25 MB limit')).toBeVisible()
  },
}

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid justify-items-start gap-3">
      {(['default', 'sm', 'xs'] as const).map((size) => (
        <Attachment key={size} size={size}>
          <AttachmentMedia><Icon name="draft" /></AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Q3 board deck.pdf</AttachmentTitle>
            <AttachmentDescription>2.4 MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  ),
}

export const Group: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="w-80">
      <AttachmentGroup role="group" aria-label="Attached files" tabIndex={0}>
        {['Q3 board deck.pdf', 'signups-sept.csv', 'launch-brief.md'].map((name) => (
          <Attachment key={name} orientation="vertical">
            <AttachmentMedia><Icon name="draft" /></AttachmentMedia>
            <AttachmentContent><AttachmentTitle>{name}</AttachmentTitle></AttachmentContent>
          </Attachment>
        ))}
      </AttachmentGroup>
    </div>
  ),
}

export const DoDont: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <DoDontPair usage={usage} id="say-why-it-failed"
      doExample={
        <Attachment state="error">
          <AttachmentMedia><Icon name="error" /></AttachmentMedia>
          <AttachmentContent><AttachmentTitle>recording.mov</AttachmentTitle><AttachmentDescription>Too large, 25 MB limit</AttachmentDescription></AttachmentContent>
        </Attachment>
      }
      dontExample={
        <Attachment state="error">
          <AttachmentMedia><Icon name="draft" /></AttachmentMedia>
          <AttachmentContent><AttachmentTitle>recording.mov</AttachmentTitle><AttachmentDescription>48 MB</AttachmentDescription></AttachmentContent>
        </Attachment>
      } />
  ),
}
