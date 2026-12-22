import type { StorybookConfig } from '@storybook/vue3-vite'
import { storyIcons } from './icons.ts'

type ViteFinal = NonNullable<StorybookConfig['viteFinal']>

export interface MomoStorybook extends Partial<StorybookConfig> {
  root: string
  icons?: boolean
}

const WEIGHTS = [400, 500, 700]

const fonts = WEIGHTS.map(weight => `@font-face{font-family:Roboto;font-style:normal;font-weight:${weight};font-display:swap;src:url(./fonts/roboto-latin-${weight}-normal.woff2) format('woff2')}`).join('')

export function momoStorybook({ root, icons = true, viteFinal, ...own }: MomoStorybook): StorybookConfig {
  const final: ViteFinal = async (vite, options) => {
    vite.build = { ...vite.build, lib: false }
    if (icons) {
      vite.plugins = [...(vite.plugins ?? []), storyIcons(root)]
    }
    return viteFinal ? await viteFinal(vite, options) : vite
  }
  return {
    stories: ['../stories/**/*.mdx', '../stories/**/*.stories.ts'],
    addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
    framework: { name: '@storybook/vue3-vite', options: { docgen: 'vue-component-meta' } },
    core: { disableTelemetry: true, disableWhatsNewNotifications: true },
    features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
    docs: { defaultName: 'Docs' },
    staticDirs: ['./public'],
    managerHead: head => `${head ?? ''}<link rel="icon" type="image/png" href="./favicon.png"><style>${fonts}</style>`,
    ...own,
    viteFinal: final,
  }
}
