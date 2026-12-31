import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { appendFileSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

import manifest from '../package.json' with { type: 'json' }

async function registryIntegrity(version) {
  const response = await fetch(
    `https://registry.npmjs.org/${encodeURIComponent(manifest.name)}/${version}`,
    {
      signal: AbortSignal.timeout(15000),
    },
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`npm registry returned HTTP ${response.status}`)
  }

  const metadata = await response.json()

  if (!metadata.dist?.integrity) {
    throw new Error('Missing npm integrity metadata')
  }

  return metadata.dist.integrity
}

// semantic-release creates the Git tag immediately after prepare returns.
export async function prepare(config, { cwd, nextRelease, env, logger }) {
  if (
    env.GITHUB_REPOSITORY !== 'mydoock/ui' ||
    env.GITHUB_REF !== 'refs/heads/main' ||
    env.GITHUB_SHA !== nextRelease.gitHead ||
    env.NPM_STAGING_ENABLED !== 'true'
  ) {
    throw new Error(
      'Release requires an enabled main-branch workflow at the selected commit',
    )
  }

  const { version } = nextRelease
  const archive = join(cwd, `release-artifacts/mydook-ui-${version}.tgz`)
  const expected =
    'sha512-' +
    createHash('sha512').update(readFileSync(archive)).digest('base64')
  let published = await registryIntegrity(version)

  if (published === null && env.GITHUB_EVENT_NAME === 'push') {
    execFileSync(
      'npm',
      ['stage', 'publish', archive, '--access', 'public', '--provenance'],
      { stdio: 'inherit' },
    )
    logger.log('Awaiting npm approval for %s@%s', manifest.name, version)

    for (let attempt = 0; attempt < 30 && published === null; attempt++) {
      await delay(30000)
      published = await registryIntegrity(version)
    }
  }

  if (published === null) {
    throw new Error(
      'Awaiting owner approval on npm. Re-run the original job after approval.',
    )
  }

  if (published !== expected) {
    throw new Error(
      'Published archive differs from the release candidate. Refusing to tag.',
    )
  }

  appendFileSync(env.GITHUB_OUTPUT, `version=${version}\n`)
}
