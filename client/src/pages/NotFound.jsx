import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 text-slate-800">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mb-4 text-sm text-slate-500">
          The page you were looking for does not exist.
        </p>
        <Link className="text-sm font-semibold text-blue-700 hover:underline" to="/">
          Go back home
        </Link>
      </div>
    </div>
  )
}
