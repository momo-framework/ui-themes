import { createPreset } from '../recipe.ts'
import { createTheme } from '../theme.ts'

export const polaris = createTheme(createPreset({
  name: 'polaris',
  primary: 'oklch(0.3 0 0)',
  surface: 'neutral',
  font: {
    sans: 'Inter, "Noto Sans Armenian", system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
  },
  fonts: ['@fontsource/inter/400.css', '@fontsource/inter/500.css', '@fontsource/inter/600.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '6px', control: '8px', surface: '12px' },
  focus: { width: '2px', offset: '1px' },
  elevation: {
    light: {
      raised: '0 1px 0 oklch(0.85 0 0), inset 0 -1px 0 oklch(0.88 0 0), inset 1px 0 0 oklch(0.92 0 0), inset -1px 0 0 oklch(0.92 0 0), inset 0 1px 0 oklch(0.94 0 0)',
      overlay: '0 4px 6px -2px oklch(0 0 0 / 0.2), 0 0 0 1px oklch(0 0 0 / 0.06)',
      floating: '0 20px 20px -8px oklch(0 0 0 / 0.28), 0 0 0 1px oklch(0 0 0 / 0.06)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.strong}', shadow: 'inset 0 -1px 0 oklch(0 0 0 / 0.2), inset 0 1px 0 oklch(1 0 0 / 0.16)', outlineBorder: '{border.default}', pressedOffset: '0px' },
    input: { borderColor: '{border.strong}', borderBottomColor: '{border.strong}', focusShadow: '0 0 0 1px var(--_ring)' },
    badge: { radius: '8px' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: 'transparent', shadow: '{shadow.raised}', headerBackground: '{surface.raised}', headerFontSize: '{font.size.sm}' },
    overlay: { borderColor: 'transparent', radius: '{radius.surface}', itemRadius: '8px' },
    tabs: { gap: '{space.xs}', paddingX: '{space.md}', colorSelected: '{text.default}', indicator: '0px' },
    nav: { radius: '8px', activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
}), { primary: 'noir' })
