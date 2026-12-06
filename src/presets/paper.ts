import { createPreset } from '../recipe.ts'

export const paper = createPreset({
  name: 'paper',
  primary: 'oklch(0.5 0.12 30)',
  surface: 'stone',
  font: {
    sans: 'Charter, "Iowan Old Style", "Noto Serif", Georgia, "Noto Serif Armenian", serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'spacious',
  radius: { sm: '2px', control: '2px', surface: '2px' },
  focus: { width: '2px', offset: '3px' },
  motion: { fast: '120ms', normal: '220ms', slow: '360ms' },
  elevation: {
    light: { raised: 'none', overlay: '0 1px 2px oklch(0.3 0.02 56 / 0.12), 0 6px 20px oklch(0.3 0.02 56 / 0.1)', floating: '0 2px 4px oklch(0.3 0.02 56 / 0.12), 0 20px 48px oklch(0.3 0.02 56 / 0.16)' },
  },
  components: {
    button: { fontWeight: '{font.weight.regular}', letterSpacing: '0.02em', pressedOffset: '0px', outlineBorder: '{text.default}' },
    input: { background: 'transparent', borderColor: 'transparent', borderBottomColor: '{border.strong}', borderColorHover: 'transparent', radius: '0px', focusShadow: 'inset 0 -1px 0 var(--_ring)' },
    badge: { fontWeight: '{font.weight.regular}' },
    panel: { borderColor: '{border.default}', background: '{surface.canvas}' },
    table: { frameBorderColor: 'transparent', headerBackground: 'transparent', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}', borderColor: '{border.default}' },
    tabs: { gap: '{space.xl}', paddingX: '0px', colorSelected: '{text.default}', indicator: '1px', indicatorRadius: '0px' },
    nav: { activeBackground: 'transparent', activeColor: '{primary.text}', indicator: '2px' },
  },
})
