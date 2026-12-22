import { create } from 'storybook/theming'
import type { ThemeVars } from 'storybook/theming'
import { createTheme, presets, resolve, toHex } from '../index.ts'

export type Scheme = 'light' | 'dark'

const KEY = 'momo-storybook-scheme'

export function keep(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value)
    return true
  }
  catch {
    return false
  }
}

const systemScheme = (): Scheme => (typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

export function storedScheme(): Scheme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  }
  catch {
    return systemScheme()
  }
  return systemScheme()
}

export function storeScheme(scheme: Scheme): void {
  keep(KEY, scheme)
}

export interface Site {
  title: string
  url: string
}

export const NEUTRAL = { primary: 'noir', surface: 'neutral' } as const

const cache = new Map<string, ThemeVars>()

export function momoTheme(scheme: Scheme, site?: Site): ThemeVars {
  const key = `${scheme} ${site?.title ?? ''}`
  const theme = cache.get(key) ?? paint(scheme, site)
  cache.set(key, theme)
  return theme
}

function paint(scheme: Scheme, site: Site | undefined): ThemeVars {
  const tokens = resolve(createTheme(presets.material, NEUTRAL), scheme)
  const raw = (name: string) => tokens.get(`--m-${name}`) ?? ''
  const color = (name: string) => toHex(raw(name))

  return create({
    base: scheme,
    ...(site
      ? {
          brandTitle: `<span style="display:inline-flex;align-items:center;gap:10px;font:600 15px/1 ${raw('font-sans').replaceAll('"', '\'')}"><img src="./momo-logo.webp" width="28" height="28" alt="">${site.title}</span>`,
          brandUrl: site.url,
          brandTarget: '_blank',
        }
      : {}),

    colorPrimary: color('primary-solid'),
    colorSecondary: color('primary-solid'),

    appBg: color('surface-canvas'),
    appContentBg: color('surface-base'),
    appPreviewBg: color('surface-canvas'),
    appHoverBg: color('surface-hover'),
    appBorderColor: color('border-subtle'),
    appBorderRadius: Number.parseInt(raw('radius-surface'), 10),

    fontBase: raw('font-sans'),
    fontCode: raw('font-mono'),

    textColor: color('text-default'),
    textMutedColor: color('text-subtle'),
    textInverseColor: color('text-inverse'),

    barBg: color('surface-base'),
    barTextColor: color('text-muted'),
    barHoverColor: color('primary-text'),
    barSelectedColor: color('primary-text'),

    buttonBg: color('surface-base'),
    buttonBorder: color('border-default'),
    booleanBg: color('surface-sunken'),
    booleanSelectedBg: color('surface-base'),

    inputBg: color('surface-base'),
    inputBorder: color('border-strong'),
    inputTextColor: color('text-default'),
    inputBorderRadius: Number.parseInt(raw('radius-control'), 10),
  })
}
