import { format, parse, toGamut } from './color.ts'

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

export type Step = (typeof STEPS)[number]

export type Scale = Record<Step, string>

export const NEUTRAL_STEPS = [0, 25, 50, 100, 150, 200, 300, 400, 500, 600, 700, 800, 850, 900, 925, 950, 975, 1000] as const

export type NeutralStep = (typeof NEUTRAL_STEPS)[number]

export type NeutralScale = Record<NeutralStep, string>

const LIGHTNESS: Record<Step, number> = {
  50: 0.975,
  100: 0.945,
  200: 0.89,
  300: 0.81,
  400: 0.71,
  500: 0.62,
  600: 0.54,
  700: 0.47,
  800: 0.39,
  900: 0.32,
  950: 0.25,
}

const CHROMA: Record<Step, number> = {
  50: 0.12,
  100: 0.25,
  200: 0.45,
  300: 0.7,
  400: 0.9,
  500: 1,
  600: 0.95,
  700: 0.85,
  800: 0.72,
  900: 0.6,
  950: 0.5,
}

const NEUTRAL_LIGHTNESS: Record<NeutralStep, number> = {
  0: 1,
  25: 0.985,
  50: 0.97,
  100: 0.945,
  150: 0.92,
  200: 0.885,
  300: 0.8,
  400: 0.7,
  500: 0.58,
  600: 0.5,
  700: 0.42,
  800: 0.33,
  850: 0.285,
  900: 0.245,
  925: 0.215,
  950: 0.19,
  975: 0.165,
  1000: 0.14,
}

export function palette(color: string): Scale {
  const { c, h } = parse(color)
  return Object.fromEntries(
    STEPS.map(step => [step, format(toGamut({ l: LIGHTNESS[step], c: c * CHROMA[step], h }))]),
  ) as Scale
}

export function neutral(hue: number, chroma = 0.008): NeutralScale {
  return Object.fromEntries(
    NEUTRAL_STEPS.map((step) => {
      const l = NEUTRAL_LIGHTNESS[step]
      const fade = Math.min(1, (1 - l) / 0.15, l / 0.3)
      return [step, format(toGamut({ l, c: chroma * Math.max(0.15, fade), h: hue }))]
    }),
  ) as NeutralScale
}
