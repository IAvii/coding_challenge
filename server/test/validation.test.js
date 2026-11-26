import assert from 'node:assert/strict'
import test from 'node:test'
import { emailField, nameField } from '../src/validators/auth.js'

test('account names accept the documented 20 to 60 character range', () => {
  assert.equal(nameField.safeParse('A'.repeat(20)).success, true)
  assert.equal(nameField.safeParse('A'.repeat(60)).success, true)
  assert.equal(nameField.safeParse('A'.repeat(19)).success, false)
  assert.equal(nameField.safeParse('A'.repeat(61)).success, false)
})

test('email validation rejects malformed domains and short suffixes', () => {
  assert.equal(emailField.safeParse('person@example.c').success, false)
  assert.equal(emailField.safeParse('person@-.com').success, false)
  assert.equal(emailField.safeParse('person+tag@example.co.uk').success, true)
})
