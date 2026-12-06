import { createPreset } from '../recipe.ts'

export const aura = createPreset({
  name: 'aura',
  primary: 'emerald',
  surface: 'zinc',
  font: {
    sans: 'Inter, "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  fonts: ['@fontsource/inter/400.css', '@fontsource/inter/500.css', '@fontsource/inter/600.css', '@fontsource/jetbrains-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'comfortable',
  radius: { sm: '4px', control: '6px', surface: '10px' },
  focus: { width: '2px', offset: '2px' },
  components: {
    button: { shadow: '{shadow.raised}' },
    input: {
      borderColor: '{border.default}',
      borderBottomColor: '{border.default}',
      borderColorHover: '{border.strong}',
      borderColorFocus: '{focus.ring}',
      focusShadow: '0 0 0 3px color-mix(in oklab, var(--_ring) 25%, transparent)',
    },
    checkbox: { borderColor: '{border.strong}' },
    panel: { shadow: '{shadow.raised}' },
    table: { headerBackground: '{surface.base}' },
    nav: { activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
