import { defineConfig } from 'oxfmt'

import { oxfmt } from '@mydook/ts-rules/oxfmt'

export default defineConfig({
  ...oxfmt,
  sortImports: {
    ...oxfmt.sortImports,
    customGroups: [
      {
        groupName: 'framework',
        elementNamePattern: ['react', 'react-dom', 'react-dom/**', 'react/**'],
      },
    ],
    groups: [['builtin', 'framework'], ...oxfmt.sortImports.groups.slice(1)],
  },
  ignorePatterns: [...oxfmt.ignorePatterns, '**/storybook-static/**'],
})
