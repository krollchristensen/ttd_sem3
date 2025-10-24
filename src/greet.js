export async function fetchGreeting(name) {
    // forestil dig at det var et rigtigt netværkskald
    return `Hello, ${name}`
}
// src/greet.js (tilføj)
export async function fetchGreetingOrFail(name) {
    if (!name) throw new Error('Missing name')
    return `Hello, ${name}`
}
