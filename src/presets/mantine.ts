import { createPreset } from '../recipe.ts'

export const mantine = createPreset({
  name: 'mantine',
  primary: 'oklch(0.6 0.18 255)',
  surface: 'gray',
  font: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  density: 'comfortable',
  radius: { sm: '4px', control: '4px', surface: '8px' },
  focus: { width: '2px', offset: '2px' },
  components: {
    button: { fontWeight: '{font.weight.strong}', pressedOffset: '1px' },
    input: { borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{border.default}', focusShadow: '0 0 0 0 transparent' },
    badge: { radius: '{radius.full}', fontWeight: '{font.weight.strong}' },
    panel: { borderColor: '{border.default}', shadow: '0 1px 3px oklch(0 0 0 / 0.05), 0 1px 2px oklch(0 0 0 / 0.1)' },
    table: { headerBackground: '{surface.base}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}' },
    tabs: { gap: '0px', paddingX: '{space.md}', colorSelected: '{text.default}', indicator: '2px', indicatorRadius: '0px' },
    nav: { activeBackground: '{primary.subtle}', activeColor: '{primary.text}' },
  },
})
