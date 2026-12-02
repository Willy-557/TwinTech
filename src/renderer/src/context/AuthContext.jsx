
import { createContext, useContext, useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router";
import usersSeed from "../data/users.json";

const KEY_BARU = "twintech_users_baru";
const KEY_SESI = "twintech_sesi";

export const AuthContext = createContext("")

export function useAuth() {
    return useContext(AuthContext);
}

function baca(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ? data : fallback;
  } catch {
    return fallback;
  }
}

function semuaUser() {
  return [...usersSeed, ...baca(KEY_BARU, [])];
}

export default function AuthProvider({children}){
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [orders, setOrders] = useState([])
    const [users, setUsers] = useState([])
    const [sesi, setSesi] = useState(baca(KEY_SESI, null));
    const [isLoginError, setIsLoginError] = useState(false);
    const [registerError, setRegisterError] = useState("");
    // const [userNow, setUserNow] = useState({
    //     "id": 3,
    //     "nama": "Aditya Rahman",
    //     "email": "aditya@email.com",
    //     "sandi": "aditya123",
    //     "role": "member",
    //     "telepon": "0812 3456 7890",
    //     "alamat": [
    //     {
    //         "label": "Rumah",
    //         "default": true,
    //         "penerima": "Aditya Rahman",
    //         "telepon": "0812 3456 7890",
    //         "alamat": "Jl. Wijaya Kusuma No. 18, Kebayoran Baru, Jakarta Selatan"
    //     },
    //     {
    //         "label": "Apartemen",
    //         "default": false,
    //         "penerima": "Aditya Rahman",
    //         "telepon": "0812 3456 7890",
    //         "alamat": "Apartemen Nusa Indah, Tower B No. 12, Jakarta Selatan"
    //     }
    //     ]
    // })

    // const [userNow, setUserNow] = useState({
    //     "id": 1,
    //     "nama": "Admin",
    //     "email": "admin@twintech.com",
    //     "sandi": "admin12345",
    //     "role": "admin",
    //     "telepon": "",
    //     "alamat": []
    // })
    const [userNow, setUserNow] = useState(null)
    const [order,setOrder] = useState([]) 
    {/* order ini buat kalau mau di checkout */}
    const [detailPesanan,setDetailPesanan] = useState('')
    {/* ini untuk menyimpan pesanan yang diklik */}
    const [currentPage,setCurrentPage] = useState('')

    const [productSelected,setProductSelected] = useState({})

    useEffect(()=> {
        window.api.load_products().then((e)=> setProducts(e))
        window.api.load_users().then((e)=> setUsers(e))
        window.api.load_orders().then((e)=> setOrders(e))
    },[])

    function login(email, sandi) {
        const user = semuaUser().find(
        (u) => u.email.toLowerCase() == email.toLowerCase() && u.sandi == sandi
        );
        if (user) {
        const data = { id: user.id, nama: user.nama, email: user.email, role: user.role };
        localStorage.setItem(KEY_SESI, JSON.stringify(data));
        setUserNow(data);
        setIsLoginError(false);
        return true;
        } else {
        setIsLoginError(true);
        }
    }

    function register(nama, email, sandi) {
        if (nama != "" && email != "" && sandi != "") {
        const users = semuaUser();
        // cek apakah email unik
        const emailFound = users.find((u) => u.email.toLowerCase() == email.toLowerCase());
        if (emailFound) {
            setRegisterError("Email ini sudah terdaftar. Silakan masuk.");
        } else {
            const newId = Math.max(0, ...users.map((u) => u.id)) + 1;
            const newUser = {
            id: newId,
            nama,
            email,
            sandi,
            role: "member",
            telepon: "",
            alamat: [],
            };
            const userBaru = [...baca(KEY_BARU, []), newUser];
            localStorage.setItem(KEY_BARU, JSON.stringify(userBaru));
            setRegisterError("");
            return true;
        }
        } else {
        setRegisterError("Semua input harus diisi");
        }
    }

    function logout() {
        localStorage.removeItem(KEY_SESI);
        setSesi(null);
    }

    function editBarang(id, namaProduk, harga, deskripsi, kategori) {
        const map = products.map((f) => f.id == id ? {...f, nama: namaProduk, harga: harga, kategori: kategori, deskripsi: deskripsi} : {...f})
        setProducts(map)
    }   

    function tambahAlamat(idUser, labelAlamat, namaPenerima, noTelp, detailAlamat) {
        const alamatBaru = {
            "label": labelAlamat,
            "default": false,
            "penerima": namaPenerima,
            "telepon": noTelp,
            "alamat": detailAlamat
        }
        const temp = users.map((e) => e.id === idUser ? {...e, alamat: [...e.alamat, alamatBaru]} : e)
        setUsers(temp)
        setUserNow({...userNow, alamat : [...userNow.alamat,alamatBaru]})
    }

    function ubahStatusPesanan(idPesanan, statusPesanan) {
        const temp = orders.map((e) => e.id == idPesanan ? {...e, status: statusPesanan} : e)
        setOrders(temp)
    }

    function hapusBarang(idBarang) {
        const temp = products.filter((e) => e.id != idBarang)
        setProducts(temp)
    }

    function hapusPesanan(idPesanan) {
        const temp = orders.filter((e) => e.id != idPesanan)
        setOrders(temp)
    }

    function checkout(userId, metodeBayar, alamatKirim, barang) {
        const idBaru = orders.length == 0 ? 1 : orders[orders.length - 1].id + 1
        const nomorBaru = "SRK-" + String(idBaru).padStart(4, '0')
        let subtotal = 0
        for(let i = 0; i < barang.length; i++) {
            subtotal += Number(barang[i].jumlah) * Number(barang[i].harga)
        }
        const ongkir = 10000
        const total = Number(subtotal) + ongkir
        const pesananBaru = {
            "id": idBaru,
            "nomor": nomorBaru,
            "userId": userId,
            "tanggal": new Date().toLocaleDateString('en-CA'),
            "status": "Ditinjau",
            "metodePembayaran": metodeBayar,
            "items": barang,
            "subtotal": subtotal,
            "ongkir": ongkir,
            "total": total,
            "alamatPengiriman": alamatKirim
        }
        setOrders([...orders, pesananBaru])
    }

    function addToCart(kode, jumlah, warna) {
        const cariBarang = products.find((e) => e.kode == kode)
        const varian = cariBarang.varian.find((e) => e.warna == warna)

        const barangAkanDitambahkan = {
            kode: varian.kode,
            nama: cariBarang.nama,
            warna: warna,
            jumlah: jumlah,
            harga: cariBarang.harga,
            gambar: `Assets/Produk/${cariBarang.merk}/${varian.kode}.${varian.image}`,
        }

        const cariBarang2 = cart.find((e) => e.kode == varian.kode) 
        if (cariBarang2) {
            setCart(
                cart.map((e) => e.kode == varian.kode ? {...e, jumlah: e.jumlah + jumlah} : e)
            )
        } else {
            setCart([...cart, barangAkanDitambahkan])
        }

    }

    function ubahDataUser( nama, email) {
        const temp = []
        users.map((e)=> e.id == userNow.id ? temp.push({...e, nama, email}) : temp.push(e) )
        
        setUsers(temp)
        setUserNow({...userNow,nama, email})
    }

    const auth = {
        editBarang, 
        tambahAlamat,
        ubahStatusPesanan,
        hapusBarang,
        hapusPesanan,
        checkout,
        userNow,
        setUserNow,
        products,
        productSelected,
        setProductSelected,
        currentPage,
        setCurrentPage,
        addToCart,
        order,
        setOrder,
        cart,
        setCart,
        orders,
        detailPesanan,
        setDetailPesanan,
        ubahDataUser,
        sesi, 
        login, 
        isLoginError,
        register, 
        registerError, 
        logout, 
        daftarUser: semuaUser
    }

    

    return <AuthContext.Provider value={auth}>
        {children}
    </AuthContext.Provider>
}

export function ProtectedRoute({ element }) {
    const { userNow } = useContext(AuthContext);
    if (userNow) {
        return element;
    }
    else {
        return <Navigate to="/login" />
    }
}