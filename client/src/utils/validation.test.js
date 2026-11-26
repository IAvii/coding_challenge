import assert from 'node:assert/strict'
import test from 'node:test'
import { validateSignup } from './validation.js'

const signup = {
  name: 'A'.repeat(20),
  email: 'person@example.com',
  address: '1 Example Street',
  password: 'Password@1'
}

test('signup accepts the documented minimum name length', () => {
  assert.deepEqual(validateSignup(signup), {})
})

test('signup rejects names outside the documented range', () => {
  assert.equal(Boolean(validateSignup({ ...signup, name: 'A'.repeat(19) }).name), true)
  assert.equal(Boolean(validateSignup({ ...signup, name: 'A'.repeat(61) }).name), true)
})

test('signup uses the same standard email rules as the server', () => {
  assert.equal(Boolean(validateSignup({ ...signup, email: 'person@example.c' }).email), true)
  assert.equal(Boolean(validateSignup({ ...signup, email: 'person@-.com' }).email), true)
  assert.equal(Boolean(validateSignup({ ...signup, email: 'person+tag@example.co.uk' }).email), false)
})
