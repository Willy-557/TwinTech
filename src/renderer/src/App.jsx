import { Link, Navigate, Outlet } from 'react-router'
import { useAuth } from './context/AuthContext'
import { asset } from './utils/asset'
import './styles/app.css'

function App() {
  const { sesi, logout } = useAuth()
  if (!sesi) return <Navigate to="/login" replace />

  return (
    <div className="app">
      <header>
        <Link to={sesi.role === 'admin' ? '/admin' : '/'}>
          <img src={asset('Assets/logo.png')} alt="TwinTech Accessories" />
        </Link>
        <div className="aksi">
          <span>{sesi.email}</span>
          <button className="btn" onClick={logout}>
            Keluar
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App
