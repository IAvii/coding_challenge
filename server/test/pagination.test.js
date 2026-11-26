import assert from 'node:assert/strict'
import test from 'node:test'
import { listUsersQuerySchema } from '../src/validators/admin.js'
import { idParamsSchema } from '../src/validators/params.js'
import { paginateItems } from '../src/utils/pagination.js'

test('list query defaults to the first page of ten rows', () => {
  const result = listUsersQuerySchema.parse({})

  assert.equal(result.page, 1)
  assert.equal(result.pageSize, 10)
})

test('list query rejects invalid page values', () => {
  assert.equal(listUsersQuerySchema.safeParse({ page: '0' }).success, false)
  assert.equal(listUsersQuerySchema.safeParse({ pageSize: '101' }).success, false)
  assert.equal(listUsersQuerySchema.safeParse({ pageSize: '2.5' }).success, false)
})

test('id parameters are converted to positive integers', () => {
  assert.deepEqual(idParamsSchema.parse({ id: '12' }), { id: 12 })
  assert.equal(idParamsSchema.safeParse({ id: '1.5' }).success, false)
  assert.equal(idParamsSchema.safeParse({ id: '0' }).success, false)
})

test('pagination slices sorted results and reports the total', () => {
  const result = paginateItems(
    Array.from({ length: 12 }, (_, index) => index + 1),
    { page: 2, pageSize: 10 }
  )

  assert.deepEqual(result.items, [11, 12])
  assert.deepEqual(result.pagination, {
    page: 2,
    pageSize: 10,
    total: 12,
    totalPages: 2
  })
})
