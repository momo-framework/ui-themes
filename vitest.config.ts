import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      { test: { name: 'node', include: ['test/**/*.spec.ts'], exclude: ['test/storybook.spec.ts'] } },
      { test: { name: 'storybook', include: ['test/storybook.spec.ts'], environment: 'happy-dom' } },
    ],
  },
})
