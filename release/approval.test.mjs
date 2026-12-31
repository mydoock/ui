import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { prepare } from './approval.mjs'

test('only an approved, identical npm archive permits tagging', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'release-'))
  const output = join(dir, 'output')
  const context = {
    cwd: dir,
    nextRelease: { version: '1.0.0', gitHead: 'fixture' },
    env: {
      GITHUB_REPOSITORY: 'mydoock/ui',
      GITHUB_REF: 'refs/heads/main',
      GITHUB_SHA: 'fixture',
      GITHUB_EVENT_NAME: 'workflow_dispatch',
      GITHUB_OUTPUT: output,
      NPM_STAGING_ENABLED: 'true',
    },
  }
  const candidate = 'fixture archive'
  const integrity =
    'sha512-' + createHash('sha512').update(candidate).digest('base64')

  t.after(() => {
    rmSync(dir, { recursive: true, force: true })
  })
  mkdirSync(join(dir, 'release-artifacts'))
  writeFileSync(join(dir, 'release-artifacts/mydook-ui-1.0.0.tgz'), candidate)

  const registry = t.mock.method(globalThis, 'fetch', async () => {
    return new Response(null, { status: 404 })
  })

  await assert.rejects(prepare({}, context), /Awaiting owner/)
  registry.mock.mockImplementation(async () => {
    return Response.json({ dist: { integrity: 'wrong' } })
  })
  await assert.rejects(prepare({}, context), /differs/)

  registry.mock.mockImplementation(async () => {
    return Response.json({ dist: { integrity } })
  })
  await prepare({}, context)
  assert.equal(readFileSync(output, 'utf8'), 'version=1.0.0\n')
})

test('refuses release outside the enabled main workflow', async () => {
  await assert.rejects(
    prepare({}, { env: {}, nextRelease: {} }),
    /requires an enabled/,
  )
})
