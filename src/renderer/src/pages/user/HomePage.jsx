import { useAuth } from '../../context/AuthContext'

export default function HomePage() {
  const { sesi } = useAuth()
  return (
    <section className="sapa">
      <h1>Halo, {sesi.nama}!</h1>
      <p>Selamat datang di TwinTech. Katalog produk akan tampil di sini.</p>
      <span className="tag">MEMBER</span>
    </section>
  )
}
