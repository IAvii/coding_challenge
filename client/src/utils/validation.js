const emailPattern =
  /^(?:[A-Za-z0-9_'+-]+\.)*[A-Za-z0-9_'+-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/

function emailError(email) {
  return emailPattern.test(email.trim()) ? '' : 'Enter a valid email address'
}

export function passwordError(password) {
  if (password.length < 8 || password.length > 16) {
    return 'Password must be between 8 and 16 characters'
  }

  if (!/[A-Z]/.test(password)) {
    return 'Password must include an uppercase letter'
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'Password must include a special character'
  }

  return ''
}

export function validateSignup(values) {
  const errors = {}
  const name = values.name.trim()
  const address = values.address.trim()
  const emailMessage = emailError(values.email)

  if (name.length < 20 || name.length > 60) {
    errors.name = 'Name must be between 20 and 60 characters'
  }

  if (emailMessage) {
    errors.email = emailMessage
  }

  if (!address) {
    errors.address = 'Address is required'
  } else if (address.length > 400) {
    errors.address = 'Address must be at most 400 characters'
  }

  const message = passwordError(values.password)

  if (message) {
    errors.password = message
  }

  return errors
}

export function validateStore(values) {
  const errors = {}
  const name = values.name.trim()
  const address = values.address.trim()
  const emailMessage = emailError(values.email)

  if (!name) {
    errors.name = 'Store name is required'
  } else if (name.length > 100) {
    errors.name = 'Store name must be at most 100 characters'
  }

  if (emailMessage) {
    errors.email = emailMessage
  }

  if (!address) {
    errors.address = 'Address is required'
  } else if (address.length > 400) {
    errors.address = 'Address must be at most 400 characters'
  }

  return errors
}

export function validatePasswordChange(values) {
  const errors = {}

  if (!values.currentPassword) {
    errors.currentPassword = 'Current password is required'
  }

  const message = passwordError(values.newPassword)

  if (message) {
    errors.newPassword = message
  }

  if (values.newPassword !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}
