import { describe, it, expect } from 'vitest'
import { add } from '../src/math.js'

describe('add', () => {
    it('adderer to tal', () => {
        expect(add(2, 3)).toBe(5)
    })
})

export async function fetchGreetingOrFail(name) {
    if (!name) throw new Error('Missing name')
    return `Hello, ${name}`
}