import type { Preset, PresetOverrides, TokenTree, TokenValue } from './types.ts'

export const DEFAULT_PREFIX = 'm'

const REFERENCE = /\{([\w.-]+)\}/g

export function definePreset(base: Preset, ...overrides: PresetOverrides[]): Preset {
  return overrides.reduce<Preset>((preset, override) => merge(preset, override) as Preset, base)
}

export function variable(path: readonly string[], prefix = DEFAULT_PREFIX): string {
  return `--${[prefix, ...path].map(kebab).join('-')}`
}

export function token(path: string, prefix = DEFAULT_PREFIX): string {
  return `var(${variable(path.split('.'), prefix)})`
}

export interface Flat {
  common: Map<string, string>
  light: Map<string, string>
  dark: Map<string, string>
  css: string
}

export function flatten(preset: Preset, prefix = DEFAULT_PREFIX): Flat {
  const common = new Map<string, string>()
  const light = new Map<string, string>()
  const dark = new Map<string, string>()

  const { palette, ...primitive } = preset.primitive
  for (const [name, scale] of Object.entries(palette)) {
    walk(scale as TokenTree, [name], common)
  }
  walk(primitive, [], common)

  const { colorScheme, ...semantic } = preset.semantic
  walk(semantic, [], common)
  walk(preset.extend ?? {}, [], common)
  walk(colorScheme.light, [], light)
  walk(colorScheme.dark, [], dark)

  for (const [component, tokens] of Object.entries(preset.components)) {
    const { colorScheme: schemes, ...rest } = tokens
    delete rest.css
    walk(rest, [component], common)
    walk(schemes?.light ?? {}, [component], light)
    walk(schemes?.dark ?? {}, [component], dark)
  }

  for (const [path, value] of common) {
    const pair = lightDark(value)
    if (pair) {
      common.delete(path)
      light.set(path, pair[0])
      dark.set(path, pair[1])
    }
  }

  const known = new Set([...common.keys(), ...light.keys(), ...dark.keys()].map(path => variable(path.split('.'), prefix)))
  const reference = (where: string) => (ref: string) => {
    const name = variable(ref.split('.'), prefix)
    if (!known.has(name)) {
      throw new ReferenceError(`${preset.name}: ${where} refers to {${ref}}, which no token defines`)
    }
    return `var(${name})`
  }
  const toCss = (map: Map<string, string>) => new Map([...map].map(([path, value]) => [
    variable(path.split('.'), prefix),
    value.replace(REFERENCE, (_, ref: string) => reference(path)(ref)),
  ]))

  const sources: [string, string][] = [
    ...Object.entries(preset.components).filter(([, tokens]) => tokens.css).map(([name, tokens]): [string, string] => [`${name}.css`, tokens.css as string]),
    ...(preset.css ? [['css', preset.css] as [string, string]] : []),
  ]
  const styles = sources.map(([where, css]) => css.replace(DT, (_, ref: string) => reference(where)(ref)).trim())

  return { common: toCss(common), light: toCss(light), dark: toCss(dark), css: styles.join('\n\n') }
}

const DT = /dt\(\s*['"]([\w.-]+)['"]\s*\)/g

function lightDark(value: string): [string, string] | undefined {
  const match = /^light-dark\((.*)\)$/s.exec(value.trim())
  if (!match) {
    return undefined
  }
  const body = match[1] as string
  let depth = 0
  for (let i = 0; i < body.length; i++) {
    const char = body[i]
    depth += char === '(' ? 1 : char === ')' ? -1 : 0
    if (char === ',' && depth === 0) {
      return [body.slice(0, i).trim(), body.slice(i + 1).trim()]
    }
  }
  return undefined
}

export interface TokenInfo {
  name: string
  variable: string
  value?: { light: string, dark: string }
}

export function dt(path: string, preset?: Preset, prefix = DEFAULT_PREFIX): TokenInfo {
  const name = variable(path.split('.'), prefix)
  const info: TokenInfo = { name, variable: `var(${name})` }
  if (preset) {
    const light = resolve(preset, 'light', prefix).get(name)
    const dark = resolve(preset, 'dark', prefix).get(name)
    if (light === undefined || dark === undefined) {
      throw new ReferenceError(`${preset.name}: no token ${path}`)
    }
    info.value = { light, dark }
  }
  return info
}

export function resolve(preset: Preset, scheme: 'light' | 'dark', prefix = DEFAULT_PREFIX): Map<string, string> {
  const flat = flatten(preset, prefix)
  const vars = new Map([...flat.common, ...flat[scheme]])
  const cache = new Map<string, string>()

  const value = (name: string, seen: string[]): string => {
    const cached = cache.get(name)
    if (cached !== undefined) {
      return cached
    }
    if (seen.includes(name)) {
      throw new ReferenceError(`${preset.name}: ${[...seen, name].join(' -> ')} is a cycle`)
    }

    const raw = vars.get(name)
    if (raw === undefined) {
      throw new ReferenceError(`${preset.name}: ${name} is not defined in the ${scheme} scheme`)
    }

    const out = raw.replace(new RegExp(`var\\((--${prefix}-[\\w-]+)\\)`, 'g'), (_, ref: string) => value(ref, [...seen, name]))
    cache.set(name, out)
    return out
  }

  return new Map([...vars.keys()].map(name => [name, value(name, [])]))
}

function walk(tree: TokenTree, path: string[], out: Map<string, string>): void {
  for (const [key, value] of Object.entries(tree)) {
    if (value === undefined) {
      continue
    }
    if (typeof value === 'object') {
      walk(value, [...path, key], out)
    }
    else {
      out.set([...path, key].join('.'), String(value as TokenValue))
    }
  }
}

function merge(base: unknown, override: unknown): unknown {
  if (!isTree(base) || !isTree(override)) {
    return override === undefined ? base : override
  }

  const out: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(override)) {
    out[key] = merge(base[key], value)
  }
  return out
}

function isTree(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function kebab(part: string): string {
  return part.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase()
}
