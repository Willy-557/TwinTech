import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import AuthLayout from '../../components/AuthLayout'
import { useAuth } from '../../context/AuthContext'

const emailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [pesan, setPesan] = useState(
    state?.baru ? { teks: 'Akun berhasil dibuat. Silakan masuk.', ok: true } : null
  )
  const [galat, setGalat] = useState(null)

  const gagal = (field, teks) => {
    setGalat(field)
    setPesan({ teks, ok: false })
  }

  const kirim = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const email = f.email.value.trim().toLowerCase()
    const sandi = f.sandi.value
    setGalat(null)

    if (!emailValid(email)) return gagal('email', 'Masukkan email yang valid.')
    if (!sandi) return gagal('sandi', 'Kata sandi wajib diisi.')

    const user = login(email, sandi)
    if (!user) return gagal('sandi', 'Email atau kata sandi salah.')
    navigate(user.role === 'admin' ? '/admin' : '/', { replace: true })
  }

  return (
    <AuthLayout>
      <h2>Selamat datang kembali</h2>
      <p className="sub">Masuk untuk melanjutkan belanja di TwinTech.</p>
      <form onSubmit={kirim} noValidate>
        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="nama@email.com"
            autoComplete="email"
            aria-invalid={galat === 'email' || undefined}
            required
          />
        </label>
        <label>
          Kata sandi
          <input
            type="password"
            name="sandi"
            placeholder="Masukkan kata sandi"
            autoComplete="current-password"
            aria-invalid={galat === 'sandi' || undefined}
            required
          />
        </label>
        {pesan && (
          <p className={`pesan${pesan.ok ? ' ok' : ''}`} role="alert">
            {pesan.teks}
          </p>
        )}
        <button type="submit">Masuk</button>
      </form>
      <p className="alih">
        Belum punya akun?<Link to="/register">Daftar</Link>
      </p>
    </AuthLayout>
  )
}
