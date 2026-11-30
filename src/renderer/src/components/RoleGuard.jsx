import { Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

// allow: 'admin' | 'member'. Role yang tidak cocok diarahkan ke beranda miliknya.
export default function RoleGuard({ allow, children }) {
  const { sesi } = useAuth()
  if (!sesi) return <Navigate to="/login" replace />
  if (sesi.role !== allow) return <Navigate to={sesi.role === 'admin' ? '/admin' : '/'} replace />
  return children
}
