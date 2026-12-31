import type { StorybookConfig } from '@storybook/svelte-vite'
import tailwindcss from '@tailwindcss/vite'

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  stories: ['../src/**/*.stories.ts'],
  staticDirs: ['./assets'],
  addons: ['@storybook/addon-a11y'],
  async viteFinal(config) {
    config.plugins?.push(tailwindcss())

    return config
  },
}

export default config
