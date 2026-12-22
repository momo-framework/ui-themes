# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.5.1] - 2026-12-22

### Added

- The Storybook setup of Momo UI as entries of the package: `storybook/main`, `storybook/preview`, `storybook/manager`, `storybook/docs`, `storybook/language`, `storybook/icons` and two stylesheets, `storybook/stories.css` and `storybook/docs.css`. Eight repositories kept a copy each.
- `virtual:momo-story-icons` gives a Storybook the Lucide icons that its stories name instead of the whole set.
- Optional peers for these entries: `storybook`, `@storybook/vue3-vite`, `@storybook/addon-docs`, `vue`, `react`, `@iconify-json/lucide`. The tokens still need none of them.

### Changed

- The package no longer holds source maps, so the archive is 58 KB instead of 83 KB. The sources are in the repository under the tag of the release.

## [0.5.0] - 2026-12-22

### Added

- `toCss(preset, { scope, base })` writes only the tokens that differ from `base`, one preset or a list, and the tokens built from them. A scope of `material` that changes the density takes 848 bytes instead of 26,222.
- `contrast(foreground, background, page)`: the third colour lies under a transparent background.
- `parse()` reads `#rgba` and `#rrggbbaa` and returns `alpha` when the colour is transparent.

### Changed

- `contrast()` lays a transparent foreground over the background before it measures: `rgba(0, 0, 0, 0)` on white is 1, it was 21. A transparent background without a page under it, and a transparent colour in `luminance()`, throw a `TypeError`.
- Rules of a preset (`css`) written with `scope` stand in `@scope`, so they reach neither the page around the scope nor a scope inside it. A browser without `@scope` draws the scope without these rules, the tokens stay.
- `flatten()` and `toCss()` fail on a reference that one scheme does not define, on a cycle of references and on two paths that give one variable, such as `fooBar` and `foo-bar`. The message names the paths and the scheme.

### Fixed

- `createTheme()` gives back the roles of the preset when a colour replaces `noir`. The light `primary.solid` stayed `{neutral.950}` after `material`, `noir`, `blue`.
- One `surface` after a pair of `light` and `dark` colours both schemes. The dark scheme kept the grey of the pair.
- `dt()` with a preset and `resolve()` read the preset once: 500 calls of `dt()` take 4 ms instead of 1,295 ms.

## [0.4.1] - 2026-12-10

### Added

- The surface `surface.modal` and the token `dialog.background` that uses it: a dialog and a side panel cover the page with their own surface instead of the surface of popups. It is white in the light scheme and `neutral.925` in the dark one, one step above the page, as Fluent and Primer draw dialogs; menus, popovers and toasts stay on `surface.overlay`.

### Changed

- The backdrop of the dark scheme is 50% black instead of 60%: under a side panel the page stays readable and the panel no longer looks washed out against a black page.

## [0.4.0] - 2026-12-06

### Added

- `accent` in a recipe: a second colour for the focus ring and the focused field edge, apart from `primary`. A preset without it rings focus in `primary`, as before.
- The token `switch.thumbChecked`, the size of the thumb of a checked switch. It equals `switch.thumb` unless a preset sets it.

### Changed

- `primer` rings focus and the edge of a focused field in blue, with green primary buttons, as GitHub does. The blue stays when the app changes `primary`.
- `geist` is set in Geist Sans and Geist Mono instead of Inter and the system monospace. Its fonts are `@fontsource/geist-sans` and `@fontsource/geist-mono`; the Nuxt module loads them and warns when they are missing.
- `material` draws the switch at the size of Material 3: a track of 52 by 32 px, a thumb of 16 px that grows to 24 px when checked, and a dialog with corners of 28 px instead of 16 px.


## [0.3.3] - 2026-11-26

### Fixed

- `parse()` and `toHex()` read `lab()`, `lch()`, `oklab()` and `rgb()` next to hex and `oklch()`, percentages and alpha included. A production build minifies `oklch(1 0 0)` into `lab(100% 0 0)`, and every chart of momo-charts failed there with "is not a colour" while it worked under `nuxt dev`.

## [0.3.2] - 2026-11-18

### Fixed

- `primaryColor` and `surfaceTint` read only their own names: `primary: 'constructor'` is a colour string again and `surface: 'toString'` throws the error of an unknown surface instead of taking a function as a tint.

## [0.3.1] - 2026-11-08

### Fixed

- A selected row of a table is a light tint of the primary colour, `color-mix(in oklch, primary 8%, transparent)`, instead of the full `primary.subtle` that turned a dark table green under a bulk selection.

## [0.3.0] - 2026-11-06

### Added

- Sixteen new design languages, twenty three in all: `cupertino`, `primer`, `geist`, `polaris`, `spectrum`, `lightning`, `clarity`, `fiori`, `bootstrap`, `mantine`, `chakra`, `soft`, `paper`, `brutal`, `terminal` and `classic`. They differ in the shape of controls, fields filled or underlined, edges or shadows on surfaces, focus as a halo, a dashed or dotted frame or a line, hard offset and bevelled shadows, the active link and the motion. Every one keeps the contrast with every colour and every grey in both schemes.

## [0.2.0] - 2026-11-06

### Changed

- A preset is a design language now, not a colour. The presets `ani`, `sevan`, `aragats` and `garni` are replaced by `material` (default), `aura`, `lara`, `nora`, `fluent`, `carbon` and `ant`, which differ in the shape of buttons and fields, separation of surfaces by lines or shadows, hover by shade or state layer, focus as a ring, a halo, an inner frame or a line under the field, the active link of the navigation and the insets of menus.
- `createPreset()` takes `primary` and `surface` by name or value, `state: 'layer'`, `ripple`, `elevation` and `fonts`. The option `neutral` is gone, use `surface`.

### Added

- `createTheme(preset, { primary, surface, density, ripple, inputVariant })`: colours, density, ripple and filled fields over any preset. 17 named colours in `colors`, 6 named greys in `surfaces`, `primary: 'noir'` for a monochrome theme, `surface: { light, dark }` for a grey per scheme. Every preset is tested with every colour and every grey in both schemes.
- `light-dark(a, b)` in any token, `extend` for tokens of the app, `css` on a preset and on a component with `dt('path')` checked at build time, written into the `momo.preset` layer.
- `dt(path, preset)` with the variable and the final value per scheme.
- `toCss(preset, { scope })`: tokens for a part of the page that follow the scheme of the root or force their own.
- Semantic tokens `focus.style`, `state.hover`, `state.pressed`, `ripple`, `shadow.floating`; component tokens for state layers, focus shadow of fields, the switch track, tabs, the navigation, the frame of tables and the insets of menus.
- `preset.options` with the primary, surface, density, ripple, fields and fonts a preset was built with.

## [0.1.1] - 2026-11-04

### Fixed

- The tint of `neutral()` fades towards white and black. A chroma that gives a cool grey in the middle made the light page of `ani` visibly blue; the page and the darkest surfaces are now close to pure grey and the contrast of every preset is unchanged within 0.1.

## [0.1.0] - 2026-11-04

### Added

- Token model in three levels: `primitive` scales, `semantic` roles with `light` and `dark` schemes, tokens per component. References in braces become `var()`, an unknown reference fails with the preset and the path.
- `palette()` and `neutral()`: scales on a fixed OKLCH lightness ladder, fitted to sRGB by lowering chroma.
- `createPreset()` from a brand colour, greys, fonts, density and radii; `definePreset()` with deep overrides.
- `toCss()` with a cascade layer, dark mode by OS setting, `data-theme` or both, any prefix and root.
- Presets `ani`, `sevan`, `aragats`, `garni`, each tested for WCAG contrast in both schemes.
- `contrast()`, `luminance()`, `resolve()` for tools and tests.
