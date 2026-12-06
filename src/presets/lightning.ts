import { createPreset } from '../recipe.ts'

export const lightning = createPreset({
  name: 'lightning',
  primary: 'oklch(0.55 0.17 250)',
  surface: 'slate',
  font: {
    sans: '"Salesforce Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'compact',
  radius: { sm: '2px', control: '4px', surface: '4px' },
  focus: { width: '3px', offset: '0px' },
  motion: { fast: '100ms', normal: '200ms' },
  elevation: {
    light: {
      raised: '0 2px 2px oklch(0 0 0 / 0.1)',
      overlay: '0 2px 3px oklch(0 0 0 / 0.16)',
      floating: '0 4px 12px oklch(0 0 0 / 0.2)',
    },
  },
  components: {
    button: { outlineBorder: '{border.default}', outlineBorderHover: '{border.strong}', pressedOffset: '0px' },
    input: { borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{border.strong}', focusShadow: '0 0 3px var(--_ring)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: '{border.default}', shadow: '{shadow.raised}' },
    table: { frameBorderColor: '{border.default}', headerBackground: '{surface.raised}', headerColor: '{text.muted}', headerFontWeight: '{font.weight.strong}', borderColor: '{border.default}' },
    overlay: { borderColor: '{border.default}', radius: '4px', itemRadius: '0px', paddingX: '0px' },
    tabs: { gap: '{space.lg}', paddingX: '{space.xs}', colorSelected: '{text.default}', indicator: '3px', indicatorRadius: '0px' },
    nav: { radius: '0px', indicator: '4px', activeBackground: '{primary.subtle}', activeColor: '{text.default}' },
  },
})
