import { createPreset } from '../recipe.ts'

export const carbon = createPreset({
  name: 'carbon',
  primary: 'oklch(0.53 0.23 262)',
  surface: 'neutral',
  font: {
    sans: '"IBM Plex Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  fonts: ['@fontsource/ibm-plex-sans/400.css', '@fontsource/ibm-plex-sans/600.css', '@fontsource/ibm-plex-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'comfortable',
  radius: { sm: '0px', control: '0px', surface: '0px' },
  focus: { width: '2px', offset: '-2px' },
  motion: { fast: '70ms', normal: '110ms', easing: 'cubic-bezier(0.2, 0, 0.38, 0.9)', enter: 'cubic-bezier(0, 0, 0.38, 0.9)', exit: 'cubic-bezier(0.2, 0, 1, 0.9)' },
  components: {
    button: { fontWeight: '{font.weight.regular}', pressedOffset: '0px', outlineBorder: '{primary.solid}' },
    input: {
      background: '{surface.raised}',
      borderColor: 'transparent',
      borderBottomColor: '{border.strong}',
      borderColorHover: 'transparent',
      focusShadow: 'inset 0 0 0 2px var(--_ring)',
    },
    checkbox: { radius: '1px', borderColor: '{text.default}' },
    switch: { width: '3rem', height: '1.5rem', thumb: '1.125rem', thumbShadow: 'none', trackChecked: '{positive.solid}' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: 'transparent', background: '{surface.raised}' },
    table: { frameBorderColor: 'transparent', headerBackground: '{surface.active}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}', borderColor: '{border.default}' },
    overlay: { borderColor: 'transparent', paddingX: '0px', paddingY: '0px', itemRadius: '0px', itemPaddingX: '{space.lg}' },
    dialog: { padding: '{space.xl}' },
    tooltip: { radius: '2px' },
    tabs: { gap: '0px', paddingX: '{space.lg}', colorSelected: '{text.default}', indicator: '2px', indicatorRadius: '0px' },
    nav: { radius: '0px', indicator: '4px', activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
