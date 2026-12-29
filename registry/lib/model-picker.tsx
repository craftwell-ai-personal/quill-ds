'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Icon } from '@/components/ui/icon'
import { ToneBadge } from '@/components/ui/tone-badge'
import { cn } from '@/lib/utils'

/** One way a model can work, such as an effort level. The names come from whichever AI provider the app uses. */
export type ModelMode = { value: string; label: string; description?: string }

export type ModelOption = {
  value: string
  label: string
  /** One line on what it is good for. */
  description?: string
  /** A short tag such as "New". */
  badge?: string
  /** The provider's name. Models that share one are listed under it. */
  group?: string
  /** The modes this model accepts. Leave out when it has none. */
  modes?: ModelMode[]
  /** The mode to start with; the first one when left out. */
  defaultMode?: string
  /** What this provider calls its modes, such as "Effort" or "Thinking". */
  modesLabel?: string
}

export const AUTO_MODEL: ModelOption = { value: 'auto', label: 'Auto', description: 'Picks the right model for each message' }

/** The mode to use with a model: the current one when the model offers it, otherwise the model's own default. */
export function modeFor(model: ModelOption | undefined, current?: string): string | undefined {
  const offered = (value?: string) => model?.modes?.find((mode) => mode.value === value)?.value
  return offered(current) ?? offered(model?.defaultMode) ?? model?.modes?.[0]?.value
}

/**
 * A saved choice, made safe to show and to send: the model when it is still offered, otherwise Auto (or the first
 * model when there is no Auto), with a mode that model accepts. The buttons show exactly this.
 */
export function validChoice(models: ModelOption[], saved: { model?: string; mode?: string }, auto: ModelOption | false = AUTO_MODEL): { model: string; mode?: string } {
  const found = models.find((m) => m.value === saved.model) ?? (auto ? undefined : models[0])
  return { model: found?.value ?? (auto ? auto.value : ''), mode: modeFor(found, saved.mode) }
}

function OptionRow({ option }: { option: Pick<ModelOption, 'value' | 'label' | 'description' | 'badge'> }) {
  return (
    // items-start keeps the check on the name row's line, not centred on the name plus description.
    // closeOnClick: Base UI keeps a radio menu open after a choice, and here one choice is the whole job.
    <DropdownMenuRadioItem value={option.value} closeOnClick className="items-start py-1.5">
      <span className="grid">
        {/* Fixed line height on the row so the badge and the check share the name's centre line. */}
        <span className="flex h-5 items-center gap-1.5">
          <span data-model-name>{option.label}</span>
          {option.badge ? <ToneBadge tone="moss" size="sm">{option.badge}</ToneBadge> : null}
        </span>
        {option.description ? <span className="text-xs text-muted-foreground">{option.description}</span> : null}
      </span>
    </DropdownMenuRadioItem>
  )
}

function PickerTrigger({ label, current, disabled, className }: { label: string; current: string; disabled?: boolean; className?: string }) {
  return (
    <DropdownMenuTrigger
      disabled={disabled}
      render={
        // min-w-0 and shrink let a long model name shorten in a narrow composer instead of pushing Send out of it.
        <Button type="button" variant="ghost" size="sm" className={cn('min-w-0 shrink rounded-full px-2 text-ink-soft', className)} aria-label={`${label}: ${current}`}>
          <span className="truncate">{current}</span>
          <Icon name="keyboard_arrow_down" />
        </Button>
      }
    />
  )
}

/** Lets people choose which AI model answers — a quiet name-and-chevron trigger in the composer that opens a list with Auto first, a line on what each model is good for, and a check on the current one. */
export function ModelPicker({
  models, value, onValueChange, auto = AUTO_MODEL, label = 'Model', disabled, className,
}: {
  models: ModelOption[]
  value: string
  onValueChange: (value: string) => void
  /** The first option; false leaves it out. */
  auto?: ModelOption | false
  label?: string
  disabled?: boolean
  className?: string
}) {
  const all = auto ? [auto, ...models] : models
  // Nothing to choose from: draw nothing rather than an empty trigger.
  if (!all.length) return null
  // A value the list no longer has (a retired model) shows the first option, never an empty trigger.
  const current = all.find((m) => m.value === value) ?? all[0]
  const groups = [...new Set(models.map((m) => m.group))]
  return (
    <DropdownMenu>
      <PickerTrigger label={label} current={current.label} disabled={disabled} className={className} />
      <DropdownMenuContent align="end" className="w-panel">
        <DropdownMenuRadioGroup value={current.value} onValueChange={(v) => onValueChange(String(v))}>
          {auto ? <OptionRow option={auto} /> : null}
          {groups.map((group, index) => {
            const heading = group ?? (auto ? 'Choose' : undefined)
            return (
              // Base UI: a label must live inside a Group, which it then names.
              <DropdownMenuGroup key={group ?? ''}>
                {auto || index > 0 ? <DropdownMenuSeparator /> : null}
                {heading ? <DropdownMenuLabel>{heading}</DropdownMenuLabel> : null}
                {models.filter((m) => m.group === group).map((m) => <OptionRow key={m.value} option={m} />)}
              </DropdownMenuGroup>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The modes of the chosen model, beside the model picker. Draws nothing for a model that has none. */
export function ModelModePicker({ model, value, onValueChange, disabled }: {
  model: ModelOption | undefined
  value?: string
  onValueChange: (value: string) => void
  disabled?: boolean
}) {
  const current = model?.modes?.find((mode) => mode.value === modeFor(model, value))
  if (!model?.modes || !current) return null
  const label = model.modesLabel ?? 'Mode'
  return (
    <DropdownMenu>
      {/* A mode is one short word, so the model's name gives way first. */}
      <PickerTrigger label={label} current={current.label} disabled={disabled} className="shrink-0" />
      <DropdownMenuContent align="end" className="w-rail">
        <DropdownMenuRadioGroup value={current.value} onValueChange={(v) => onValueChange(String(v))}>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          {model.modes.map((mode) => <OptionRow key={mode.value} option={mode} />)}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
