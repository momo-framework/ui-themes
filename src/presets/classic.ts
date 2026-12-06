import { createPreset } from '../recipe.ts'

export const classic = createPreset({
  name: 'classic',
  primary: 'oklch(0.4 0.2 264)',
  surface: { hue: 90, chroma: 0.004 },
  font: {
    sans: 'Tahoma, Verdana, "Segoe UI", "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: '"Courier New", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'compact',
  radius: { sm: '0px', control: '0px', surface: '0px' },
  focus: { width: '1px', offset: '-4px', style: 'dotted' },
  motion: { fast: '0ms', normal: '0ms', slow: '0ms', easing: 'linear', enter: 'linear', exit: 'linear' },
  elevation: {
    light: {
      raised: 'inset -1px -1px 0 oklch(0.4 0 0), inset 1px 1px 0 oklch(1 0 0)',
      overlay: 'inset -1px -1px 0 oklch(0.25 0 0), inset 1px 1px 0 oklch(0.95 0 0), 2px 2px 0 oklch(0 0 0 / 0.3)',
      floating: 'inset -1px -1px 0 oklch(0.25 0 0), inset 1px 1px 0 oklch(0.95 0 0), 4px 4px 0 oklch(0 0 0 / 0.3)',
    },
    dark: {
      raised: 'inset -1px -1px 0 oklch(0.1 0 0), inset 1px 1px 0 oklch(0.5 0 0)',
      overlay: 'inset -1px -1px 0 oklch(0.1 0 0), inset 1px 1px 0 oklch(0.5 0 0), 2px 2px 0 oklch(0 0 0 / 0.5)',
      floating: 'inset -1px -1px 0 oklch(0.1 0 0), inset 1px 1px 0 oklch(0.5 0 0), 4px 4px 0 oklch(0 0 0 / 0.5)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.regular}', shadow: '{shadow.raised}', outlineBorder: '{border.strong}', pressedOffset: '1px' },
    input: { borderColor: '{border.strong}', borderBottomColor: '{border.strong}', borderColorHover: '{border.strong}', focusShadow: 'inset 1px 1px 0 {text.muted}' },
    checkbox: { radius: '0px' },
    switch: { thumbShadow: '{shadow.raised}' },
    badge: { radius: '0px' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: '{border.strong}', headerBackground: '{surface.raised}', headerColor: '{text.default}', headerFontWeight: '{font.weight.regular}', borderColor: '{border.default}' },
    overlay: { borderColor: 'transparent', paddingX: '2px', paddingY: '2px', itemRadius: '0px' },
    dialog: { padding: '{space.md}' },
    tooltip: { radius: '0px', background: '{warning.subtle}', color: '{text.default}' },
    tabs: { gap: '0px', paddingX: '{space.md}', colorSelected: '{text.default}', indicator: '0px' },
    nav: { radius: '0px', activeBackground: '{primary.solid}', activeColor: '{primary.contrast}' },
  },
})
