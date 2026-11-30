import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import usersSeed from '../data/users.json'

const KEY_BARU = 'twintech_users_baru'
const KEY_SESI = 'twintech_sesi'

const AuthContext = createContext(null)

function baca(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

// Data dummy (users.json) + akun yang didaftarkan lewat aplikasi (localStorage)
const semuaUser = () => [...usersSeed, ...baca(KEY_BARU, [])]

export function AuthProvider({ children }) {
  const [sesi, setSesi] = useState(() => baca(KEY_SESI, null))

  const login = useCallback((email, sandi) => {
    const user = semuaUser().find((u) => u.email.toLowerCase() === email && u.sandi === sandi)
    if (!user) return null
    const data = { id: user.id, nama: user.nama, email: user.email, role: user.role }
    localStorage.setItem(KEY_SESI, JSON.stringify(data))
    setSesi(data)
    return data
  }, [])

  const register = useCallback(({ nama, email, sandi }) => {
    const users = semuaUser()
    if (users.some((u) => u.email.toLowerCase() === email)) {
      return { ok: false, galat: 'email', pesan: 'Email ini sudah terdaftar. Silakan masuk.' }
    }
    const baru = baca(KEY_BARU, [])
    baru.push({
      id: Math.max(0, ...users.map((u) => u.id)) + 1,
      nama,
      email,
      sandi,
      role: 'member',
      telepon: '',
      alamat: []
    })
    localStorage.setItem(KEY_BARU, JSON.stringify(baru))
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(KEY_SESI)
    setSesi(null)
  }, [])

  const value = useMemo(
    () => ({ sesi, login, register, logout, daftarUser: semuaUser }),
    [sesi, login, register, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>')
  return ctx
}
