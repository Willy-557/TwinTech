import { useAuth } from '../../context/AuthContext'

export default function DashboardPage() {
  const { daftarUser } = useAuth()
  const users = daftarUser()

  return (
    <>
      <section className="sapa">
        <h1>Dashboard Admin</h1>
        <p>Kelola pengguna dan toko TwinTech dari sini.</p>
        <span className="tag">ADMIN</span>
      </section>
      <h2>Daftar pengguna</h2>
      <div className="wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nama}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
