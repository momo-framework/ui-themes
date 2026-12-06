import { createPreset } from '../recipe.ts'

export const ant = createPreset({
  name: 'ant',
  primary: 'oklch(0.6 0.2 258)',
  surface: 'neutral',
  font: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace',
  },
  density: 'compact',
  radius: { sm: '4px', control: '6px', surface: '8px' },
  focus: { width: '2px', offset: '1px' },
  motion: { fast: '100ms', normal: '200ms', easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)' },
  components: {
    button: { fontWeight: '{font.weight.regular}', shadow: '0 2px 0 oklch(0 0 0 / 0.02)', outlineBorderHover: '{primary.solid}' },
    input: {
      borderColor: '{border.default}',
      borderBottomColor: '{border.default}',
      borderColorHover: '{primary.solid}',
      focusShadow: '0 0 0 2px color-mix(in oklab, var(--_ring) 15%, transparent)',
    },
    checkbox: { borderColor: '{border.strong}' },
    switch: { width: '2.75rem', height: '1.375rem', thumb: '1.125rem' },
    panel: { borderColor: '{border.subtle}' },
    table: { headerBackground: '{surface.raised}', headerColor: '{text.default}', headerFontWeight: '{font.weight.strong}', headerFontSize: '{font.size.sm}' },
    tabs: { gap: '{space.xl}', paddingX: '0px', colorSelected: '{primary.text}' },
    nav: { radius: '{radius.surface}' },
  },
})
