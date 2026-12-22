import { describe, expect, it } from 'vitest'
import { contrast, parse } from '../src/color.ts'
import { colors, surfaces } from '../src/colors.ts'
import { createPreset } from '../src/recipe.ts'
import { createTheme } from '../src/theme.ts'
import { presets } from '../src/presets/index.ts'
import { resolve } from '../src/tokens.ts'

const PAIRS: [string, string, number][] = [
  ['text-default', 'surface-canvas', 7],
  ['text-default', 'surface-base', 7],
  ['text-muted', 'surface-canvas', 4.5],
  ['text-muted', 'surface-raised', 4.5],
  ['text-subtle', 'surface-base', 4.5],
  ['text-subtle', 'surface-sunken', 4.5],
  ['text-default', 'surface-overlay', 7],
  ['text-default', 'surface-modal', 7],
  ['text-inverse', 'surface-inverse', 7],
  ['border-strong', 'surface-base', 3],
  ['focus-ring', 'surface-canvas', 3],
  ['focus-ring', 'surface-base', 3],
  ['focus-ring', 'surface-raised', 3],
  ['focus-ring', 'surface-overlay', 3],
  ['focus-ring', 'surface-modal', 3],
  ['negative-text', 'surface-modal', 4.5],
  ['negative-solid', 'surface-base', 3],
  ['negative-solid', 'surface-modal', 3],
  ...['primary', 'neutral', 'positive', 'negative', 'warning', 'info'].flatMap((tone): [string, string, number][] => [
    [`${tone}-contrast`, `${tone}-solid`, 4.5],
    [`${tone}-contrast`, `${tone}-solid-hover`, 4.5],
    [`${tone}-text`, `${tone}-subtle`, 4.5],
    [`${tone}-text`, 'surface-base', 4.5],
    [`${tone}-text`, 'surface-canvas', 4.5],
  ]),
]

const SOLID = /^oklch\([^/]+\)$/

function get(values: Map<string, string>, name: string): string {
  const value = values.get(`--m-${name}`)
  if (value === undefined) {
    throw new Error(`--m-${name} is not defined`)
  }
  return value
}

function failures(preset: Parameters<typeof resolve>[0], scheme: 'light' | 'dark'): string[] {
  const values = resolve(preset, scheme)
  return PAIRS.flatMap(([fg, bg, min]) => {
    const ratio = contrast(get(values, fg), get(values, bg))
    return ratio >= min ? [] : [`${fg} on ${bg}: ${ratio.toFixed(2)} < ${min}`]
  })
}

describe.each(Object.values(presets))('$name', (preset) => {
  it.each(['light', 'dark'] as const)('keeps contrast in the %s scheme', (scheme) => {
    expect(failures(preset, scheme)).toEqual([])
  })

  it('keeps contrast with every primary and every surface of the kit', () => {
    const themes = [
      ...Object.keys(colors).map(primary => createTheme(preset, { primary })),
      ...Object.keys(surfaces).map(surface => createTheme(preset, { surface: surface as keyof typeof surfaces })),
      ...['#c2185b', '#ffeb3b', '#00e5ff', '#101010', 'oklch(0.9 0.3 130)'].map(primary => createTheme(preset, { primary })),
      ...[{ hue: 330, chroma: 0.03 }, { hue: 90, chroma: 0.03 }].map(surface => createTheme(preset, { surface })),
    ]
    const found = themes.flatMap(theme => (['light', 'dark'] as const).flatMap(scheme => failures(theme, scheme).map(f => `${theme.options.primary}/${JSON.stringify(theme.options.surface)} ${scheme}: ${f}`)))

    expect(found).toEqual([])
  })

  it('has surfaces that step in lightness in both schemes', () => {
    for (const scheme of ['light', 'dark'] as const) {
      const v = resolve(preset, scheme)
      const l = (name: string) => parse(get(v, `surface-${name}`)).l
      const order = scheme === 'light' ? l('sunken') < l('canvas') && l('canvas') < l('base') : l('sunken') < l('canvas') && l('canvas') < l('base') && l('base') < l('raised')

      expect(order, scheme).toBe(true)
    }
  })

  it('keeps a dialog and a side panel close to the page they cover', () => {
    const dark = resolve(preset, 'dark')
    const light = resolve(preset, 'light')
    const lightness = (values: Map<string, string>, name: string) => parse(get(values, name)).l

    expect(lightness(dark, 'surface-modal') - lightness(dark, 'surface-base')).toBeLessThanOrEqual(0.03)
    expect(lightness(dark, 'surface-modal')).toBeLessThanOrEqual(lightness(dark, 'surface-overlay'))
    expect(lightness(light, 'surface-modal')).toBeGreaterThanOrEqual(lightness(light, 'surface-base'))
    expect(get(dark, 'dialog-background')).toBe(get(dark, 'surface-modal'))
  })

  it('writes every colour as an opaque oklch()', () => {
    for (const [name, value] of resolve(preset, 'light')) {
      if (/-(?:50|[1-9]\d{2}|0|25|1000)$/.test(name)) {
        expect(value, name).toMatch(SOLID)
      }
    }
  })
})

describe('createPreset', () => {
  it('builds a full preset that passes the same checks from a few decisions', () => {
    const clinic = createPreset({
      name: 'clinic',
      primary: '#c2185b',
      surface: 'neutral',
      font: { sans: 'system-ui', mono: 'monospace' },
      density: 'comfortable',
      radius: { sm: '2px', control: '4px', surface: '6px' },
    })
    const values = resolve(clinic, 'light')

    expect(contrast(get(values, 'primary-contrast'), get(values, 'primary-solid'))).toBeGreaterThanOrEqual(4.5)
    expect(values.get('--m-control-height-md')).toBe('2.25rem')
  })
})

describe('createTheme', () => {
  it('swaps colours and density and keeps the shape of the preset', () => {
    const theme = createTheme(presets.material, { primary: 'teal', surface: 'stone', density: 'compact' })
    const light = resolve(theme, 'light')

    expect(theme.options).toMatchObject({ primary: 'teal', surface: 'stone', density: 'compact' })
    expect(light.get('--m-control-height-md')).toBe('2rem')
    expect(light.get('--m-button-radius')).toBe('9999px')
    expect(parse(get(light, 'primary-600')).h).toBeCloseTo(parse(colors.teal).h, 0)
    expect(presets.material.options.primary).toBe('blue')
  })

  it('refuses a surface it does not know', () => {
    expect(() => createTheme(presets.material, { surface: 'mud' as never })).toThrow('"mud" is not a surface')
  })
})

describe('presets', () => {
  it('differ in shape, not only in colour', () => {
    const shape = (name: keyof typeof presets) => {
      const v = resolve(presets[name], 'light')
      return ['button-radius', 'input-focus-shadow', 'nav-active-background', 'overlay-item-radius', 'ripple', 'panel-shadow'].map(t => v.get(`--m-${t}`)).join('|')
    }

    expect(new Set(Object.keys(presets).map(name => shape(name as keyof typeof presets))).size).toBe(Object.keys(presets).length)
  })
})

describe('createTheme switches', () => {
  it('turns the ripple on and off on any preset', () => {
    expect(resolve(createTheme(presets.aura, { ripple: true }), 'light').get('--m-ripple')).toBe('on')
    expect(resolve(createTheme(presets.material, { ripple: false }), 'light').get('--m-ripple')).toBe('off')
  })

  it('fills the fields and gives back the outline of the preset', () => {
    const filled = createTheme(presets.lara, { inputVariant: 'filled' })
    const back = createTheme(filled, { inputVariant: 'outlined' })

    expect(resolve(filled, 'light').get('--m-input-border-color')).toBe('transparent')
    expect(back.components.input).toEqual(presets.lara.components.input)
  })
})

describe('like PrimeVue, and past it', () => {
  it('keeps contrast in noir and with a surface per scheme in every preset', () => {
    const found = Object.values(presets).flatMap((preset) => {
      const themes = [createTheme(preset, { primary: 'noir' }), createTheme(preset, { surface: { light: 'stone', dark: 'zinc' } }), createTheme(preset, { primary: 'noir', surface: 'slate' })]
      return themes.flatMap(theme => (['light', 'dark'] as const).flatMap(scheme => failures(theme, scheme).map(f => `${preset.name} ${scheme}: ${f}`)))
    })

    expect(found).toEqual([])
  })

  it('gives the roles of the preset back when noir gives way to a colour', () => {
    for (const preset of Object.values(presets)) {
      const back = createTheme(createTheme(createTheme(preset, { primary: 'noir' }), { primary: 'noir' }), { primary: 'blue' })
      for (const scheme of ['light', 'dark'] as const) {
        expect(resolve(back, scheme), `${preset.name} ${scheme}`).toEqual(resolve(createTheme(preset, { primary: 'blue' }), scheme))
      }
    }
  })

  it('takes one grey for both schemes after a pair of greys', () => {
    for (const preset of Object.values(presets)) {
      const back = createTheme(createTheme(preset, { surface: { light: 'stone', dark: 'slate' } }), { surface: 'zinc' })
      for (const scheme of ['light', 'dark'] as const) {
        expect(resolve(back, scheme), `${preset.name} ${scheme}`).toEqual(resolve(createTheme(preset, { surface: 'zinc' }), scheme))
      }
    }
  })

  it('takes a different grey in the dark scheme', () => {
    const theme = createTheme(presets.aura, { surface: { light: 'stone', dark: 'slate' } })

    expect(parse(get(resolve(theme, 'light'), 'surface-base')).h).not.toBeCloseTo(parse(get(resolve(theme, 'dark'), 'surface-base')).h, 0)
  })
})
