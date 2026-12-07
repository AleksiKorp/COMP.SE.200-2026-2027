import endsWith from '../src/endsWith.js'

describe('endsWith.AI', () => {
  test('returns true when string ends with target', () => {
    expect(endsWith('abc', 'c')).toBe(true)
    expect(endsWith('abc', 'bc')).toBe(true)
    expect(endsWith('abc', 'abc')).toBe(true)
  })

  test('returns false when string does not end with target', () => {
    expect(endsWith('abc', 'b')).toBe(false)
    expect(endsWith('abc', 'xabc')).toBe(false)
  })

  test('treats an empty target as matching', () => {
    expect(endsWith('abc', '')).toBe(true)
    expect(endsWith('', '')).toBe(true)
  })

  test('returns false for an empty string with a non-empty target', () => {
    expect(endsWith('', 'a')).toBe(false)
  })

  test('searches up to the given position', () => {
    expect(endsWith('abc', 'b', 2)).toBe(true)
    expect(endsWith('abc', 'c', 2)).toBe(false)
    expect(endsWith('abc', 'abc', 3)).toBe(true)
  })

  test('clamps position to the range 0..string.length', () => {
    expect(endsWith('abc', 'c', 100)).toBe(true)
    expect(endsWith('abc', 'a', -1)).toBe(false)
    expect(endsWith('abc', '', 0)).toBe(true)
    expect(endsWith('abc', 'a', 0)).toBe(false)
  })

  test('converts a non-integer position to an integer', () => {
    expect(endsWith('abc', 'b', 2.7)).toBe(true)
    expect(endsWith('abc', 'b', '2')).toBe(true)
    expect(endsWith('abc', 'c', NaN)).toBe(false)
  })

  test('coerces string and target to strings', () => {
    expect(endsWith(12345, 45)).toBe(true)
    expect(endsWith(12345, '34')).toBe(false)
    expect(endsWith(true, 'e')).toBe(true)
  })

  test('treats null and undefined as empty strings', () => {
    expect(endsWith(null, 'a')).toBe(false)
    expect(endsWith(undefined, 'a')).toBe(false)
    expect(endsWith('abc', undefined)).toBe(false)
    expect(endsWith(null, null)).toBe(false)
  })
})
