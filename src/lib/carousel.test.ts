import { wrapIndex } from './carousel'

describe('wrapIndex', () => {
  it('loops at both ends', () => {
    expect(wrapIndex(3, 3)).toBe(0)
    expect(wrapIndex(-1, 3)).toBe(2)
    expect(wrapIndex(1, 3)).toBe(1)
  })

  it('handles an empty list', () => {
    expect(wrapIndex(2, 0)).toBe(0)
  })
})
