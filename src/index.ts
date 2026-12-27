/** Returns a predicate that matches any set bit in the mask. An empty mask never matches. */
export const check = (bit: number) => (state: number): boolean => (state & bit) !== 0

/** Returns a predicate that requires all bits in the mask. An empty mask always matches. */
export const contains = (bits: number) => (state: number): boolean =>
  ((state & bits) >>> 0) === (bits >>> 0)

/** Returns a function that sets the masked bits and returns the unsigned 32-bit result. */
export const on = (bit: number) => (state: number) => (state | bit) >>> 0

/** Returns a function that clears the masked bits and returns the unsigned 32-bit result. */
export const off = (bit: number) => (state: number) => (state & ~bit) >>> 0

/** Returns a function that flips the masked bits and returns the unsigned 32-bit result. */
export const toggle = (bit: number) => (state: number) => (state ^ bit) >>> 0

/** Flips all 32 bits and returns the unsigned result. */
export const invert = (state: number): number => (~state) >>> 0

/** Formats the low 32 bits in binary, padding to at least `length` digits (default 32). */
export const toBinary = (state: number, length = 32): string => (state >>> 0).toString(2).padStart(length, '0')

/** Counts the set bits in the low 32 bits of `state`. */
export const countActiveBits = (state: number) => {
  let count = 0
  let n = state >>> 0

  while (n !== 0) {
    n &= n - 1
    count++
  }

  return count
}

/** An immutable 32-bit mask. Operations that change bits return a new instance. */
export class Bits {
  private readonly state: number

  /** Keeps the low 32 bits of `state` as an unsigned integer. */
  constructor(state: number) {
    this.state = state >>> 0
  }

  /** Creates a new mask from a number or an existing mask. */
  static from(state: number | Bits) {
    return new Bits(state instanceof Bits ? state.value : state)
  }

  /** Returns a new mask with the specified bits set. */
  on(bit: number) { return new Bits(on(bit)(this.state)) }

  /** Returns a new mask with the specified bits cleared. */
  off(bit: number) { return new Bits(off(bit)(this.state)) }

  /** Returns a new mask with the specified bits flipped. */
  toggle(bit: number) { return new Bits(toggle(bit)(this.state)) }

  /** Whether any of the specified bits are set. */
  has(bit: number): boolean { return check(bit)(this.state) }

  /** Whether all of the specified bits are set. */
  all(bits: number) { return contains(bits)(this.state) }

  /** Returns a new mask with all 32 bits flipped. */
  invert() { return new Bits(invert(this.state)) }

  /** Counts the set bits in this mask. */
  countActiveBits() { return countActiveBits(this.state) }

  /** The unsigned 32-bit value of this mask. */
  get value(): number { return this.state }

  /** Formats the mask in binary, padding to at least `length` digits (default 32). */
  toBinary(length = 32): string { return toBinary(this.state, length) }
}
