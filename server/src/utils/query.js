export function getSort(query, allowedFields, fallbackField) {
  const sortBy = allowedFields.includes(query.sortBy) ? query.sortBy : fallbackField
  const order = query.order === 'desc' ? 'desc' : 'asc'

  return { [sortBy]: order }
}

export function getTextFilter(value) {
  const text = typeof value === 'string' ? value.trim() : ''
  return text ? { contains: text, mode: 'insensitive' } : undefined
}
