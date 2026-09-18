export const check = (bit: number) => (state: number): boolean => (state & bit) !== 0
export const contains = (bits: number) => (state: number): boolean => (state & bits) === bits
export const on = (bit: number) => (state: number) => state | bit
export const off = (bit: number) => (state: number) => state & ~bit
export const toggle = (bit: number) => (state: number) => state ^ bit
export const invert = (state: number): number => (~state) >>> 0
export const toBinary = (state: number, length = 32): string => (state >>> 0).toString(2).padStart(length, '0')

export const countActiveBits = (state: number) => {
  let count = 0
  let n = state >>> 0

  while (n > 0) {
    n &= (n - 1)
    count++
  }

  return count
}

/**
 * Represents a collection of bits (bitmask).
 * Provides a fluent API for bitwise operations.
 */
export class Bits {
  constructor(private state: number) {}

  static from(state: number | Bits) {
    return new Bits(state instanceof Bits ? state.value : state)
  }

  on(bit: number) { return new Bits(on(bit)(this.state)) }
  off(bit: number) { return new Bits(off(bit)(this.state)) }
  toggle(bit: number) { return new Bits(toggle(bit)(this.state)) }
  has(bit: number): boolean { return check(bit)(this.state) }
  all(bits: number) { return contains(bits)(this.state) }
  invert() { return new Bits(invert(this.state)) }

  countActiveBits() { return countActiveBits(this.state) }

  get value(): number { return this.state }

  toBinary(length = 32): string { return toBinary(this.state, length) }
}
