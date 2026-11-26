export function getPagination(query) {
  return {
    skip: (query.page - 1) * query.pageSize,
    take: query.pageSize
  }
}

export function createPagination(total, page, pageSize) {
  return {
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize)
  }
}

export function paginateItems(items, query) {
  const { skip, take } = getPagination(query)

  return {
    items: items.slice(skip, skip + take),
    pagination: createPagination(items.length, query.page, query.pageSize)
  }
}
