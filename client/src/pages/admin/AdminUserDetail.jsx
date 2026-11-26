import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getUser } from '../../api/admin.js'
import { roleLabels } from '../../utils/roles.js'

export default function AdminUserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    getUser(id)
      .then((data) => setUser(data.user))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load the user'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <p className="text-sm text-slate-500">Loading...</p>
  }

  if (error) {
    return (
      <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
        {error}
      </p>
    )
  }

  return (
    <section className="max-w-xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">User details</h1>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <dl className="m-0">
          <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-slate-100 py-2.5 last:border-0">
            <dt className="font-semibold text-slate-500">Name</dt>
            <dd className="m-0">{user.name}</dd>
          </div>
          <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-slate-100 py-2.5 last:border-0">
            <dt className="font-semibold text-slate-500">Email</dt>
            <dd className="m-0">{user.email}</dd>
          </div>
          <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-slate-100 py-2.5 last:border-0">
            <dt className="font-semibold text-slate-500">Address</dt>
            <dd className="m-0">{user.address}</dd>
          </div>
          <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-slate-100 py-2.5 last:border-0">
            <dt className="font-semibold text-slate-500">Role</dt>
            <dd className="m-0">{roleLabels[user.role]}</dd>
          </div>
          {user.role === 'STORE_OWNER' && (
            <div className="grid grid-cols-[140px_1fr] gap-4 border-b border-slate-100 py-2.5 last:border-0">
              <dt className="font-semibold text-slate-500">Rating</dt>
              <dd className="m-0">{user.rating === null ? 'No ratings yet' : user.rating}</dd>
            </div>
          )}
        </dl>
      </div>

      <p className="mt-4 text-sm">
        <Link className="font-semibold text-blue-700 hover:underline" to="/admin/users">
          Back to users
        </Link>
      </p>
    </section>
  )
}
