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
  <b>Momo UI-ի դիզայն-թոքենները։</b><br/>
  Դիզայնի քսաներեք լեզու՝ որպես պրեսեթներ, primary և surface առանձին, լուսավոր և մութ սխեմաներ, ստատիկ CSS փոփոխականներով։
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇦🇲 Հայերեն
</div>

---

## Հնարավորություններ

- Պրեսեթը դիզայնի լեզու է, ոչ թե գույն․ `material` (լռելյայն), `aura`, `lara`, `nora`, `fluent`, `carbon`, `ant`, `cupertino`, `primer`, `geist`, `polaris`, `spectrum`, `lightning`, `clarity`, `fiori`, `bootstrap`, `mantine`, `chakra`, `soft`, `paper`, `brutal`, `terminal`, `classic` տարբերվում են կառավարման տարրերի ձևով, մակերեսների բաժանմամբ, hover-ի, սեղմման և ֆոկուսի տեսքով, նավիգացիայով և մենյուներով
- Primary-ն և surface-ը ընտրվում են պրեսեթից առանձին, ինչպես PrimeVue-ի կոնֆիգուրատորում․ 17 անվանված գույն (`teal`, `indigo`, ցանկացած hex կամ `oklch()`), `noir` միագույն թեմայի համար, 6 անվանված մոխրագույն (`slate`, `zinc`, `stone`), յուրաքանչյուր սխեմայի համար իր մոխրագույնը
- Խտությունը (`compact`, `comfortable`, `spacious`), ripple-ը և լցված դաշտերը փոխարկվում են ցանկացած պրեսեթում
- `createTheme(material, { primary: 'teal', surface: 'stone', density: 'compact' })` պահպանում է կոնտրաստը․ յուրաքանչյուր պրեսեթ թեստավորված է յուրաքանչյուր գույնով և մոխրագույնով երկու սխեմաներում, տեքստը 4,5:1-ից մինչև 7:1, եզրերն ու ֆոկուսը 3:1-ից
- Տոկենների երեք մակարդակ․ `primitive`, `semantic`՝ `light` և `dark` սխեմաներով, կոմպոնենտներ․ `{primary.600}`-ը դառնում է `var(--m-primary-600)`, գոյություն չունեցող հղումը կանգնեցնում է build-ը
- `light-dark(a, b)` ցանկացած տոկենում, `extend` սեփական տոկենների համար, `css`՝ `dt('button.radius')`-ով պրեսեթի կանոնների համար, `dt()` տոկենի համար JavaScript-ում
- `toCss()`-ը գրում է ստատիկ CSS cascade layer-ում, մութ սխեման ըստ համակարգի, ըստ `data-theme`-ի կամ երկուսի․ `scope`-ը էջի մի մասին տալիս է իր թեման, `base`-ը դրանում թողնում է միայն մյուս պրեսեթից տարբերվողը՝ 848 բայթ 26 222-ի փոխարեն խտությունը փոխելիս
- Ոչ կախվածություններ, ոչ ֆրեյմվորք․ CSS-ը հավաքվում է Node-ում, build-ի ժամանակ կամ սերվերում

## Ինչու

PrimeVue-ն ցույց տվեց, թե ինչպես առանձնացնել ոճերը կոմպոնենտներից, բայց բազմաթիվ հաճախորդներով և բրենդներով հավելվածին խանգարում են չորս բան։ Թեման հաշվում է JavaScript-ը բրաուզերում, ուստի սերվերային ռենդերի ժամանակ լինում է բռնկում։ Գույները պրեսեթի մաս են, և նոր primary-ն նշանակում է տասնմեկ քայլ ձեռքով՝ առանց կոնտրաստի ստուգման։ Թեման գլոբալ է, սեփական տոկենները հասնում են առավելագույնը մեկ կոմպոնենտի։ Խտությունն ու ուղղությունը մոդելում չկան։ Այստեղ CSS-ը ստատիկ է, գույները առանձին առանցք են՝ յուրաքանչյուրի կոնտրաստի ստուգմամբ, ենթածառը կարող է վերցնել այլ պրեսեթ, իսկ խտությունը, ripple-ը և RTL-ը փոխարկվում են։

## Արագ մեկնարկ

```ts
import { createTheme, definePreset, material, toCss } from '@momo-framework/themes'

const clinic = createTheme(material, { primary: 'teal', surface: { light: 'stone', dark: 'zinc' }, density: 'compact' })

const branded = definePreset(clinic, {
  semantic: { focus: { style: 'dashed' } },
  components: { panel: { background: 'light-dark({neutral.0}, {neutral.925})' } },
})

const css = toCss(branded, { dark: 'system' })
```

## Պրեսեթներ

| Պրեսեթ | Ոգով | Կառավարման տարրեր | Մակերեսներ | Hover և ֆոկուս | Տառատեսակ |
| --- | --- | --- | --- | --- | --- |
| `material` | Material Design 3, Google Workspace | հաբաձև կոճակներ, 4 px դաշտեր | փափուկ ստվերներ | վիճակի շերտեր, ripple | Roboto |
| `aura` | PrimeVue Aura, shadcn/ui | 6 px | գծեր, թեթև ստվեր | լուսապսակ ֆոկուսի շուրջ | Inter |
| `lara` | PrimeVue Lara, Bootstrap | 6 px, ընդարձակ | շրջանակներ, գծավոր աղյուսակներ | լայն primary լուսապսակ | Source Sans 3 |
| `nora` | PrimeVue Nora, կորպորատիվ կոնսոլներ | 2 px, խիտ | գծեր | գիծ ակտիվ հղման մոտ | IBM Plex Sans |
| `fluent` | Microsoft Fluent 2 | 4 px, կիսահաստ | շերտավոր ստվերներ | ակցենտային գիծ դաշտի տակ | Segoe UI, Noto Sans |
| `carbon` | IBM Carbon | քառակուսի | լցված դաշտեր, առանց շրջանակի | ներքին ֆոկուսի շրջանակ | IBM Plex Sans |
| `ant` | Ant Design | 6 px, 32 px բարձրություն | գծեր | բարակ լուսապսակ, primary hover | համակարգային |
| `cupertino` | Apple Human Interface Guidelines | 10 px, ընդարձակ, լցված դաշտեր | փափուկ բարակ ստվերներ | լայն լուսապսակ, զսպանակավոր շարժում | համակարգային (SF) |
| `primer` | GitHub Primer | 6 px, խիտ | շրջանակներ, հարթ | կապույտ ներքին ֆոկուս կանաչ կոճակների կողքին, գիծ ակտիվ հղման մոտ | համակարգային |
| `geist` | Vercel Geist | 6 px, սև primary | բարակ օղակներ շրջանակների փոխարեն | մոխրագույն լուսապսակ | Geist Sans, Geist Mono |
| `polaris` | Shopify Polaris | 8 px, թեքեզրով կոճակներ | քարտեր եզրային ստվերով | մոխրագույն ակտիվ հղում | Inter |
| `spectrum` | Adobe Spectrum | հաբաձև կոճակներ, 2 px եզրեր | գծեր | փոքր փոխարկիչ, լայն ներդիրներ | Source Sans 3 |
| `lightning` | Salesforce Lightning | 4 px, խիտ | շրջանակներ և հարթ ստվերներ | ֆոկուսի փայլ, գիծ ակտիվ հղման մոտ | համակարգային |
| `clarity` | VMware Clarity | 3 px, մեծատառ կոճակներ | գծեր | գիծ դաշտի տակ | Noto Sans |
| `fiori` | SAP Fiori Horizon | 8 px | շերտավոր ստվերներ | primary ակտիվ հղում գծով | համակարգային (72) |
| `bootstrap` | Bootstrap 5 | 6 px | շրջանակներ, գծավոր աղյուսակներ | 0.25 rem լուսապսակ, լցված ակտիվ հղում | համակարգային |
| `mantine` | Mantine | 4 px, թավ կոճակներ | շրջանակներ, թեթև ստվեր | առանց օղակի դաշտերի շուրջ | համակարգային |
| `chakra` | Chakra UI | 6 px, ընդարձակ | քարտեր ստվերների վրա | 3 px օղակ | Inter |
| `soft` | բարեհամբույր հավելվածներ | 14-ից 24 px, հաբաձև կոճակներ | մեծ փափուկ ստվերներ | զսպանակավոր շարժում | կլորացված համակարգային, Inter |
| `paper` | խմբագրական և տպագրական | 2 px, դաշտեր գծով | թղթային մակերեսներ առանց ստվերի | բարակ գիծ դաշտի տակ | սերիֆ |
| `brutal` | նեոբրուտալիզմ | քառակուսի, 2 px սև եզրեր | կոշտ շեղված ստվերներ | սեղմելիս կոճակը տեղաշարժվում է | IBM Plex Sans |
| `terminal` | կոնսոլներ և տերմինալներ | քառակուսի, խիտ | միայնակ գծեր | կետագծային ֆոկուս, առանց շարժման | IBM Plex Mono |
| `classic` | իննսունականների աշխատասեղան | քառակուսի, թեքեզրով | ուռուցիկ և ներճկված եզրեր | կետավոր ներքին ֆոկուս, առանց շարժման | Tahoma, Verdana |

Յուրաքանչյուր պրեսեթ իր տառատեսակների ֆայլերը թվարկում է `options.fonts`-ում․ `@momo-framework/nuxt`-ը միացնում է տեղադրվածները։

## Storybook

Momo UI-ի բոլոր Storybook-ներն ունեն մեկ կարգավորում, այն կարող է վերցնել նաև ձեր փաթեթը։ `.storybook/main.ts` և `.storybook/preview.ts`․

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

- Վահանակը փոխում է յուրաքանչյուր պատմության պրեսեթը, հիմնական գույնը, մակերեսները, խտությունը, ալիքը, դաշտերը, սխեման, ուղղությունը և լեզուն
- `follow(app, config)`-ը `storybook/preview`-ից հավելվածին փոխանցում է վահանակի լեզուն և դադարում է, երբ հավելվածն անջատվում է
- `virtual:momo-story-icons`-ը պարունակում է միայն Lucide-ի այն պատկերակները, որոնք նշված են պատմություններում
- `momoManager(site)`-ը `storybook/manager`-ից գունավորում է Storybook-ի շրջանակը և թարգմանում այն ռուսերեն
- `tags`-ը մնում է հենց `preview.ts`-ում․ Storybook-ը դրանք կարդում է ֆայլի սկզբնական կոդից, ոչ թե կանչի արդյունքից

Պետք են Storybook 11 և Vue 3.5։ Storybook-ը, Vue-ն, React-ը և `@iconify-json/lucide`-ը ոչ պարտադիր peer կախվածություններ են, ուստի միայն տոկեններ օգտագործող հավելվածը դրանք չի տեղադրում։

## Մշակում

```bash
pnpm install
pnpm run lint
pnpm run typecheck
pnpm run test
pnpm run build
```

## Կարգավիճակ

0.5, աջակցվում է։ Հանրային API․ `createTheme`, `createPreset`, `definePreset`, `palette`, `neutral`, `colors`, `surfaces`, `toCss`, `flatten`, `resolve`, `dt`, `token`, `variable`, `contrast`, պրեսեթները և տիպերը։ Տոկենների անունները կարող են փոխվել մինչև 1.0։

## Լիցենզիա

[AGPL-3.0-or-later](LICENSE).

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
