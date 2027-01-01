import type { Decorator, Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import quillTheme from './quill-theme'
import { ThemeProvider } from 'next-themes'
import { Toaster } from '../src/components/ui/sonner'
import { useRef } from 'react'
import { useOverlaySpace } from './use-overlay-space'
import { tokens } from '../src/tokens/quill.tokens.mjs'
import { ALL_MODES, DEFAULT_MODE, DEFAULT_ACCENT } from '../src/tokens/themes.mjs'

// data-theme attribute value → preview canvas ground (the paper token per theme).
// Derived, not typed: this map, the toolbar items and the ThemeProvider list below
// were three separate hand-kept copies of the theme set, and all three silently
// stopped at four when the Intelligent theme shipped — so it could not be previewed
// at all, and would have rendered on Dawn cream if it had been selectable.
const THEME_BG: Record<string, string> = Object.fromEntries(
  ALL_MODES.map((m) => [m.attr, tokens.color.paper.base[m.key as keyof typeof tokens.color.paper.base]]),
)

// Stories open in Classic Light. Storybook's own frame and docs pages stay Dawn (manager.ts, quill-theme.ts,
// preview-head.html). An app still gets Dawn, so the story tests, the Paper sync and the Figma checks each ask for
// Dawn by name and do not follow this.
const STORY_MODE = ALL_MODES.find((mode) => mode.key === 'classicLight')!

const THEME_ITEMS = ALL_MODES.map((m) => ({ value: m.attr, title: m.label }))
const THEME_VALUES = ALL_MODES.map((m) => m.attr)

// Titles are the pigment names; capitalised for the toolbar only.
const ACCENT_ITEMS = Object.keys(tokens.accents).map((a) => ({
  value: a,
  title: a[0].toUpperCase() + a.slice(1),
}))

export const globalTypes = {
  theme: {
    name: 'Theme',
    defaultValue: STORY_MODE.attr,
    toolbar: {
      icon: 'circlehollow',
      items: THEME_ITEMS,
      dynamicTitle: true,
    },
  },
  accent: {
    name: 'Accent',
    defaultValue: DEFAULT_ACCENT,
    toolbar: {
      icon: 'paintbrush',
      items: ACCENT_ITEMS,
      dynamicTitle: true,
    },
  },
}

export const CANVAS_PADDING = 24

const WithTheme: Decorator = (Story, context) => {
  const theme = context.globals['theme'] ?? STORY_MODE.attr
  const accent = context.globals['accent'] ?? DEFAULT_ACCENT
  const isFullscreen = context.parameters.layout === 'fullscreen'
  // Opt-in (parameters.quillCentered): centre the story in the window, or in its Docs preview box. Done here rather than
  // with Storybook's `layout: 'centered'` because that is CSS on the preview page, absent in the test runner's page, so
  // a test could not tell whether a story is centred. In Docs the wrapper only fits its content, so a box is no taller
  // than its example; in the canvas it fills the window and the example sits in the middle (scrolling if taller).
  const isCentered = context.parameters.quillCentered === true
  // The wrapper's own padding is the story's margin on every side, in every window: stories size themselves to the
  // window minus it (see AiSidePanel.stories.tsx) rather than the wrapper giving it up.
  // quillFitsInDocs: for a small piece whose stories need the whole window in the canvas. On the Docs page each example
  // is then as tall as what is in it, not a screen of empty space.
  const fitsInDocs = isCentered || context.parameters.quillFitsInDocs === true
  const fillsWindow = isFullscreen && !(fitsInDocs && context.viewMode === 'docs')
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  // A centred story is the only thing in a window-sized box; growing its bottom padding for an open overlay (the Sheet
  // drawer is full height) would push it off-centre the moment it opens.
  useOverlaySpace(wrapperRef, CANVAS_PADDING, !isCentered)

  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme={theme}
      forcedTheme={theme}
      themes={THEME_VALUES}
    >
      <div
        ref={wrapperRef}
        data-theme={theme}
        data-accent={accent}
        style={{
          background: THEME_BG[theme] ?? THEME_BG[DEFAULT_MODE.attr],
          padding: CANVAS_PADDING,
          ...(fillsWindow ? { minHeight: '100vh' } : {}),
          ...(isCentered ? { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' } : {}),
        }}
      >
        <Story />
        <Toaster position="bottom-right" />
      </div>
    </ThemeProvider>
  )
}

export const decorators: Decorator[] = [WithTheme]

const preview: Preview = {
  parameters: {
    docs: {
      theme: quillTheme,
    },
    backgrounds: {
      disable: true,
    },
    layout: 'centered',
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Introduction', 'Colors', 'Typography', 'Spacing', 'Elevation', 'Tokens', 'Icons'],
          'Components',
          'Patterns',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'error',
    },
  },
}

export default preview
