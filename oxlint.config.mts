import { defineConfig } from 'oxlint'

import { oxlint } from '@mydook/ts-rules/oxlint'

export default defineConfig({
  extends: [oxlint],
  ignorePatterns: [...(oxlint.ignorePatterns ?? []), '**/storybook-static/**'],
  overrides: [
    {
      files: ['vite.config.ts', '.storybook/main.ts', 'src/**/*.stories.ts'],
      rules: { 'import/no-default-export': 'off' },
    },
  ],
})
