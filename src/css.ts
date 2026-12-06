import { DEFAULT_PREFIX, flatten } from './tokens.ts'
import type { Preset } from './types.ts'

export interface CssOptions {
  prefix?: string
  dark?: 'system' | 'attribute' | 'media' | 'none'
  root?: string
  scope?: string
  layer?: string | false
}

export function toCss(preset: Preset, options: CssOptions = {}): string {
  const { prefix = DEFAULT_PREFIX, dark = 'system', root = ':root', layer = 'momo.tokens' } = options
  const flat = flatten(preset, prefix)

  const block = (selector: string, vars: Map<string, string>, scheme?: 'light' | 'dark') => {
    const lines = [...vars].map(([name, value]) => `  ${name}: ${value};`)
    if (scheme) {
      lines.unshift(`  color-scheme: ${scheme};`)
    }
    return `${selector} {\n${lines.join('\n')}\n}`
  }

  const darkOn = (selector: string) => block(selector, flat.dark, 'dark')
  const scope = options.scope
  const inside = (selector: string) => (scope ? `${selector} ${scope}` : selector)
  const rules = [block(scope ?? root, new Map([...flat.common, ...flat.light]), 'light')]

  if (dark === 'system' || dark === 'media') {
    const on = dark === 'system' ? `${root}:not([data-theme="light"])` : root
    rules.push(`@media (prefers-color-scheme: dark) {\n${indent(darkOn(inside(on)))}\n}`)
  }
  if (dark === 'system' || dark === 'attribute') {
    rules.push(darkOn(inside(`${root}[data-theme="dark"]`)))
  }
  if (scope && dark !== 'none') {
    rules.push(block(`${scope}[data-theme="light"]`, flat.light, 'light'), darkOn(`${scope}[data-theme="dark"]`))
  }

  const css = rules.join('\n\n')
  const tokens = layer === false ? `${css}\n` : `@layer ${layer} {\n${indent(css)}\n}\n`
  if (!flat.css) {
    return tokens
  }
  return layer === false ? `${tokens}\n${flat.css}\n` : `${tokens}\n@layer momo.preset {\n${indent(flat.css)}\n}\n`
}

function indent(text: string): string {
  return text.split('\n').map(line => (line === '' ? line : `  ${line}`)).join('\n')
}
