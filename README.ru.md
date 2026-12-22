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
  <b>Дизайн-токены Momo UI.</b><br/>
  Двадцать три языка дизайна в виде пресетов, primary и surface отдельно, светлая и тёмная схемы, всё статичными CSS-переменными.
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · 🇷🇺 Русский · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Возможности

- Пресет задаёт язык дизайна, а не цвет: `material` (по умолчанию), `aura`, `lara`, `nora`, `fluent`, `carbon`, `ant`, `cupertino`, `primer`, `geist`, `polaris`, `spectrum`, `lightning`, `clarity`, `fiori`, `bootstrap`, `mantine`, `chakra`, `soft`, `paper`, `brutal`, `terminal`, `classic` отличаются формой контролов, тем, как отделяются поверхности, видом наведения, нажатия и фокуса, навигацией и меню
- Primary и surface выбираются отдельно от пресета, как в конфигураторе PrimeVue: 17 именованных цветов (`teal`, `indigo`, любой hex или `oklch()`), `noir` для монохромной темы, 6 именованных серых (`slate`, `zinc`, `stone`), свой серый для каждой схемы
- Плотность (`compact`, `comfortable`, `spacious`), ripple и залитые поля переключаются у любого пресета
- `createTheme(material, { primary: 'teal', surface: 'stone', density: 'compact' })` сохраняет контраст: каждый пресет проверен тестами с каждым цветом и каждым серым в обеих схемах, текст от 4,5:1 до 7:1, края и фокус от 3:1
- Три уровня токенов: `primitive`, `semantic` со схемами `light` и `dark`, компоненты; `{primary.600}` становится `var(--m-primary-600)`, ссылка в никуда роняет сборку
- `light-dark(a, b)` в любом токене, `extend` для своих токенов, `css` с `dt('button.radius')` для правил пресета, `dt()` для токена в JavaScript
- `toCss()` пишет статичный CSS в каскадный слой, тёмная схема по системе, по `data-theme` или по обоим; `scope` даёт части страницы свою тему, `base` оставляет в ней только отличия от другого пресета: 848 байт вместо 26 222 при смене плотности
- Ни зависимостей, ни фреймворка: CSS собирается в Node, при сборке или сервером

## Зачем

PrimeVue показал, как отделить стили от компонентов, но приложению с многими клиентами и брендами мешают четыре вещи. Тему считает JavaScript в браузере, поэтому при рендере на сервере бывает вспышка. Цвета входят в пресет, и новый primary означает одиннадцать ступеней руками без проверки контраста. Тема глобальная, свои токены можно дать максимум одному компоненту. Плотности и направления в модели нет. Здесь CSS статичный, цвета вынесены в отдельную ось с проверкой контраста для каждого, поддерево может взять другой пресет, а плотность, ripple и RTL переключаются.

## Быстрый старт

```ts
import { createTheme, definePreset, material, toCss } from '@momo-framework/themes'

const clinic = createTheme(material, { primary: 'teal', surface: { light: 'stone', dark: 'zinc' }, density: 'compact' })

const branded = definePreset(clinic, {
  semantic: { focus: { style: 'dashed' } },
  components: { panel: { background: 'light-dark({neutral.0}, {neutral.925})' } },
})

const css = toCss(branded, { dark: 'system' })
```

## Пресеты

| Пресет | По мотивам | Контролы | Поверхности | Наведение и фокус | Шрифт |
| --- | --- | --- | --- | --- | --- |
| `material` | Material Design 3, Google Workspace | кнопки-пилюли, поля 4 px | мягкие тени | слои состояний, ripple | Roboto |
| `aura` | PrimeVue Aura, shadcn/ui | 6 px | линии, лёгкая тень | ореол вокруг фокуса | Inter |
| `lara` | PrimeVue Lara, Bootstrap | 6 px, просторно | рамки, полосатые таблицы | широкий ореол primary | Source Sans 3 |
| `nora` | PrimeVue Nora, корпоративные консоли | 2 px, плотно | линии | полоса у активной ссылки | IBM Plex Sans |
| `fluent` | Microsoft Fluent 2 | 4 px, полужирный | тени слоями | акцентная линия под полем | Segoe UI, Noto Sans |
| `carbon` | IBM Carbon | квадратные | залитые поля, без рамок | рамка фокуса внутрь | IBM Plex Sans |
| `ant` | Ant Design | 6 px, высота 32 px | линии | тонкий ореол, primary при наведении | системные |
| `cupertino` | Apple Human Interface Guidelines | 10 px, просторно, залитые поля | мягкие тонкие тени | широкий ореол, пружинная анимация | системный (SF) |
| `primer` | GitHub Primer | 6 px, плотно | рамки, плоско | синий фокус внутрь при зелёных кнопках, полоса у активной ссылки | системные |
| `geist` | Vercel Geist | 6 px, чёрный primary | тонкие кольца вместо рамок | серый ореол | Geist Sans, Geist Mono |
| `polaris` | Shopify Polaris | 8 px, кнопки с фаской | карточки с тенью по краю | серая активная ссылка | Inter |
| `spectrum` | Adobe Spectrum | кнопки-пилюли, края 2 px | линии | маленький переключатель, широкие вкладки | Source Sans 3 |
| `lightning` | Salesforce Lightning | 4 px, плотно | рамки и плоские тени | свечение фокуса, полоса у активной ссылки | системные |
| `clarity` | VMware Clarity | 3 px, кнопки капсом | линии | линия под полем | Noto Sans |
| `fiori` | SAP Fiori Horizon | 8 px | тени слоями | активная ссылка primary с полосой | системный (72) |
| `bootstrap` | Bootstrap 5 | 6 px | рамки, полосатые таблицы | ореол 0.25 rem, залитая активная ссылка | системные |
| `mantine` | Mantine | 4 px, жирные кнопки | рамки, лёгкая тень | без кольца вокруг полей | системные |
| `chakra` | Chakra UI | 6 px, просторно | карточки на тенях | кольцо 3 px | Inter |
| `soft` | дружелюбные приложения | от 14 до 24 px, кнопки-пилюли | большие мягкие тени | пружинная анимация | скруглённый системный, Inter |
| `paper` | редакционный и печатный | 2 px, поля линией | бумажные поверхности без теней | тонкая линия под полем | с засечками |
| `brutal` | необрутализм | квадратные, чёрные края 2 px | жёсткие смещённые тени | кнопка сдвигается при нажатии | IBM Plex Sans |
| `terminal` | консоли и терминалы | квадратные, плотно | одиночные линии | пунктирный фокус, без анимации | IBM Plex Mono |
| `classic` | рабочий стол девяностых | квадратные, с фаской | выпуклые и вдавленные фаски | точечный фокус внутри, без анимации | Tahoma, Verdana |

Каждый пресет перечисляет файлы своих шрифтов в `options.fonts`; `@momo-framework/nuxt` подключает те, что установлены.

## Storybook

У всех Storybook в Momo UI одна настройка, её может взять и ваш пакет. `.storybook/main.ts` и `.storybook/preview.ts`:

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

- Панель меняет пресет, основной цвет, поверхности, плотность, волну, поля, схему, направление и язык каждой истории
- `follow(app, config)` из `storybook/preview` передаёт приложению язык панели и перестаёт, когда приложение размонтировано
- `virtual:momo-story-icons` содержит только те иконки Lucide, которые названы в историях
- `momoManager(site)` из `storybook/manager` красит рамку Storybook и переводит её на русский
- `tags` остаются в самом `preview.ts`: Storybook читает их из исходника файла, а не из результата вызова

Нужны Storybook 11 и Vue 3.5. Storybook, Vue, React и `@iconify-json/lucide` указаны как необязательные peer-зависимости, поэтому приложение, которому нужны только токены, их не ставит.

## Разработка

```bash
pnpm install
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run build
```

## Статус

0.5, поддерживается. Публичный API: `createTheme`, `createPreset`, `definePreset`, `palette`, `neutral`, `colors`, `surfaces`, `toCss`, `flatten`, `resolve`, `dt`, `token`, `variable`, `contrast`, пресеты и типы. Имена токенов ещё могут измениться до 1.0.

## Лицензия

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
