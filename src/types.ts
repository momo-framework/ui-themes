export type TokenValue = string | number

export interface TokenTree {
  [key: string]: TokenValue | TokenTree | undefined
}

export interface Tone extends TokenTree {
  solid: string
  solidHover: string
  contrast: string
  subtle: string
  subtleHover: string
  text: string
  border: string
}

export interface Scheme extends TokenTree {
  surface: {
    canvas: string
    base: string
    raised: string
    sunken: string
    overlay: string
    modal: string
    hover: string
    active: string
    inverse: string
  }
  border: {
    subtle: string
    default: string
    strong: string
  }
  text: {
    default: string
    muted: string
    subtle: string
    disabled: string
    inverse: string
  }
  primary: Tone
  neutral: Tone
  positive: Tone
  negative: Tone
  warning: Tone
  info: Tone
  focus: {
    ring: string
  }
  backdrop: string
  shadow: {
    raised: string
    overlay: string
    floating: string
  }
}

export interface Semantic extends TokenTree {
  font: {
    sans: string
    mono: string
    size: { xs: string, sm: string, md: string, lg: string, xl: string, xxl: string, xxxl: string }
    weight: { regular: number, medium: number, strong: number }
    leading: { tight: number, normal: number }
  }
  radius: {
    sm: string
    control: string
    surface: string
    full: string
  }
  control: {
    height: { sm: string, md: string, lg: string }
    paddingX: { sm: string, md: string, lg: string }
    gap: string
    fontSize: { sm: string, md: string, lg: string }
    iconSize: { sm: string, md: string, lg: string }
  }
  row: {
    height: { compact: string, normal: string, relaxed: string }
    paddingX: string
  }
  space: { xxs: string, xs: string, sm: string, md: string, lg: string, xl: string, xxl: string }
  border: { width: string }
  focus: { width: string, offset: string, style: string }
  state: { hover: string, pressed: string }
  ripple: 'on' | 'off'
  motion: { fast: string, normal: string, slow: string, easing: string, enter: string, exit: string }
  layer: { dropdown: number, sticky: number, overlay: number, modal: number, toast: number, tooltip: number }
}

export interface ComponentTokens extends TokenTree {
  colorScheme?: { light?: TokenTree, dark?: TokenTree }
  css?: string
}

export type Density = 'compact' | 'comfortable' | 'spacious'

export interface ColoredRoles {
  primary: Tone
  focus: Scheme['focus']
}

export interface PresetOptions {
  primary: string
  surface: string | { hue: number, chroma: number } | { light: string | { hue: number, chroma: number }, dark: string | { hue: number, chroma: number } }
  density: Density
  fonts: string[]
  ripple?: boolean
  inputVariant?: 'outlined' | 'filled'
  outlined?: ComponentTokens
  colored?: { light: ColoredRoles, dark: ColoredRoles } | undefined
  greys?: Partial<Tone> | undefined
}

export interface Preset {
  name: string
  options: PresetOptions
  primitive: TokenTree & { palette: Record<string, Record<string | number, string>> }
  semantic: Semantic & { colorScheme: { light: Scheme, dark: Scheme } }
  components: Record<string, ComponentTokens>
  extend?: TokenTree
  css?: string
}

export type DeepPartial<T> = T extends string | number ? T : { [K in keyof T]?: DeepPartial<T[K]> }

export type PresetOverrides = DeepPartial<Omit<Preset, 'components' | 'options'>> & {
  options?: Partial<PresetOptions>
  components?: Record<string, ComponentTokens>
}
