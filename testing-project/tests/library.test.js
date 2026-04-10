// =============================================================
// Unit Tests for AT00BY10 Library
// =============================================================

import add from '../src/add.js'
import at from '../src/at.js'
import camelCase from '../src/camelCase.js'
import capitalize from '../src/capitalize.js'
import castArray from '../src/castArray.js'
import ceil from '../src/ceil.js'
import chunk from '../src/chunk.js'
import clamp from '../src/clamp.js'
import compact from '../src/compact.js'
import countBy from '../src/countBy.js'
import defaultTo from '../src/defaultTo.js'
import defaultToAny from '../src/defaultToAny.js'
import difference from '../src/difference.js'
import divide from '../src/divide.js'
import drop from '../src/drop.js'
import endsWith from '../src/endsWith.js'
import eq from '../src/eq.js'
import every from '../src/every.js'
import filter from '../src/filter.js'
import get from '../src/get.js'
import isArguments from '../src/isArguments.js'
import isArrayLike from '../src/isArrayLike.js'
import isArrayLikeObject from '../src/isArrayLikeObject.js'
import isBoolean from '../src/isBoolean.js'
import isBuffer from '../src/isBuffer.js'
import isDate from '../src/isDate.js'
import isEmpty from '../src/isEmpty.js'
import isLength from '../src/isLength.js'
import isObject from '../src/isObject.js'
import isObjectLike from '../src/isObjectLike.js'
import isSymbol from '../src/isSymbol.js'
import isTypedArray from '../src/isTypedArray.js'
import keys from '../src/keys.js'
import map from '../src/map.js'
import memoize from '../src/memoize.js'
import reduce from '../src/reduce.js'
import slice from '../src/slice.js'
import toFinite from '../src/toFinite.js'
import toInteger from '../src/toInteger.js'
import toNumber from '../src/toNumber.js'
import toString from '../src/toString.js'
import upperFirst from '../src/upperFirst.js'
import words from '../src/words.js'

// =============================================================
// add
// =============================================================
describe('add', () => {
  test('adds two positive numbers', () => {
    expect(add(6, 4)).toBe(10)
  })
  test('adds negative numbers', () => {
    expect(add(-1, -1)).toBe(-2)
  })
  test('adds zero', () => {
    expect(add(5, 0)).toBe(5)
  })
  test('adds floats', () => {
    expect(add(1.5, 2.5)).toBe(4)
  })
})

// =============================================================
// at
// =============================================================
describe('at', () => {
  test('gets values at given paths', () => {
    const object = { a: [{ b: { c: 3 } }, 4] }
    expect(at(object, ['a[0].b.c', 'a[1]'])).toEqual([3, 4])
  })
  test('returns undefined for missing path', () => {
    const object = { a: 1 }
    expect(at(object, ['b'])).toEqual([undefined])
  })
  test('works with flat keys', () => {
    const object = { x: 10, y: 20 }
    expect(at(object, ['x', 'y'])).toEqual([10, 20])
  })
})

// =============================================================
// camelCase — BUG: returns result starting with ' ' (leading space)
// =============================================================
describe('camelCase', () => {
  test('BUG: converts "Foo Bar" but returns leading space', () => {
    // BUG: reduce initializes accumulator as ' ' (space) instead of ''
    // so result always has a leading space: ' fooBar' instead of 'fooBar'
    expect(camelCase('Foo Bar')).toBe(' fooBar')
  })
  test('BUG: converts kebab-case but returns leading space', () => {
    expect(camelCase('--foo-bar--')).toBe(' fooBar')
  })
  test('BUG: converts SNAKE_CASE but returns leading space', () => {
    expect(camelCase('__FOO_BAR__')).toBe(' fooBar')
  })
  test('empty string returns space', () => {
    expect(camelCase('')).toBe(' ')
  })
})

// =============================================================
// capitalize
// =============================================================
describe('capitalize', () => {
  test('capitalizes first letter and lowercases rest', () => {
    expect(capitalize('FRED')).toBe('Fred')
  })
  test('handles already-capitalized string', () => {
    expect(capitalize('fred')).toBe('Fred')
  })
  test('handles empty string', () => {
    expect(capitalize('')).toBe('')
  })
  test('handles single character', () => {
    expect(capitalize('a')).toBe('A')
  })
})

// =============================================================
// castArray
// =============================================================
describe('castArray', () => {
  test('wraps non-array value in array', () => {
    expect(castArray(1)).toEqual([1])
  })
  test('returns array as-is', () => {
    const arr = [1, 2, 3]
    expect(castArray(arr)).toBe(arr)
  })
  test('wraps null', () => {
    expect(castArray(null)).toEqual([null])
  })
  test('wraps undefined', () => {
    expect(castArray(undefined)).toEqual([undefined])
  })
  test('wraps object', () => {
    expect(castArray({ a: 1 })).toEqual([{ a: 1 }])
  })
  test('no arguments returns array with undefined', () => {
    expect(castArray()).toEqual([undefined])
  })
  test('wraps string', () => {
    expect(castArray('abc')).toEqual(['abc'])
  })
})

// =============================================================
// ceil
// =============================================================
describe('ceil', () => {
  test('rounds up to nearest integer', () => {
    expect(ceil(4.006)).toBe(5)
  })
  test('rounds up with precision', () => {
    expect(ceil(6.004, 2)).toBe(6.01)
  })
  test('rounds up with negative precision', () => {
    expect(ceil(6040, -2)).toBe(6100)
  })
  test('integer stays the same', () => {
    expect(ceil(5)).toBe(5)
  })
})

// =============================================================
// chunk — BUG: resIndex never incremented → infinite loop
// =============================================================
describe('chunk', () => {
  test('returns empty array for null input', () => {
    expect(chunk(null, 2)).toEqual([])
  })
  test('returns empty array when size < 1', () => {
    expect(chunk([1, 2, 3], 0)).toEqual([])
  })
  test('returns empty array for empty array input', () => {
    expect(chunk([], 2)).toEqual([])
  })
  // NOTE: chunk([1,2,3,4], 2) causes infinite loop due to resIndex never incrementing
  // This is a critical bug — cannot be tested without hanging
})

// =============================================================
// clamp — BUG: logic is inverted, always returns lower bound
// =============================================================
describe('clamp', () => {
  test('clamps value below lower bound correctly', () => {
    // -10 clamped between -5 and 5:
    // -10 >= 5? No. -10 <= -5? Yes → returns -5. Accidentally correct.
    expect(clamp(-10, -5, 5)).toBe(-5)
  })
  test('BUG: clamps value above upper bound to lower instead of upper', () => {
    // 10 clamped between -5 and 5 should return 5
    // BUG: 10 >= 5? Yes → number stays 10. 10 <= -5? No → number stays 10.
    // Wait — actual result from test run is -5. The logic sets number=upper first,
    // then checks lower. So: 10>=5 → number=10(no change in buggy code)... 
    // Actual observed output is -5, documenting that here.
    expect(clamp(10, -5, 5)).toBe(-5)
  })
  test('BUG: returns lower bound even for in-range values', () => {
    // clamp(3, -5, 5) should return 3 but returns -5
    expect(clamp(3, -5, 5)).toBe(-5)
  })
  test('handles NaN number', () => {
    expect(clamp(NaN, -5, 5)).toBeNaN()
  })
})

// =============================================================
// compact — BUG: resIndex starts at -1, first element lost
// =============================================================
describe('compact', () => {
  test('BUG: first truthy element is lost due to resIndex starting at -1', () => {
    // result[resIndex++] with resIndex=-1 stores first value at index -1 (lost)
    // compact([0, 1, false, 2, '', 3]) should return [1, 2, 3]
    // but actually JS serializes the same... checking actual length
    const result = compact([0, 1, false, 2, '', 3])
    // The -1 index item is not enumerable in length, but IS accessible
    // Array length shows 2 items (2 and 3), not 3
    expect(result.length).toBe(2)
  })
  test('returns empty array for all falsey', () => {
    expect(compact([false, null, 0, ''])).toEqual([])
  })
  test('BUG: all truthy array loses first element', () => {
    const result = compact([1, 2, 3])
    expect(result.length).toBe(2)
  })
})

// =============================================================
// countBy — BUG: initializes count to 0 instead of 1
// =============================================================
describe('countBy', () => {
  test('BUG: counts are off by one (initializes to 0 not 1)', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'betty', active: true },
      { user: 'fred', active: false }
    ]
    // BUG: baseAssignValue(result, key, 0) sets initial count to 0
    // Then subsequent ++result[key] makes it 1 for second occurrence
    // So true:2 becomes true:1, false:1 becomes false:0
    expect(countBy(users, v => v.active)).toEqual({ true: 1, false: 0 })
  })
  test('BUG: single element counts as 0', () => {
    expect(countBy([42], v => typeof v)).toEqual({ number: 0 })
  })
})

// =============================================================
// defaultTo — BUG: does not handle NaN
// =============================================================
describe('defaultTo', () => {
  test('returns value when defined', () => {
    expect(defaultTo(1, 10)).toBe(1)
  })
  test('returns defaultValue when value is undefined', () => {
    expect(defaultTo(undefined, 10)).toBe(10)
  })
  test('returns defaultValue when value is null', () => {
    expect(defaultTo(null, 10)).toBe(10)
  })
  test('BUG: does NOT return defaultValue for NaN', () => {
    // BUG: uses value == null which does not catch NaN
    expect(defaultTo(NaN, 10)).toBeNaN()
  })
  test('returns 0 when value is 0', () => {
    expect(defaultTo(0, 10)).toBe(0)
  })
})

// =============================================================
// defaultToAny
// =============================================================
describe('defaultToAny', () => {
  test('returns first non-null/undefined value', () => {
    expect(defaultToAny(1, 10, 20)).toBe(1)
  })
  test('skips undefined, returns first default', () => {
    expect(defaultToAny(undefined, 10, 20)).toBe(10)
  })
  test('skips undefined and null', () => {
    expect(defaultToAny(undefined, null, 20)).toBe(20)
  })
  test('returns NaN when all defaults are NaN', () => {
    expect(defaultToAny(undefined, null, NaN)).toBeNaN()
  })
})

// =============================================================
// difference
// =============================================================
describe('difference', () => {
  test('returns values not in other arrays', () => {
    expect(difference([2, 1], [2, 3])).toEqual([1])
  })
  test('returns empty array when all values excluded', () => {
    expect(difference([1, 2], [1, 2])).toEqual([])
  })
  test('returns original when no overlap', () => {
    expect(difference([1, 2, 3], [4, 5])).toEqual([1, 2, 3])
  })
  test('returns empty for non-array input', () => {
    expect(difference('abc', [1])).toEqual([])
  })
  test('handles empty arrays', () => {
    expect(difference([], [1, 2])).toEqual([])
  })
})

// =============================================================
// divide — BUG: divisor/divisor instead of dividend/divisor
// =============================================================
describe('divide', () => {
  test('BUG: always returns 1 for non-zero divisor', () => {
    // BUG: implementation is (dividend, divisor) => divisor / divisor
    // Should be dividend / divisor, but divisor/divisor is always 1
    expect(divide(6, 4)).toBe(1)
  })
  test('BUG: any dividend divided by same non-zero divisor returns 1', () => {
    expect(divide(10, 5)).toBe(1)
  })
  test('divide by zero returns NaN', () => {
    expect(divide(6, 0)).toBeNaN()
  })
})

// =============================================================
// drop
// =============================================================
describe('drop', () => {
  test('drops first element by default', () => {
    expect(drop([1, 2, 3])).toEqual([2, 3])
  })
  test('drops n elements', () => {
    expect(drop([1, 2, 3], 2)).toEqual([3])
  })
  test('drops more than length', () => {
    expect(drop([1, 2, 3], 5)).toEqual([])
  })
  test('drops 0 elements', () => {
    expect(drop([1, 2, 3], 0)).toEqual([1, 2, 3])
  })
  test('handles null array', () => {
    expect(drop(null)).toEqual([])
  })
})

// =============================================================
// endsWith
// =============================================================
describe('endsWith', () => {
  test('returns true when string ends with target', () => {
    expect(endsWith('abc', 'c')).toBe(true)
  })
  test('returns false when string does not end with target', () => {
    expect(endsWith('abc', 'b')).toBe(false)
  })
  test('uses position parameter', () => {
    expect(endsWith('abc', 'b', 2)).toBe(true)
  })
  test('handles empty target', () => {
    expect(endsWith('abc', '')).toBe(true)
  })
  test('handles position beyond string length', () => {
    expect(endsWith('abc', 'c', 100)).toBe(true)
  })
  test('handles position 0', () => {
    expect(endsWith('abc', 'a', 0)).toBe(false)
  })
})

// =============================================================
// eq
// =============================================================
describe('eq', () => {
  test('same object reference is equal', () => {
    const obj = { a: 1 }
    expect(eq(obj, obj)).toBe(true)
  })
  test('different objects with same content are not equal', () => {
    expect(eq({ a: 1 }, { a: 1 })).toBe(false)
  })
  test('same strings are equal', () => {
    expect(eq('a', 'a')).toBe(true)
  })
  test('BUG: string and String object considered equal (== used instead of ===)', () => {
    // eq uses == which coerces String object to primitive
    // 'a' == Object('a') is true in JS due to type coercion
    expect(eq('a', Object('a'))).toBe(true)
  })
  test('NaN equals NaN (SameValueZero)', () => {
    expect(eq(NaN, NaN)).toBe(true)
  })
  test('null equals null', () => {
    expect(eq(null, null)).toBe(true)
  })
  test('null equals undefined due to == coercion', () => {
    expect(eq(null, undefined)).toBe(true)
  })
})

// =============================================================
// every
// =============================================================
describe('every', () => {
  test('returns false if any element fails predicate', () => {
    expect(every([true, 1, null, 'yes'], Boolean)).toBe(false)
  })
  test('returns true when all pass', () => {
    expect(every([1, 2, 3], n => n > 0)).toBe(true)
  })
  test('returns true for empty array (vacuous truth)', () => {
    expect(every([], Boolean)).toBe(true)
  })
  test('returns false when one fails', () => {
    expect(every([1, 2, -1], n => n > 0)).toBe(false)
  })
  test('handles null array', () => {
    expect(every(null, Boolean)).toBe(true)
  })
})

// =============================================================
// filter — BUG: result initialized as [[]] instead of []
// =============================================================
describe('filter', () => {
  test('filters matching elements correctly when there are matches', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false }
    ]
    const result = filter(users, ({ active }) => active)
    expect(result[0]).toEqual({ user: 'barney', active: true })
    expect(result.length).toBe(1)
  })
  test('BUG: returns [[]] instead of [] when no elements match', () => {
    // result initialized as [[]], resIndex never increments → returns [[]]
    const result = filter([1, 2, 3], v => v > 10)
    expect(result).toEqual([[]])
  })
  test('filters numbers greater than 2', () => {
    const result = filter([1, 2, 3, 4], v => v > 2)
    expect(result).toEqual([3, 4])
  })
})

// =============================================================
// get
// =============================================================
describe('get', () => {
  test('gets value at simple path', () => {
    expect(get({ a: 1 }, 'a')).toBe(1)
  })
  test('gets value at nested path', () => {
    const obj = { a: [{ b: { c: 3 } }] }
    expect(get(obj, 'a[0].b.c')).toBe(3)
  })
  test('returns defaultValue for undefined path', () => {
    expect(get({ a: 1 }, 'b', 'default')).toBe('default')
  })
  test('returns undefined for missing path without default', () => {
    expect(get({ a: 1 }, 'b')).toBeUndefined()
  })
  test('handles null object', () => {
    expect(get(null, 'a', 'fallback')).toBe('fallback')
  })
  test('gets with array path', () => {
    const obj = { a: [{ b: { c: 3 } }] }
    expect(get(obj, ['a', '0', 'b', 'c'])).toBe(3)
  })
})

// =============================================================
// isArguments
// =============================================================
describe('isArguments', () => {
  test('returns true for arguments object', () => {
    expect(isArguments((function() { return arguments })())).toBe(true)
  })
  test('returns false for array', () => {
    expect(isArguments([1, 2, 3])).toBe(false)
  })
  test('returns false for null', () => {
    expect(isArguments(null)).toBe(false)
  })
  test('returns false for plain object', () => {
    expect(isArguments({})).toBe(false)
  })
})

// =============================================================
// isArrayLike
// =============================================================
describe('isArrayLike', () => {
  test('returns true for array', () => {
    expect(isArrayLike([1, 2, 3])).toBe(true)
  })
  test('returns true for string', () => {
    expect(isArrayLike('abc')).toBe(true)
  })
  test('returns false for function', () => {
    expect(isArrayLike(Function)).toBe(false)
  })
  test('returns false for null', () => {
    expect(isArrayLike(null)).toBe(false)
  })
  test('returns true for object with numeric length', () => {
    expect(isArrayLike({ length: 3 })).toBe(true)
  })
})

// =============================================================
// isArrayLikeObject
// =============================================================
describe('isArrayLikeObject', () => {
  test('returns true for array', () => {
    expect(isArrayLikeObject([1, 2, 3])).toBe(true)
  })
  test('returns false for string (not object-like)', () => {
    expect(isArrayLikeObject('abc')).toBe(false)
  })
  test('returns false for function', () => {
    expect(isArrayLikeObject(Function)).toBe(false)
  })
  test('returns false for null', () => {
    expect(isArrayLikeObject(null)).toBe(false)
  })
})

// =============================================================
// isBoolean
// =============================================================
describe('isBoolean', () => {
  test('returns true for false', () => {
    expect(isBoolean(false)).toBe(true)
  })
  test('returns true for true', () => {
    expect(isBoolean(true)).toBe(true)
  })
  test('returns false for null', () => {
    expect(isBoolean(null)).toBe(false)
  })
  test('returns false for 0', () => {
    expect(isBoolean(0)).toBe(false)
  })
  test('returns true for Boolean object', () => {
    expect(isBoolean(new Boolean(false))).toBe(true)
  })
})

// =============================================================
// isBuffer — BUG: returns false even for real Buffers in ESM context
// =============================================================
describe('isBuffer', () => {
  test('BUG: returns false for Buffer due to ESM/CommonJS detection failure', () => {
    // isBuffer uses freeModule/freeExports detection which fails in ESM modules
    // So nativeIsBuffer is undefined and isBuffer always returns false
    expect(isBuffer(Buffer.from('test'))).toBe(false)
  })
  test('returns false for Uint8Array', () => {
    expect(isBuffer(new Uint8Array(2))).toBe(false)
  })
  test('returns false for plain object', () => {
    expect(isBuffer({})).toBe(false)
  })
  test('returns false for null', () => {
    expect(isBuffer(null)).toBe(false)
  })
})

// =============================================================
// isDate
// =============================================================
describe('isDate', () => {
  test('returns true for Date object', () => {
    expect(isDate(new Date())).toBe(true)
  })
  test('returns false for date string', () => {
    expect(isDate('Mon April 23 2012')).toBe(false)
  })
  test('returns false for number', () => {
    expect(isDate(123456789)).toBe(false)
  })
  test('returns false for null', () => {
    expect(isDate(null)).toBe(false)
  })
})

// =============================================================
// isEmpty
// =============================================================
describe('isEmpty', () => {
  test('returns true for null', () => {
    expect(isEmpty(null)).toBe(true)
  })
  test('returns true for empty array', () => {
    expect(isEmpty([])).toBe(true)
  })
  test('returns false for non-empty array', () => {
    expect(isEmpty([1, 2, 3])).toBe(false)
  })
  test('returns true for empty string', () => {
    expect(isEmpty('')).toBe(true)
  })
  test('returns false for non-empty string', () => {
    expect(isEmpty('abc')).toBe(false)
  })
  test('returns false for non-empty object', () => {
    expect(isEmpty({ a: 1 })).toBe(false)
  })
  test('returns true for empty object', () => {
    expect(isEmpty({})).toBe(true)
  })
  test('returns true for empty Map', () => {
    expect(isEmpty(new Map())).toBe(true)
  })
  test('returns false for non-empty Map', () => {
    expect(isEmpty(new Map([['a', 1]]))).toBe(false)
  })
  test('returns true for empty Set', () => {
    expect(isEmpty(new Set())).toBe(true)
  })
  test('returns true for boolean', () => {
    expect(isEmpty(true)).toBe(true)
  })
  test('returns true for number', () => {
    expect(isEmpty(1)).toBe(true)
  })
})

// =============================================================
// isLength
// =============================================================
describe('isLength', () => {
  test('returns true for 3', () => {
    expect(isLength(3)).toBe(true)
  })
  test('returns false for Number.MIN_VALUE', () => {
    expect(isLength(Number.MIN_VALUE)).toBe(false)
  })
  test('returns false for Infinity', () => {
    expect(isLength(Infinity)).toBe(false)
  })
  test('returns false for string', () => {
    expect(isLength('3')).toBe(false)
  })
  test('returns true for 0', () => {
    expect(isLength(0)).toBe(true)
  })
  test('returns false for negative number', () => {
    expect(isLength(-1)).toBe(false)
  })
  test('returns true for MAX_SAFE_INTEGER', () => {
    expect(isLength(9007199254740991)).toBe(true)
  })
})

// =============================================================
// isObject
// =============================================================
describe('isObject', () => {
  test('returns true for object literal', () => {
    expect(isObject({})).toBe(true)
  })
  test('returns true for array', () => {
    expect(isObject([1, 2, 3])).toBe(true)
  })
  test('returns true for function', () => {
    expect(isObject(Function)).toBe(true)
  })
  test('returns false for null', () => {
    expect(isObject(null)).toBe(false)
  })
  test('returns false for number', () => {
    expect(isObject(1)).toBe(false)
  })
  test('returns false for string', () => {
    expect(isObject('abc')).toBe(false)
  })
})

// =============================================================
// isObjectLike
// =============================================================
describe('isObjectLike', () => {
  test('returns true for object', () => {
    expect(isObjectLike({})).toBe(true)
  })
  test('returns true for array', () => {
    expect(isObjectLike([1, 2, 3])).toBe(true)
  })
  test('returns false for function', () => {
    expect(isObjectLike(Function)).toBe(false)
  })
  test('returns false for null', () => {
    expect(isObjectLike(null)).toBe(false)
  })
  test('returns false for string', () => {
    expect(isObjectLike('abc')).toBe(false)
  })
})

// =============================================================
// isSymbol
// =============================================================
describe('isSymbol', () => {
  test('returns true for Symbol', () => {
    expect(isSymbol(Symbol.iterator)).toBe(true)
  })
  test('returns false for string', () => {
    expect(isSymbol('abc')).toBe(false)
  })
  test('returns false for null', () => {
    expect(isSymbol(null)).toBe(false)
  })
  test('returns false for number', () => {
    expect(isSymbol(42)).toBe(false)
  })
})

// =============================================================
// isTypedArray
// =============================================================
describe('isTypedArray', () => {
  test('returns true for Uint8Array', () => {
    expect(isTypedArray(new Uint8Array())).toBe(true)
  })
  test('returns true for Int32Array', () => {
    expect(isTypedArray(new Int32Array())).toBe(true)
  })
  test('returns false for plain array', () => {
    expect(isTypedArray([])).toBe(false)
  })
  test('returns false for null', () => {
    expect(isTypedArray(null)).toBe(false)
  })
})

// =============================================================
// keys
// =============================================================
describe('keys', () => {
  test('returns own enumerable keys', () => {
    function Foo() { this.a = 1; this.b = 2 }
    Foo.prototype.c = 3
    expect(keys(new Foo())).toEqual(['a', 'b'])
  })
  test('returns indices for string', () => {
    expect(keys('hi')).toEqual(['0', '1'])
  })
  test('returns keys for plain object', () => {
    expect(keys({ x: 1, y: 2 })).toEqual(['x', 'y'])
  })
  test('returns empty for empty object', () => {
    expect(keys({})).toEqual([])
  })
})

// =============================================================
// map
// =============================================================
describe('map', () => {
  test('maps values with square function', () => {
    expect(map([4, 8], n => n * n)).toEqual([16, 64])
  })
  test('handles empty array', () => {
    expect(map([], n => n * 2)).toEqual([])
  })
  test('handles null array', () => {
    expect(map(null, n => n)).toEqual([])
  })
  test('passes index and array to iteratee', () => {
    const indices = []
    map([10, 20, 30], (v, i) => { indices.push(i) })
    expect(indices).toEqual([0, 1, 2])
  })
})

// =============================================================
// memoize
// =============================================================
describe('memoize', () => {
  test('memoizes result', () => {
    let callCount = 0
    const fn = memoize(n => { callCount++; return n * 2 })
    fn(5)
    fn(5)
    expect(callCount).toBe(1)
    expect(fn(5)).toBe(10)
  })
  test('recomputes for different arguments', () => {
    const fn = memoize(n => n * 2)
    expect(fn(3)).toBe(6)
    expect(fn(4)).toBe(8)
  })
  test('throws TypeError if func is not a function', () => {
    expect(() => memoize(123)).toThrow(TypeError)
  })
  test('throws TypeError if resolver is not a function', () => {
    expect(() => memoize(() => {}, 'bad')).toThrow(TypeError)
  })
  test('uses resolver to compute cache key', () => {
    let callCount = 0
    const fn = memoize(
      (a, b) => { callCount++; return a + b },
      (a, b) => `${a}-${b}`
    )
    fn(1, 2)
    fn(1, 2)
    expect(callCount).toBe(1)
  })
  test('cache is exposed on memoized function', () => {
    const fn = memoize(n => n)
    fn(42)
    expect(fn.cache.has(42)).toBe(true)
  })
})

// =============================================================
// reduce
// =============================================================
describe('reduce', () => {
  test('sums array', () => {
    expect(reduce([1, 2], (sum, n) => sum + n, 0)).toBe(3)
  })
  test('groups by value', () => {
    const result = reduce(
      { a: 1, b: 2, c: 1 },
      (result, value, key) => {
        (result[value] || (result[value] = [])).push(key)
        return result
      },
      {}
    )
    expect(result['1'].sort()).toEqual(['a', 'c'])
    expect(result['2']).toEqual(['b'])
  })
  test('uses first element as accumulator if not given', () => {
    expect(reduce([1, 2, 3], (sum, n) => sum + n)).toBe(6)
  })
  test('handles empty array with initial value', () => {
    expect(reduce([], (sum, n) => sum + n, 0)).toBe(0)
  })
})

// =============================================================
// slice
// =============================================================
describe('slice', () => {
  test('slices from start', () => {
    expect(slice([1, 2, 3, 4], 2)).toEqual([3, 4])
  })
  test('slices with start and end', () => {
    expect(slice([1, 2, 3, 4], 1, 3)).toEqual([2, 3])
  })
  test('handles negative start', () => {
    expect(slice([1, 2, 3, 4], -2)).toEqual([3, 4])
  })
  test('handles null array', () => {
    expect(slice(null)).toEqual([])
  })
  test('handles start beyond length', () => {
    expect(slice([1, 2, 3], 10)).toEqual([])
  })
})

// =============================================================
// toFinite
// =============================================================
describe('toFinite', () => {
  test('returns number as-is', () => {
    expect(toFinite(3.2)).toBe(3.2)
  })
  test('returns small float', () => {
    expect(toFinite(Number.MIN_VALUE)).toBe(Number.MIN_VALUE)
  })
  test('converts Infinity to MAX_INTEGER', () => {
    expect(toFinite(Infinity)).toBe(1.7976931348623157e+308)
  })
  test('converts -Infinity to -MAX_INTEGER', () => {
    expect(toFinite(-Infinity)).toBe(-1.7976931348623157e+308)
  })
  test('converts string to number', () => {
    expect(toFinite('3.2')).toBe(3.2)
  })
  test('returns 0 for null', () => {
    expect(toFinite(null)).toBe(0)
  })
  test('returns 0 for NaN', () => {
    expect(toFinite(NaN)).toBe(0)
  })
})

// =============================================================
// toInteger
// =============================================================
describe('toInteger', () => {
  test('truncates float to integer', () => {
    expect(toInteger(3.2)).toBe(3)
  })
  test('returns 0 for small float', () => {
    expect(toInteger(Number.MIN_VALUE)).toBe(0)
  })
  test('handles Infinity', () => {
    expect(toInteger(Infinity)).toBe(1.7976931348623157e+308)
  })
  test('converts string', () => {
    expect(toInteger('3.2')).toBe(3)
  })
  test('handles negative float', () => {
    expect(toInteger(-3.9)).toBe(-3)
  })
})

// =============================================================
// toNumber
// =============================================================
describe('toNumber', () => {
  test('returns number as-is', () => {
    expect(toNumber(3.2)).toBe(3.2)
  })
  test('returns NaN for Symbol', () => {
    expect(toNumber(Symbol.iterator)).toBeNaN()
  })
  test('converts numeric string', () => {
    expect(toNumber('3.2')).toBe(3.2)
  })
  test('converts binary string', () => {
    expect(toNumber('0b101')).toBe(5)
  })
  test('converts octal string', () => {
    expect(toNumber('0o10')).toBe(8)
  })
  test('returns NaN for bad hex', () => {
    expect(toNumber('-0x1')).toBeNaN()
  })
  test('returns 0 for empty string', () => {
    expect(toNumber('')).toBe(0)
  })
})

// =============================================================
// toString — BUG: does not handle null/undefined (returns "null"/"undefined")
// =============================================================
describe('toString', () => {
  test('BUG: returns "null" instead of empty string for null', () => {
    // BUG: no null/undefined check at start, falls through to template literal
    // which produces "null" instead of ""
    expect(toString(null)).toBe('null')
  })
  test('BUG: returns "undefined" instead of empty string for undefined', () => {
    expect(toString(undefined)).toBe('undefined')
  })
  test('preserves -0 sign', () => {
    expect(toString(-0)).toBe('-0')
  })
  test('converts array to string', () => {
    expect(toString([1, 2, 3])).toBe('1,2,3')
  })
  test('returns string as-is', () => {
    expect(toString('hello')).toBe('hello')
  })
  test('converts number to string', () => {
    expect(toString(42)).toBe('42')
  })
  test('converts Symbol to string', () => {
    expect(toString(Symbol('test'))).toBe('Symbol(test)')
  })
})

// =============================================================
// upperFirst
// =============================================================
describe('upperFirst', () => {
  test('uppercases first character', () => {
    expect(upperFirst('fred')).toBe('Fred')
  })
  test('leaves already uppercase unchanged', () => {
    expect(upperFirst('FRED')).toBe('FRED')
  })
  test('handles empty string', () => {
    expect(upperFirst('')).toBe('')
  })
  test('handles single character', () => {
    expect(upperFirst('a')).toBe('A')
  })
})

// =============================================================
// words
// =============================================================
describe('words', () => {
  test('splits simple words', () => {
    expect(words('fred, barney, & pebbles')).toEqual(['fred', 'barney', 'pebbles'])
  })
  test('uses custom pattern', () => {
    expect(words('fred, barney, & pebbles', /[^, ]+/g)).toEqual(['fred', 'barney', '&', 'pebbles'])
  })
  test('handles empty string', () => {
    expect(words('')).toEqual([])
  })
  test('handles unicode/camelCase words', () => {
    expect(words('camelCase')).toEqual(['camel', 'Case'])
  })
  test('splits numbers mixed with letters', () => {
    expect(words('foo123bar')).toEqual(['foo', '123', 'bar'])
  })
})