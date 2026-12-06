import { createPreset } from '../recipe.ts'

export const fiori = createPreset({
  name: 'fiori',
  primary: 'oklch(0.53 0.16 252)',
  surface: 'slate',
  font: {
    sans: '"72", "72full", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'comfortable',
  radius: { sm: '4px', control: '8px', surface: '12px' },
  focus: { width: '2px', offset: '1px' },
  motion: { fast: '100ms', normal: '200ms' },
  elevation: {
    light: {
      raised: '0 0 2px oklch(0.3 0.03 252 / 0.16), 0 2px 4px oklch(0.3 0.03 252 / 0.16)',
      overlay: '0 0 4px oklch(0.3 0.03 252 / 0.16), 0 8px 16px oklch(0.3 0.03 252 / 0.16)',
      floating: '0 0 4px oklch(0.3 0.03 252 / 0.16), 0 16px 32px oklch(0.3 0.03 252 / 0.2)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.strong}', outlineBorder: '{primary.solid}', pressedOffset: '0px' },
    input: { borderColor: '{border.strong}', borderBottomColor: '{text.muted}', borderColorHover: '{primary.solid}', focusShadow: '0 0 0 1px var(--_ring)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: 'transparent', shadow: '{shadow.raised}', headerBackground: '{surface.base}', headerColor: '{text.muted}' },
    overlay: { borderColor: 'transparent', itemRadius: '8px' },
    tabs: { gap: '{space.lg}', colorSelected: '{primary.text}', indicator: '3px', indicatorRadius: '3px 3px 0 0' },
    nav: { radius: '8px', indicator: '3px', activeBackground: '{primary.subtle}', activeColor: '{primary.text}' },
  },
})
