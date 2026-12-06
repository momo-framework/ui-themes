import { createPreset } from '../recipe.ts'

export const cupertino = createPreset({
  name: 'cupertino',
  primary: 'oklch(0.6 0.2 255)',
  surface: 'neutral',
  font: {
    sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "Noto Sans", "Noto Sans Armenian", sans-serif',
    mono: '"SF Mono", ui-monospace, Menlo, monospace',
  },
  density: 'spacious',
  radius: { sm: '6px', control: '10px', surface: '14px' },
  focus: { width: '3px', offset: '1px' },
  motion: { fast: '120ms', normal: '250ms', slow: '400ms', easing: 'cubic-bezier(0.25, 0.1, 0.25, 1)', enter: 'cubic-bezier(0.2, 0.9, 0.3, 1.05)' },
  elevation: {
    light: {
      raised: '0 0 0 0.5px oklch(0 0 0 / 0.06), 0 2px 8px oklch(0 0 0 / 0.06)',
      overlay: '0 0 0 0.5px oklch(0 0 0 / 0.08), 0 10px 30px oklch(0 0 0 / 0.14)',
      floating: '0 0 0 0.5px oklch(0 0 0 / 0.08), 0 24px 60px oklch(0 0 0 / 0.22)',
    },
  },
  components: {
    button: { fontWeight: '{font.weight.regular}', pressedOffset: '0px', outlineBorder: 'transparent', outlineBorderHover: 'transparent' },
    input: {
      background: '{surface.sunken}',
      borderColor: 'transparent',
      borderBottomColor: 'transparent',
      borderColorHover: 'transparent',
      focusShadow: '0 0 0 3.5px color-mix(in oklab, var(--_ring) 40%, transparent)',
    },
    checkbox: { size: '1.125rem', radius: '{radius.full}', borderColor: '{border.strong}' },
    switch: { width: '3rem', height: '1.75rem', thumb: '1.5rem', track: '{surface.active}', trackChecked: '{positive.solid}', thumbShadow: '0 2px 4px oklch(0 0 0 / 0.2)' },
    badge: { radius: '{radius.full}' },
    panel: { borderColor: 'transparent', shadow: '{shadow.raised}' },
    table: { frameBorderColor: 'transparent', shadow: '{shadow.raised}', headerBackground: '{surface.base}', headerFontSize: '{font.size.sm}' },
    overlay: { borderColor: 'transparent', radius: '{radius.surface}', itemRadius: '6px' },
    tooltip: { radius: '8px' },
    tabs: { colorSelected: '{primary.text}' },
    nav: { radius: '8px', activeBackground: '{surface.active}', activeColor: '{text.default}' },
  },
})
