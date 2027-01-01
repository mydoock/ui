import { defineConfig } from 'oxlint'

import { oxlint } from '@mydook/ts-rules/oxlint'

export default defineConfig({
  extends: [oxlint],
  plugins: [...(oxlint.plugins ?? []), 'react', 'jsx-a11y'],
  rules: {
    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'error',
  },
  ignorePatterns: [...(oxlint.ignorePatterns ?? []), '**/storybook-static/**'],
  overrides: [
    {
      files: ['vite.config.ts', '.storybook/main.ts', 'src/**/*.stories.tsx'],
      rules: { 'import/no-default-export': 'off' },
    },
  ],
})
