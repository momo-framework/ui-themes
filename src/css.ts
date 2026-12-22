import { changes, DEFAULT_PREFIX, flatten } from './tokens.ts'
import type { Preset } from './types.ts'

export interface CssOptions {
  prefix?: string
  dark?: 'system' | 'attribute' | 'media' | 'none'
  root?: string
  scope?: string
  layer?: string | false
  base?: Preset | Preset[]
}

export function toCss(preset: Preset, options: CssOptions = {}): string {
  const { prefix = DEFAULT_PREFIX, dark = 'system', root = ':root', layer = 'momo.tokens' } = options
  const bases = options.base === undefined ? [] : [options.base].flat()
  const flat = bases.length > 0 ? changes(flatten(preset, prefix), bases.map(base => flatten(base, prefix))) : flatten(preset, prefix)

  const block = (selector: string, vars: Map<string, string>, scheme?: 'light' | 'dark') => {
    const lines = [...vars].map(([name, value]) => `  ${name}: ${value};`)
    if (scheme && bases.length === 0) {
      lines.unshift(`  color-scheme: ${scheme};`)
    }
    if (bases.length > 0 && vars.size === 0) {
      return ''
    }
    return `${selector} {\n${lines.join('\n')}\n}`
  }

  const darkOn = (selector: string) => block(selector, flat.dark, 'dark')
  const scope = options.scope
  const inside = (selector: string) => (scope ? `${selector} ${scope}` : selector)
  const rules = [block(scope ?? root, new Map([...flat.common, ...flat.light]), 'light')]

  if (dark === 'system' || dark === 'media') {
    const on = dark === 'system' ? `${root}:not([data-theme="light"])` : root
    const rule = darkOn(inside(on))
    rules.push(rule && `@media (prefers-color-scheme: dark) {\n${indent(rule)}\n}`)
  }
  if (dark === 'system' || dark === 'attribute') {
    rules.push(darkOn(inside(`${root}[data-theme="dark"]`)))
  }
  if (scope && dark !== 'none') {
    rules.push(block(`${scope}[data-theme="light"]`, flat.light, 'light'), darkOn(`${scope}[data-theme="dark"]`))
  }

  const css = rules.filter(Boolean).join('\n\n')
  const tokens = css === '' ? '' : layer === false ? `${css}\n` : `@layer ${layer} {\n${indent(css)}\n}\n`
  if (!flat.css) {
    return tokens
  }
  const own = scope ? `@scope (${scope})${limitOf(scope)} {\n${indent(flat.css)}\n}` : flat.css
  return layer === false ? `${tokens}\n${own}\n` : `${tokens}\n@layer momo.preset {\n${indent(own)}\n}\n`
}

function limitOf(scope: string): string {
  const attribute = /^\[([\w-]+)(?:=[^\]]*)?\]$/.exec(scope)?.[1]
  return attribute ? ` to (:scope [${attribute}])` : ''
}

function indent(text: string): string {
  return text.split('\n').map(line => (line === '' ? line : `  ${line}`)).join('\n')
}
