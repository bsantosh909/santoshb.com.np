// Prints a console snippet that checks every listed creator code against the
// Supercell Store, whose validator only answers a signed-in browser session.
//
//   node scripts/check-creator-codes.mjs | pbcopy
//
// Then sign in at https://store.supercell.com/clashofclans, paste it in the
// DevTools console, and drop or add `verified` for the codes it reports.
import { creatorCodes } from '../src/content/blog/data/creator-codes.ts'

const codes = creatorCodes.map((entry) => entry.code)

console.log(`(async () => {
  const check = async (code) => {
    const response = await fetch('/api/v4/clashofclans/creator-code/validate', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ creatorCode: code }),
    })
    if (!response.ok) throw new Error('HTTP ' + response.status + ' for ' + code)
    return (await response.json()).isValid
  }
  if (await check('not-a-real-code-xyz')) throw new Error('Validator accepts anything')
  const rejected = []
  for (const code of ${JSON.stringify(codes)}) {
    if (!(await check(code))) rejected.push(code)
    await new Promise((resolve) => setTimeout(resolve, 300))
  }
  console.log(rejected.length + ' rejected:', rejected.join(', '))
})()`)
