import { createPreset } from '../recipe.ts'
import { createTheme } from '../theme.ts'

export const geist = createTheme(createPreset({
  name: 'geist',
  primary: 'oklch(0.21 0 0)',
  surface: 'neutral',
  font: {
    sans: 'Geist, "Geist Sans", "Noto Sans Armenian", system-ui, sans-serif',
    mono: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  },
  fonts: ['@fontsource/geist-sans/400.css', '@fontsource/geist-sans/500.css', '@fontsource/geist-sans/600.css', '@fontsource/geist-mono/400.css', '@fontsource/noto-sans-armenian/400.css', '@fontsource/noto-sans-armenian/500.css', '@fontsource/noto-sans-armenian/600.css'],
  density: 'compact',
  radius: { sm: '4px', control: '6px', surface: '8px' },
  focus: { width: '2px', offset: '2px' },
  motion: { fast: '100ms', normal: '150ms', easing: 'ease' },
  elevation: {
    light: {
      raised: '0 0 0 1px oklch(0 0 0 / 0.08)',
      overlay: '0 0 0 1px oklch(0 0 0 / 0.08), 0 4px 8px oklch(0 0 0 / 0.04), 0 16px 24px oklch(0 0 0 / 0.06)',
      floating: '0 0 0 1px oklch(0 0 0 / 0.08), 0 8px 16px oklch(0 0 0 / 0.06), 0 24px 48px oklch(0 0 0 / 0.1)',
    },
  },
  components: {
    button: { pressedOffset: '0px', outlineBorder: '{border.default}', outlineBorderHover: '{text.subtle}' },
    input: { borderColor: '{border.default}', borderBottomColor: '{border.default}', borderColorHover: '{text.subtle}', borderColorFocus: '{text.default}', focusShadow: '0 0 0 3px color-mix(in oklab, {text.default} 12%, transparent)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: '{border.default}', headerBackground: '{surface.raised}' },
    overlay: { borderColor: 'transparent' },
    tabs: { colorSelected: '{text.default}', indicator: '2px', indicatorRadius: '0px' },
    nav: { activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
}), { primary: 'noir' })
