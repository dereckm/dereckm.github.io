import { expect, test } from 'vitest'
import Int64 from './Int64'

test('basic', () => {
    const number = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')
    expect(number.toString(2)).toBe('1000000010000000100000001000000010000000100000001000000010000000')
})


test('left shift', () => {
    const bigint = BigInt('0b1000000010000000100000001000000010000000100000001000000010000000')
    const int64 = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')
    for(let i = 0; i < 65; i++) {
        const expectedStr = (bigint << BigInt(i)).toString(2).slice(-64)
        const expected = BigInt(`0b${expectedStr}`).toString(2)
        expect(int64.shl(i).toString(2)).toBe(expected)
    } 
})

test('left shift flag', () => {
    const bigint = BigInt(1)
    const int64 = new Int64(1)
    for(let i = 0; i < 64; i++) {
        const expectedStr = (bigint << BigInt(i)).toString(2)
        expect(int64.shl(i).toString(2)).toBe(expectedStr)
    }
})

test('right shift', () => {
    const bigint = BigInt('0b1000000010000000100000001000000010000000100000001000000010000000')
    const int64 = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')
    for(let i = 0; i < 3; i++) {
        const expected = (bigint >> BigInt(i)).toString(2)
        expect(int64.shr(i).toString(2)).toBe(expected)
    } 
})

test('and operator', () => {
    const bigint = BigInt('0b1000000010000000100000001000000010000000100000001000000010000000')
    const int64 = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')

    for(let i = 0; i < 15; i += 1000) {
        const expected = (bigint & BigInt(i)).toString(2);
        expect(int64.and(new Int64(i)).toString(2)).toBe(expected)
    }
})

test('and check bit', () => {
    const bigint = BigInt('0b1000000010000000100000001000000010000000100000001000000010000000')
    const int64 = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')

    const one = new Int64(1)
    for(let i = 0; i < 64; i++) {
        const expected = (bigint & (BigInt(1) << BigInt(i))) === BigInt(0)
        const shift = one.shl(i)
        const flag = int64.and(shift)
        expect(flag.isZero()).toBe(expected)
    }
})

test('xor', () => {
    const bigint = BigInt('0b1000000010000000100000001000000010000000100000001000000010000000')
    const int64 = Int64.fromString('0b1000000010000000100000001000000010000000100000001000000010000000')
    const one = new Int64(1)
    for(let i = 0; i < 64; i++) {
        const expected = (bigint ^ (BigInt(1) << BigInt(i))).toString(2)
        expect(int64.xor(one.shl(i)).toString(2)).toBe(expected)
    }
})

test('from string', () => {
    const int64 = Int64.fromString('0b0000000000000000000000000000000000000000000000001111111100000000')
    expect(int64.high).toBe(0)
    expect(int64.low).toBe(65280)
    expect(int64.toString(2)).toBe('1111111100000000')
})

test('log2', () => {
    const one = new Int64(1)
    for(let i = 0; i < 64; i++) {
        expect(one.shl(i).log2()).toBe(i)
    }
})

test('isFlag handles zero, low bits, high bits, and multi-bit values', () => {
    const one = new Int64(1)
    expect(new Int64(0, 0).isFlag()).toBe(false)
    for (let i = 0; i < 64; i++) {
        expect(one.shl(i).isFlag()).toBe(true)
    }
    expect(one.shl(0).or(one.shl(1)).isFlag()).toBe(false)
    expect(one.shl(0).or(one.shl(32)).isFlag()).toBe(false)
    expect(one.shl(40).or(one.shl(63)).isFlag()).toBe(false)
})

test('fromString parses hex correctly', () => {
    const val = Int64.fromString('0x0000000100000002')
    expect(val.high).toBe(1)
    expect(val.low).toBe(2)

    const small = Int64.fromString('0xff')
    expect(small.high).toBe(0)
    expect(small.low).toBe(255)
})

test('forEachBit and isBitSet work across all 64 bits', () => {
    const one = new Int64(1)
    const combined = one.shl(0).or(one.shl(15)).or(one.shl(31)).or(one.shl(32)).or(one.shl(48)).or(one.shl(63))
    const bits: number[] = []
    combined.forEachBit((idx) => bits.push(idx))
    expect(bits).toEqual([0, 15, 31, 32, 48, 63])
    for (let i = 0; i < 64; i++) {
        expect(combined.isBitSet(i)).toBe(bits.includes(i))
    }
})