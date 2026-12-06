import { createPreset } from '../recipe.ts'

export const fluent = createPreset({
  name: 'fluent',
  primary: 'oklch(0.52 0.15 252)',
  surface: 'neutral',
  font: {
    sans: '"Segoe UI Variable Text", "Segoe UI", "Noto Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"Cascadia Mono", Consolas, ui-monospace, monospace',
  },
  fonts: ['@fontsource/noto-sans/400.css', '@fontsource/noto-sans/600.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '2px', control: '4px', surface: '8px' },
  focus: { width: '2px', offset: '1px' },
  motion: { fast: '100ms', normal: '200ms', easing: 'cubic-bezier(0.33, 0, 0.67, 1)', enter: 'cubic-bezier(0.1, 0.9, 0.2, 1)' },
  elevation: {
    light: {
      raised: '0 0 2px oklch(0 0 0 / 0.12), 0 1px 2px oklch(0 0 0 / 0.14)',
      overlay: '0 0 2px oklch(0 0 0 / 0.12), 0 8px 16px oklch(0 0 0 / 0.14)',
      floating: '0 0 8px oklch(0 0 0 / 0.12), 0 32px 64px oklch(0 0 0 / 0.14)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.strong}', outlineBorder: '{border.default}', pressedOffset: '0px' },
    input: {
      borderColor: '{border.default}',
      borderBottomColor: '{border.strong}',
      borderColorHover: '{border.strong}',
      focusShadow: 'inset 0 -2px 0 var(--_ring)',
    },
    checkbox: { radius: '2px' },
    switch: {
      width: '2.5rem',
      height: '1.25rem',
      thumb: '0.875rem',
      track: '{surface.base}',
      trackBorderWidth: '1px',
      trackBorderColor: '{border.strong}',
      thumbColor: '{text.muted}',
      thumbColorChecked: '{primary.contrast}',
      thumbShadow: 'none',
    },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: 'transparent', shadow: '{shadow.raised}', headerBackground: '{surface.base}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}' },
    overlay: { borderColor: 'transparent', radius: '{radius.surface}' },
    tabs: { gap: '0px', paddingX: '{space.md}', colorSelected: '{text.default}', indicator: '3px', indicatorRadius: '3px' },
    nav: { activeBackground: '{surface.active}', activeColor: '{text.default}', indicator: '3px' },
  },
})
