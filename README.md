<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    @momo-framework/themes
  </h1>
</div>

<div align="center">

  <a href="https://github.com/momo-framework/ui-themes/actions/workflows/ci.yml">
    <img src="https://github.com/momo-framework/ui-themes/actions/workflows/ci.yml/badge.svg" alt="CI/CD"/>
  </a>
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9"/>
  <img src="https://img.shields.io/badge/License-AGPL--3.0-lightgrey?style=flat-square" alt="License"/>

</div>

<div align="center">
  <b>Design tokens of Momo UI.</b><br/>
  Twenty three design languages as presets, primary and surface chosen apart, light and dark schemes, written out as static CSS variables.
</div>

<div align="center">
  🇬🇧 English · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Features

- A preset is a design language, not a colour: `material` (default), `aura`, `lara`, `nora`, `fluent`, `carbon`, `ant`, `cupertino`, `primer`, `geist`, `polaris`, `spectrum`, `lightning`, `clarity`, `fiori`, `bootstrap`, `mantine`, `chakra`, `soft`, `paper`, `brutal`, `terminal`, `classic` differ in the shape of controls, how surfaces separate, how hover, press and focus look, the navigation and the menus
- Primary and surface are chosen apart from the preset, as in the configurator of PrimeVue: 17 named colours (`teal`, `indigo`, any hex or `oklch()`), `noir` for a monochrome theme, 6 named greys (`slate`, `zinc`, `stone`), a different grey per scheme
- Density (`compact`, `comfortable`, `spacious`), ripple and filled fields are switches of any preset
- `createTheme(material, { primary: 'teal', surface: 'stone', density: 'compact' })` keeps the contrast: every preset is tested with every colour and every grey in both schemes, text from 4.5:1 to 7:1, edges and focus from 3:1
- Three levels of tokens: `primitive`, `semantic` with `light` and `dark`, components; `{primary.600}` becomes `var(--m-primary-600)`, a reference to nothing fails the build
- `light-dark(a, b)` in any token, `extend` for tokens of your own, `css` with `dt('button.radius')` for rules a preset adds, `dt()` for a token in JavaScript
- `toCss()` writes a static stylesheet in a cascade layer, dark mode by OS, by `data-theme` or both; `scope` gives a part of the page its own theme, `base` leaves in it only what differs from another preset: 848 bytes instead of 26,222 for a change of density
- No runtime dependencies and no framework: the CSS is built in Node, at build time or by a server

## Why

PrimeVue showed how to split styles from components, but four things get in the way of an app with many clients and brands. The theme is computed in the browser by JavaScript, so a server render can flash. Colours are part of the preset, and a new primary means eleven steps written by hand with no check of contrast. A theme is global, scoped tokens reach one component at most. Density and direction are not part of the model. Here the stylesheet is static, colours are an axis of their own with contrast tested for each, a subtree can take another preset, and density, ripple and RTL are switches.

## Quick start

```ts
import { createTheme, definePreset, material, toCss } from '@momo-framework/themes'

const clinic = createTheme(material, { primary: 'teal', surface: { light: 'stone', dark: 'zinc' }, density: 'compact' })

const branded = definePreset(clinic, {
  semantic: { focus: { style: 'dashed' } },
  components: { panel: { background: 'light-dark({neutral.0}, {neutral.925})' } },
})

const css = toCss(branded, { dark: 'system' })
```

## Presets

| Preset | In the manner of | Controls | Surfaces | Hover and focus | Type |
| --- | --- | --- | --- | --- | --- |
| `material` | Material Design 3, Google Workspace | pill buttons, 4 px fields | soft shadows | state layers, ripple | Roboto |
| `aura` | PrimeVue Aura, shadcn/ui | 6 px | lines, a hint of shadow | halo around focus | Inter |
| `lara` | PrimeVue Lara, Bootstrap | 6 px, spacious | bordered, striped tables | wide primary halo | Source Sans 3 |
| `nora` | PrimeVue Nora, enterprise consoles | 2 px, compact | lines | bar on the active link | IBM Plex Sans |
| `fluent` | Microsoft Fluent 2 | 4 px, semibold | layered shadows | accent line under the field | Segoe UI, Noto Sans |
| `carbon` | IBM Carbon | square | filled fields, no frames | inset focus frame | IBM Plex Sans |
| `ant` | Ant Design | 6 px, 32 px high | lines | thin halo, primary hover | system fonts |
| `cupertino` | Apple Human Interface Guidelines | 10 px, spacious, filled fields | soft hairline shadows | wide halo, springy motion | system (SF) |
| `primer` | GitHub Primer | 6 px, compact | frames, flat | blue inner focus by green buttons, bar on the active link | system |
| `geist` | Vercel Geist | 6 px, black primary | hairline rings instead of borders | grey halo | Geist Sans, Geist Mono |
| `polaris` | Shopify Polaris | 8 px, bevelled buttons | cards with an edge shadow | grey active link | Inter |
| `spectrum` | Adobe Spectrum | pill buttons, 2 px edges | lines | tiny switch, wide tabs | Source Sans 3 |
| `lightning` | Salesforce Lightning | 4 px, compact | frames and flat shadows | glow focus, bar on the active link | system |
| `clarity` | VMware Clarity | 3 px, upper case buttons | lines | line under the field | Noto Sans |
| `fiori` | SAP Fiori Horizon | 8 px | layered shadows | primary active link with a bar | system (72) |
| `bootstrap` | Bootstrap 5 | 6 px | frames, striped tables | 0.25 rem halo, filled active link | system |
| `mantine` | Mantine | 4 px, bold buttons | frames, light shadow | no ring around fields | system |
| `chakra` | Chakra UI | 6 px, spacious | cards on shadows | 3 px ring | Inter |
| `soft` | friendly consumer apps | 14 to 24 px, pill buttons | large soft shadows | springy motion | rounded system, Inter |
| `paper` | editorial and print | 2 px, line fields | paper surfaces, no shadows | thin line under the field | serif |
| `brutal` | neo brutalism | square, 2 px black edges | hard offset shadows | press moves the button | IBM Plex Sans |
| `terminal` | consoles and terminals | square, compact | single lines | dashed focus, no motion | IBM Plex Mono |
| `classic` | desktop of the nineties | square, bevelled | raised and sunken bevels | dotted focus inside, no motion | Tahoma, Verdana |

Every preset lists the stylesheets of its fonts in `options.fonts`; `@momo-framework/nuxt` adds the ones that are installed.

## Storybook

The Storybooks of Momo UI share one setup, and a package of your own can take it. `.storybook/main.ts` and `.storybook/preview.ts`:

```ts
import { fileURLToPath } from 'node:url'
import { momoStorybook } from '@momo-framework/themes/storybook/main'

export default momoStorybook({
  root: fileURLToPath(new URL('..', import.meta.url)),
})
```

```ts
import { applyPreset } from '@momo-framework/ui'
import { momoPreview } from '@momo-framework/themes/storybook/preview'
import '@momo-framework/themes/storybook/stories.css'
import '@momo-framework/themes/storybook/docs.css'

export default { ...momoPreview({ paint: applyPreset }), tags: ['autodocs'] }
```

- The toolbar changes the preset, primary, surface, density, ripple, fields, scheme, direction and language of every story
- `follow(app, config)` from `storybook/preview` passes the language of the toolbar to an app and stops when the app unmounts
- `virtual:momo-story-icons` holds only the Lucide icons that the stories name
- `momoManager(site)` from `storybook/manager` paints the frame of Storybook and translates it into Russian
- `tags` stay in `preview.ts` itself: Storybook reads them from the source of the file, not from the result of a call

It needs Storybook 11 and Vue 3.5. Storybook, Vue, React and `@iconify-json/lucide` are optional peers, so an app that takes only the tokens installs none of them.

## Development

```bash
pnpm install
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run build
```

## Status

0.5, maintained. Public API: `createTheme`, `createPreset`, `definePreset`, `palette`, `neutral`, `colors`, `surfaces`, `toCss`, `flatten`, `resolve`, `dt`, `token`, `variable`, `contrast`, the presets and the types. Token names may still change before 1.0.

## License

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
