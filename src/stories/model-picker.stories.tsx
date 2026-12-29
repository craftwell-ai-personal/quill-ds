import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { ModelModePicker, ModelPicker, modeFor, validChoice, type ModelOption } from '../../registry/lib/model-picker'
import { PromptComposer } from '../../registry/lib/prompt-composer'
import { usage } from '@/usage/model-picker.usage.mjs'
import { renderUsageDocs } from '@/usage/render.mjs'
import { DoDontPair } from './DoDont'
import { compositeOver, contrastRatio } from './contrast'

const MODELS: ModelOption[] = [
  { value: 'quick', label: 'Quick', description: 'Fast answers, fewer credits' },
  { value: 'balanced', label: 'Balanced', description: 'Good for most work', badge: 'New' },
  { value: 'deep', label: 'Deep', description: 'Thinks longer on hard problems · more credits' },
]

const EFFORT = [
  { value: 'low', label: 'Low', description: 'Quicker, lighter answers' },
  { value: 'medium', label: 'Medium', description: 'The usual balance' },
  { value: 'high', label: 'High', description: 'Checks its work more, uses more credits' },
]
// Each model brings its own modes: Balanced takes three, Quick takes two, Deep always thinks its hardest.
const quick: ModelOption = { ...MODELS[0], modes: EFFORT.slice(0, 2), defaultMode: 'medium', modesLabel: 'Effort' }
const balanced: ModelOption = { ...MODELS[1], modes: EFFORT, defaultMode: 'medium', modesLabel: 'Effort' }
const deep: ModelOption = MODELS[2]

const meta = {
  title: 'Components / ModelPicker',
  component: ModelPicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered', docs: { description: { component: renderUsageDocs(usage) } } },
  args: { models: MODELS, value: 'auto', onValueChange: fn() },
} satisfies Meta<typeof ModelPicker>

export default meta
type Story = StoryObj<typeof meta>

export const InTheComposer: Story = {
  render: function Render(args) {
    const [value, setValue] = React.useState(args.value)
    return (
      <div className="w-[34rem] max-w-full">
        <PromptComposer size="sm" onSubmit={() => {}} trailing={<ModelPicker {...args} value={value} onValueChange={(v) => { setValue(v); args.onValueChange(v) }} />} />
      </div>
    )
  },
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Model: Auto' }))
    const page = within(document.body)
    const deep = await page.findByRole('menuitemradio', { name: /Deep/ })
    await expect(page.getByRole('menuitemradio', { name: /Auto/ })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(deep)
    await expect(args.onValueChange).toHaveBeenCalledWith('deep')
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Model: Deep' })).toBeVisible())
  },
}
// Choosing is the whole job of the menu, so it closes once a choice is made.
export const ClosesOnChoice: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Model: Auto' }))
    const page = within(document.body)
    await userEvent.click(await page.findByRole('menuitemradio', { name: /Deep/ }))
    await expect(args.onValueChange).toHaveBeenCalledWith('deep')
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull())
  },
}

// A new model keeps the chosen mode when it offers it, and falls back to its own default when it does not.
export const ModesFollowTheModel: Story = {
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [choice, setChoice] = React.useState<{ model: string; mode?: string }>({ model: 'balanced', mode: 'high' })
    const models = [quick, balanced, deep]
    return (
      <div className="flex items-center gap-0.5">
        <ModelPicker auto={false} models={models} value={choice.model}
          onValueChange={(next) => setChoice({ model: next, mode: modeFor(models.find((m) => m.value === next), choice.mode) })} />
        <ModelModePicker model={models.find((m) => m.value === choice.model)} value={choice.mode} onValueChange={(mode) => setChoice({ ...choice, mode })} />
      </div>
    )
  },
  play: async ({ canvas }) => {
    await expect(modeFor(balanced, 'high')).toBe('high')
    await expect(modeFor(quick, 'high')).toBe('medium')
    await expect(modeFor(deep, 'high')).toBeUndefined()
    await expect(modeFor(undefined, 'high')).toBeUndefined()
    // A default the model does not list falls back to its first mode.
    await expect(modeFor({ ...quick, defaultMode: 'max' })).toBe('low')

    const page = within(document.body)
    const choose = async (from: string, to: RegExp) => {
      await userEvent.click(canvas.getByRole('button', { name: from }))
      await userEvent.click(await page.findByRole('menuitemradio', { name: to }))
      await waitFor(() => expect(page.queryByRole('menu')).toBeNull())
    }
    await expect(canvas.getByRole('button', { name: 'Effort: High' })).toBeVisible()
    await choose('Model: Balanced', /Quick/)
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
    await choose('Model: Quick', /Deep/)
    await expect(canvas.queryByRole('button', { name: /Effort/ })).toBeNull()
  },
}

const onModeChange = fn()
// A choice saved last month can name a model or a mode the provider has since dropped.
export const SavedChoice: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  render: function Render() {
    const models = [quick, balanced, deep]
    const choice = validChoice(models, { model: 'quick', mode: 'high' })
    return (
      <div className="flex items-center gap-0.5">
        <ModelPicker models={models} value={choice.model} onValueChange={() => {}} />
        <ModelModePicker model={models.find((m) => m.value === choice.model)} value={choice.mode} onValueChange={() => {}} />
      </div>
    )
  },
  play: async ({ canvas }) => {
    const models = [quick, balanced, deep]
    await expect(validChoice(models, { model: 'balanced', mode: 'high' })).toEqual({ model: 'balanced', mode: 'high' })
    await expect(validChoice(models, { model: 'quick', mode: 'high' })).toEqual({ model: 'quick', mode: 'medium' })
    await expect(validChoice(models, { model: 'balanced' })).toEqual({ model: 'balanced', mode: 'medium' })
    await expect(validChoice(models, { model: 'deep', mode: 'high' })).toEqual({ model: 'deep', mode: undefined })
    // A retired model falls back to what the button shows: Auto, or the first model when there is no Auto.
    await expect(validChoice(models, { model: 'retired', mode: 'high' })).toEqual({ model: 'auto', mode: undefined })
    await expect(validChoice(models, { model: 'retired', mode: 'high' }, false)).toEqual({ model: 'quick', mode: 'medium' })
    await expect(validChoice(models, {}, { value: 'best', label: 'Best' })).toEqual({ model: 'best', mode: undefined })
    // What it returns is what the buttons say.
    await expect(canvas.getByRole('button', { name: 'Model: Quick' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
  },
}

export const ModeMenu: Story = {
  parameters: { controls: { disable: true } },
  render: () => <ModelModePicker model={balanced} value="medium" onValueChange={onModeChange} />,
  play: async ({ canvas }) => {
    onModeChange.mockClear()
    await expect(canvas.getByRole('button', { name: 'Effort: Medium' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Effort: Medium' }))
    const page = within(document.body)
    const group = await page.findByRole('group', { name: 'Effort' })
    await expect(within(group).getByRole('menuitemradio', { name: /Medium/ })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(within(group).getByRole('menuitemradio', { name: /High/ }))
    await expect(onModeChange).toHaveBeenCalledWith('high')
    await waitFor(() => expect(page.queryByRole('menu')).toBeNull())
  },
}

export const NoModesDrawsNothing: Story = {
  tags: ['!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => (
    <div data-testid="host">
      <ModelModePicker model={deep} onValueChange={() => {}} />
      <ModelModePicker model={undefined} onValueChange={() => {}} />
      <ModelModePicker model={{ ...deep, modes: [] }} onValueChange={() => {}} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('host')).toBeEmptyDOMElement()
  },
}

// An app that reaches several providers lists each one's models under its name.
export const GroupedByProvider: Story = {
  args: {
    value: 'north-1',
    models: [
      { value: 'north-1', label: 'North 1', description: 'Good for most work', group: 'Northwind' },
      { value: 'north-mini', label: 'North Mini', description: 'Fast answers, fewer credits', group: 'Northwind' },
      { value: 'river-2', label: 'River 2', description: 'Long documents', group: 'Riverbed' },
    ],
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Model: North 1' }))
    const page = within(document.body)
    const north = await page.findByRole('group', { name: 'Northwind' })
    await expect(within(north).getAllByRole('menuitemradio')).toHaveLength(2)
    await expect(within(page.getByRole('group', { name: 'Riverbed' })).getAllByRole('menuitemradio')).toHaveLength(1)
    // The groups name themselves, so the plain "Choose" heading steps aside.
    await expect(page.queryByText('Choose')).toBeNull()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Model: Auto' })).toBeDisabled()
  },
}

export const WithoutAuto: Story = {
  args: { auto: false, value: 'balanced' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Model: Balanced' })).toBeVisible()
  },
}
export const NothingToPickRendersNothing: Story = {
  args: { auto: false, models: [] },
  render: (args) => <div data-testid="host"><ModelPicker {...args} /></div>,
  play: async ({ canvas }) => {
    // With no Auto and no models there is nothing to choose, so no empty trigger is drawn (and nothing throws).
    await expect(canvas.getByTestId('host')).toBeEmptyDOMElement()
  },
}
export const UnknownValueFallsBack: Story = {
  args: { value: 'retired-model' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Model: Auto' })).toBeVisible()
  },
}

const centreY = (box: Element) => {
  const rect = box.getBoundingClientRect()
  return rect.top + rect.height / 2
}

// Where the capital letters themselves sit: box centre can match while small caps still look low,
// so measure the ink (baseline minus half the cap height) as well as the box.
const capsCentreY = (element: HTMLElement, sample: string) => {
  const style = getComputedStyle(element)
  const context = document.createElement('canvas').getContext('2d')!
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  const metrics = context.measureText(sample)
  const rect = element.getBoundingClientRect()
  const lineHeight = parseFloat(style.lineHeight) || rect.height
  const baseline = rect.top + (rect.height - lineHeight) / 2 + (lineHeight - (metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent)) / 2 + metrics.fontBoundingBoxAscent
  return baseline - (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2
}

// A grey pill at 1.1:1 vanished in the dark themes, so the badge must read as a shape and its text must stay legible.
export const BadgeReadsAsAShape: Story = {
  args: { value: 'balanced' },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Model: Balanced' }))
    const page = within(document.body)
    const menu = await page.findByRole('menu')
    const badge = within(menu).getByText('New')
    const surface = compositeOver(getComputedStyle(menu).backgroundColor, 'rgb(255 255 255)')
    const fill = compositeOver(getComputedStyle(badge).backgroundColor, `rgb(${surface.join(' ')})`)
    const text = compositeOver(getComputedStyle(badge).color, `rgb(${fill.join(' ')})`)
    const shape = contrastRatio(fill, surface)
    const legibility = contrastRatio(text, fill)
    console.log(`badge shape ${shape.toFixed(2)}:1, badge text ${legibility.toFixed(2)}:1`)
    // 1.2 is the stock moss tag's own wash (1.21 in Dawn); the grey pill it replaced was 1.08.
    await expect(shape).toBeGreaterThanOrEqual(1.2)
    await expect(legibility).toBeGreaterThanOrEqual(4.5)
  },
}

// The badge once sat low beside the name; the check mark must share the same centre line.
export const BadgeAndCheckAlignWithName: Story = {
  args: { value: 'balanced' },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Model: Balanced' }))
    const page = within(document.body)
    const item = await page.findByRole('menuitemradio', { name: /Balanced/ })
    const name = item.querySelector('[data-model-name]') as HTMLElement
    const badge = within(item).getByText('New')
    await expect(Math.abs(centreY(badge) - centreY(name))).toBeLessThanOrEqual(1)
    await expect(Math.abs(capsCentreY(badge, 'NEW') - capsCentreY(name, 'B'))).toBeLessThanOrEqual(1)
    const check = item.querySelector('[data-slot="dropdown-menu-radio-item-indicator"]') as HTMLElement
    await expect(Math.abs(centreY(check) - centreY(name))).toBeLessThanOrEqual(1)
  },
}
export const DoDont: Story = {
  parameters: { layout: 'padded', controls: { disable: true } },
  args: { models: MODELS, value: 'auto', onValueChange: fn() },
  render: () => (
    <DoDontPair usage={usage} id="say-what-it-is-for"
      doExample={<ul className="grid gap-1 text-sm">{MODELS.map((m) => <li key={m.value}><b>{m.label}</b> <span className="text-muted-foreground">· {m.description}</span></li>)}</ul>}
      dontExample={<ul className="grid gap-1 text-sm"><li><b>q-2-mini</b></li><li><b>b-4</b></li><li><b>d-4-pro</b></li></ul>} />
  ),
}
