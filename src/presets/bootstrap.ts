import { createPreset } from '../recipe.ts'

export const bootstrap = createPreset({
  name: 'bootstrap',
  primary: 'oklch(0.55 0.21 260)',
  surface: 'gray',
  font: {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'comfortable',
  radius: { sm: '4px', control: '6px', surface: '6px' },
  focus: { width: '4px', offset: '0px' },
  motion: { fast: '150ms', normal: '150ms', easing: 'ease-in-out' },
  components: {
    button: { fontWeight: '{font.weight.regular}', outlineBorder: '{primary.solid}', pressedOffset: '0px' },
    input: { borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{border.default}', focusShadow: '0 0 0 0.25rem color-mix(in oklab, var(--_ring) 25%, transparent)' },
    badge: { radius: '6px', fontWeight: '{font.weight.strong}' },
    panel: { borderColor: '{border.default}' },
    table: { frameBorderColor: 'transparent', radius: '0px', headerBackground: '{surface.base}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.md}', rowStripe: '{surface.raised}', borderColor: '{border.default}' },
    overlay: { paddingX: '0px', itemRadius: '0px', itemPaddingX: '{space.lg}' },
    tabs: { gap: '0px', paddingX: '{space.lg}', colorSelected: '{text.default}' },
    nav: { activeBackground: '{primary.solid}', activeColor: '{primary.contrast}' },
  },
})
