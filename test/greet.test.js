import { it, expect } from 'vitest'
import { fetchGreeting } from '../src/greet.js'

it('returnerer en hilsen', async () => {
    const txt = await fetchGreeting('Sofie')
    expect(txt).toBe('Hello, Sofie')
})
// test/greet.test.js (tilføj)
import { fetchGreetingOrFail } from '../src/greet.js'

it('fejler uden navn', async () => {
    await expect(fetchGreetingOrFail('')).rejects.toBeInstanceOf(Error)
})
