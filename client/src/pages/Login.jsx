import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../api/auth.js'
import { useAuth } from '../context/AuthContext.jsx'

const homeByRole = {
  ADMIN: '/admin',
  USER: '/stores',
  STORE_OWNER: '/owner'
}

export default function Login() {
  const { user, saveSession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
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
    setError('')
    setSubmitting(true)

    try {
      const session = await login(form)
      saveSession(session)
      navigate(location.state?.from || homeByRole[session.user.role], { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to log in')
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
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Store Rating Platform</h1>
        <p className="mb-5 text-sm text-slate-500">Log in to continue.</p>

        {error && (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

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
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? 'Logging in...' : 'Log in'}
        </button>

        <p className="mt-4 text-sm text-slate-500">
          New here?{' '}
          <Link className="font-semibold text-blue-700 hover:underline" to="/signup">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  )
}
