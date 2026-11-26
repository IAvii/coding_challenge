import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const homeByRole = {
  ADMIN: '/admin',
  USER: '/stores',
  STORE_OWNER: '/owner'
}

export default function HomeRedirect() {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="p-12 text-center text-slate-500">Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Navigate to={homeByRole[user.role]} replace />
}
