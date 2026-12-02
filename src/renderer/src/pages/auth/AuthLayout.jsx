import '../../styles/auth.css'

export default function AuthLayout({ children }) {
    return (
        <div className="auth">
            <div className="layout">
                <div className="hero" style={{ '--hero-img': 'none' }}>
                    <h1>Selamat datang di TwinTech.</h1>
                    <p className="tag">
                        TWINTECH
                    </p>
                    <p className="desc">Temukan berbagai produk teknologisesuai kebutuhan Anda.</p>
                </div>
                <div className="panel">
                    <div className="card">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}