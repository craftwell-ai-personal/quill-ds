import * as React from 'react'
import type { ComposerAttachment, ComposerSettings } from '../../registry/lib/prompt-composer'
import type { ModelOption } from '../../registry/lib/model-picker'

// A made-up AI system for stories: each model brings its own levels, and Deep has none because it always thinks its hardest.
const EFFORT = [
  { value: 'low', label: 'Low', description: 'Quicker, lighter answers' },
  { value: 'medium', label: 'Medium', description: 'The usual balance' },
  { value: 'high', label: 'High', description: 'Checks its work more, uses more credits' },
]
export const SAMPLE_MODELS: ModelOption[] = [
  { value: 'quick', label: 'Quick', description: 'Fast answers, fewer credits', modes: EFFORT.slice(0, 2), defaultMode: 'medium', modesLabel: 'Effort' },
  { value: 'balanced', label: 'Balanced', description: 'Good for most work', modes: EFFORT, defaultMode: 'medium', modesLabel: 'Effort' },
  { value: 'deep', label: 'Deep', description: 'Thinks longer on hard problems · more credits' },
]

const THINKING = [
  { value: 'standard', label: 'Standard', description: 'Answers right away' },
  { value: 'extended', label: 'Extended', description: 'Works through hard problems first' },
]
// Two made-up AI providers in one app. Each names its modes its own way, and River Lite has none.
export const SAMPLE_PROVIDERS: ModelOption[] = [
  { value: 'north-1', label: 'North 1', description: 'Good for most work', group: 'Northwind', modes: EFFORT, defaultMode: 'medium', modesLabel: 'Effort' },
  { value: 'north-mini', label: 'North Mini', description: 'Fast answers, fewer credits', group: 'Northwind', modes: EFFORT.slice(0, 2), defaultMode: 'medium', modesLabel: 'Effort' },
  { value: 'river-2', label: 'River 2', description: 'Long documents', group: 'Riverbed', modes: THINKING, defaultMode: 'standard', modesLabel: 'Thinking' },
  { value: 'river-lite', label: 'River Lite', description: 'Quick questions', group: 'Riverbed' },
]

let nextId = 0

/** What an app does with the composer's settings, kept in the browser: hold the list and the choice, and upload nothing. */
export function useSampleComposer(models = SAMPLE_MODELS, start: { model: string; mode?: string } = { model: 'balanced', mode: 'medium' }): ComposerSettings {
  const [attachments, setAttachments] = React.useState<ComposerAttachment[]>([])
  const [choice, setChoice] = React.useState(start)
  const add = (added: Omit<ComposerAttachment, 'id'>[]) => setAttachments((all) => [...all, ...added.map((a) => ({ ...a, id: `sample-${nextId++}` }))])
  return {
    attachments,
    onRemoveAttachment: (id) => setAttachments((all) => all.filter((a) => a.id !== id)),
    onAddFiles: (files) => add(files.map((file) => ({
      name: file.name,
      kind: file.name.split('.').pop()?.toUpperCase(),
      meta: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      ...(file.type.startsWith('image/') ? { type: 'image' as const, src: URL.createObjectURL(file) } : {}),
    }))),
    onAddLink: (href) => add([{ type: 'link', name: new URL(href).hostname.replace(/^www\./, ''), href, meta: 'Link' }]),
    models,
    model: choice.model,
    modelMode: choice.mode,
    onModelChange: (model, mode) => setChoice({ model, mode }),
  }
}

/** Sending takes the attachments with it, so an app empties its list then. */
export const emptyAttachments = (composer: ComposerSettings) => composer.attachments?.forEach((a) => composer.onRemoveAttachment?.(a.id))
