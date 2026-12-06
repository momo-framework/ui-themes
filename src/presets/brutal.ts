import { createPreset } from '../recipe.ts'

export const brutal = createPreset({
  name: 'brutal',
  primary: 'oklch(0.55 0.25 290)',
  surface: 'stone',
  font: {
    sans: '"IBM Plex Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  fonts: ['@fontsource/ibm-plex-sans/400.css', '@fontsource/ibm-plex-sans/600.css', '@fontsource/ibm-plex-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'comfortable',
  radius: { sm: '0px', control: '0px', surface: '0px' },
  focus: { width: '3px', offset: '2px' },
  motion: { fast: '60ms', normal: '90ms', easing: 'steps(3)', enter: 'linear', exit: 'linear' },
  elevation: {
    light: {
      raised: '4px 4px 0 oklch(0.15 0 0)',
      overlay: '6px 6px 0 oklch(0.15 0 0)',
      floating: '10px 10px 0 oklch(0.15 0 0)',
    },
    dark: {
      raised: '4px 4px 0 oklch(0.85 0 0)',
      overlay: '6px 6px 0 oklch(0.85 0 0)',
      floating: '10px 10px 0 oklch(0.85 0 0)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.strong}', borderWidth: '2px', shadow: '3px 3px 0 {text.default}', shadowHover: '1px 1px 0 {text.default}', outlineBorder: '{text.default}', outlineBorderHover: '{text.default}', pressedOffset: '2px' },
    input: { borderWidth: '2px', borderColor: '{text.default}', borderBottomColor: '{text.default}', borderColorHover: '{text.default}', focusShadow: '3px 3px 0 var(--_ring)' },
    checkbox: { borderWidth: '2px', borderColor: '{text.default}' },
    switch: { trackBorderWidth: '2px', trackBorderColor: '{text.default}', track: '{surface.base}', thumbColor: '{text.default}', thumbShadow: 'none' },
    badge: { fontWeight: '{font.weight.strong}' },
    panel: { borderColor: '{text.default}', shadow: '{shadow.raised}' },
    table: { frameBorderColor: '{text.default}', shadow: '{shadow.raised}', headerBackground: '{warning.subtle}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', borderColor: '{text.default}' },
    overlay: { borderColor: '{text.default}', paddingX: '0px', paddingY: '0px', itemRadius: '0px' },
    tooltip: { radius: '0px' },
    tabs: { gap: '0px', paddingX: '{space.lg}', colorSelected: '{text.default}', indicator: '4px', indicatorRadius: '0px' },
    nav: { radius: '0px', activeBackground: '{warning.subtle}', activeColor: '{text.default}', indicator: '4px' },
  },
})
