import { describe, it, expect } from 'vitest'
import { add, isEven } from '../src/math.js'

describe('add - tabel', () => {
    const cases = [
        { a: 1, b: 2, expected: 3 },
        { a: -1, b: 1, expected: 0 },
        { a: 0, b: 0, expected: 0 },
    ]

    cases.forEach(({ a, b, expected }) => {
        it(`${a} + ${b} = ${expected}`, () => {
            expect(add(a, b)).toBe(expected)
        })
    })
})

describe('isEven - tabel', () => {
    const cases = [
        { n: 0, expected: true },
        { n: 1, expected: false },
        { n: 42, expected: true },
    ]

    cases.forEach(({ n, expected }) => {
        it(`${n} â†’ ${expected}`, () => {
            expect(isEven(n)).toBe(expected)
        })
    })
})