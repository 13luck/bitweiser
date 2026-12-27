# `bitweiser`

Stop struggling with messy bitwise operators. bitweiser provides a clear, expressive API for bitmasks in TypeScript, turning complex numeric manipulations into readable, declarative code using intuitive methods.

☝️ bitweiser works with **32-bit** integers. Signed and unsigned inputs with the same low 32 bits are equivalent. Mask operations and `Bits.value` return unsigned values from `0` to `4294967295` (for example, `Bits.from(-1).value` is `0xffffffff`).


## Features

- ✨ Functional API
- ⛓️ Fluent API
- 📖 Readable & Expressive
- ✅ Type-safe


## Installation

```zsh
npm i bitweiser
```


## Usage

### Functional API

```ts
import { on, off, check } from 'bitweiser'

const READ = 1 << 0
const WRITE = 1 << 1
const DELETE = 1 << 2

let permissions = READ | WRITE // without DELETE

const canRead = check(READ)
const canDelete = check(DELETE)
const enableDelete = on(DELETE)
const disableDelete = off(DELETE)

console.log(canRead(permissions)) // true
console.log(canDelete(permissions)) // false

permissions = enableDelete(permissions)
console.log(canDelete(permissions)) // true

permissions = disableDelete(permissions)
console.log(canDelete(permissions)) // false
```


### Fluent API

```ts
import { Bits } from 'bitweiser'

const READ = 1 << 0
const WRITE = 1 << 1
const DELETE = 1 << 2

const editorRole = Bits.from(READ | WRITE)
const adminRole = Bits.from(editorRole).on(DELETE)

console.log(editorRole.has(DELETE)) // false
console.log(adminRole.has(DELETE)) // true
```


## API Overview

### `on`
Sets a specific bit in the state.
- **Functional**: `on(bit)(state)` returns a new state with the bit enabled.
- **Fluent**: `bits.on(bit)` returns a new `Bits` instance with the bit enabled.

### `off`
Clears a specific bit in the state.
- **Functional**: `off(bit)(state)` returns a new state with the bit disabled.
- **Fluent**: `bits.off(bit)` returns a new `Bits` instance with the bit disabled.

### `toggle`
Flips the state of a specific bit (if it's on, it turns off; if off, it turns on).
- **Functional**: `toggle(bit)(state)` returns a new state with the bit flipped.
- **Fluent**: `bits.toggle(bit)` returns a new `Bits` instance with the bit flipped.

### `check`
Checks whether **any** bit in the mask is set. An empty mask never matches.
- **Functional**: `check(bit)(state)` returns `true` if the bit is set, `false` otherwise.
- **Fluent**: `bits.has(bit)` returns `true` if the bit is set, `false` otherwise.

### `contains`
Checks whether **all** bits in the mask are set. An empty mask always matches.
- **Functional**: `contains(mask)(state)` returns `true` if all bits in `mask` are set, `false` otherwise.
- **Fluent**: `bits.all(mask)` returns `true` if all bits in `mask` are set, `false` otherwise.

### `invert`
Inverts all bits in the 32-bit state.
- **Functional**: `invert(state)` returns the bitwise complement of the state.
- **Fluent**: `bits.invert()` returns a new `Bits` instance with all bits flipped.

### `countActiveBits`
Returns the number of active bits (based on Brian Kernighan's algorithm).
- **Functional**: `countActiveBits(state)`
- **Fluent**: `bits.countActiveBits()`

### `toBinary`
Returns the binary string representation of the state, padded to a specified length.
- **Functional**: `toBinary(state, length)`
- **Fluent**: `bits.toBinary(length)`

### `Bits.from`
Creates a new `Bits` instance from a numeric state or an existing `Bits` instance.
- **Example**: `Bits.from(state)` or `Bits.from(anotherBitsInstance)`.


## License

[MIT](https://opensource.org/licenses/MIT) © 2026-present, [@13luck](https://13luck.ru)
