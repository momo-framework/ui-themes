import { createPreset } from '../recipe.ts'

export const lara = createPreset({
  name: 'lara',
  primary: 'indigo',
  surface: 'slate',
  font: {
    sans: '"Source Sans 3", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"Source Code Pro", ui-monospace, monospace',
  },
  fonts: ['@fontsource/source-sans-3/400.css', '@fontsource/source-sans-3/600.css', '@fontsource/source-sans-3/700.css', '@fontsource/source-code-pro/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css', '@fontsource/noto-sans-armenian/700.css'],
  density: 'spacious',
  radius: { sm: '4px', control: '6px', surface: '6px' },
  focus: { width: '3px', offset: '2px' },
  components: {
    button: { fontWeight: '{font.weight.strong}' },
    input: { focusShadow: '0 0 0 0.2rem color-mix(in oklab, var(--_ring) 25%, transparent)' },
    panel: { borderColor: '{border.default}' },
    table: {
      frameBorderColor: '{border.default}',
      headerColor: '{text.default}',
      headerFontWeight: '{font.weight.strong}',
      headerFontSize: '{font.size.sm}',
      rowStripe: '{surface.raised}',
    },
    tabs: { gap: '0px', paddingX: '{space.lg}', colorSelected: '{primary.text}' },
  },
})
