import { createPreset } from '../recipe.ts'

export const terminal = createPreset({
  name: 'terminal',
  primary: 'oklch(0.55 0.16 150)',
  surface: 'neutral',
  font: {
    sans: '"IBM Plex Mono", "Noto Sans Armenian", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
    mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  fonts: ['@fontsource/ibm-plex-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '0px', control: '0px', surface: '0px' },
  focus: { width: '1px', offset: '2px', style: 'dashed' },
  motion: { fast: '0ms', normal: '60ms', slow: '120ms', easing: 'linear', enter: 'linear', exit: 'linear' },
  elevation: {
    light: { raised: 'none', overlay: '0 0 0 1px {border.strong}', floating: '0 0 0 1px {border.strong}' },
    dark: { raised: 'none', overlay: '0 0 0 1px {border.strong}', floating: '0 0 0 1px {border.strong}' },
  },
  components: {
    button: { fontWeight: '{font.weight.regular}', textTransform: 'lowercase', pressedOffset: '0px', outlineBorder: '{border.strong}' },
    input: { borderColor: '{border.strong}', borderBottomColor: '{border.strong}', focusShadow: 'none' },
    checkbox: { radius: '0px' },
    switch: { thumbShadow: 'none' },
    badge: { radius: '0px', fontWeight: '{font.weight.regular}' },
    panel: { borderColor: '{border.default}' },
    table: { frameBorderColor: '{border.default}', headerBackground: '{surface.base}', headerColor: '{primary.text}', headerFontWeight: '{font.weight.regular}', borderColor: '{border.subtle}' },
    overlay: { borderColor: '{border.strong}', paddingX: '0px', paddingY: '0px', itemRadius: '0px' },
    tooltip: { radius: '0px' },
    tabs: { gap: '{space.md}', colorSelected: '{primary.text}', indicatorRadius: '0px' },
    nav: { radius: '0px', activeBackground: 'transparent', activeColor: '{primary.text}', indicator: '2px' },
  },
})
