export function averageRating(values) {
  if (values.length === 0) {
    return null
  }

  const total = values.reduce((sum, value) => sum + value, 0)
  return formatAverageRating(total / values.length)
}

export function formatAverageRating(value) {
  return value === null ? null : Number(value.toFixed(1))
}
