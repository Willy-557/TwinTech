import { useContext, useEffect, useState } from 'react'
import {Navigate, useNavigate} from 'react-router'
import panahBack from '../../../public/Assets/PanahBack.png'
import { AuthContext } from '../../context/AuthContext'
import keranjang from '../../../public/Assets/KeranjangPutih.png'

export default function ProductDetailPage() {
    const {productSelected, addToCart, setOrder, setDetailPesanan} = useContext(AuthContext)
    const [selectedVarian,setSelectedVarian] = useState('')
    const [jumlah,setJumlah] = useState(1)
    const navigate = useNavigate()

    useEffect(()=> {
        setSelectedVarian(productSelected.varian[0])
    },[])

    const selected = {
        backgroundColor : '#252B5E',
        border : '1px solid #7B68EE',
        padding : '15px 20px',
        borderRadius : '15px',
        cursor : 'pointer'
    }
    
    const notSelected = {
        backgroundColor : '#1b2044',
        border : '1px solid #323a6b',
        padding : '15px 20px',
        borderRadius : '15px',
        cursor : 'pointer'
    }

    function gantiVarian(varian) {
        setSelectedVarian(varian)
        setJumlah(1)
    }

    function tambah() {
        if (jumlah + 1 <= selectedVarian.stok) {
            setJumlah(jumlah + 1)
        }
    }

    function kurang() {
        if (jumlah - 1 > 0) {
            setJumlah(jumlah - 1)
        }
    }

    function pesanSekarang() {
        setOrder([{
            kode: selectedVarian.kode,
            nama: productSelected.nama,
            warna: selectedVarian.warna,
            jumlah: jumlah,
            harga: productSelected.harga,
            gambar: `/Assets/Produk/${productSelected.merk}/${selectedVarian.kode}.${selectedVarian.image}`
        }])
        navigate('/checkoutpage')
    }

    return (
        <div style={{width : '100%'}}>
            <div style={{alignItems : 'center', display : 'flex', gap : '10px', cursor : 'pointer', color : '#3A4066'}} onClick={()=> navigate('/shoppage')}>
                <img src={panahBack} alt="" /> 
                <small>kembali ke halaman sebelumnya</small>
            </div>
            <div style={{marginTop : '20px'}}>
                <div style={{backgroundColor : '#222851', padding : '30px', borderRadius : '35px', display : 'flex', gap : '40px'}}>
                    <div>
                        <img src={`../../../public/Assets/Produk/${productSelected.merk}/${selectedVarian.kode}.${selectedVarian.image}`} alt="" style={{width : '500px', borderRadius : '20px'}}/>
                    </div>
                    <div style={{display : 'flex', flexDirection : 'column', gap : '25px'}}>
                        <div>
                            <small style={{backgroundColor : '#3F3F8F', color : '#B8B8F5', padding : '5px 15px', fontSize : '12px', fontWeight : 'bold', borderRadius : '20px'}}>{productSelected.kategori}</small>
                        </div>
                        <h1 style={{width : '95%', color : 'white'}}>{productSelected.nama}</h1>
                        <small style={{color : '#b9beda', fontSize : '12px'}}>{selectedVarian.kode}</small>
                        <h1 style={{color : '#C4F54D'}}>Rp {productSelected.harga.toLocaleString('id-ID')}</h1>
                        <div>
                            <small style={{color : productSelected.stokTotal == 0 ? '#F28B9B' : '#6EE7A8', backgroundColor : productSelected.stokTotal == 0 ? 'darkred' : 'darkgreen', padding : '5px 15px', borderRadius : '20px'}}>● Stok Tersedia : {selectedVarian.stok + " unit"}</small>
                        </div>
                        <hr/>
                        <small style={{fontSize : '10px', color : 'lightgray', marginTop : '-10px'}}>Warna</small>
                        <div style={{display : 'flex', gap : '20px'}}>
                            {productSelected.varian.map((e)=> (
                                <div style={e.kode == selectedVarian.kode ? selected : notSelected} onClick={() => gantiVarian(e)}>
                                    <div style={{display : 'flex', gap : '10px', alignItems : 'center'}}>
                                        <small style={{color : e.hex, backgroundColor: e.hex, borderRadius : '100px', border : '1px solid gray'}}>oo</small>
                                        <small style={{color : 'white'}}>{e.warna}</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div style={{display : 'flex', justifyContent : 'space-between'}}>
                            {productSelected.fitur.map((e) => (
                                <div style={{backgroundColor : '#1b2044', border : '1px solid #323a6b', padding : '15px', borderRadius : '15px', width : '210px'}}>
                                    <div style={{width : '150px', display : 'flex', flexDirection : 'column', gap : '10px'}}>
                                        <small style={{color : 'gray', fontSize : '9px'}}>{e.judul.toUpperCase()}</small>
                                        <p style={{color : 'white'}}>{e.nilai}</p>   
                                    </div>
                                </div>
                            ))}
                        </div>
                        <small style={{fontSize : '10px', color : '#b9beda'}}>{productSelected.deskripsi}</small>
                        <div style={{display : selectedVarian.stok == 0 ? 'none' : ''}}>
                            <div style={{display : 'flex', alignItems : 'center', gap : '20px'}}>
                                <small style={{fontSize : '10px', color : '#b9beda'}}>Jumlah</small>
                                <div style={{display : 'flex' ,backgroundColor : '#1b2044', border : '1px solid #323a6b', gap : '25px', alignItems : 'center', padding : '10px 20px', borderRadius : '15px'}}>
                                    <p style={{color : '#b9beda', fontSize : '30px', cursor : 'pointer'}} onClick={kurang}>-</p>
                                    <p style={{ color : 'white'}}>{jumlah}</p>
                                    <p  style={{color : '#b9beda', fontSize : '30px', cursor : 'pointer'}} onClick={tambah}>+</p>
                                </div>
                                <small style={{fontSize : '10px', color : '#8e94b8'}}>Maks. {selectedVarian.stok} unit</small>
                            </div>
                        </div>
                        <div style={{display : selectedVarian.stok == 0 ? '' : 'none'}}>
                            <small style={{fontSize : '10px', color : '#ff7452'}}>Stok Habis !</small>
                        </div>
                        <div style={{display : 'flex', justifyContent : 'space-between'}}>
                            <button style={{alignItems : 'center', textAlign : 'center', width : '49%', padding : '15px', borderRadius : '50px', color : 'white', backgroundColor : '#222851', border : selectedVarian.stok > 0 ? '2px solid gray' : '2px solid red', display : 'flex', gap : '5px', justifyContent : 'center', fontWeight : 'bold', cursor : 'pointer'}} disabled={selectedVarian.stok <= 0} onClick={() => 
                                    addToCart(productSelected.kode, jumlah, selectedVarian.warna)
                                }>
                                    <img src={keranjang} alt="" /> Tambah ke Keranjang
                                    
                            </button>
                            <button style={{width : '49%', padding : '10px', borderRadius : '50px', backgroundColor : '#C4F54D', border : selectedVarian.stok > 0 ? '2px solid black' : '2px solid red', fontWeight : 'bold', cursor : 'pointer'}} disabled={selectedVarian.stok <= 0} onClick={pesanSekarang}>Pesan Sekarang</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}