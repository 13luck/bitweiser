import { describe, test, expect } from 'vitest'
import { Bits, check, contains, on, off, toggle, invert, countActiveBits, toBinary } from './index.js'

describe('bitweiser', () => {
  const a = 1 << 0 // 0001
  const b = 1 << 1 // 0010
  const c = 1 << 2 // 0100
  const d = 1 << 3 // 1000

  const state = a | b | c | d

  const format = (bits: number) => toBinary(bits, 4)

  test('on should set bits', () => {
    expect(format(on(a)(0))).toBe('0001')
    expect(format(on(b)(0))).toBe('0010')
    expect(format(on(c)(0))).toBe('0100')
    expect(format(on(d)(0))).toBe('1000')

    expect(format(on(a)(a))).toBe('0001')
    expect(format(on(b)(b))).toBe('0010')
    expect(format(on(c)(c))).toBe('0100')
    expect(format(on(d)(d))).toBe('1000')
  })

  test('off should clear bits', () => {
    expect(format(off(a)(state))).toBe('1110')
    expect(format(off(b)(state))).toBe('1101')
    expect(format(off(c)(state))).toBe('1011')
    expect(format(off(d)(state))).toBe('0111')

    expect(format(off(a)(a))).toBe('0000')
    expect(format(off(b)(b))).toBe('0000')
    expect(format(off(c)(c))).toBe('0000')
    expect(format(off(d)(d))).toBe('0000')
  })

  test('toggle should flip bits', () => {
    expect(format(toggle(a)(state))).toBe('1110')
    expect(format(toggle(b)(state))).toBe('1101')
    expect(format(toggle(c)(state))).toBe('1011')
    expect(format(toggle(d)(state))).toBe('0111')

    expect(format(toggle(a)(0))).toBe('0001')
    expect(format(toggle(b)(0))).toBe('0010')
    expect(format(toggle(c)(0))).toBe('0100')
    expect(format(toggle(d)(0))).toBe('1000')
  })

  test('check should verify bits', () => {
    expect(check(a)(state)).toBe(true)
    expect(check(b)(state)).toBe(true)
    expect(check(c)(state)).toBe(true)
    expect(check(d)(state)).toBe(true)

    expect(check(a)(0)).toBe(false)
    expect(check(b)(0)).toBe(false)
    expect(check(c)(0)).toBe(false)
    expect(check(d)(0)).toBe(false)

    expect(check(a | b)(a | 0)).toBe(true)
    expect(check(a | b)(a | b)).toBe(true)
  })

  test('contains should check if a value is in the mask', () => {
    expect(contains(a | b)(a | 0)).toBe(false)
    expect(contains(a | b)(a | b)).toBe(true)
  })

  test('invert should flip all bits', () => {
    expect(format(state)).toBe('1111')
    expect(format(invert(state))).toBe('11111111111111111111111111110000')
  })

  test('fluent api should work correctly', () => {
    const result = Bits.from(0)
      .on(a)
      .on(b)
      .off(a)
      .toggle(c)

    expect(result.has(a)).toBe(false)
    expect(result.has(b)).toBe(true)
    expect(result.has(c)).toBe(true)

    expect(result.all(a | b)).toBe(false)
    expect(result.all(b | c)).toBe(true)

    expect(format(result.value)).toBe('0110')
    expect(format(result.invert().value)).toBe('11111111111111111111111111111001')
  })

  test('from should accept both number and Bits instance', () => {
    const initial = Bits.from(a | b)
    const bits = Bits.from(initial)

    expect(bits.value).toBe(initial.value)
    expect(bits).not.toBe(initial)
  })

  test('should return the correct number of set bits', () => {
    expect(countActiveBits(0 | 0 | 0 | 0)).toBe(0)
    expect(countActiveBits(a | 0 | 0 | 0)).toBe(1)
    expect(countActiveBits(a | b | 0 | 0)).toBe(2)
    expect(countActiveBits(a | b | c | 0)).toBe(3)
    expect(countActiveBits(a | b | c | d)).toBe(4)

    expect(Bits.from(0 | 0 | 0 | 0).countActiveBits()).toBe(0)
    expect(Bits.from(a | 0 | 0 | 0).countActiveBits()).toBe(1)
    expect(Bits.from(a | b | 0 | 0).countActiveBits()).toBe(2)
    expect(Bits.from(a | b | c | 0).countActiveBits()).toBe(3)
    expect(Bits.from(a | b | c | d).countActiveBits()).toBe(4)
  })

  test.each([
    [0x80000000, 1],
    [0x80000001, 2],
    [0xffffffff, 32],
    [-1, 32],
  ])('counts every set bit in %i', (value, expected) => {
    expect(countActiveBits(value)).toBe(expected)
    expect(Bits.from(value).countActiveBits()).toBe(expected)
  })

  test('contains compares signed and unsigned masks by their bits', () => {
    expect(contains(0x80000000)(1 << 31)).toBe(true)
    expect(contains(1 << 31)(0x80000000)).toBe(true)
    expect(Bits.from(-1).all(0xffffffff)).toBe(true)
    expect(contains(0x80000001)(0x80000000)).toBe(false)
  })

  test('mask operations return unsigned 32-bit values', () => {
    expect(on(1 << 31)(0)).toBe(0x80000000)
    expect(off(1)(-1)).toBe(0xfffffffe)
    expect(toggle(1)(0x80000000)).toBe(0x80000001)
    expect(invert(0)).toBe(0xffffffff)
  })

  test('Bits normalizes signed input without mutating the original instance', () => {
    const original = new Bits(1 << 31)
    const updated = original.on(1)

    expect(original.value).toBe(0x80000000)
    expect(updated.value).toBe(0x80000001)
  })

  test('toBinary', () => {
    expect(Bits.from(a | 0 | 0 | 0).toBinary()).toBe('00000000000000000000000000000001')
    expect(Bits.from(a | b | 0 | 0).toBinary()).toBe('00000000000000000000000000000011')
    expect(Bits.from(a | b | c | 0).toBinary()).toBe('00000000000000000000000000000111')
    expect(Bits.from(a | b | c | d).toBinary()).toBe('00000000000000000000000000001111')

    expect(Bits.from(a | 0 | 0 | 0).toBinary(4)).toBe('0001')
    expect(Bits.from(a | b | 0 | 0).toBinary(4)).toBe('0011')
    expect(Bits.from(a | b | c | 0).toBinary(4)).toBe('0111')
    expect(Bits.from(a | b | c | d).toBinary(4)).toBe('1111')
  })
})
