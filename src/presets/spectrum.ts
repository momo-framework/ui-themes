import { createPreset } from '../recipe.ts'

export const spectrum = createPreset({
  name: 'spectrum',
  primary: 'oklch(0.55 0.2 262)',
  surface: 'gray',
  font: {
    sans: '"Source Sans 3", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"Source Code Pro", ui-monospace, monospace',
  },
  fonts: ['@fontsource/source-sans-3/400.css', '@fontsource/source-sans-3/600.css', '@fontsource/source-sans-3/700.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css', '@fontsource/noto-sans-armenian/700.css'],
  density: 'comfortable',
  radius: { sm: '4px', control: '8px', surface: '10px' },
  focus: { width: '2px', offset: '2px' },
  motion: { fast: '130ms', normal: '160ms', easing: 'cubic-bezier(0.45, 0, 0.4, 1)' },
  components: {
    button: { radius: '{radius.full}', fontWeight: '{font.weight.strong}', borderWidth: '2px', outlineBorder: '{border.strong}', pressedOffset: '0px' },
    input: { borderColor: '{border.strong}', borderBottomColor: '{border.strong}', borderColorHover: '{text.muted}', focusShadow: '0 0 0 1px var(--_ring)' },
    checkbox: { radius: '2px', borderWidth: '2px' },
    switch: { width: '2rem', height: '1rem', thumb: '0.625rem', track: '{border.strong}', thumbShadow: 'none' },
    badge: { radius: '4px' },
    panel: { borderColor: '{border.default}' },
    table: { headerBackground: '{surface.base}', headerColor: '{text.muted}', headerFontWeight: '{font.weight.strong}', borderColor: '{border.default}' },
    tabs: { gap: '{space.xl}', paddingX: '0px', colorSelected: '{text.default}', indicator: '2px', indicatorRadius: '1px' },
    nav: { activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
