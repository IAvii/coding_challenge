export function getPagination(query) {
  const page = Math.max(Number(query.page) || 1, 1)
  const pageSize = Math.min(Math.max(Number(query.pageSize) || 10, 1), 50)

  return {
    page,
    pageSize,
    skip: (page - 1) * pageSize,
    take: pageSize
  }
}

export function getSort(query, allowedFields, fallbackField) {
  const sortBy = allowedFields.includes(query.sortBy) ? query.sortBy : fallbackField
  const order = query.order === 'desc' ? 'desc' : 'asc'

  return { [sortBy]: order }
}

export function getTextFilter(value) {
  const text = typeof value === 'string' ? value.trim() : ''
  return text ? { contains: text, mode: 'insensitive' } : undefined
}
