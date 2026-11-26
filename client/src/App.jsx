import { Route, Routes } from 'react-router-dom'
import HomeRedirect from './components/HomeRedirect.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ChangePassword from './pages/ChangePassword.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Signup from './pages/Signup.jsx'
import StoreList from './pages/StoreList.jsx'
import AddStore from './pages/admin/AddStore.jsx'
import AddUser from './pages/admin/AddUser.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminStores from './pages/admin/AdminStores.jsx'
import AdminUserDetail from './pages/admin/AdminUserDetail.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'
import OwnerDashboard from './pages/owner/OwnerDashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<HomeRedirect />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/account/password" element={<ChangePassword />} />
      </Route>

      <Route element={<ProtectedRoute roles={['USER']} />}>
        <Route path="/stores" element={<StoreList />} />
      </Route>

      <Route element={<ProtectedRoute roles={['ADMIN']} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/users/new" element={<AddUser />} />
        <Route path="/admin/users/:id" element={<AdminUserDetail />} />
        <Route path="/admin/stores" element={<AdminStores />} />
        <Route path="/admin/stores/new" element={<AddStore />} />
      </Route>

      <Route element={<ProtectedRoute roles={['STORE_OWNER']} />}>
        <Route path="/owner" element={<OwnerDashboard />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
