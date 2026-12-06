import { createPreset } from '../recipe.ts'

export const nora = createPreset({
  name: 'nora',
  primary: 'blue',
  surface: 'gray',
  font: {
    sans: '"IBM Plex Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  fonts: ['@fontsource/ibm-plex-sans/400.css', '@fontsource/ibm-plex-sans/500.css', '@fontsource/ibm-plex-sans/600.css', '@fontsource/ibm-plex-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '2px', control: '2px', surface: '3px' },
  focus: { width: '2px', offset: '1px' },
  motion: { fast: '90ms', normal: '140ms' },
  components: {
    button: { pressedOffset: '0px' },
    checkbox: { radius: '1px' },
    switch: { thumbShadow: 'none' },
    table: { headerBackground: '{surface.sunken}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}' },
    overlay: { paddingX: '0px', paddingY: '{space.xxs}', itemRadius: '0px', itemPaddingX: '{space.md}' },
    nav: { radius: '0px', indicator: '3px', activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
