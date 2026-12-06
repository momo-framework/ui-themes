import { createPreset } from '../recipe.ts'

export const clarity = createPreset({
  name: 'clarity',
  primary: 'oklch(0.52 0.13 245)',
  surface: 'slate',
  font: {
    sans: '"Noto Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  fonts: ['@fontsource/noto-sans/400.css', '@fontsource/noto-sans/600.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '3px', control: '3px', surface: '3px' },
  focus: { width: '2px', offset: '1px' },
  components: {
    button: { fontWeight: '{font.weight.strong}', letterSpacing: '0.06em', textTransform: 'uppercase', outlineBorder: '{primary.solid}', pressedOffset: '0px' },
    input: { background: 'transparent', borderColor: 'transparent', borderBottomColor: '{border.strong}', borderColorHover: 'transparent', radius: '0px', focusShadow: 'inset 0 -2px 0 var(--_ring)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: '{border.default}' },
    table: { frameBorderColor: '{border.default}', headerBackground: '{surface.raised}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', borderColor: '{border.default}' },
    tabs: { gap: '{space.lg}', paddingX: '0px', colorSelected: '{text.default}', indicator: '3px', indicatorRadius: '0px' },
    nav: { radius: '0px', activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
