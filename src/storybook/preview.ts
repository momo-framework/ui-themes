import type { Preview, VueRenderer } from '@storybook/vue3-vite'
import type { ArgTypesEnhancer } from 'storybook/internal/types'
import type { App, Component } from 'vue'
import { colors, presets, surfaces } from '../index.ts'
import type { Preset } from '../index.ts'
import { storedScheme } from './brand.ts'
import { MomoDocsContainer, MomoDocsPage } from './docs.ts'
import { storedLanguage } from './language.ts'
import type { Language } from './language.ts'
import { createPainter, KIT_LOOK, lookOf, NEUTRAL_LOOK } from './look.ts'
import type { Look } from './look.ts'

interface Speaker {
  i18n: { setLocale: (locale: string) => unknown }
}

export interface MomoPreview {
  paint: (preset: Preset) => void
  beside?: Record<string, Component>
  tools?: (keyof Look)[]
  languages?: readonly Language[]
  colours?: 'neutral' | 'preset'
  before?: (look: Look, parameters: Record<string, unknown>) => Promise<unknown> | undefined
}

const STYLE_ID = 'momo-tokens'
const item = (value: string, title = value) => ({ value, title })
const LANGUAGES = { en: 'English', ru: 'Русский', hy: 'Հայերեն' } as const
const EVERY: (keyof Look)[] = ['preset', 'primary', 'surface', 'density', 'ripple', 'inputVariant']

const TOOLS = {
  preset: { description: 'Preset: the design language', toolbar: { title: 'Preset', icon: 'paintbrush', items: Object.keys(presets).map(name => item(name)), dynamicTitle: true } },
  primary: { description: 'Primary colour', toolbar: { title: 'Primary', icon: 'circle', items: [item('default'), item('noir'), ...Object.keys(colors).map(name => item(name))], dynamicTitle: true } },
  surface: { description: 'Greys of surfaces and text', toolbar: { title: 'Surface', icon: 'contrast', items: [item('default'), ...Object.keys(surfaces).map(name => item(name))], dynamicTitle: true } },
  density: { description: 'Height of controls and rows', toolbar: { title: 'Density', icon: 'grow', items: [item('default'), item('compact'), item('comfortable'), item('spacious')], dynamicTitle: true } },
  ripple: { description: 'Wave from the pointer', toolbar: { title: 'Ripple', icon: 'lightning', items: [item('default'), item('on'), item('off')], dynamicTitle: true } },
  inputVariant: { description: 'Fields', toolbar: { title: 'Fields', icon: 'form', items: [item('outlined'), item('filled')], dynamicTitle: true } },
}

const speakers = new Set<Speaker>()

export function follow(app: App, speaker: Speaker): void {
  speakers.add(speaker)
  app.onUnmount(() => speakers.delete(speaker))
}

export const followed = (): number => speakers.size

const quietControls: ArgTypesEnhancer<VueRenderer> = context => Object.fromEntries(
  Object.entries(context.argTypes).map(([name, argType]) => {
    const category = argType.table?.category
    const silent = name === 'pt' || name === 'as' || category === 'slots' || category === 'events' || category === 'expose'
    return [name, silent ? { ...argType, control: false as const } : argType]
  }),
)

export function momoPreview({ paint, beside = {}, tools = EVERY, languages = ['en', 'ru', 'hy'], colours = 'neutral', before }: MomoPreview): Preview {
  const show = createPainter(paint, () => document.getElementById(STYLE_ID)?.textContent)
  const start = colours === 'neutral' ? NEUTRAL_LOOK : KIT_LOOK
  const drawn = Object.keys(beside).map(name => `<${name} />`).join('')
  return {
    globalTypes: {
      ...Object.fromEntries(tools.map(tool => [tool, TOOLS[tool]])),
      scheme: { description: 'Colour scheme', toolbar: { title: 'Scheme', icon: 'mirror', items: [item('light'), item('dark')], dynamicTitle: true } },
      dir: { description: 'Direction of the text', toolbar: { title: 'Direction', icon: 'transfer', items: [item('ltr', 'LTR'), item('rtl', 'RTL')], dynamicTitle: true } },
      locale: { description: 'Words the components say', toolbar: { title: 'Language', icon: 'globe', items: languages.map(code => item(code, LANGUAGES[code])), dynamicTitle: true } },
    },
    initialGlobals: { ...start, scheme: storedScheme(), dir: 'ltr', locale: storedLanguage() },
    argTypesEnhancers: [quietControls],
    loaders: before ? [({ globals, parameters }) => before(lookOf(globals), parameters)] : [],
    decorators: [
      (story, context) => {
        const { globals } = context
        show(lookOf(globals))
        for (const speaker of speakers) {
          void speaker.i18n.setLocale(globals.locale as string)
        }
        const { documentElement: page } = document
        page.dataset.theme = globals.scheme as string
        page.lang = globals.locale as string
        page.dir = globals.dir as string

        const classes = ['sb-momo', context.parameters.bleed ? 'sb-momo--bleed' : '', context.viewMode === 'docs' ? 'sb-momo--docs' : ''].filter(Boolean).join(' ')
        return {
          components: { story, ...beside },
          template: `<div class="${classes}" dir="${page.dir}"><story />${drawn}</div>`,
        }
      },
    ],
    parameters: {
      layout: 'fullscreen',
      controls: { expanded: true, sort: 'none' },
      a11y: { test: 'error' },
      docs: { container: MomoDocsContainer, page: MomoDocsPage, toc: { headingSelector: 'h2, h3', title: 'On this page' }, canvas: { sourceState: 'hidden', withToolbar: false } },
    },
  }
}
