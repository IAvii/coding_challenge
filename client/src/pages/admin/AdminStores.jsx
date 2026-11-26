import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStores } from '../../api/admin.js'
import Pagination from '../../components/Pagination.jsx'
import SortHeader from '../../components/SortHeader.jsx'
import { cleanParams } from '../../utils/params.js'

const emptyFilters = {
  name: '',
  email: '',
  address: ''
}

export default function AdminStores() {
  const [filters, setFilters] = useState(emptyFilters)
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters)
  const [sort, setSort] = useState({ sortBy: 'name', order: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [stores, setStores] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    getStores(cleanParams({ ...appliedFilters, ...sort, page, pageSize }))
      .then((data) => {
        setStores(data.stores)
        setPagination(data.pagination)
      })
      .catch((err) => setError(err.response?.data?.message || 'Unable to load stores'))
      .finally(() => setLoading(false))
  }, [appliedFilters, sort, page, pageSize])

  function handleFilterChange(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value })
  }

  function handleFilterSubmit(event) {
    event.preventDefault()
    setPage(1)
    setAppliedFilters({ ...filters })
  }

  function handleClear() {
    setFilters(emptyFilters)
    setAppliedFilters(emptyFilters)
    setPage(1)
  }

  function handleSort(field) {
    setPage(1)
    setSort((current) => ({
      sortBy: field,
      order: current.sortBy === field && current.order === 'asc' ? 'desc' : 'asc'
    }))
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-1 text-2xl font-bold text-slate-900">Stores</h1>
          <p className="text-sm text-slate-500">All registered stores.</p>
        </div>
        <Link
          className="inline-block whitespace-nowrap rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          to="/admin/stores/new"
        >
          Add store
        </Link>
      </div>

      <form
        className="mb-5 flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 bg-white p-4"
        onSubmit={handleFilterSubmit}
      >
        <label className="min-w-[180px] flex-1 text-sm font-semibold text-slate-700">
          Name
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="name"
            value={filters.name}
            onChange={handleFilterChange}
          />
        </label>
        <label className="min-w-[180px] flex-1 text-sm font-semibold text-slate-700">
          Email
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="email"
            value={filters.email}
            onChange={handleFilterChange}
          />
        </label>
        <label className="min-w-[180px] flex-1 text-sm font-semibold text-slate-700">
          Address
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            name="address"
            value={filters.address}
            onChange={handleFilterChange}
          />
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Apply
          </button>
          <button
            type="button"
            className="rounded-md bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-300"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </form>

      {error && (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Loading...</p>
      ) : (
        <>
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
                    field="address"
                    label="Address"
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
                {stores.map((store) => (
                  <tr key={store.id}>
                    <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                      {store.name}
                    </td>
                    <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                      {store.email}
                    </td>
                    <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                      {store.address}
                    </td>
                    <td className="border-t border-slate-100 px-4 py-3 align-top text-slate-700">
                      {store.rating === null ? 'No ratings' : store.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {stores.length === 0 && (
            <p className="mt-3 text-sm text-slate-500">No stores match these filters.</p>
          )}
          {pagination && (
            <Pagination
              {...pagination}
              onPageChange={setPage}
              onPageSizeChange={(value) => {
                setPageSize(value)
                setPage(1)
              }}
            />
          )}
        </>
      )}
    </section>
  )
}
