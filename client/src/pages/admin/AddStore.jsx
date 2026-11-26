import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createStore } from '../../api/admin.js'
import { validateSignup, validateStore } from '../../utils/validation.js'

const emptyForm = {
  name: '',
  email: '',
  address: '',
  ownerName: '',
  ownerEmail: '',
  ownerPassword: '',
  ownerAddress: ''
}

export default function AddStore() {
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateStore(form)
    const ownerErrors = validateSignup({
      name: form.ownerName,
      email: form.ownerEmail,
      address: form.ownerAddress,
      password: form.ownerPassword
    })

    if (ownerErrors.name) nextErrors.ownerName = ownerErrors.name
    if (ownerErrors.email) nextErrors.ownerEmail = ownerErrors.email
    if (ownerErrors.address) nextErrors.ownerAddress = ownerErrors.address
    if (ownerErrors.password) nextErrors.ownerPassword = ownerErrors.password

    setErrors(nextErrors)
    setError('')

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      await createStore(form)
      navigate('/admin/stores')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create the store')

      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-xl">
      <h1 className="mb-1 text-2xl font-bold text-slate-900">Add store</h1>
      <p className="mb-4 text-sm text-slate-500">
        Create a store and the owner account for it.
      </p>

      <form className="mt-6 rounded-xl border border-slate-200 bg-white p-6" onSubmit={handleSubmit}>
        {error && (
          <p className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <h2 className="mb-4 text-base font-semibold text-slate-900">Store details</h2>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Store name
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
          Store email
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          {errors.email && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.email}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Store address
          <textarea
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="address"
            rows={3}
            value={form.address}
            onChange={handleChange}
            required
          />
          {errors.address && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.address}</span>
          )}
        </label>

        <h2 className="mb-1 mt-6 text-base font-semibold text-slate-900">Store owner</h2>
        <p className="mb-4 text-sm text-slate-500">
          The owner uses this email and password to log in.
        </p>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Owner name
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="ownerName"
            value={form.ownerName}
            onChange={handleChange}
            required
          />
          {errors.ownerName && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.ownerName}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Owner email
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="ownerEmail"
            type="email"
            value={form.ownerEmail}
            onChange={handleChange}
            required
          />
          {errors.ownerEmail && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.ownerEmail}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Owner address
          <textarea
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="ownerAddress"
            rows={3}
            value={form.ownerAddress}
            onChange={handleChange}
            required
          />
          {errors.ownerAddress && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.ownerAddress}</span>
          )}
        </label>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Owner password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="ownerPassword"
            type="password"
            value={form.ownerPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          {errors.ownerPassword && (
            <span className="mt-1 block text-xs font-normal text-red-700">{errors.ownerPassword}</span>
          )}
        </label>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-default disabled:opacity-60"
          disabled={submitting}
        >
          {submitting ? 'Creating...' : 'Create store'}
        </button>

        <p className="mt-4 text-sm">
          <Link className="font-semibold text-blue-700 hover:underline" to="/admin/stores">
            Back to stores
          </Link>
        </p>
      </form>
    </section>
  )
}
