import { createTheme, presets } from '../index.ts'
import type { Preset, PresetName, ThemeOptions } from '../index.ts'
import { NEUTRAL } from './brand.ts'

export type Globals = Record<string, unknown>

export interface Look {
  preset: string
  primary: string
  surface: string
  density: string
  ripple: string
  inputVariant: string
}

export const KIT_LOOK: Look = { preset: 'material', primary: 'default', surface: 'default', density: 'default', ripple: 'default', inputVariant: 'outlined' }
export const NEUTRAL_LOOK: Look = { ...KIT_LOOK, ...NEUTRAL }

const KEYS = Object.keys(KIT_LOOK) as (keyof Look)[]

export function lookOf(globals: Globals): Look {
  return Object.fromEntries(KEYS.map(key => [key, typeof globals[key] === 'string' ? globals[key] : KIT_LOOK[key]])) as unknown as Look
}

export function themeOf(look: Look): Preset {
  const options: ThemeOptions = {}
  if (look.primary !== 'default') {
    options.primary = look.primary as NonNullable<ThemeOptions['primary']>
  }
  if (look.surface !== 'default') {
    options.surface = look.surface as NonNullable<ThemeOptions['surface']>
  }
  if (look.density !== 'default') {
    options.density = look.density as NonNullable<ThemeOptions['density']>
  }
  if (look.ripple !== 'default') {
    options.ripple = look.ripple === 'on'
  }
  if (look.inputVariant !== 'outlined') {
    options.inputVariant = look.inputVariant as NonNullable<ThemeOptions['inputVariant']>
  }
  return createTheme(presets[look.preset as PresetName] ?? presets.material, options)
}

export function createPainter(paint: (preset: Preset) => void, shown: () => string | null | undefined) {
  let last = ''
  let drawn: string | null | undefined
  return (look: Look): boolean => {
    const key = JSON.stringify(look)
    if (key === last && drawn !== undefined && shown() === drawn) {
      return false
    }
    paint(themeOf(look))
    last = key
    drawn = shown() ?? undefined
    return true
  }
}
