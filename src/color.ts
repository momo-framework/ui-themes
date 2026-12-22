export interface Oklch {
  l: number
  c: number
  h: number
  alpha?: number
}

type Rgb = [number, number, number]

type Channels = [number, number, number]
type Channel = [number, string | undefined]
type Matrix = [Channels, Channels, Channels]

const NUMBER = String.raw`([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(%|deg)?`
const ALPHA = String.raw`(?:\s*[/,]\s*([-+]?(?:\d+\.?\d*|\.\d+))(%)?)?`
const FUNCTION = new RegExp(String.raw`^(oklch|oklab|lch|lab|rgba?)\(\s*${NUMBER}\s*,?\s*${NUMBER}\s*,?\s*${NUMBER}${ALPHA}\s*\)$`, 'i')
const HEX = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i

const D50: Channels = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585]
const D50_TO_D65: Matrix = [
  [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
  [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
  [0.012314014864481998, -0.020507649298898964, 1.330365926242124],
]
const XYZ_TO_SRGB: Matrix = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
]

export function parse(color: string): Oklch {
  const value = color.trim()
  const hex = HEX.exec(value)?.[1]
  if (hex) {
    const digits = hex.length < 6 ? [...hex].map(d => d + d).join('') : hex
    const rgb = [0, 2, 4].map(i => Number.parseInt(digits.slice(i, i + 2), 16) / 255) as Rgb
    return withAlpha(fromLinear(rgb.map(toLinear) as Rgb), digits.length === 8 ? Number.parseInt(digits.slice(6), 16) / 255 : 1)
  }

  const match = FUNCTION.exec(value)
  if (!match) {
    throw new TypeError(`"${color}" is not a colour: use #rrggbb, #rrggbbaa, rgb(), lab(), lch(), oklab() or oklch()`)
  }

  const [, space = '', x = '', xUnit, y = '', yUnit, z = '', zUnit, alpha = '1', alphaUnit] = match
  return withAlpha(fromSpace(space.toLowerCase(), [Number(x), xUnit], [Number(y), yUnit], [Number(z), zUnit]), alphaUnit ? Number(alpha) / 100 : Number(alpha))
}

function withAlpha(color: Oklch, alpha: number): Oklch {
  return alpha >= 1 ? color : { ...color, alpha: Math.max(0, alpha) }
}

function fromSpace(space: string, [x, xUnit]: Channel, [y, yUnit]: Channel, [z, zUnit]: Channel): Oklch {
  switch (space) {
    case 'oklch':
      return { l: xUnit === '%' ? x / 100 : x, c: yUnit === '%' ? y * 0.004 : y, h: z }
    case 'oklab':
      return polar(xUnit === '%' ? x / 100 : x, yUnit === '%' ? y * 0.004 : y, zUnit === '%' ? z * 0.004 : z)
    case 'lab':
      return fromLinear(labToLinear([x, yUnit === '%' ? y * 1.25 : y, zUnit === '%' ? z * 1.25 : z]))
    case 'lch': {
      const chroma = yUnit === '%' ? y * 1.5 : y
      return fromLinear(labToLinear([x, chroma * Math.cos((z * Math.PI) / 180), chroma * Math.sin((z * Math.PI) / 180)]))
    }
    default:
      return fromLinear([[x, xUnit], [y, yUnit], [z, zUnit]].map(([v, unit]) => toLinear(unit === '%' ? Number(v) / 100 : Number(v) / 255)) as Rgb)
  }
}

function polar(l: number, a: number, b: number): Oklch {
  const h = (Math.atan2(b, a) * 180) / Math.PI
  return { l, c: Math.hypot(a, b), h: h < 0 ? h + 360 : h }
}

function labToLinear([l, a, b]: Channels): Rgb {
  const kappa = 24389 / 27
  const epsilon = 216 / 24389
  const fy = (l + 16) / 116
  const fx = a / 500 + fy
  const fz = fy - b / 200
  const [wx, wy, wz] = D50
  return multiply(XYZ_TO_SRGB, multiply(D50_TO_D65, [
    wx * (fx ** 3 > epsilon ? fx ** 3 : (116 * fx - 16) / kappa),
    wy * (l > kappa * epsilon ? fy ** 3 : l / kappa),
    wz * (fz ** 3 > epsilon ? fz ** 3 : (116 * fz - 16) / kappa),
  ]))
}

function multiply([first, second, third]: Matrix, [a, b, c]: Channels): Channels {
  return [first, second, third].map(([p, q, r]) => p * a + q * b + r * c) as Channels
}

export function format({ l, c, h, alpha = 1 }: Oklch): string {
  return `oklch(${round(l, 4)} ${round(c, 4)} ${round(c < 0.0005 ? 0 : h, 2)}${alpha < 1 ? ` / ${round(alpha, 4)}` : ''})`
}

export function contrast(foreground: string, background: string, page?: string): number {
  const below = page === undefined ? solid(background) : over(background, solid(page))
  const [front, back] = [luminanceOf(over(foreground, below)), luminanceOf(below)]
  return (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05)
}

export function luminance(color: string): number {
  return luminanceOf(solid(color))
}

function solid(color: string): Rgb {
  const parsed = parse(color)
  if (parsed.alpha !== undefined) {
    throw new TypeError(`"${color}" is transparent: give the colour under it, contrast(foreground, background, page)`)
  }
  return clip(toLinearRgb(parsed))
}

function over(color: string, below: Rgb): Rgb {
  const parsed = parse(color)
  const { alpha = 1 } = parsed
  const front = clip(toLinearRgb(parsed))
  return alpha === 1 ? front : front.map((channel, at) => toLinear(fromLinearChannel(channel) * alpha + fromLinearChannel(below[at] as number) * (1 - alpha))) as Rgb
}

function luminanceOf([r, g, b]: Rgb): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function inGamut(color: Oklch): boolean {
  return toLinearRgb(color).every(v => v >= -0.0001 && v <= 1.0001)
}

export function toGamut(color: Oklch): Oklch {
  if (inGamut(color)) {
    return color
  }

  let [low, high] = [0, color.c]
  while (high - low > 0.0005) {
    const mid = (low + high) / 2
    if (inGamut({ ...color, c: mid })) {
      low = mid
    }
    else {
      high = mid
    }
  }

  return { ...color, c: low }
}

export function toHex(color: string): string {
  return `#${clip(toLinearRgb(parse(color))).map(v => Math.round(fromLinearChannel(v) * 255).toString(16).padStart(2, '0')).join('')}`
}

function toLinearRgb({ l, c, h }: Oklch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)

  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3

  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ]
}

function fromLinear([r, g, b]: Rgb): Oklch {
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  return polar(
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
  )
}

function toLinear(v: number): number {
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

function fromLinearChannel(v: number): number {
  return v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055
}

function clip(rgb: Rgb): Rgb {
  return rgb.map(v => Math.min(1, Math.max(0, v))) as Rgb
}

function round(value: number, digits: number): number {
  return Number(value.toFixed(digits))
}
