import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { creatorCodes, workingCodes } from './creator-codes'

test('creator codes are unique and the post states the working count', () => {
  const codes = creatorCodes.map((entry) => entry.code.toLowerCase())
  expect(new Set(codes).size).toBe(codes.length)

  const post = readFileSync(
    'src/content/blog/supercell-content-creation-and-creator-code.mdx',
    'utf8',
  )
  expect(post).toContain(`${workingCodes.length} working creator codes`)
})
