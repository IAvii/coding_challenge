export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` })
}

export function errorHandler(err, req, res, next) {
  if (err.code === 'P2002') {
    return res.status(409).json({ message: 'That value is already taken' })
  }

  const status = err.status || 500

  if (status >= 500) {
    console.error(err)
  }

  res.status(status).json({ message: err.message || 'Something went wrong' })
}
