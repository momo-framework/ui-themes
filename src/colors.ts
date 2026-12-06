export const colors = {
  red: 'oklch(0.6 0.21 27)',
  orange: 'oklch(0.65 0.19 47)',
  amber: 'oklch(0.7 0.17 70)',
  yellow: 'oklch(0.75 0.16 86)',
  lime: 'oklch(0.7 0.19 131)',
  green: 'oklch(0.65 0.17 150)',
  emerald: 'oklch(0.65 0.15 163)',
  teal: 'oklch(0.65 0.12 183)',
  cyan: 'oklch(0.65 0.13 215)',
  sky: 'oklch(0.65 0.15 237)',
  blue: 'oklch(0.6 0.2 259)',
  indigo: 'oklch(0.55 0.2 277)',
  violet: 'oklch(0.55 0.22 293)',
  purple: 'oklch(0.55 0.23 304)',
  fuchsia: 'oklch(0.6 0.25 322)',
  pink: 'oklch(0.6 0.2 354)',
  rose: 'oklch(0.6 0.22 16)',
} as const

export type ColorName = keyof typeof colors

export interface SurfaceTint {
  hue: number
  chroma: number
}

export const surfaces = {
  slate: { hue: 257, chroma: 0.02 },
  gray: { hue: 264, chroma: 0.012 },
  zinc: { hue: 286, chroma: 0.007 },
  neutral: { hue: 0, chroma: 0 },
  stone: { hue: 56, chroma: 0.009 },
  sage: { hue: 150, chroma: 0.01 },
} as const satisfies Record<string, SurfaceTint>

export type SurfaceName = keyof typeof surfaces

export type PrimaryInput = ColorName | (string & {})

export type SurfaceInput = SurfaceName | SurfaceTint

export function primaryColor(input: PrimaryInput): string {
  return Object.hasOwn(colors, input) ? colors[input as ColorName] : input
}

export function surfaceTint(input: SurfaceInput): SurfaceTint {
  if (typeof input !== 'string') {
    return input
  }
  const tint = Object.hasOwn(surfaces, input) ? (surfaces as Record<string, SurfaceTint>)[input] : undefined
  if (!tint) {
    throw new RangeError(`"${input}" is not a surface of momo-themes (${Object.keys(surfaces).join(', ')})`)
  }
  return tint
}
