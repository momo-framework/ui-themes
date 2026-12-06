import { describe, expect, it } from 'vitest'
import { toCss } from '../src/css.ts'
import { material } from '../src/presets/index.ts'
import { definePreset, dt, flatten, resolve, token, variable } from '../src/tokens.ts'

describe('tokens', () => {
  it('names a variable after its path in kebab case', () => {
    expect(variable(['button', 'paddingX'])).toBe('--m-button-padding-x')
    expect(token('text.muted', 'x')).toBe('var(--x-text-muted)')
  })

  it('drops the palette and the scheme from the names and turns references into var()', () => {
    const flat = flatten(material)

    expect(flat.common.get('--m-primary-600')).toMatch(/^oklch\(/)
    expect(flat.light.get('--m-text-muted')).toBe('var(--m-neutral-700)')
    expect(flat.dark.get('--m-text-muted')).toBe('var(--m-neutral-300)')
    expect(flat.common.get('--m-input-radius')).toBe('var(--m-radius-control)')
  })

  it('fails at build time on a reference to nothing', () => {
    const broken = definePreset(material, { components: { button: { radius: '{radius.huge}' } } })

    expect(() => flatten(broken)).toThrow('material: button.radius refers to {radius.huge}, which no token defines')
  })

  it('merges overrides at every depth and keeps the rest', () => {
    const custom = definePreset(material, { name: 'clinic', semantic: { radius: { control: '0' } } })

    expect(custom.name).toBe('clinic')
    expect(custom.semantic.radius.control).toBe('0')
    expect(custom.semantic.radius.surface).toBe(material.semantic.radius.surface)
    expect(material.semantic.radius.control).toBe('4px')
  })

  it('follows references to the literal value for one scheme', () => {
    const light = resolve(material, 'light')

    expect(light.get('--m-input-border-color-focus')).toBe(light.get('--m-primary-600'))
    expect(light.get('--m-input-border-color-focus')).toMatch(/^oklch\(/)
  })
})

describe('css', () => {
  it('puts tokens on the root inside a layer and dark behind the system and the attribute', () => {
    const css = toCss(material)

    expect(css.startsWith('@layer momo.tokens {\n  :root {\n    color-scheme: light;')).toBe(true)
    expect(css).toContain('@media (prefers-color-scheme: dark) {\n    :root:not([data-theme="light"]) {\n      color-scheme: dark;')
    expect(css).toContain(':root[data-theme="dark"] {\n    color-scheme: dark;')
  })

  it('follows the options', () => {
    const css = toCss(material, { dark: 'none', layer: false, prefix: 'crm', root: '.app' })

    expect(css.startsWith('.app {\n  color-scheme: light;')).toBe(true)
    expect(css).toContain('--crm-text-muted: var(--crm-neutral-700);')
    expect(css).not.toContain('dark')
  })

  it('is the same string for the same preset', () => {
    expect(toCss(material)).toBe(toCss(material))
  })
})

describe('light-dark, extend, css and dt', () => {
  it('splits light-dark() into the two schemes', () => {
    const custom = definePreset(material, { components: { panel: { background: 'light-dark({neutral.0}, {neutral.900})' } } })
    const flat = flatten(custom)

    expect(flat.common.has('--m-panel-background')).toBe(false)
    expect(flat.light.get('--m-panel-background')).toBe('var(--m-neutral-0)')
    expect(flat.dark.get('--m-panel-background')).toBe('var(--m-neutral-900)')
  })

  it('writes tokens of extend and rules of css with dt() checked', () => {
    const custom = definePreset(material, {
      extend: { brand: { gap: '2px' } },
      components: { button: { css: '.m-button[data-variant="accent"] { gap: dt(\'brand.gap\'); }' } },
    })
    const css = toCss(custom)

    expect(css).toContain('--m-brand-gap: 2px;')
    expect(css).toContain('@layer momo.preset {\n  .m-button[data-variant="accent"] { gap: var(--m-brand-gap); }')
    expect(() => toCss(definePreset(material, { css: 'a { color: dt(\'nope.color\') }' }))).toThrow('css refers to {nope.color}')
  })

  it('tells the name, the variable and the value of a token', () => {
    const info = dt('primary.solid', material)

    expect(info.variable).toBe('var(--m-primary-solid)')
    expect(info.value?.light).toMatch(/^oklch\(/)
    expect(info.value?.light).not.toBe(info.value?.dark)
  })
})

describe('scoped css', () => {
  it('puts the tokens on a scope that follows the root and can force its own scheme', () => {
    const css = toCss(material, { scope: '[data-momo-theme="a"]' })

    expect(css).toContain('  [data-momo-theme="a"] {\n    color-scheme: light;')
    expect(css).toContain(':root[data-theme="dark"] [data-momo-theme="a"] {')
    expect(css).toContain('[data-momo-theme="a"][data-theme="dark"] {')
  })
})
