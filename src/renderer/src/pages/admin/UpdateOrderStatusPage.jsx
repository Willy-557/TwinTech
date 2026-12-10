import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router";

const css = `
/* ===== Warna yang dipakai (ubah di sini saja) ===== */
:root {
  --latar: #f3f4fb;
  --sidebar: #12132b;
  --kartu: #22245a;
  --kartu-gelap: #1a1c45;
  --garis: #3a3d7a;
  --teks: #ffffff;
  --teks-redup: #9a9dc8;
  --aksen: #c8f542;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
}

button {
  font-family: inherit;
  cursor: pointer;
}

/* ===== Susunan halaman: sidebar + isi ===== */
.halaman {
  display: flex;
  height: 100vh;
  background: var(--latar);
}

/* ===== Sidebar ===== */
.sidebar {
  width: 192px;
  background: var(--sidebar);
  color: var(--teks);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.logo {
  display: block;
  width: 140px;
  margin: 0 0 32px 4px;
}

.sidebar-judul {
  font-size: 10px;
  color: var(--teks-redup);
  margin: 0 0 12px 4px;
}

.menu {
  display: block;
  width: 100%;
  text-align: left;
  padding: 12px;
  margin-bottom: 6px;
  background: transparent;
  color: var(--teks);
  border: none;
  border-radius: 10px;
  font-size: 13px;
}

.menu.aktif {
  background: var(--kartu);
}

.admin-info {
  display: flex;
  flex-direction: column;
  color: var(--teks);
  font-size: 11px;
}

.admin-info span {
  color: var(--teks-redup);
  margin-bottom: 10px;
}

.keluar {
  background: none;
  border: none;
  color: var(--teks);
  text-align: left;
  padding: 0;
  font-size: 12px;
}

/* ===== Isi halaman ===== */
.isi {
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto;
}

.kembali {
  background: none;
  border: none;
  padding: 0;
  font-size: 11px;
  font-weight: 600;
  color: var(--sidebar);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: 12px 0 20px;
}

.header h1 {
  margin: 0;
  font-size: 24px;
  color: var(--sidebar);
}

.kode {
  margin: 4px 0 0;
  font-size: 11px;
  color: #6b6e90;
}

.tombol-header {
  display: flex;
  gap: 10px;
}

.btn-batal {
  padding: 10px 24px;
  border-radius: 999px;
  border: 1px solid var(--garis);
  background: white;
  color: var(--sidebar);
  font-weight: 600;
  font-size: 12px;
}

.btn-simpan {
  padding: 10px 24px;
  border-radius: 999px;
  border: none;
  background: var(--aksen);
  color: var(--sidebar);
  font-weight: 700;
  font-size: 12px;
}

/* ===== Dua kolom ===== */
.dua-kolom {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

.kolom {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ===== Kartu ===== */
.kartu {
  background: var(--kartu);
  color: var(--teks);
  border-radius: 20px;
  padding: 22px;
}

.kartu h2 {
  margin: 0;
  font-size: 16px;
}

.sub {
  margin: 4px 0 18px;
  font-size: 11px;
  color: var(--teks-redup);
}

/* ===== Stepper (status saat ini) ===== */
.stepper {
  display: flex;
  justify-content: space-between;
  position: relative;
}

/* garis penghubung di belakang titik */
.stepper::before {
  content: "";
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  height: 1px;
  background: var(--garis);
}

.langkah {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.titik {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.5px solid var(--garis);
  background: var(--kartu);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.titik.selesai {
  background: var(--aksen);
  border-color: var(--aksen);
  color: var(--sidebar);
  font-weight: 700;
}

.label {
  font-size: 11px;
  color: var(--teks-redup);
}

.label.tebal {
  color: var(--teks);
  font-weight: 700;
}

/* ===== Pilihan status ===== */
.pilihan {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  margin-bottom: 10px;
  background: var(--kartu-gelap);
  border: 1px solid var(--garis);
  border-radius: 12px;
  cursor: pointer;
}

.pilihan.dipilih {
  border-color: #7b7ff0;
  background: #2c2f7a;
}

.radio {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1.5px solid var(--teks-redup);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pilihan.dipilih .radio {
  border-color: var(--aksen);
}

.radio-isi {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aksen);
}

.pilihan-teks {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pilihan-teks strong {
  font-size: 13px;
}

.pilihan-teks span {
  font-size: 11px;
  color: var(--teks-redup);
}

/* ===== Badge status ===== */
.badge {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
}

.badge-ditinjau {
  background: var(--kartu);
  color: var(--teks-redup);
}

.badge-diproses {
  background: #1f4f5a;
  color: #7fe3f0;
}

.badge-dikirim {
  background: #3a3d9a;
  color: #c9caff;
}

.badge-selesai {
  background: #1c5a3a;
  color: #7ff0b0;
}

/* ===== Ringkasan ===== */
.baris {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  margin-top: 12px;
}

.baris span {
  color: var(--teks-redup);
}

.baris.total {
  border-top: 1px solid var(--garis);
  padding-top: 14px;
  margin-top: 16px;
  align-items: center;
}

.total-harga {
  color: var(--aksen) !important;
  font-size: 20px;
  font-weight: 800;
}

/* ===== Produk ===== */
.produk {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 14px;
  font-size: 12px;
}

.foto {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #e6e8f5;
}

.produk-teks {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.produk-teks span {
  font-size: 10px;
  color: var(--teks-redup);
}

/* ===== Alamat ===== */
.kartu.alamat {
  background: var(--kartu-gelap);
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 22px;
}

.alamat small {
  font-size: 9px;
  color: var(--teks-redup);
  letter-spacing: 1px;
}

.alamat strong {
  font-size: 12px;
}

.alamat span {
  font-size: 10px;
  color: var(--teks-redup);
}

.produk-teks { min-width: 0; }
.produk-teks strong { font-size: 11px; line-height: 1.3; }
.produk > strong { white-space: nowrap; }
.foto { overflow: hidden; flex-shrink: 0; }
.foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;

// Daftar status pesanan (urutan = urutan alur)
const daftarStatus = [
  { nama: "Ditinjau", deskripsi: "Pesanan masuk dan sedang diperiksa admin." },
  { nama: "Diproses", deskripsi: "Barang sedang disiapkan dan dikemas." },
  { nama: "Dikirim", deskripsi: "Pesanan diserahkan ke kurir. Nomor resi wajib diisi." },
  { nama: "Selesai", deskripsi: "Pesanan sudah diterima pelanggan." },
];

// 420000 -> "Rp 420.000"
function rupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

// "2025-06-28" -> "28 Jun 2025"
function tanggalIndo(teks) {
  return new Date(teks).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}


// ===== 2. AuthContext (logika) =====
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [orders, setOrders] = useState(dataPesanan);

  // id pesanan yang sedang dibuka (nanti bisa diganti dari halaman daftar pesanan)
  const [detailPesanan, setDetailPesanan] = useState(1);

  function ubahStatusPesanan(idPesanan, statusPesanan) {
    const temp = orders.map((e) =>
      e.id == idPesanan ? { ...e, status: statusPesanan } : e
    );
    setOrders(temp);
  }

  const auth = { orders, detailPesanan, setDetailPesanan, ubahStatusPesanan };

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

// ===== 3. Tampilan halaman =====
function IsiHalaman() {
  const navigate = useNavigate();

  // data & fungsi dari AuthContext
  const { orders, detailPesanan, ubahStatusPesanan } = useContext(AuthContext);

  // status yang diklik admin (kosong = belum memilih)
  const [statusDipilih, setStatusDipilih] = useState("");

  // detailPesanan boleh berisi id pesanan ATAU objek pesanan
  const idPesanan = detailPesanan?.id ?? detailPesanan;

  // cari pesanan yang diklik (kalau belum ada, tampilkan pesanan pertama)
  const pesanan = orders.find((o) => o.id == idPesanan) || orders[0];

  if (!pesanan) {
    return <p>Memuat pesanan...</p>;
  }

  // status yang tampil terpilih: pilihan admin, atau status pesanan sekarang
  const dipilih = statusDipilih || pesanan.status;

  // posisi status saat ini (0 = Ditinjau, 1 = Diproses, dst)
  const posisiSaatIni = daftarStatus.findIndex((s) => s.nama === pesanan.status);

  function simpan() {
    ubahStatusPesanan(pesanan.id, dipilih);
    setStatusDipilih("");
    alert("Status pesanan diubah menjadi: " + dipilih);
  }

  return (
    <div className="halaman">
      <style>{css}</style>

      {/* ===== SIDEBAR ===== */}
      <aside className="sidebar">
        <div>
          <img className="logo" src={logoTwintech} alt="Twintech Accessories" />

          <p className="sidebar-judul">ADMIN</p>

          <button className="menu">📦 Kelola Barang</button>
          <button className="menu aktif">📋 Kelola Pesanan</button>
        </div>

        <div className="admin-info">
          <strong>ADMIN</strong>
          <span>Administrator</span>
          <button className="keluar">Keluar</button>
        </div>
      </aside>

      {/* ===== ISI HALAMAN ===== */}
      <main className="isi">
        <button className="kembali" onClick={() => navigate(-1)}>
          ‹ Kembali ke Kelola Pesanan
        </button>

        <div className="header">
          <div>
            <h1>Ubah Status Pesanan</h1>
            <p className="kode">
              {pesanan.nomor} · {tanggalIndo(pesanan.tanggal)}
            </p>
          </div>

          <div className="tombol-header">
            <button className="btn-batal" onClick={() => navigate(-1)}>
              Batal
            </button>
            <button className="btn-simpan" onClick={simpan}>
              ✓ Simpan Status
            </button>
          </div>
        </div>

        <div className="dua-kolom">
          {/* ----- KOLOM KIRI ----- */}
          <div className="kolom">
            {/* Status saat ini */}
            <section className="kartu">
              <h2>Status Saat Ini</h2>
              <p className="sub">Posisi pesanan pada alur pemrosesan.</p>

              <div className="stepper">
                {daftarStatus.map((status, i) => (
                  <div className="langkah" key={status.nama}>
                    <div className={"titik " + (i <= posisiSaatIni ? "selesai" : "")}>
                      {i <= posisiSaatIni ? "✓" : ""}
                    </div>
                    <span className={i === posisiSaatIni ? "label tebal" : "label"}>
                      {status.nama}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Pilihan status */}
            <section className="kartu">
              <h2>Ubah Status</h2>
              <p className="sub">Pelanggan akan menerima notifikasi saat status berubah.</p>

              {daftarStatus.map((status) => (
                <div
                  key={status.nama}
                  className={"pilihan " + (dipilih === status.nama ? "dipilih" : "")}
                  onClick={() => setStatusDipilih(status.nama)}
                >
                  <div className="radio">
                    {dipilih === status.nama && <div className="radio-isi" />}
                  </div>

                  <div className="pilihan-teks">
                    <strong>{status.nama}</strong>
                    <span>{status.deskripsi}</span>
                  </div>

                  <span className={"badge badge-" + status.nama.toLowerCase()}>
                    {status.nama === pesanan.status ? "Saat ini" : status.nama}
                  </span>
                </div>
              ))}
            </section>
          </div>

          {/* ----- KOLOM KANAN ----- */}
          <div className="kolom">
            {/* Ringkasan */}
            <section className="kartu">
              <h2>Ringkasan Pesanan</h2>

              <div className="baris">
                <span>Pelanggan</span>
                <strong>{pesanan.alamatPengiriman.penerima}</strong>
              </div>
              <div className="baris">
                <span>Tanggal</span>
                <strong>{tanggalIndo(pesanan.tanggal)}</strong>
              </div>
              <div className="baris">
                <span>Pembayaran</span>
                <strong>{pesanan.metodePembayaran}</strong>
              </div>

              <div className="baris total">
                <strong>Total</strong>
                <span className="total-harga">{rupiah(pesanan.total)}</span>
              </div>
            </section>

            {/* Produk */}
            <section className="kartu">
              <h2>Produk ({pesanan.items.length} barang)</h2>

              {pesanan.items.map((item) => (
                <div className="produk" key={item.kode}>
                  <div className="foto">
                    <img src={item.gambar} alt="" onError={(e) => (e.target.style.display = "none")} />
                  </div>
                  <div className="produk-teks">
                    <strong>{item.nama}</strong>
                    <span>
                      {item.warna} · {item.jumlah} barang
                    </span>
                  </div>
                  <strong>{rupiah(item.harga * item.jumlah)}</strong>
                </div>
              ))}
            </section>

            {/* Alamat */}
            <section className="kartu alamat">
              <small>DIKIRIM KE</small>
              <strong>
                {pesanan.alamatPengiriman.penerima} · {pesanan.alamatPengiriman.telepon}
              </strong>
              <span>{pesanan.alamatPengiriman.alamat}</span>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

// Yang dipakai di router: halaman sudah dibungkus AuthProvider
export default function UpdateOrderStatusPage() {
  return (
    <AuthProvider>
      <IsiHalaman />
    </AuthProvider>
  );
}

// ===== 4. Data pesanan (isi order.json) =====
const dataPesanan = [
  {
    "id": 1,
    "nomor": "SRK-0001",
    "userId": 3,
    "tanggal": "2025-06-28",
    "status": "Ditinjau",
    "metodePembayaran": "BCA Virtual Account",
    "items": [
      {
        "kode": "45000",
        "nama": "UGREEN HUB TYPE-C 6IN1",
        "warna": "Space Gray",
        "jumlah": 1,
        "harga": 420000,
        "gambar": "Assets/Produk/Ugreen/45000.jpeg"
      },
      {
        "kode": "70427",
        "nama": "UGREEN CABLE TYPE-C TO TYPE-C NYLON 100W 1M",
        "warna": "Black",
        "jumlah": 2,
        "harga": 95000,
        "gambar": "Assets/Produk/Ugreen/70427.jpeg"
      },
      {
        "kode": "CA05-WH",
        "nama": "REMAX CHARGER DUAL PORT A+C GAN 45W WHITE",
        "warna": "White",
        "jumlah": 1,
        "harga": 135000,
        "gambar": "Assets/Produk/Remax/CA05-WH.jpeg"
      },
      {
        "kode": "90550",
        "nama": "UGREEN MOUSE WIRELESS 24G MU105",
        "warna": "Midnight Blue",
        "jumlah": 1,
        "harga": 119000,
        "gambar": "Assets/Produk/Ugreen/90550.jpeg"
      }
    ],
    "subtotal": 864000,
    "ongkir": 18000,
    "total": 882000,
    "alamatPengiriman": {
      "label": "Rumah",
      "default": true,
      "penerima": "Aditya Rahman",
      "telepon": "0812 3456 7890",
      "alamat": "Jl. Wijaya Kusuma No. 18, Kebayoran Baru, Jakarta Selatan"
    }
  },
  {
    "id": 2,
    "nomor": "SRK-0002",
    "userId": 4,
    "tanggal": "2025-06-27",
    "status": "Diproses",
    "metodePembayaran": "GoPay",
    "items": [
      {
        "kode": "90671",
        "nama": "UGREEN MOUSE WIRELESS 24G MU105",
        "warna": "Dusty Blue",
        "jumlah": 1,
        "harga": 119000,
        "gambar": "Assets/Produk/Ugreen/90671.jpeg"
      },
      {
        "kode": "16070",
        "nama": "UGREEN CABLE TYPE-C TO TYPE-C 240W LIQUID SILICONE BRAIDED 1M",
        "warna": "White",
        "jumlah": 1,
        "harga": 110000,
        "gambar": "Assets/Produk/Ugreen/16070.png"
      }
    ],
    "subtotal": 229000,
    "ongkir": 18000,
    "total": 247000,
    "alamatPengiriman": {
      "label": "Rumah",
      "penerima": "Salsa Putri",
      "telepon": "0813 2200 4411",
      "alamat": "Jl. Melati No. 7, Tebet, Jakarta Selatan"
    }
  },
  {
    "id": 3,
    "nomor": "SRK-0003",
    "userId": 5,
    "tanggal": "2025-06-25",
    "status": "Diproses",
    "metodePembayaran": "Kartu Kredit / Debit",
    "items": [
      {
        "kode": "45000",
        "nama": "UGREEN HUB TYPE-C 6IN1",
        "warna": "Space Gray",
        "jumlah": 1,
        "harga": 420000,
        "gambar": "Assets/Produk/Ugreen/45000.jpeg"
      }
    ],
    "subtotal": 420000,
    "ongkir": 18000,
    "total": 438000,
    "alamatPengiriman": {
      "label": "Rumah",
      "penerima": "Bima Pratama",
      "telepon": "0857 1122 3344",
      "alamat": "Jl. Kenanga No. 21, Coblong, Bandung"
    }
  },
  {
    "id": 4,
    "nomor": "SRK-0004",
    "userId": 6,
    "tanggal": "2025-06-21",
    "status": "Dikirim",
    "metodePembayaran": "BCA Virtual Account",
    "items": [
      {
        "kode": "50922",
        "nama": "UGREEN ADAPTER ETHERNET USB 3.0 TO LAN RJ45 1000MBPS",
        "warna": "Gray",
        "jumlah": 1,
        "harga": 169950,
        "gambar": "Assets/Produk/Ugreen/50922.jpeg"
      },
      {
        "kode": "RM-760A",
        "nama": "REMAX EARPHONE TYPE-C DIGITAL WITH ANC METAL",
        "warna": "Tarnish",
        "jumlah": 1,
        "harga": 225000,
        "gambar": "Assets/Produk/Remax/RM-706A.jpeg"
      }
    ],
    "subtotal": 394950,
    "ongkir": 18000,
    "total": 412950,
    "alamatPengiriman": {
      "label": "Rumah",
      "penerima": "Rina Maharani",
      "telepon": "0821 5566 7788",
      "alamat": "Jl. Pahlawan No. 45, Genteng, Surabaya"
    }
  },
  {
    "id": 5,
    "nomor": "SRK-0005",
    "userId": 7,
    "tanggal": "2025-06-18",
    "status": "Dikirim",
    "metodePembayaran": "GoPay",
    "items": [
      {
        "kode": "CA10-WH",
        "nama": "REMAX CHARGER TYPE-C GAN FAST CHARGER HUIYING 40W",
        "warna": "White",
        "jumlah": 1,
        "harga": 120000,
        "gambar": "Assets/Produk/Remax/CA10-WH.jpeg"
      },
      {
        "kode": "16403",
        "nama": "UGREEN CABLE TYPE-C TO TYPE-C 60W LIQUID SILICONE BRAIDED 1M",
        "warna": "Blue",
        "jumlah": 2,
        "harga": 89000,
        "gambar": "Assets/Produk/Ugreen/16403.png"
      },
      {
        "kode": "60826",
        "nama": "UGREEN CABLE USB-A TO TYPE-C PVC 3M",
        "warna": "Black",
        "jumlah": 1,
        "harga": 69000,
        "gambar": "Assets/Produk/Ugreen/60826.jpeg"
      }
    ],
    "subtotal": 367000,
    "ongkir": 18000,
    "total": 385000,
    "alamatPengiriman": {
      "label": "Kantor",
      "penerima": "Dimas Saputra",
      "telepon": "0878 9900 1122",
      "alamat": "Jl. Diponegoro No. 3, Lowokwaru, Malang"
    }
  },
  {
    "id": 6,
    "nomor": "SRK-0006",
    "userId": 3,
    "tanggal": "2025-06-01",
    "status": "Selesai",
    "metodePembayaran": "BCA Virtual Account",
    "items": [
      {
        "kode": "35501",
        "nama": "UGREEN CABLE UNO TYPE-C TO TYPE-C NYLON 100W L509",
        "warna": "Black",
        "jumlah": 1,
        "harga": 119000,
        "gambar": "Assets/Produk/Ugreen/35501.jpeg"
      },
      {
        "kode": "U02-AC30Wc-WH",
        "nama": "REMAX CHARGER WITH CABLE TYPE-C DUAL PORT A+C 30W GAN",
        "warna": "White",
        "jumlah": 1,
        "harga": 180000,
        "gambar": "Assets/Produk/Remax/U02-AC30Wc-WH.jpeg"
      },
      {
        "kode": "50150",
        "nama": "UGREEN CABLE TYPE-C TO TYPE-C NYLON 60W 1M",
        "warna": "Black",
        "jumlah": 2,
        "harga": 59000,
        "gambar": "Assets/Produk/Ugreen/50150.jpeg"
      }
    ],
    "subtotal": 417000,
    "ongkir": 18000,
    "total": 435000,
    "alamatPengiriman": {
      "label": "Apartemen",
      "default": false,
      "penerima": "Aditya Rahman",
      "telepon": "0812 3456 7890",
      "alamat": "Apartemen Nusa Indah, Tower B No. 12, Jakarta Selatan"
    }
  },
  {
    "id": 7,
    "nomor": "SRK-0007",
    "userId": 8,
    "tanggal": "2025-05-29",
    "status": "Selesai",
    "metodePembayaran": "GoPay",
    "items": [
      {
        "kode": "70429",
        "nama": "UGREEN CABLE TYPE-C TO TYPE-C NYLON 100W 2M",
        "warna": "Black",
        "jumlah": 1,
        "harga": 112000,
        "gambar": "Assets/Produk/Ugreen/70429.png"
      }
    ],
    "subtotal": 112000,
    "ongkir": 18000,
    "total": 130000,
    "alamatPengiriman": {
      "label": "Rumah",
      "penerima": "Nadia Kusuma",
      "telepon": "0896 3344 5566",
      "alamat": "Jl. Sudirman No. 12, Medan Petisah, Medan"
    }
  }
];