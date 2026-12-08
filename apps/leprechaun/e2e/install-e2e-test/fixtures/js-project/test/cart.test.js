import assert from 'node:assert/strict'
import { test } from 'node:test'
import { subtotalCents } from '../src/cart.js'

test('multiplies each unit price by its quantity and sums the line totals', () => {
  const items = [
    { unitPriceCents: 125, quantity: 2 },
    { unitPriceCents: 300, quantity: 1 },
  ]
  assert.equal(subtotalCents(items), 550)
})

test('returns zero cents for an empty cart', () => {
  assert.equal(subtotalCents([]), 0)
})
