function formatIssues(issues) {
  const errors = {}

  for (const issue of issues) {
    const field = issue.path.join('.') || 'form'
    if (!errors[field]) {
      errors[field] = issue.message
    }
  }

  return errors
}

export function                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      return res.status(400).json({
        message: 'Please fix the highlighted fields',
        errors: formatIssues(result.error.issues)
      })
    }

    req.body = result.data
    next()
  }
}

export function validateQuery(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.query)

    if (!result.success) {
      return res.status(400).json({
        message: 'Invalid query parameters',
        errors: formatIssues(result.error.issues)
      })
    }

    req.validatedQuery = result.data
    next()
  }
}

export function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params)

    if (!result.success) {
      return res.status(400).json({
        message: 'Invalid path parameters',
        errors: formatIssues(result.error.issues)
      })
    }

    req.validatedParams = result.data
    next()
  }
}
