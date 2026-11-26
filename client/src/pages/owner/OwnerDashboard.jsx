import { useEffect, useState } from 'react'
import { getOwnerDashboard } from '../../api/owner.js'
import Pagination from '../../components/Pagination.jsx'
import SortHeader from '../../components/SortHeader.jsx'

export default function OwnerDashboard() {
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    getOwnerDashboard({ ...sort, page, pageSize })
      .then(setDashboard)
      .catch((err) => setError(err.response?.data?.message || 'Unable to load the dashboard'))
      .finally(() => setLoading(false))
  }, [sort, page, pageSize])

  function handleSort(field) {
    setPage(1)
    setSort((current) => ({
      sortBy: field,
      order: current.sortBy === field && current.order === 'asc' ? 'desc' : 'asc'
    }))
  }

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
    <section>
      <div className="mb-6">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">{dashboard.store.name}</h1>
        <p className="text-sm text-slate-500">{dashboard.store.address}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-6">
          <span className="text-sm text-slate-500">Average rating</span>
          <strong className="text-3xl font-bold text-slate-900">
            {dashboard.averageRating === null ? 'No ratings' : dashboard.averageRating}
          </strong>
        </div>
      </div>

      <h2 className="mb-4 mt-8 text-lg font-semibold text-slate-900">
        Users who rated your store
      </h2>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <SortHeader
                field="name"
                label="Name"
                sortBy={sort.sortBy}
                order={sort.order}
                onSort={handleSort}
              />
              <SortHeader
                field="email"
                label="Email"
                sortBy={sort.sortBy}
                order={sort.order}
                onSort={handleSort}
              />
              <SortHeader
                field="rating"
                label="Rating"
                sortBy={sort.sortBy}
                order={sort.order}
                onSort={handleSort}
              />
            </tr>
          </thead>
          <tbody>
            {dashboard.ratings.map((rating) => (
              <tr key={rating.id}>
                <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                  {rating.user.name}
                </td>
                <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                  {rating.user.email}
                </td>
                <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                  {rating.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dashboard.ratings.length === 0 && (
        <p className="mt-3 text-sm text-slate-500">No ratings yet.</p>
      )}
      <Pagination
        {...dashboard.pagination}
        onPageChange={setPage}
        onPageSizeChange={(value) => {
          setPageSize(value)
          setPage(1)
        }}
      />
    </section>
  )
}
