import { describe, expect, it } from 'vitest'
import { toCss } from '../src/css.ts'
import { createTheme } from '../src/theme.ts'
import { geist, material, primer } from '../src/presets/index.ts'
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

  it('names the scheme where a reference leads nowhere', () => {
    const half = { ...material, components: { ...material.components, mark: { colorScheme: { light: { ink: '#000' } }, text: '{mark.ink}' } } }

    expect(() => toCss(half)).toThrow('material: mark.text refers to {mark.ink}, which the dark scheme does not define')
    expect(() => toCss({ ...half, components: { ...half.components, mark: { colorScheme: { light: { ink: '#000' } }, css: 'a { color: dt(\'mark.ink\') }' } } })).toThrow('css refers to {mark.ink}, which the dark scheme')
  })

  it('finds a cycle before it writes any css', () => {
    const loop = definePreset(material, { extend: { one: { a: '{one.b}', b: '{one.a}' } } })

    expect(() => toCss(loop)).toThrow('material: one.a -> one.b -> one.a is a cycle in the light scheme')
  })

  it('names both paths that give one variable', () => {
    const twice = definePreset(material, { extend: { 'fooBar': '1px', 'foo-bar': '2px' } })

    expect(() => toCss(twice)).toThrow('material: fooBar and foo-bar are both --m-foo-bar')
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

describe('fidelity to the original systems', () => {
  it('rings focus in the accent of Primer, not in its green primary', () => {
    for (const scheme of ['light', 'dark'] as const) {
      const values = resolve(primer, scheme)
      expect(values.get('--m-focus-ring')).toBe(values.get(scheme === 'light' ? '--m-accent-500' : '--m-accent-400'))
      expect(values.get('--m-input-border-color-focus')).toBe(values.get('--m-focus-ring'))
    }
    expect(resolve(material, 'light').get('--m-focus-ring')).toBe(resolve(material, 'light').get('--m-primary-500'))
  })

  it('keeps the accent of Primer when the primary changes', () => {
    const teal = resolve(createTheme(primer, { primary: 'teal' }), 'light')

    expect(teal.get('--m-focus-ring')).toBe(resolve(primer, 'light').get('--m-focus-ring'))
  })

  it('sets Geist in Geist Sans and Geist Mono', () => {
    expect(geist.semantic.font.sans.startsWith('Geist, "Geist Sans"')).toBe(true)
    expect(geist.semantic.font.mono.startsWith('"Geist Mono"')).toBe(true)
    expect(geist.options.fonts).toContain('@fontsource/geist-sans/400.css')
  })

  it('draws the switch and the dialog of Material at the sizes of M3', () => {
    const flat = flatten(material).common

    expect([flat.get('--m-switch-width'), flat.get('--m-switch-height'), flat.get('--m-switch-thumb'), flat.get('--m-switch-thumb-checked')]).toEqual(['3.25rem', '2rem', '1rem', '1.5rem'])
    expect(flat.get('--m-dialog-radius')).toBe('1.75rem')
  })

  it('keeps the thumb of a switch one size when a preset gives no checked size', () => {
    const light = resolve(primer, 'light')

    expect(light.get('--m-switch-thumb-checked')).toBe(light.get('--m-switch-thumb'))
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
    const css = toCss(material, { dark: 'none', layer: false, prefix: 'app', root: '.app' })

    expect(css.startsWith('.app {\n  color-scheme: light;')).toBe(true)
    expect(css).toContain('--app-text-muted: var(--app-neutral-700);')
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

  it('writes against a base only what differs and what is built from it', () => {
    const scope = '[data-momo-theme="a"]'
    const compact = toCss(createTheme(material, { density: 'compact' }), { scope, base: material })

    expect(compact).toContain('--m-control-height-md: 2rem;')
    expect(compact).not.toContain('--m-primary-600')
    expect(compact).not.toContain('color-scheme')
    expect(compact.length).toBeLessThan(toCss(material, { scope }).length / 5)
    expect(toCss(material, { scope, base: material })).toBe('')
    expect(toCss(material, { scope, base: [material, createTheme(material, { density: 'compact' })] })).toContain('--m-control-height-md: 2.25rem;')

    const light = definePreset(material, { semantic: { colorScheme: { light: { primary: { solid: '#123456' } } } } })
    const css = toCss(light, { scope, base: material })
    expect(css).toContain('--m-switch-track-checked: var(--m-primary-solid);')
    expect(css).toContain(`:root[data-theme="dark"] ${scope} {`)
    expect(css.match(/--m-primary-solid:/g)).toHaveLength(5)
  })

  it('keeps the rules of a preset inside its scope and out of a scope in it', () => {
    const own = definePreset(material, { css: '.m-button { letter-spacing: 1px }' })

    expect(toCss(own, { scope: '[data-momo-theme="a"]' })).toContain('@scope ([data-momo-theme="a"]) to (:scope [data-momo-theme]) {\n    .m-button')
    expect(toCss(own, { scope: '.widget' })).toContain('@scope (.widget) {')
    expect(toCss(own)).not.toContain('@scope')
  })
})
