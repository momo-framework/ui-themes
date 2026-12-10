import { primaryColor, surfaceTint } from './colors.ts'
import type { PrimaryInput, SurfaceInput } from './colors.ts'
import { neutral as neutralScale, palette } from './palette.ts'
import type { NeutralScale, Scale } from './palette.ts'
import type { ComponentTokens, Density, Preset, Scheme, Semantic, Tone } from './types.ts'

export interface Recipe {
  name: string
  primary: PrimaryInput
  accent?: PrimaryInput
  surface: SurfaceInput
  status?: Partial<Record<'positive' | 'negative' | 'warning' | 'info', string>>
  font: { sans: string, mono: string }
  fonts?: string[]
  density: Density
  radius: { sm: string, control: string, surface: string }
  focus?: { width: string, offset: string, style?: string }
  motion?: Partial<Semantic['motion']>
  state?: 'shade' | 'layer'
  ripple?: boolean
  elevation?: { light?: Partial<Scheme['shadow']>, dark?: Partial<Scheme['shadow']> }
  components?: Record<string, ComponentTokens>
}

const STATUS = {
  positive: 'oklch(0.6 0.15 150)',
  negative: 'oklch(0.6 0.2 27)',
  warning: 'oklch(0.7 0.16 70)',
  info: 'oklch(0.6 0.13 235)',
}

export const DENSITY: Record<Density, Pick<Semantic, 'control' | 'row'> & { size: Semantic['font']['size'] }> = {
  compact: {
    control: {
      height: { sm: '1.75rem', md: '2rem', lg: '2.5rem' },
      paddingX: { sm: '0.5rem', md: '0.75rem', lg: '1rem' },
      gap: '0.375rem',
      fontSize: { sm: '{font.size.xs}', md: '{font.size.sm}', lg: '{font.size.md}' },
      iconSize: { sm: '0.875rem', md: '1rem', lg: '1.125rem' },
    },
    row: { height: { compact: '2rem', normal: '2.5rem', relaxed: '3rem' }, paddingX: '0.75rem' },
    size: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem', lg: '1rem', xl: '1.25rem', xxl: '1.5rem', xxxl: '1.875rem' },
  },
  comfortable: {
    control: {
      height: { sm: '2rem', md: '2.25rem', lg: '2.75rem' },
      paddingX: { sm: '0.625rem', md: '0.875rem', lg: '1.125rem' },
      gap: '0.5rem',
      fontSize: { sm: '{font.size.sm}', md: '{font.size.md}', lg: '{font.size.lg}' },
      iconSize: { sm: '1rem', md: '1.125rem', lg: '1.25rem' },
    },
    row: { height: { compact: '2.25rem', normal: '2.75rem', relaxed: '3.25rem' }, paddingX: '1rem' },
    size: { xs: '0.75rem', sm: '0.8125rem', md: '0.875rem', lg: '1rem', xl: '1.25rem', xxl: '1.5rem', xxxl: '2rem' },
  },
  spacious: {
    control: {
      height: { sm: '2.25rem', md: '2.5rem', lg: '3rem' },
      paddingX: { sm: '0.75rem', md: '1rem', lg: '1.25rem' },
      gap: '0.5rem',
      fontSize: { sm: '{font.size.sm}', md: '{font.size.md}', lg: '{font.size.lg}' },
      iconSize: { sm: '1rem', md: '1.25rem', lg: '1.375rem' },
    },
    row: { height: { compact: '2.5rem', normal: '3rem', relaxed: '3.5rem' }, paddingX: '1rem' },
    size: { xs: '0.8125rem', sm: '0.875rem', md: '1rem', lg: '1.125rem', xl: '1.375rem', xxl: '1.75rem', xxxl: '2.25rem' },
  },
}

export const COMPONENTS: Record<string, ComponentTokens> = {
  button: {
    radius: '{radius.control}',
    fontWeight: '{font.weight.medium}',
    letterSpacing: 'normal',
    textTransform: 'none',
    borderWidth: '{border.width}',
    shadow: 'none',
    shadowHover: 'none',
    hoverLayer: 'transparent',
    activeLayer: 'transparent',
    ghostHover: '{surface.hover}',
    outlineBorder: '{border.default}',
    outlineBorderHover: '{border.strong}',
    pressedOffset: '1px',
  },
  input: {
    radius: '{radius.control}',
    background: '{surface.base}',
    backgroundDisabled: '{surface.sunken}',
    borderWidth: '{border.width}',
    borderColor: '{border.strong}',
    borderBottomColor: '{border.strong}',
    borderColorHover: '{text.subtle}',
    borderColorFocus: '{primary.solid}',
    focusShadow: '0 0 0 1px var(--_ring)',
    placeholder: '{text.subtle}',
  },
  checkbox: {
    size: '1rem',
    radius: '{radius.sm}',
    borderWidth: '{border.width}',
    borderColor: '{border.strong}',
    hoverShadow: 'none',
  },
  switch: {
    width: '2rem',
    height: '1.125rem',
    thumb: '0.875rem',
    thumbChecked: '{switch.thumb}',
    track: '{border.default}',
    trackChecked: '{primary.solid}',
    trackBorderWidth: '0px',
    trackBorderColor: 'transparent',
    thumbColor: '{surface.base}',
    thumbColorChecked: '{surface.base}',
    thumbShadow: '{shadow.raised}',
  },
  badge: {
    height: '1.25rem',
    paddingX: '0.375rem',
    radius: '{radius.sm}',
    fontSize: '{font.size.xs}',
    fontWeight: '{font.weight.medium}',
  },
  avatar: {
    radius: '{radius.full}',
    size: { sm: '1.5rem', md: '2rem', lg: '2.5rem', xl: '3.5rem' },
    background: '{neutral.subtle}',
    color: '{neutral.text}',
  },
  panel: {
    radius: '{radius.surface}',
    background: '{surface.base}',
    borderColor: '{border.subtle}',
    padding: '{space.lg}',
    shadow: 'none',
  },
  overlay: {
    radius: '{radius.surface}',
    background: '{surface.overlay}',
    borderColor: '{border.subtle}',
    shadow: '{shadow.overlay}',
    paddingX: '{space.xs}',
    paddingY: '{space.xs}',
    itemRadius: '{radius.sm}',
    itemPaddingX: '{space.sm}',
  },
  dialog: {
    background: '{surface.modal}',
    width: { sm: '25rem', md: '35rem', lg: '50rem', xl: '72rem' },
    padding: '{space.lg}',
    radius: '{radius.surface}',
    shadow: '{shadow.floating}',
  },
  tooltip: {
    background: '{surface.inverse}',
    color: '{text.inverse}',
    radius: '{radius.sm}',
    fontSize: '{font.size.xs}',
    paddingX: '0.5rem',
    paddingY: '0.25rem',
    maxWidth: '20rem',
  },
  tabs: {
    height: '{control.height.lg}',
    gap: '{space.md}',
    paddingX: '{space.xxs}',
    color: '{text.muted}',
    colorSelected: '{text.default}',
    indicator: '2px',
    indicatorRadius: '2px 2px 0 0',
  },
  table: {
    radius: '{radius.surface}',
    frameBorderColor: '{border.subtle}',
    shadow: 'none',
    headerBackground: '{surface.raised}',
    headerColor: '{text.muted}',
    headerFontWeight: '{font.weight.medium}',
    headerFontSize: '{font.size.xs}',
    rowHover: '{surface.hover}',
    rowSelected: 'color-mix(in oklch, {primary.solid} 8%, transparent)',
    rowStripe: 'transparent',
    borderColor: '{border.subtle}',
    cellPaddingX: '{row.paddingX}',
  },
  nav: {
    radius: '{radius.control}',
    height: '{control.height.md}',
    hoverBackground: '{surface.hover}',
    activeBackground: '{primary.subtle}',
    activeColor: '{primary.text}',
    indicator: '0px',
  },
  toast: {
    width: '22.5rem',
    gap: '{space.sm}',
  },
  alert: {
    padding: '{space.md}',
    radius: '{radius.surface}',
  },
}

const LAYERED: Record<string, ComponentTokens> = {
  button: {
    hoverLayer: 'color-mix(in oklab, currentColor {state.hover}, transparent)',
    activeLayer: 'color-mix(in oklab, currentColor {state.pressed}, transparent)',
    ghostHover: 'transparent',
    pressedOffset: '0px',
  },
}

export function createPreset(recipe: Recipe): Preset {
  const status = { ...STATUS, ...recipe.status }
  const scales = {
    primary: palette(primaryColor(recipe.primary)),
    positive: palette(status.positive),
    negative: palette(status.negative),
    warning: palette(status.warning),
    info: palette(status.info),
  }
  const accent: Record<string, Scale> = recipe.accent === undefined ? {} : { accent: palette(primaryColor(recipe.accent)) }
  const ring = recipe.accent === undefined ? 'primary' : 'accent'
  const tint = surfaceTint(recipe.surface)
  const density = DENSITY[recipe.density]
  const state = recipe.state ?? 'shade'

  const semantic: Omit<Semantic, 'colorScheme'> = {
    font: {
      sans: recipe.font.sans,
      mono: recipe.font.mono,
      size: density.size,
      weight: { regular: 400, medium: 500, strong: 650 },
      leading: { tight: 1.25, normal: 1.5 },
    },
    radius: { ...recipe.radius, full: '9999px' },
    control: density.control,
    row: density.row,
    space: { xxs: '0.125rem', xs: '0.25rem', sm: '0.5rem', md: '0.75rem', lg: '1rem', xl: '1.5rem', xxl: '2rem' },
    border: { width: '1px' },
    focus: { width: '2px', offset: '2px', style: 'solid', ...recipe.focus },
    state: { hover: '8%', pressed: '12%' },
    ripple: recipe.ripple ? 'on' : 'off',
    motion: {
      fast: '120ms',
      normal: '180ms',
      slow: '260ms',
      easing: 'cubic-bezier(0.2, 0, 0, 1)',
      enter: 'cubic-bezier(0, 0, 0, 1)',
      exit: 'cubic-bezier(0.3, 0, 1, 1)',
      ...recipe.motion,
    },
    layer: { dropdown: 1000, sticky: 1100, overlay: 1200, modal: 1300, toast: 1400, tooltip: 1500 },
  }

  const layers = state === 'layer' ? LAYERED : {}
  const names = new Set([...Object.keys(COMPONENTS), ...Object.keys(recipe.components ?? {})])
  const components: Record<string, ComponentTokens> = Object.fromEntries(
    [...names].map(name => [name, { ...COMPONENTS[name], ...layers[name], ...recipe.components?.[name] } as ComponentTokens]),
  )

  const tones = Object.keys(scales)
  return {
    name: recipe.name,
    options: {
      primary: typeof recipe.primary === 'string' ? recipe.primary : String(recipe.primary),
      surface: recipe.surface,
      density: recipe.density,
      fonts: recipe.fonts ?? [],
      ripple: recipe.ripple ?? false,
      inputVariant: 'outlined',
    },
    primitive: { palette: { neutral: neutralScale(tint.hue, tint.chroma), ...scales, ...accent } },
    semantic: {
      ...semantic,
      colorScheme: {
        light: withShadow(light(tones, state, ring), recipe.elevation?.light),
        dark: withShadow(dark(tones, state, ring), recipe.elevation?.dark),
      },
    } as Preset['semantic'],
    components,
  }
}

function withShadow(scheme: Scheme, shadow?: Partial<Scheme['shadow']>): Scheme {
  return shadow ? { ...scheme, shadow: { ...scheme.shadow, ...shadow } } : scheme
}

type ToneName = 'primary' | 'positive' | 'negative' | 'warning' | 'info'

function light(tones: string[], state: 'shade' | 'layer', ring: string): Scheme {
  const tone = (name: string): Tone => ({
    solid: `{${name}.600}`,
    solidHover: state === 'layer' ? `{${name}.600}` : `{${name}.700}`,
    contrast: '{neutral.0}',
    subtle: `{${name}.50}`,
    subtleHover: `{${name}.100}`,
    text: `{${name}.700}`,
    border: `{${name}.300}`,
  })

  return {
    surface: {
      canvas: '{neutral.50}',
      base: '{neutral.0}',
      raised: '{neutral.25}',
      sunken: '{neutral.100}',
      overlay: '{neutral.0}',
      modal: '{neutral.0}',
      hover: '{neutral.50}',
      active: '{neutral.100}',
      inverse: '{neutral.900}',
    },
    border: { subtle: '{neutral.150}', default: '{neutral.200}', strong: '{neutral.500}' },
    text: {
      default: '{neutral.950}',
      muted: '{neutral.700}',
      subtle: '{neutral.600}',
      disabled: '{neutral.400}',
      inverse: '{neutral.0}',
    },
    ...(Object.fromEntries(tones.map(name => [name, tone(name)])) as Record<ToneName, Tone>),
    neutral: {
      solid: '{neutral.900}',
      solidHover: state === 'layer' ? '{neutral.900}' : '{neutral.800}',
      contrast: '{neutral.0}',
      subtle: '{neutral.100}',
      subtleHover: '{neutral.150}',
      text: '{neutral.800}',
      border: '{neutral.300}',
    },
    focus: { ring: `{${ring}.500}` },
    backdrop: 'oklch(0.2 0 0 / 0.4)',
    shadow: {
      raised: '0 1px 2px oklch(0 0 0 / 0.06)',
      overlay: '0 12px 32px -8px oklch(0 0 0 / 0.18), 0 2px 6px oklch(0 0 0 / 0.08)',
      floating: '0 24px 48px -12px oklch(0 0 0 / 0.25), 0 4px 12px oklch(0 0 0 / 0.08)',
    },
  }
}

function dark(tones: string[], state: 'shade' | 'layer', ring: string): Scheme {
  const tone = (name: string): Tone => ({
    solid: `{${name}.400}`,
    solidHover: state === 'layer' ? `{${name}.400}` : `{${name}.300}`,
    contrast: '{neutral.1000}',
    subtle: `{${name}.950}`,
    subtleHover: `{${name}.900}`,
    text: `{${name}.300}`,
    border: `{${name}.700}`,
  })

  return {
    surface: {
      canvas: '{neutral.975}',
      base: '{neutral.950}',
      raised: '{neutral.925}',
      sunken: '{neutral.1000}',
      overlay: '{neutral.900}',
      modal: '{neutral.925}',
      hover: '{neutral.925}',
      active: '{neutral.900}',
      inverse: '{neutral.50}',
    },
    border: { subtle: '{neutral.850}', default: '{neutral.800}', strong: '{neutral.500}' },
    text: {
      default: '{neutral.50}',
      muted: '{neutral.300}',
      subtle: '{neutral.400}',
      disabled: '{neutral.600}',
      inverse: '{neutral.950}',
    },
    ...(Object.fromEntries(tones.map(name => [name, tone(name)])) as Record<ToneName, Tone>),
    neutral: {
      solid: '{neutral.100}',
      solidHover: state === 'layer' ? '{neutral.100}' : '{neutral.200}',
      contrast: '{neutral.1000}',
      subtle: '{neutral.900}',
      subtleHover: '{neutral.850}',
      text: '{neutral.200}',
      border: '{neutral.700}',
    },
    focus: { ring: `{${ring}.400}` },
    backdrop: 'oklch(0 0 0 / 0.5)',
    shadow: {
      raised: '0 1px 2px oklch(0 0 0 / 0.4)',
      overlay: '0 16px 40px -8px oklch(0 0 0 / 0.6), 0 0 0 1px oklch(1 0 0 / 0.04)',
      floating: '0 24px 56px -12px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(1 0 0 / 0.05)',
    },
  }
}

export type { NeutralScale, Scale }
