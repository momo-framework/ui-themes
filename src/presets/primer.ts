import { createPreset } from '../recipe.ts'

export const primer = createPreset({
  name: 'primer',
  primary: 'oklch(0.55 0.15 150)',
  accent: 'oklch(0.55 0.18 254)',
  surface: 'slate',
  font: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'compact',
  radius: { sm: '3px', control: '6px', surface: '6px' },
  focus: { width: '2px', offset: '-2px' },
  motion: { fast: '80ms', normal: '160ms' },
  elevation: {
    light: {
      raised: '0 1px 0 oklch(0.2 0.02 257 / 0.04)',
      overlay: '0 1px 3px oklch(0.2 0.02 257 / 0.12), 0 8px 24px oklch(0.2 0.02 257 / 0.12)',
      floating: '0 12px 28px oklch(0.2 0.02 257 / 0.2)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.medium}', shadow: '0 1px 0 oklch(0 0 0 / 0.04)', outlineBorder: '{border.default}', pressedOffset: '0px' },
    input: { background: '{surface.canvas}', borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{border.strong}', borderColorFocus: '{focus.ring}', focusShadow: 'inset 0 0 0 1px var(--_ring)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: '{border.default}' },
    table: { frameBorderColor: '{border.default}', headerBackground: '{surface.raised}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}', borderColor: '{border.default}' },
    tabs: { gap: '{space.xs}', paddingX: '{space.sm}', indicator: '2px', indicatorRadius: '6px' },
    nav: { activeBackground: '{surface.active}', activeColor: '{text.default}', indicator: '4px' },
  },
})
