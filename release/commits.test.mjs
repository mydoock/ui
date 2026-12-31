import assert from 'node:assert/strict'
import { test } from 'node:test'

import { analyzeCommits } from '@semantic-release/commit-analyzer'

import config from '../.releaserc.json' with { type: 'json' }

test('the configured Conventional Commits preset selects the release type', async () => {
  const [, options] = config.plugins[0]

  for (const [message, expected] of [
    ['fix: Correct type imports', 'patch'],
    ['feat: Add import groups', 'minor'],
    ['feat!: Change public exports', 'major'],
    [
      'refactor: Remove aliases\n\nBREAKING CHANGE: Old aliases are gone',
      'major',
    ],
    ['chore: Update tooling', null],
  ]) {
    const release = await analyzeCommits(options, {
      cwd: process.cwd(),
      commits: [{ message }],
      logger: { log() {} },
    })

    assert.equal(release, expected, message)
  }
})
