import { Link } from 'react-router'
import { asset } from '../utils/asset'
import '../styles/auth.css'

const FITUR = [
  ['Assets/LoginRegister/iconTruck.png', 'Pengiriman cepat ke seluruh Indonesia'],
  ['Assets/LoginRegister/iconVerified.png', 'Pembayaran aman via VA, GoPay, dan kartu'],
  ['Assets/LoginRegister/iconBox.png', 'Stok real-time, tanpa kejutan']
]

export default function AuthLayout({ children }) {
  return (
    <div className="auth">
      <main className="layout">
        <section
          className="hero"
          style={{ '--hero-img': `url("${asset('Assets/LoginRegister/background.png')}")` }}
        >
          <h1>Bikin setup-mu lebih maksimal.</h1>
          <p className="tag">MADE FOR YOUR EVERYDAY</p>
          <p className="desc">
            Aksesoris elektronik pilihan dengan stok yang transparan dan pembayaran yang aman.
          </p>
          <ul className="fitur">
            {FITUR.map(([ikon, teks]) => (
              <li key={ikon}>
                <img className="ikon" src={asset(ikon)} alt="" />
                {teks}
              </li>
            ))}
          </ul>
        </section>
        <section className="panel">
          <Link className="logo" to="/">
            <img src={asset('Assets/logo.png')} alt="TwinTech Accessories" />
          </Link>
          <div className="card">{children}</div>
        </section>
      </main>
    </div>
  )
}
