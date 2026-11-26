import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { register } from '../api/auth.js'
import { useAuth } from '../context/AuthContext.jsx'
import { validateSignup } from '../utils/validation.js'

const emptyForm = {
  name: '',
  email: '',
  address: '',
  password: ''
}

export default function Signup() {
  const { user, saveSession } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) {
    return <Navigate to="/" replace />
  }

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateSignup(form)
    setErrors(nextErrors)
    setError('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      const session = await register(form)
      saveSession(session)
      navigate('/stores', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create the account')

      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 text-slate-800">
      <form
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={handleSubmit}
      >
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Create an account</h1>
        <p className="mb-5 text-sm text-slate-500">Sign up as a normal user.</p>

        {error && (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Name
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          {errors.name && <span className="mt-1 block text-xs font-normal text-red-700">{errors.name}</span>}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Email
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          {errors.email && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.email}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Address
          <textarea
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="address"
            value={form.address}
            onChange={handleChange}
            rows={3}
            required
          />
          {errors.address && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.address}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          {errors.password && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.password}</span>
          )}
        </label>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? 'Creating account...' : 'Sign up'}
        </button>

        <p className="mt-4 text-sm text-slate-500">
          Already registered?{' '}
          <Link className="font-semibold text-blue-700 hover:underline" to="/login">
            Log in
          </Link>
        </p>
      </form>
    </div>
  )
}
