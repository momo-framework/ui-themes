import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp } from 'vue'
import { createTheme, presets, resolve, toHex } from '../src/index.ts'
import type { Preset } from '../src/index.ts'
import { momoTheme, storedScheme, storeScheme } from '../src/storybook/brand.ts'
import { namesIn, pickIcons, STORY_ICONS, storyIcons } from '../src/storybook/icons.ts'
import { createTranslator, storedLanguage, storeLanguage, translate } from '../src/storybook/language.ts'
import { createPainter, KIT_LOOK, lookOf, NEUTRAL_LOOK, themeOf } from '../src/storybook/look.ts'
import { momoStorybook } from '../src/storybook/main.ts'
import { follow, followed, momoPreview } from '../src/storybook/preview.ts'
import { WORDS } from '../src/storybook/words.ts'

beforeEach(() => {
  localStorage.clear()
  document.body.innerHTML = ''
  document.head.innerHTML = ''
})
afterEach(() => vi.restoreAllMocks())

const tick = () => new Promise(done => setTimeout(done, 0))

describe('the start of every Storybook', () => {
  it('has the same neutral colours in the frame, on the canvas and on the docs page', () => {
    const { initialGlobals } = momoPreview({ paint: () => {} })
    const canvas = resolve(themeOf(lookOf(initialGlobals!)), 'light')
    const frame = momoTheme('light', { title: 'Momo', url: 'https://momo.test' })
    expect(initialGlobals).toMatchObject({ primary: 'noir', surface: 'neutral', scheme: 'light', locale: 'en' })
    expect(frame.colorPrimary).toBe(toHex(canvas.get('--m-primary-solid')!))
    expect(frame.appBg).toBe(toHex(canvas.get('--m-surface-canvas')!))
    expect(momoTheme('light').appBg).toBe(frame.appBg)
  })

  it('takes the colours of the preset on request, and remembers the scheme and the language', () => {
    expect(momoPreview({ paint: () => {}, colours: 'preset' }).initialGlobals).toMatchObject(KIT_LOOK)
    storeScheme('dark')
    storeLanguage('ru')
    expect([storedScheme(), storedLanguage()]).toEqual(['dark', 'ru'])
    expect(momoPreview({ paint: () => {} }).initialGlobals).toMatchObject({ scheme: 'dark', locale: 'ru' })
  })

  it('works where the storage is closed', () => {
    const closed = () => {
      throw new Error('closed')
    }
    vi.stubGlobal('localStorage', { getItem: closed, setItem: closed })
    storeScheme('dark')
    expect([storedScheme(), storedLanguage()]).toEqual(['light', 'en'])
    vi.unstubAllGlobals()
  })
})

describe('a look', () => {
  it('turns the choices of the toolbar into a theme', () => {
    const look = lookOf({ preset: 'aura', primary: 'teal', density: 'compact', ripple: 'on', inputVariant: 'filled', surface: 7 })
    expect(themeOf(look)).toEqual(createTheme(presets.aura, { primary: 'teal', density: 'compact', ripple: true, inputVariant: 'filled' }))
    expect(themeOf({ ...KIT_LOOK, preset: 'gone' }).name).toBe('material')
  })

  it('is painted once, until something else paints the page', () => {
    let sheet: string | null = null
    const paint = vi.fn((preset: Preset) => void (sheet = JSON.stringify(preset.options)))
    const show = createPainter(paint, () => sheet)
    expect([show(KIT_LOOK), show({ ...KIT_LOOK }), show(NEUTRAL_LOOK), show(NEUTRAL_LOOK)]).toEqual([true, false, true, false])
    sheet = 'a story'
    expect(show(NEUTRAL_LOOK)).toBe(true)
    expect(paint).toHaveBeenCalledTimes(3)
  })
})

describe('the apps of the stories', () => {
  it('leave with their story', () => {
    for (let at = 0; at < 100; at++) {
      const app = createApp({ render: () => null })
      follow(app, { i18n: { setLocale: vi.fn() } })
      app.mount(document.createElement('div'))
      if (at < 99) {
        app.unmount()
      }
    }
    expect(followed()).toBe(1)
  })
})

describe('the translator', () => {
  it('translates texts and names, new ones too, and gives the originals back', async () => {
    document.body.innerHTML = '<p title="Surface">Density</p><p>Own words</p>'
    const translator = createTranslator(document.body)
    translator.use('ru')
    const first = document.body.querySelector('p')!
    expect([first.textContent, first.title]).toEqual(['Плотность', 'Поверхности'])
    first.firstChild!.nodeValue = 'Ripple'
    document.body.append(Object.assign(document.createElement('b'), { textContent: 'Fields' }))
    await tick()
    expect(document.body.textContent).toBe('ВолнаOwn wordsПоля')
    translator.use('en')
    expect([document.body.textContent, first.title]).toEqual(['RippleOwn wordsFields', 'Surface'])
    translator.stop()
  })

  it('holds no removed page: nothing keeps a list of nodes', () => {
    const kept = [vi.spyOn(Map.prototype, 'set'), vi.spyOn(Set.prototype, 'add')]
    document.body.innerHTML = '<p>Density</p>'
    const translator = createTranslator(document.body)
    translator.use('ru')
    const nodes = kept.flatMap(spy => (spy.mock.calls as unknown[][]).map(([key]) => key)).filter(key => key instanceof Node)
    expect(nodes).toEqual([])
    translator.stop()
  })

  it('leaves unknown words and languages alone', () => {
    expect([translate(' Density ', 'ru'), translate('Density', 'hy'), translate('Sort by name', 'ru')]).toEqual([' Плотность ', 'Density', 'Sort by name'])
  })
})

describe('the words of the frame', () => {
  it('name every package and every tool of the preview', () => {
    const { globalTypes } = momoPreview({ paint: () => {} })
    const tools = Object.values(globalTypes!).flatMap(type => [type.description!, (type.toolbar as { title: string }).title])
    const names = ['Charts', 'Maps', 'Media', 'Phone', 'QR code', 'Motion', 'Markdown']
    expect([...tools, ...names].filter(text => !WORDS.ru?.[text])).toEqual([])
  })
})

describe('the icons of the stories', () => {
  const set = { prefix: 'lucide', width: 24, height: 24, icons: { phone: { body: 'P' }, house: { body: 'H' }, eye: { body: 'E' } }, aliases: { home: { parent: 'house' } } }

  it('are only the ones the stories name, with the icon behind an alias', () => {
    expect(pickIcons(set, ['home', 'phone'])).toEqual({ prefix: 'lucide', width: 24, height: 24, icons: { phone: { body: 'P' }, house: { body: 'H' } }, aliases: { home: { parent: 'house' } } })
    expect(() => pickIcons(set, ['phome'])).toThrow('lucide does not have: phome')
  })

  it('are read from the files of the project', () => {
    const root = join(import.meta.dirname, '..')
    const plugin = storyIcons(root, ['test/stories'])
    expect(namesIn([join(root, 'test/stories')], 'lucide')).toEqual(['house', 'phone', 'phone-call'])
    const id = plugin.resolveId(STORY_ICONS)!
    const code = plugin.load(id)!
    expect(Object.keys((JSON.parse(code.replace('export default ', '')) as typeof set).icons).sort()).toEqual(['house', 'phone', 'phone-call'])
    expect([plugin.resolveId('vue'), plugin.load('vue')]).toEqual([undefined, undefined])
  })
})

describe('the settings of a Storybook', () => {
  it('take the own ones over the shared', async () => {
    const own = vi.fn((vite: object) => ({ ...vite, base: '/own/' }))
    const config = momoStorybook({ root: '/app', staticDirs: ['./files'], viteFinal: own as never })
    expect(config.staticDirs).toEqual(['./files'])
    const vite = await config.viteFinal!({ plugins: [] }, {} as never)
    expect(vite).toMatchObject({ base: '/own/', build: { lib: false } })
    expect(vite.plugins).toHaveLength(1)
    const plain = await momoStorybook({ root: '/app', icons: false }).viteFinal!({}, {} as never)
    expect(plain.plugins).toBeUndefined()
    expect((config.managerHead as (head?: string) => string)()).toContain('font-family:Roboto')
  })
})
