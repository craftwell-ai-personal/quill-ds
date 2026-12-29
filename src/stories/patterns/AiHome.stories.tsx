import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { AiHome } from '@registry/blocks/ai-home'
import { useSampleComposer } from '../sample-composer'
import { usage } from '@/usage/ai-home.usage.mjs'
import { renderUsageDocs } from '@/usage/render.mjs'

const meta = {
  title: 'Patterns / AI / AI Home',
  component: AiHome,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: renderUsageDocs(usage) } } },
  args: { onSubmit: fn(), onMic: fn() },
  // Wired as an app would: the + menu adds to the box, and the model and mode change.
  render: function Render(args) {
    return <AiHome {...args} composer={useSampleComposer()} />
  },
} satisfies Meta<typeof AiHome>

export default meta
type Story = StoryObj<typeof meta>

// The test runner sizes its page from these (addon-vitest reads the viewport global).
const VIEWPORTS = {
  desktop: { name: 'Desktop 1024', styles: { width: '1024px', height: '800px' }, type: 'desktop' },
  phone: { name: 'Phone 375', styles: { width: '375px', height: '812px' }, type: 'mobile' },
} as const

export const Default: Story = {
  parameters: { viewport: { options: VIEWPORTS } },
  globals: { viewport: { value: 'desktop', isRotated: false } },
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { name: 'What should we work on?' })
    await expect(heading).toBeVisible()
    // Matches the approved sketch: a calm 24px heading with no AI mark in front of it.
    await expect(heading.querySelector('svg')).toBeNull()
    await expect(getComputedStyle(heading).fontSize).toBe('24px')
    await expect(getComputedStyle(heading).fontFamily).toMatch(/Fraunces/)
    // The toolbar carries the + menu, model, mode and mic, and no tabs sit above the box.
    await expect(canvas.getByRole('button', { name: 'Add context' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Model: Balanced' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Dictate' })).toBeVisible()
    await expect(canvas.queryByRole('tablist')).toBeNull()
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveAttribute('placeholder', 'Ask anything. Type / for skills, @ to add context')
    // The composer takes its full max-w-2xl (672px) once the page is wider than that.
    const composer = canvas.getByRole('textbox', { name: 'Message' }).closest('[data-slot="prompt-composer"]') as HTMLElement
    await expect(composer.getBoundingClientRect().width).toBeCloseTo(672, 0)
    const textbox = canvas.getByRole('textbox', { name: 'Message' })
    await userEvent.click(canvas.getByRole('button', { name: /Plan my week/ }))
    await expect(textbox).toHaveValue('Plan my week around my meetings')
    await expect(textbox).toHaveFocus() // the starter fills the box and hands it the cursor
  },
}

const onAdd = fn()
// A + that opens something of your own, such as an app library. It steps aside once the composer has a + menu.
export const OnAddStillWorks: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => <AiHome onAdd={onAdd} />,
  play: async ({ canvas }) => {
    onAdd.mockClear()
    await userEvent.click(canvas.getByRole('button', { name: 'Add files or context' }))
    await expect(onAdd).toHaveBeenCalledTimes(1)
    await expect(canvas.queryByRole('button', { name: 'Add context' })).toBeNull()
    await expect(canvas.queryByRole('button', { name: /^Model:/ })).toBeNull()
  },
}
export const OnePlusButton: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => <AiHome onAdd={onAdd} composer={{ onAddFiles: () => {} }} />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button', { name: /^Add/ })).toHaveLength(1)
    await expect(canvas.getByRole('button', { name: 'Add context' })).toBeVisible()
  },
}

// A link goes in from the + menu and comes off again, on the page rather than in the bare composer.
export const AddsContext: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas }) => {
    const page = within(document.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Add context' }))
    await userEvent.click(await page.findByRole('menuitem', { name: 'Link' }))
    await userEvent.type(await page.findByRole('textbox', { name: 'Paste a link' }), 'example.com{Enter}')
    await expect(await canvas.findByRole('list', { name: 'Attachments' })).toHaveTextContent('example.com')
    await userEvent.click(canvas.getByRole('button', { name: 'Remove example.com' }))
    await waitFor(() => expect(canvas.queryByRole('list', { name: 'Attachments' })).toBeNull())
  },
}

export const Phone: Story = {
  parameters: { viewport: { options: VIEWPORTS } },
  globals: { viewport: { value: 'phone', isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'What should we work on?' })).toBeVisible()
    await expect(window.innerWidth).toBeLessThanOrEqual(375)
    // No sideways scroll at phone width.
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth)
  },
}
