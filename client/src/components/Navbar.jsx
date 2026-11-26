import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function navLinkClass({ isActive }) {
  return isActive ? 'font-semibold text-blue-700' : 'text-slate-600 hover:text-blue-700'
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
      <Link to="/" className="text-base font-bold text-slate-900 hover:no-underline">
        Store Rating
      </Link>

      <nav className="flex flex-wrap items-center gap-4 text-sm">
        {user.role === 'ADMIN' && (
          <>
            <NavLink to="/admin" end className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/admin/users" className={navLinkClass}>
              Users
            </NavLink>
            <NavLink to="/admin/stores" className={navLinkClass}>
              Stores
            </NavLink>
          </>
        )}

        {user.role === 'USER' && (
          <NavLink to="/stores" className={navLinkClass}>
            Stores
          </NavLink>
        )}
        {user.role === 'STORE_OWNER' && (
          <NavLink to="/owner" className={navLinkClass}>
            Dashboard
          </NavLink>
        )}

        <NavLink to="/account/password" className={navLinkClass}>
          Password
        </NavLink>
        <span className="border-l border-slate-200 pl-4 text-slate-500">{user.name}</span>
        <button
          type="button"
          className="bg-transparent p-0 text-sm font-medium text-slate-600 hover:text-red-700"
          onClick={handleLogout}
        >
          Log out
        </button>
      </nav>
    </header>
  )
}
