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

  const names = namesOf(preset, [common, light, dark], prefix)
  const reference = (where: string) => (ref: string) => {
    const name = names.get(ref) ?? variable(ref.split('.'), prefix)
    if (!defined.has(name)) {
      throw new ReferenceError(`${preset.name}: ${where} refers to {${ref}}, which no token defines`)
    }
    return `var(${name})`
  }
  const defined = new Set(names.values())
  const toCss = (map: Map<string, string>) => new Map([...map].map(([path, value]) => [
    names.get(path) as string,
    value.replace(REFERENCE, (_, ref: string) => reference(path)(ref)),
  ]))

  const sources: [string, string][] = [
    ...Object.entries(preset.components).filter(([, tokens]) => tokens.css).map(([name, tokens]): [string, string] => [`${name}.css`, tokens.css as string]),
    ...(preset.css ? [['css', preset.css] as [string, string]] : []),
  ]
  const styles = sources.map(([where, css]) => css.replace(DT, (_, ref: string) => reference(where)(ref)).trim())

  const flat = { common: toCss(common), light: toCss(light), dark: toCss(dark), css: styles.join('\n\n') }
  const paths = new Map([...names].map(([path, name]) => [name, path]))
  for (const scheme of ['light', 'dark'] as const) {
    checkScheme(preset, scheme, new Map([...flat.common, ...flat[scheme]]), paths, flat.css)
  }
  return flat
}

function namesOf(preset: Preset, maps: Map<string, string>[], prefix: string): Map<string, string> {
  const names = new Map<string, string>()
  const paths = new Map<string, string>()
  for (const path of maps.flatMap(map => [...map.keys()])) {
    const name = variable(path.split('.'), prefix)
    const other = paths.get(name)
    if (other !== undefined && other !== path) {
      throw new RangeError(`${preset.name}: ${other} and ${path} are both ${name}`)
    }
    paths.set(name, path)
    names.set(path, name)
  }
  return names
}

const VARIABLE = /var\((--[\w-]+)\)/g

const referencesOf = (value: string, known: Map<string, unknown>) => [...value.matchAll(VARIABLE)].map(match => match[1] as string).filter(name => known.has(name))

function checkScheme(preset: Preset, scheme: 'light' | 'dark', vars: Map<string, string>, paths: Map<string, string>, css: string): void {
  const pathOf = (name: string) => paths.get(name) as string
  const missing = (where: string, name: string) => new ReferenceError(`${preset.name}: ${where} refers to {${pathOf(name)}}, which the ${scheme} scheme does not define`)
  const done = new Set<string>()

  const visit = (name: string, trail: string[]): void => {
    if (trail.includes(name)) {
      throw new ReferenceError(`${preset.name}: ${[...trail.slice(trail.indexOf(name)), name].map(pathOf).join(' -> ')} is a cycle in the ${scheme} scheme`)
    }
    if (done.has(name)) {
      return
    }
    for (const next of referencesOf(vars.get(name) as string, paths)) {
      if (!vars.has(next)) {
        throw missing(pathOf(name), next)
      }
      visit(next, [...trail, name])
    }
    done.add(name)
  }

  for (const name of vars.keys()) {
    visit(name, [])
  }
  for (const name of referencesOf(css, paths)) {
    if (!vars.has(name)) {
      throw missing('css', name)
    }
  }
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
    const values = valuesOf(preset, prefix)
    const light = values.light.get(name)
    const dark = values.dark.get(name)
    if (light === undefined || dark === undefined) {
      throw new ReferenceError(`${preset.name}: no token ${path}`)
    }
    info.value = { light, dark }
  }
  return info
}

interface Values {
  light: Map<string, string>
  dark: Map<string, string>
}

const snapshots = new WeakMap<Preset, Map<string, Values>>()

function valuesOf(preset: Preset, prefix: string): Values {
  const byPrefix = snapshots.get(preset) ?? new Map<string, Values>()
  const known = byPrefix.get(prefix)
  if (known) {
    return known
  }
  const flat = flatten(preset, prefix)
  const values = { light: valuesIn(flat, 'light'), dark: valuesIn(flat, 'dark') }
  snapshots.set(preset, byPrefix.set(prefix, values))
  return values
}

export function resolve(preset: Preset, scheme: 'light' | 'dark', prefix = DEFAULT_PREFIX): Map<string, string> {
  return new Map(valuesOf(preset, prefix)[scheme])
}

function valuesIn(flat: Flat, scheme: 'light' | 'dark'): Map<string, string> {
  const vars = new Map([...flat.common, ...flat[scheme]])
  const cache = new Map<string, string>()

  const value = (name: string): string => {
    const cached = cache.get(name)
    if (cached !== undefined) {
      return cached
    }
    const out = (vars.get(name) as string).replace(VARIABLE, (whole, ref: string) => (vars.has(ref) ? value(ref) : whole))
    cache.set(name, out)
    return out
  }

  return new Map([...vars.keys()].map(name => [name, value(name)]))
}

export function changes(flat: Flat, bases: Flat[]): Flat {
  const pick = (map: Map<string, string>, names: Set<string>) => new Map([...map].filter(([name]) => names.has(name)))
  const varsIn = ({ common, ...schemes }: Flat, scheme: 'light' | 'dark') => new Map([...common, ...schemes[scheme]])
  const own = (scheme: 'light' | 'dark') => {
    const now = varsIn(flat, scheme)
    const before = bases.map(base => varsIn(base, scheme))
    const changed = new Set([...now].filter(([name, value]) => before.some(vars => vars.get(name) !== value)).map(([name]) => name))
    for (let size = -1; size !== changed.size;) {
      size = changed.size
      for (const [name, value] of now) {
        if (!changed.has(name) && referencesOf(value, now).some(ref => changed.has(ref))) {
          changed.add(name)
        }
      }
    }
    return changed
  }
  const changed = new Set([...own('light'), ...own('dark')])
  return { common: pick(flat.common, changed), light: pick(flat.light, changed), dark: pick(flat.dark, changed), css: bases.every(base => base.css === flat.css) ? '' : flat.css }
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
