import { describe, expect, it } from 'vitest'
import { flatten, material } from '../src/index.ts'

describe('the names of the tokens', () => {
  it('stay as they are: a name that is gone breaks the styles of an app', async () => {
    const { common, light, dark } = flatten(material)
    const names = new Set([common, light, dark].flatMap(part => Object.keys(part)))
    await expect(`${[...names].sort().join('\n')}\n`).toMatchFileSnapshot('names.txt')
  })
})
