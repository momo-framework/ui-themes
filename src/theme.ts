import { primaryColor, surfaceTint } from './colors.ts'
import type { PrimaryInput, SurfaceInput } from './colors.ts'
import { neutral, palette } from './palette.ts'
import { DENSITY } from './recipe.ts'
import { definePreset } from './tokens.ts'
import type { Density, Preset, Tone } from './types.ts'

export interface ThemeOptions {
  primary?: PrimaryInput | 'noir'
  surface?: SurfaceInput | { light: SurfaceInput, dark: SurfaceInput }
  density?: Density
  ripple?: boolean
  inputVariant?: 'outlined' | 'filled'
}

export function createTheme(preset: Preset, options: ThemeOptions = {}): Preset {
  const { primary, surface, density, ripple, inputVariant } = options
  let theme = preset

  if (surface !== undefined) {
    const both = typeof surface === 'object' && 'light' in surface
    const lightTint = surfaceTint(both ? surface.light : surface)
    theme = { ...theme, options: { ...theme.options, surface }, primitive: { ...theme.primitive, palette: { ...theme.primitive.palette, neutral: neutral(lightTint.hue, lightTint.chroma) } } }
    if (both) {
      const darkTint = surfaceTint(surface.dark)
      const dark = theme.semantic.colorScheme.dark
      theme = { ...theme, semantic: { ...theme.semantic, colorScheme: { ...theme.semantic.colorScheme, dark: { ...dark, neutral: { ...dark.neutral, ...neutral(darkTint.hue, darkTint.chroma) } } } } }
    }
  }
  if (primary === 'noir') {
    const tint = theme.primitive.palette.neutral as Record<string, string>
    theme = definePreset({ ...theme, options: { ...theme.options, primary } }, {
      primitive: { palette: { primary: palette(`oklch(0.5 ${Number.parseFloat(tint[500]?.split(' ')[1] ?? '0') || 0} 0)`) } },
      semantic: { colorScheme: { light: { primary: noir('light', theme), focus: { ring: '{neutral.600}' } }, dark: { primary: noir('dark', theme), focus: { ring: '{neutral.300}' } } } },
    })
  }
  else if (primary !== undefined) {
    theme = { ...theme, options: { ...theme.options, primary }, primitive: { ...theme.primitive, palette: { ...theme.primitive.palette, primary: palette(primaryColor(primary)) } } }
  }
  if (density !== undefined) {
    const scale = DENSITY[density]
    theme = definePreset(theme, { options: { density }, semantic: { control: scale.control, row: scale.row, font: { size: scale.size } } })
  }

  if (ripple !== undefined) {
    theme = definePreset(theme, { options: { ripple }, semantic: { ripple: ripple ? 'on' : 'off' } })
  }
  if (inputVariant !== undefined && inputVariant !== (theme.options.inputVariant ?? 'outlined')) {
    const outlined = theme.options.outlined ?? theme.components.input ?? {}
    theme = inputVariant === 'filled'
      ? definePreset(theme, { options: { inputVariant, outlined }, components: { input: FILLED } })
      : { ...theme, options: { ...theme.options, inputVariant, outlined: undefined }, components: { ...theme.components, input: { ...outlined } } }
  }

  return theme
}

const FILLED = {
  background: '{surface.sunken}',
  borderColor: 'transparent',
  borderBottomColor: '{border.strong}',
  borderColorHover: 'transparent',
  radius: '{radius.control} {radius.control} 0 0',
  focusShadow: 'inset 0 -2px 0 var(--_ring)',
}

const NOIR: { light: Tone, dark: Tone } = {
  light: { solid: '{neutral.950}', solidHover: '{neutral.800}', contrast: '{neutral.0}', subtle: '{neutral.100}', subtleHover: '{neutral.150}', text: '{neutral.950}', border: '{neutral.300}' },
  dark: { solid: '{neutral.50}', solidHover: '{neutral.200}', contrast: '{neutral.1000}', subtle: '{neutral.900}', subtleHover: '{neutral.850}', text: '{neutral.50}', border: '{neutral.700}' },
}

function noir(scheme: 'light' | 'dark', theme: Preset): Tone {
  const own = theme.semantic.colorScheme[scheme].primary
  const tone = NOIR[scheme]
  return own.solidHover === own.solid ? { ...tone, solidHover: tone.solid } : tone
}
