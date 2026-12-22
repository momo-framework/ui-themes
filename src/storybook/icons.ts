import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { extname, join } from 'node:path'

interface IconSet {
  prefix: string
  icons: Record<string, unknown>
  aliases?: Record<string, { parent: string }>
  width?: number
  height?: number
}

interface IconsPlugin {
  name: string
  resolveId: (id: string) => string | undefined
  load: (id: string) => string | undefined
}

export const STORY_ICONS = 'virtual:momo-story-icons'
const LOADED = `\0${STORY_ICONS}`
const READ = new Set(['.ts', '.vue', '.mdx'])

export function namesIn(folders: string[], prefix: string): string[] {
  const pattern = new RegExp(`(?:\\b${prefix}:|\\bicon\\(')([a-z0-9]+(?:-[a-z0-9]+)*)`, 'g')
  const files = folders.flatMap(folder => readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter(file => READ.has(extname(file))).map(file => join(folder, file)))
  return [...new Set(files.flatMap(file => [...readFileSync(file, 'utf8').matchAll(pattern)].map(match => match[1] ?? '')))].sort()
}

export function pickIcons(set: IconSet, names: string[]): IconSet {
  const unknown = names.filter(name => !(name in set.icons) && !(name in (set.aliases ?? {})))
  if (unknown.length > 0) {
    throw new Error(`The stories name icons that ${set.prefix} does not have: ${unknown.join(', ')}`)
  }
  const aliases = Object.fromEntries(Object.entries(set.aliases ?? {}).filter(([name]) => names.includes(name)))
  const wanted = new Set([...names, ...Object.values(aliases).map(alias => alias.parent)])
  const { prefix, width, height } = set
  return { prefix, width, height, icons: Object.fromEntries(Object.entries(set.icons).filter(([name]) => wanted.has(name))), aliases }
}

export function storyIcons(root: string, folders: string[] = ['stories']): IconsPlugin {
  return {
    name: 'momo-story-icons',
    resolveId: id => (id === STORY_ICONS ? LOADED : undefined),
    load: (id) => {
      if (id !== LOADED) {
        return undefined
      }
      const set = createRequire(join(root, 'package.json'))('@iconify-json/lucide/icons.json') as IconSet
      return `export default ${JSON.stringify(pickIcons(set, namesIn(folders.map(folder => join(root, folder)), set.prefix)))}`
    },
  }
}
