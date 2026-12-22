import { describe, expect, it } from 'vitest'
import { contrast, format, inGamut, parse, toGamut, toHex } from '../src/color.ts'
import { neutral, palette, STEPS } from '../src/palette.ts'
import { colors, primaryColor, surfaces, surfaceTint } from '../src/colors.ts'
import type { SurfaceName } from '../src/colors.ts'

describe('colour', () => {
  it('reads hex and oklch and writes them back', () => {
    expect(toHex('#0b6bcb')).toBe('#0b6bcb')
    expect(toHex(format(parse('#ffffff')))).toBe('#ffffff')
    expect(parse('oklch(62% 0.1 250)')).toEqual({ l: 0.62, c: 0.1, h: 250 })
  })

  it('reads what a CSS minifier or the browser writes instead of oklch', () => {
    expect(toHex('lab(100% 0 0)')).toBe('#ffffff')
    expect(toHex('lab(54.29 80.8 69.89)')).toBe('#ff0000')
    expect(toHex('lab(29.57% 68.3 -112.03 / 0.5)')).toBe('#0000ff')
    expect(toHex('lab(50% 40% -40%)')).toBe(toHex('lab(50 50 -50)'))
    expect(toHex('lch(54.29% 106.84 40.85deg)')).toBe('#ff0000')
    expect(toHex('lch(50 40% 120)')).toBe(toHex('lch(50 60 120)'))
    expect(toHex('oklab(0.628 0.2249 0.1258)')).toBe('#ff0000')
    expect(toHex('oklab(62.8% 56.2% 31.45%)')).toBe('#ff0000')
    expect(toHex('oklch(62.8% 64.4% 29.23)')).toBe('#ff0000')
    expect(toHex('rgb(255 0 0)')).toBe('#ff0000')
    expect(toHex('rgba(0, 128, 255, 0.4)')).toBe('#0080ff')
    expect(toHex('rgb(100% 0% 100%)')).toBe('#ff00ff')
    expect(toHex('lab(0 0 0)')).toBe('#000000')
    expect(toHex('lab(5 30 -40)')).toBe('#1b0047')
  })

  it('fails on anything that is not a colour', () => {
    expect(() => parse('blue')).toThrow('"blue" is not a colour')
    expect(() => parse('hsl(0 100% 50%)')).toThrow('is not a colour')
  })

  it('measures contrast as WCAG 2 does', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 1)
    expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 1)
    expect(contrast('#ffffff', '#ffffff')).toBe(1)
  })

  it('lays a transparent colour over the one below before it measures', () => {
    expect(contrast('rgba(0, 0, 0, 0)', '#ffffff')).toBeCloseTo(1, 6)
    expect(contrast('rgba(0, 0, 0, 0.5)', '#ffffff')).toBeCloseTo(contrast('#808080', '#ffffff'), 1)
    expect(contrast('#00000080', '#ffffff')).toBeCloseTo(contrast('rgb(0 0 0 / 50%)', '#fff'), 1)
    expect(contrast('#000000', 'rgb(255 255 255 / 0%)', '#000000')).toBeCloseTo(1, 6)
    expect(() => contrast('#000000', 'rgba(255, 255, 255, 0.5)')).toThrow('is transparent: give the colour under it')
    expect(() => contrast('#000000', '#ffffff80', '#ffffff80')).toThrow('is transparent')
    expect(format(parse('#00000080'))).toBe('oklch(0 0 0 / 0.502)')
  })

  it('lowers chroma, not lightness, to fit sRGB', () => {
    const wide = { l: 0.7, c: 0.37, h: 145 }
    const fitted = toGamut(wide)

    expect(inGamut(wide)).toBe(false)
    expect(inGamut(fitted)).toBe(true)
    expect(fitted.l).toBe(0.7)
    expect(fitted.c).toBeLessThan(0.37)
  })
})

describe('palette', () => {
  it('gives eleven steps from light to dark on one hue', () => {
    const scale = palette('#0b6bcb')
    const lightness = STEPS.map(step => parse(scale[step]).l)

    expect(Object.keys(scale)).toHaveLength(11)
    expect(lightness).toEqual([...lightness].sort((a, b) => b - a))
    expect(parse(scale[500]).h).toBeCloseTo(parse('#0b6bcb').h, 0)
  })

  it('gives every hue the same contrast at the same step', () => {
    const blue = palette('oklch(0.5 0.15 260)')
    const yellow = palette('oklch(0.85 0.15 95)')

    expect(Math.abs(contrast(blue[600], '#ffffff') - contrast(yellow[600], '#ffffff'))).toBeLessThan(0.8)
  })

  it('fades the tint of the neutrals towards white and black', () => {
    const greys = neutral(250, 0.012)

    expect(parse(greys[0]).c).toBeLessThan(0.002)
    expect(parse(greys[50]).c).toBeLessThan(0.004)
    expect(parse(greys[500]).c).toBeCloseTo(0.012, 3)
    expect(parse(greys[1000]).c).toBeLessThan(0.008)
  })
})

describe('names of colours and surfaces', () => {
  it('takes no key of the object prototype for a name', () => {
    expect(primaryColor('constructor')).toBe('constructor')
    expect(primaryColor('teal')).toBe(colors.teal)
    expect(() => surfaceTint('toString' as SurfaceName)).toThrow(RangeError)
    expect(surfaceTint('stone')).toEqual(surfaces.stone)
  })
})
