import { it, expect, vi } from 'vitest'
import { fetchUserById } from '../src/userService.js'

it('henter bruger via http-klient (mock)', async () => {
    const fakeHttp = {
        get: vi.fn().mockResolvedValue({ data: { id: 7, name: 'Ali' } })
    }

    const user = await fetchUserById(7, fakeHttp)

    expect(fakeHttp.get).toHaveBeenCalledWith('/users/7') // blev http kaldt rigtigt?
    expect(user).toEqual({ id: 7, name: 'Ali' })          // fik vi de rigtige data?
})
