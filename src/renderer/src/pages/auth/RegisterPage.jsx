import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import AuthLayout from './AuthLayout'

const emailValid = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

export default function RegisterPage() {
    const { register, registerError } = useAuth()
    const navigate = useNavigate()

    const [pesan, setPesan] = useState('')
    const [galat, setGalat] = useState(null)
    const [gagalRegister, setGagalRegister] = useState(false)

    const gagal = (field, teks) => {
        setGalat(field)
        setPesan(teks)
    }

    const kirim = (e) => {
        e.preventDefault()

        const f = e.currentTarget
        const nama = f.nama.value.trim()
        const email = f.email.value.trim().toLowerCase()
        const sandi = f.sandi.value
        const konfirmasi = f.konfirmasi.value

        setGalat(null)
        setPesan('')
        setGagalRegister(false)

        if (!nama) {
            return gagal('nama', 'Nama lengkap wajib diisi.')
        }

        if (!emailValid(email)) {
            return gagal('email', 'Masukkan email yang valid.')
        }

        if (sandi.length < 8) {
            return gagal('sandi', 'Kata sandi minimal 8 karakter.')
        }

        if (sandi !== konfirmasi) {
            return gagal('konfirmasi', 'Konfirmasi kata sandi tidak sama.')
        }

        const hasil = register(nama, email, sandi)

        if (hasil) {
            navigate('/login', {
                replace: true,
                state: { baru: true }
            })
        } else {
            setGagalRegister(true)
            setGalat('email')
        }
    }

    const invalid = (nama) => {
        return galat === nama ? true : undefined
    }

    return (
        <AuthLayout>
            <h2>Buat akun baru</h2>

            <form onSubmit={kirim} noValidate>
                <label>
                    Nama lengkap
                    <input
                        type="text"
                        name="nama"
                        placeholder="Masukkan nama lengkap"
                        autoComplete="name"
                        aria-invalid={invalid('nama')}
                        required
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        name="email"
                        placeholder="nama@email.com"
                        autoComplete="email"
                        aria-invalid={invalid('email')}
                        required
                    />
                </label>

                <label>
                    Kata sandi
                    <input
                        type="password"
                        name="sandi"
                        placeholder="Minimal 8 karakter"
                        autoComplete="new-password"
                        minLength={8}
                        aria-invalid={invalid('sandi')}
                        required
                    />
                </label>

                <label>
                    Konfirmasi kata sandi
                    <input
                        type="password"
                        name="konfirmasi"
                        placeholder="Ulangi kata sandi"
                        autoComplete="new-password"
                        aria-invalid={invalid('konfirmasi')}
                        required
                    />
                </label>

                {(pesan || (gagalRegister && registerError)) && (
                    <p className="pesan" role="alert">
                        {pesan || registerError}
                    </p>
                )}

                <button type="submit">
                    Daftar Sekarang
                </button>
            </form>

            <p className="alih">
                Sudah punya akun?
                <Link to="/login">Masuk</Link>
            </p>
        </AuthLayout>
    )
}