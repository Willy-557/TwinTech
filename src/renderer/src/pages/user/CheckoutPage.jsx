import { useContext, useEffect, useState } from "react"
import {useNavigate} from 'react-router'
import { AuthContext } from "../../context/AuthContext"
import panahBack from '../../../public/Assets/PanahBack.png'
import kunci from '../../../public/Assets/gembok.png'

export default function CheckoutPage() {
    const {order, userNow, tambahAlamat, checkout, setCurrentPage, currentPage, setCart} = useContext(AuthContext)
    console.log(tambahAlamat.toString())
    const navigate = useNavigate()
    const [alamatSelected,setAlamatSelected] = useState('')
    const [formAlamat,setFormAlamat] = useState(false)
    const [label,setLabel] = useState('')
    const [nama,setNama] = useState('')
    const [telepon,setTelepon] = useState('')
    const [alamat,setAlamat] = useState('')
    const [pembayaran,setPembayaran] = useState('BCA Virtual Account')
    const [subtotal,setSubtotal] = useState('')
    const [error,setError] = useState(false)
    

    useEffect(()=> {
        if (userNow.alamat.length > 0) {
            for(let i = 0; i < userNow.alamat.length; i++) {
                if (userNow.alamat[i].default) {
                    setAlamatSelected(userNow.alamat[i])
                }
            }
        }
        let temp = 0
        order.map((e)=> temp += e.harga)
        setSubtotal(temp)
    },[])

    const selected = {
        backgroundColor : '#252B5E',
        border : '1px solid #7B68EE',
        padding : '20px',
        borderRadius : '15px',
        cursor : 'pointer'
    }
    
    const notSelected = {
        backgroundColor : '#1b2044',
        border : '1px solid #323a6b',
        padding : '20px',
        borderRadius : '15px',
        cursor : 'pointer'
    }

    function tambah() {
        console.log(tambahAlamat.toString())
        if (label == '' || nama == '' || telepon == '' || alamat == '') {
            setError(true)
            return
        }
        tambahAlamat(userNow.id, label, nama, telepon, alamat)
        setLabel('')
        setNama('')
        setTelepon('')
        setAlamat('')
        setFormAlamat(false)
        setError(false)
    }

    function lakukanCheckout() {
        {currentPage == 'cartpage' ? setCart([]) : ''}
        checkout(userNow.id, pembayaran, alamat, order)
        navigate('/orderspage')
        setCurrentPage("orderspage")
    }

    return (
        <div style={{width : '100%'}}>
            <h1>Checkout</h1>
            <div style={{alignItems : 'center', display : 'flex', gap : '10px', cursor : 'pointer', marginTop : '20px', color : '#3A4066'}} onClick={()=> navigate('/productdetail')}>
                <img src={panahBack} alt="" /> 
                <small>kembali ke halaman sebelumnya</small>
            </div>
            <div style={{display : 'flex', justifyContent : 'space-between', gap : '30px'}}>
                <div style={{width : '60%'}}>
                    <div style={{marginTop : '20px', color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <h2>Ringkasan Belanja</h2>
                        {order.map((e)=> (
                            <div style={{marginTop : '25px'}}>
                                <div style={{display : 'flex', gap : '30px', alignItems : 'center', justifyContent : 'space-between'}}>
                                    <img src={`../../../public/${e.gambar}`} alt="" style={{width : '80px', borderRadius : '15px'}} />
                                    <div style={{width : '65%'}}>
                                        <p style={{fontSize : '14px'}}>{e.nama}</p>
                                        <small style={{color : '#8e94b8'}}>{e.warna} · {e.jumlah} barang</small>
                                    </div>
                                    <h3>Rp {e.harga.toLocaleString('id-ID')}</h3>
                                </div>
                                <br /><br />
                                <hr />
                            </div>
                        ))}
                    </div>
                    <div style={{marginTop : '20px', color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                            <div>
                                <h2>Alamat Pengiriman</h2>
                                <small style={{color : '#8e94b8'}}>Pilih alamat yang akan digunakan</small>
                            </div>
                            <div>
                                <p style={{fontSize : '14px', padding : '10px 20px', border : '1px solid #42429A', borderRadius : '30px', cursor : 'pointer'}} onClick={()=>setFormAlamat(true)}>+ Tambah Alamat</p>
                            </div>
                        </div>
                        <div style={{display : 'grid', gridTemplateColumns : '1fr 1fr', marginTop : '20px', gap : '15px'}}>
                            {userNow.alamat.map((e)=> (
                                <div style={alamatSelected.alamat == e.alamat ? selected : notSelected} onClick={()=> setAlamatSelected(e)}>
                                    <div style={{display : 'flex', gap : '15px', alignItems : 'center'}}>
                                        <p style={{fontSize : '14px'}}>{e.label}</p>
                                        <small style={{fontSize : '10px', backgroundColor : '#1E4D4A', color : '#5EEAA8', padding : '5px 15px', borderRadius : '20px', display : e.default ? '' : 'none'}}>Default</small>
                                    </div>
                                    <div style={{marginTop : '10px'}}>
                                        <small style={{fontSize : '12px'}}>{e.penerima} · {e.telepon}</small>
                                    </div>
                                    <div style={{marginTop : '10px'}}>
                                        <small style={{fontSize : '12px', color : '#8e94b8'}}>{e.alamat}</small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>        
                </div>
                <div style={{width : '40%'}}>
                    <div style={{marginTop : '15px', color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <h3>Pembayaran</h3>
                        <small style={{color : '#8e94b8'}}>Pilih metode pembayaran</small><br/><br/>
                        <div style={pembayaran == 'BCA Virtual Account' ? {...selected, display : 'flex', gap : '10px'} : {...notSelected, display : 'flex', gap : '10px'}} onClick={()=> setPembayaran('BCA Virtual Account')}>
                            <input type="radio" checked={pembayaran == 'BCA Virtual Account' ? true : ''}/><label>BCA Virtual Account</label><br/>
                        </div>
                        <div style={pembayaran == 'GoPay' ? {...selected, display : 'flex', gap : '10px'} : {...notSelected, display : 'flex', gap : '10px'}} onClick={()=> setPembayaran('GoPay')}>
                            <input type="radio" checked={pembayaran == 'GoPay' ? true : ''}/><label>GoPay</label><br/>
                        </div>
                        <div style={pembayaran == 'Kartu Kredit / Debit' ? {...selected, display : 'flex', gap : '10px'} : {...notSelected, display : 'flex', gap : '10px'}} onClick={()=> setPembayaran('Kartu Kredit / Debit')}>
                           <input type="radio" checked={pembayaran == 'Kartu Kredit / Debit' ? true : ''}/><label>Kartu Kredit / Debit</label><br/>
                        </div><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%'}}>
                            <small style={{color : '#8e94b8'}}>Subtotal</small>
                            <small>Rp {subtotal.toLocaleString('id-ID')}</small>
                        </div><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%'}}>
                            <small style={{color : '#8e94b8'}}>Pengiriman</small>
                            <small>Rp 10.000</small>
                        </div><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%', marginTop : '5px'}}>
                            <p>Total</p>
                            <h2 style={{color : '#C4F54D'}}>Rp {(subtotal + 10000).toLocaleString('id-ID')}</h2>
                        </div><br />
                        <button style={{width : '100%', padding : '10px', borderRadius : '50px', backgroundColor : '#C4F54D', border : 'none' , fontWeight : 'bold', cursor : 'pointer', alignItems : 'center', display : 'flex', justifyContent : 'center', gap : '5px'}} onClick={lakukanCheckout}><img src={kunci}/> Bayar Sekarang</button>
                    </div> 
                </div>
            </div>
            <div style={{display : formAlamat ? '' : 'none', width : '65%', backgroundColor : '#222851', padding : '25px', borderRadius : '20px', marginTop : '20px', color : 'white'}}>
                <h2>Tambah Alamat</h2>
                <br />
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Label Alamat</label><br />
                <input type="text" placeholder="Contoh : Rumah, Kantor, Apartement" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={label} onChange={(e) => setLabel(e.target.value)}/><br/><br/>
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Nama Penerima</label><br />
                <input type="text" placeholder="Masukkan Nama Lengkap" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={nama} onChange={(e) => setNama(e.target.value)}/><br/><br/>
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Nomor Telepon</label><br />
                <input type="number" placeholder="Contoh : 081234567890" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={telepon} onChange={(e) => setTelepon(e.target.value)}/><br/><br/>
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Label Alamat</label><br />
                <input type="text" placeholder="Nama jalan, RT, RW" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={alamat} onChange={(e) => setAlamat(e.target.value)}/><br/><br/>
                <small style={{fontSize : '10px', color : '#ff7452', marginLeft : '5px', display : error ? '' : 'none'}}>Inputan Tidak Boleh Kosong!</small>
                <button style={{width : '100%', padding : '10px', borderRadius : '50px', backgroundColor : '#C4F54D', border : '2px solid black' , fontWeight : 'bold', cursor : 'pointer'}} onClick={() => {
    console.log("Button diklik")
    console.log(typeof tambahAlamat)

    tambahAlamat(userNow.id, label, nama, telepon, alamat)

    console.log("Function selesai")
}}>Simpan Alamat</button>
            </div>
        </div>
    )
}