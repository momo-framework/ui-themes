import { createPreset } from '../recipe.ts'

const ARMENIAN = ['@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/700.css']

export const material = createPreset({
  name: 'material',
  primary: 'blue',
  surface: 'gray',
  font: {
    sans: 'Roboto, "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"Roboto Mono", ui-monospace, monospace',
  },
  fonts: ['@fontsource/roboto/400.css', '@fontsource/roboto/500.css', '@fontsource/roboto/700.css', '@fontsource/roboto-mono/400.css', ...ARMENIAN],
  density: 'comfortable',
  radius: { sm: '6px', control: '4px', surface: '12px' },
  focus: { width: '2px', offset: '2px' },
  motion: { normal: '200ms', slow: '300ms' },
  state: 'layer',
  ripple: true,
  elevation: {
    light: {
      raised: '0 1px 2px oklch(0 0 0 / 0.12), 0 1px 3px 1px oklch(0 0 0 / 0.06)',
      overlay: '0 1px 2px oklch(0 0 0 / 0.16), 0 2px 6px 2px oklch(0 0 0 / 0.1)',
      floating: '0 1px 3px oklch(0 0 0 / 0.16), 0 4px 8px 3px oklch(0 0 0 / 0.1)',
    },
    dark: {
      raised: '0 1px 2px oklch(0 0 0 / 0.5), 0 1px 3px 1px oklch(0 0 0 / 0.25)',
      overlay: '0 1px 2px oklch(0 0 0 / 0.5), 0 2px 6px 2px oklch(0 0 0 / 0.3)',
      floating: '0 1px 3px oklch(0 0 0 / 0.5), 0 4px 8px 3px oklch(0 0 0 / 0.3)',
    },
  },
  components: {
    button: {
      radius: '{radius.full}',
      letterSpacing: '0.00625em',
      outlineBorder: '{border.strong}',
      shadowHover: '{shadow.raised}',
    },
    input: {
      borderColorHover: '{text.default}',
      focusShadow: 'inset 0 0 0 1px var(--_ring)',
    },
    checkbox: {
      size: '1.125rem',
      radius: '2px',
      borderWidth: '2px',
      borderColor: '{text.muted}',
      hoverShadow: '0 0 0 0.5rem color-mix(in oklab, {text.default} {state.hover}, transparent)',
    },
    switch: {
      width: '3.25rem',
      height: '2rem',
      thumb: '1rem',
      thumbChecked: '1.5rem',
      track: '{surface.sunken}',
      trackBorderWidth: '2px',
      trackBorderColor: '{border.strong}',
      thumbColor: '{border.strong}',
      thumbColorChecked: '{primary.contrast}',
      thumbShadow: 'none',
    },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: {
      frameBorderColor: 'transparent',
      shadow: '{shadow.raised}',
      headerBackground: '{surface.base}',
      headerColor: '{text.default}',
      headerFontSize: '{font.size.sm}',
    },
    overlay: {
      radius: '4px',
      borderColor: 'transparent',
      paddingX: '0px',
      paddingY: '{space.sm}',
      itemRadius: '0px',
      itemPaddingX: '{space.lg}',
    },
    dialog: { radius: '1.75rem', padding: '{space.xl}' },
    tooltip: { radius: '4px' },
    tabs: {
      gap: '0px',
      paddingX: '{space.lg}',
      colorSelected: '{primary.text}',
      indicator: '3px',
      indicatorRadius: '3px 3px 0 0',
    },
    nav: { radius: '{radius.full}', height: '2.5rem' },
  },
})
