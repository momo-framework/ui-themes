import { primaryColor, surfaceTint } from './colors.ts'
import type { PrimaryInput, SurfaceInput } from './colors.ts'
import { neutral, palette } from './palette.ts'
import { DENSITY } from './recipe.ts'
import { definePreset } from './tokens.ts'
import type { ColoredRoles, Density, Preset, Scheme, Tone } from './types.ts'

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
    theme = withSurface(theme, surface)
  }
  if (primary !== undefined) {
    theme = withPrimary(theme, primary)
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

function withSurface(theme: Preset, surface: NonNullable<ThemeOptions['surface']>): Preset {
  const both = typeof surface === 'object' && 'light' in surface
  const lightTint = surfaceTint(both ? surface.light : surface)
  const darkTint = both ? surfaceTint(surface.dark) : undefined
  const { dark } = theme.semantic.colorScheme
  const greys = theme.options.greys ?? dark.neutral
  return {
    ...theme,
    options: { ...theme.options, surface, greys: darkTint ? greys : undefined },
    primitive: { ...theme.primitive, palette: { ...theme.primitive.palette, neutral: neutral(lightTint.hue, lightTint.chroma) } },
    semantic: { ...theme.semantic, colorScheme: { ...theme.semantic.colorScheme, dark: { ...dark, neutral: (darkTint ? { ...greys, ...neutral(darkTint.hue, darkTint.chroma) } : greys) as Tone } } },
  }
}

function withPrimary(theme: Preset, primary: NonNullable<ThemeOptions['primary']>): Preset {
  const { colorScheme } = theme.semantic
  const colored = theme.options.colored ?? { light: roles(colorScheme.light), dark: roles(colorScheme.dark) }
  const noir = primary === 'noir'
  const grey = Number.parseFloat((theme.primitive.palette.neutral as Record<string, string>)[500]?.split(' ')[1] ?? '0') || 0
  const paint = (scheme: 'light' | 'dark') => ({ ...colorScheme[scheme], ...(noir ? noirRoles(scheme, colored[scheme].primary) : colored[scheme]) })
  return {
    ...theme,
    options: { ...theme.options, primary, colored: noir ? colored : undefined },
    primitive: { ...theme.primitive, palette: { ...theme.primitive.palette, primary: palette(noir ? `oklch(0.5 ${grey} 0)` : primaryColor(primary)) } },
    semantic: noir || theme.options.colored ? { ...theme.semantic, colorScheme: { light: paint('light'), dark: paint('dark') } } : theme.semantic,
  }
}

const roles = ({ primary, focus }: Scheme): ColoredRoles => ({ primary, focus })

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

function noirRoles(scheme: 'light' | 'dark', own: Tone): ColoredRoles {
  const tone = NOIR[scheme]
  return {
    primary: own.solidHover === own.solid ? { ...tone, solidHover: tone.solid } : tone,
    focus: { ring: scheme === 'light' ? '{neutral.600}' : '{neutral.300}' },
  }
}
