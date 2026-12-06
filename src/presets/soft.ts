import { createPreset } from '../recipe.ts'

export const soft = createPreset({
  name: 'soft',
  primary: 'violet',
  surface: 'zinc',
  font: {
    sans: 'ui-rounded, "SF Pro Rounded", Inter, "Noto Sans Armenian", system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  fonts: ['@fontsource/inter/400.css', '@fontsource/inter/500.css', '@fontsource/inter/600.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'spacious',
  radius: { sm: '8px', control: '14px', surface: '24px' },
  focus: { width: '3px', offset: '3px' },
  motion: { normal: '260ms', slow: '420ms', enter: 'cubic-bezier(0.34, 1.4, 0.64, 1)' },
  elevation: {
    light: {
      raised: '0 2px 6px oklch(0.4 0.05 290 / 0.06), 0 12px 32px oklch(0.4 0.05 290 / 0.08)',
      overlay: '0 8px 24px oklch(0.4 0.05 290 / 0.14)',
      floating: '0 24px 64px oklch(0.4 0.05 290 / 0.22)',
    },
  },
  components: {
    button: { radius: '{radius.full}', fontWeight: '{font.weight.strong}', pressedOffset: '0px', outlineBorder: 'transparent', shadowHover: '{shadow.raised}' },
    input: { background: '{surface.sunken}', borderColor: 'transparent', borderBottomColor: 'transparent', borderColorHover: 'transparent', focusShadow: '0 0 0 3px color-mix(in oklab, var(--_ring) 35%, transparent)' },
    checkbox: { radius: '6px' },
    switch: { width: '2.75rem', height: '1.5rem', thumb: '1.125rem' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: 'transparent', shadow: '{shadow.raised}', headerBackground: '{surface.base}' },
    overlay: { borderColor: 'transparent', radius: '18px', itemRadius: '10px', paddingX: '{space.sm}', paddingY: '{space.sm}' },
    dialog: { padding: '{space.xl}' },
    tooltip: { radius: '10px' },
    tabs: { colorSelected: '{primary.text}', indicator: '3px', indicatorRadius: '3px' },
    nav: { radius: '{radius.full}', activeBackground: '{primary.subtle}', activeColor: '{primary.text}' },
  },
})
