export function sortStores(stores, sortBy, order) {
  const direction = order === 'desc' ? -1 : 1

  return [...stores].sort((left, right) => {
    if (sortBy === 'rating') {
      if (left.rating === null && right.rating === null) return 0
      if (left.rating === null) return 1
      if (right.rating === null) return -1
      return (left.rating - right.rating) * direction
    }

    return (
      String(left[sortBy]).localeCompare(String(right[sortBy]), undefined, {
        sensitivity: 'base'
      }) * direction
    )
  })
}
