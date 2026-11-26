import { useState } from 'react'
import { changePassword } from '../api/auth.js'
import { validatePasswordChange } from '../utils/validation.js'

const emptyForm = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
}

export default function ChangePassword() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validatePasswordChange(form)
    setErrors(nextErrors)
    setError('')
    setSuccess('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      const result = await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      })
      setForm(emptyForm)
      setSuccess(result.message)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update the password')

      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-xl">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Change password</h1>
      <p className="mb-4 text-sm text-slate-500">
        Passwords must be 8 to 16 characters and include an uppercase letter and a special
        character.
      </p>

      <form className="mt-6 rounded-xl border border-slate-200 bg-white p-6" onSubmit={handleSubmit}>
        {error && (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {success && (
          <p className="mb-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            {success}
          </p>
        )}

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Current password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="currentPassword"
            type="password"
            value={form.currentPassword}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
          {errors.currentPassword && (
            <span className="mt-1 block text-xs font-normal text-red-700">
              {errors.currentPassword}
            </span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          New password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="newPassword"
            type="password"
            value={form.newPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          {errors.newPassword && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.newPassword}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Confirm new password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          {errors.confirmPassword && (
            <span className="mt-1 block text-xs font-normal text-red-700">
              {errors.confirmPassword}
            </span>
          )}
        </label>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? 'Saving...' : 'Update password'}
        </button>
      </form>
    </section>
  )
}
