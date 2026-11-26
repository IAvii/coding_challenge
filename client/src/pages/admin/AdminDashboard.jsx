import { useEffect, useState } from 'react'
import { getDashboard } from '../../api/admin.js'

export default function AdminDashboard() {
  const [totals, setTotals] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboard()
      .then(setTotals)
      .catch((err) => setError(err.response?.data?.message || 'Unable to load the dashboard'))
  }, [])

  if (error) {
    return (
      <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {error}
      </p>
    )
  }

  if (!totals) {
    return <p className="text-sm text-slate-500">Loading...</p>
  }

  return (
    <section>
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Admin dashboard</h1>
        <p className="text-sm text-slate-500">Overview of the platform.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-6">
          <span className="text-sm text-slate-500">Users</span>
          <strong className="text-3xl font-bold text-slate-900">{totals.totalUsers}</strong>
        </div>
        <div className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-6">
          <span className="text-sm text-slate-500">Stores</span>
          <strong className="text-3xl font-bold text-slate-900">{totals.totalStores}</strong>
        </div>
        <div className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-6">
          <span className="text-sm text-slate-500">Ratings</span>
          <strong className="text-3xl font-bold text-slate-900">{totals.totalRatings}</strong>
        </div>
      </div>
    </section>
  )
}
