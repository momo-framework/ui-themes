import { createPreset } from '../recipe.ts'

export const chakra = createPreset({
  name: 'chakra',
  primary: 'teal',
  surface: 'gray',
  font: {
    sans: 'Inter, "Noto Sans Armenian", system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  fonts: ['@fontsource/inter/400.css', '@fontsource/inter/500.css', '@fontsource/inter/600.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'spacious',
  radius: { sm: '4px', control: '6px', surface: '8px' },
  focus: { width: '3px', offset: '0px' },
  motion: { fast: '100ms', normal: '200ms', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  components: {
    button: { fontWeight: '{font.weight.strong}', pressedOffset: '0px' },
    input: { borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{border.strong}', focusShadow: '0 0 0 1px var(--_ring)' },
    checkbox: { radius: '2px', borderWidth: '2px', borderColor: '{border.default}' },
    switch: { width: '2.25rem', height: '1.25rem', thumb: '1rem' },
    badge: { radius: '2px', fontWeight: '{font.weight.strong}' },
    panel: { borderColor: 'transparent', shadow: '0 1px 3px oklch(0 0 0 / 0.1), 0 1px 2px oklch(0 0 0 / 0.06)' },
    table: { frameBorderColor: 'transparent', headerBackground: '{surface.base}', headerColor: '{text.muted}', headerFontWeight: '{font.weight.strong}' },
    tabs: { gap: '0px', paddingX: '{space.lg}', colorSelected: '{primary.text}' },
    nav: { activeBackground: '{primary.subtle}', activeColor: '{primary.text}' },
  },
})
