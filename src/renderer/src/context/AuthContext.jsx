
import { createContext, useContext, useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router";

export const AuthContext = createContext("")

export default function AuthProvider({children}){
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState([])
    const [orders, setOrders] = useState([])
    const [users, setUsers] = useState([])
    const [userNow, setUserNow] = useState({
        "id": 3,
        "nama": "Aditya Rahman",
        "email": "aditya@email.com",
        "sandi": "aditya123",
        "role": "member",
        "telepon": "0812 3456 7890",
        "alamat": [
        {
            "label": "Rumah",
            "default": true,
            "penerima": "Aditya Rahman",
            "telepon": "0812 3456 7890",
            "alamat": "Jl. Wijaya Kusuma No. 18, Kebayoran Baru, Jakarta Selatan"
        },
        {
            "label": "Apartemen",
            "default": false,
            "penerima": "Aditya Rahman",
            "telepon": "0812 3456 7890",
            "alamat": "Apartemen Nusa Indah, Tower B No. 12, Jakarta Selatan"
        }
        ]
    })
    const [order,setOrder] = useState([]) 
    {/* order ini buat kalau mau di checkout */}
    const [detailPesanan,setDetailPesanan] = useState('')
    {/* ini untuk menyimpan pesanan yang diklik */}
    const [currentPage,setCurrentPage] = useState('')

    const [productSelected,setProductSelected] = useState({})

    useEffect(() => {
        console.log(userNow)
    }, [userNow])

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
        setUserNow({...userNow, alamat : [...userNow.alamat, alamatBaru]})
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

    function addToCart(kode, jumlah) {
        const cariBarang = products.find((e) => e.kode == kode)
        if (jumlah > cariBarang.varian[0].stok) {
            alert("Stok tidak cukup")
            return
        }

        const cariBarangSama = cart.find((e) => e.kode === kode)
        if (cariBarangSama) {
            setCart([...cart, jumlah = cart.jumlah + 1])
        } else {
            const barangAkanDitambahkan = {
                "kode": kode,
                "nama": cariBarang.nama,
                "warna": cariBarang.varian[0].warna,
                "jumlah": jumlah,
                "harga": cariBarang.harga,
                "gambar": cariBarang.images
            }
            setCart([...cart, barangAkanDitambahkan])
        }
        console.log(cart)
        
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
        const barangAkanDitambahkan = {
            "kode": cariBarang.varian.find((e)=> e.warna == warna).kode,
            "nama": cariBarang.nama,
            "warna": warna,
            "jumlah": jumlah,
            "harga": cariBarang.harga,
            "gambar": `Assets/Produk/${cariBarang.merk}/${cariBarang.varian.find((e)=> e.warna == warna).kode}.${cariBarang.varian.find((e)=> e.warna == warna).image}`
        }
        setCart([...cart, barangAkanDitambahkan])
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
        ubahDataUser
    }

    useEffect(()=> {
        window.api.load_products().then((e)=> setProducts(e))
        window.api.load_users().then((e)=> setUsers(e))
        window.api.load_orders().then((e)=> setOrders(e))
    },[])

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