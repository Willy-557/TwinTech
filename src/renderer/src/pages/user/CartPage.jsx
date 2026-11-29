import {useNavigate} from 'react-router'
import panahBack from '../../../public/Assets/PanahBack.png'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import sampah from '../../../public/Assets/sampah.png'

export default function CartPage() {
    const {setCurrentPage, cart, setCart, products, setOrder} = useContext(AuthContext)
    const [jumlah,setJumlah] = useState([])
    const [subtotal,setSubtotal] = useState(0)
    const [totalBarang,setTotalBarang] = useState(0)
    
    useEffect(()=> {
        const tempJumlah = []
        let tempSubtotal = 0
        let tempTotalBarang = 0
        cart.map((e)=> {
            tempJumlah.push(e.jumlah)
            tempSubtotal += e.harga
            tempTotalBarang += e.jumlah
        })
        setJumlah(tempJumlah)
        setSubtotal(tempSubtotal)
        setTotalBarang(tempTotalBarang)
    },[])

    const navigate = useNavigate()
    function belanja() {
        navigate('/shoppage')
        setCurrentPage('shoppage')
    }

    function tambah(index, sisaStok) {
        if (jumlah[index] + 1 <= sisaStok) {
            const temp = []
            jumlah.map((e,idx)=> {idx == index ? temp.push(e + 1) : temp.push(e)})
            setJumlah(temp)
            setTotalBarang(totalBarang + 1)
            setSubtotal(subtotal + cart.find((e,idx)=> idx == index).harga)
        }
    }
    
    function kurang(index) {
        if (jumlah[index] - 1 > 0) {
            const temp = []
            jumlah.map((e,idx)=> {idx == index ? temp.push(e - 1) : temp.push(e)})
            setJumlah(temp)
            setTotalBarang(totalBarang - 1)
            setSubtotal(subtotal - cart.find((e,idx)=> idx == index).harga)
        }
    }

    function hapusDariCart(index) {
        setJumlah(jumlah.filter((e,idx)=> index != idx))
        setCart(cart.filter((e,idx)=> index != idx))
        setSubtotal(subtotal - cart.find((e,idx)=> idx == index).harga)
    }

    function lanjutCheckout() {
        setOrder(cart.map((e,index)=> ({...e, jumlah : jumlah[index]})))
        navigate('/checkoutpage')
    }

    return (
        <>  
            {cart.length > 0 ? (
                <div>
                <div style={{alignItems : 'center', display : 'flex', gap : '10px', cursor : 'pointer', color : "#3A4066"}} onClick={belanja}>
                    <img src={panahBack} alt="" /> 
                    <small>Lanjut Belanja</small>
                </div>
                <h1 style={{marginTop : '20px', marginBottom : '20px'}}>Cart</h1>
                <div style={{display : 'flex', justifyContent : 'space-between', gap : '20px'}}>
                    <div style={{width : '65%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center', cursor : 'pointer'}} onClick={()=> setCart([])}>
                            <h3>Barang Di Keranjang</h3>
                            <div style={{display : 'flex', alignItems : 'center', gap : '5px', color : '#FF8FA3'}}>
                                <img src={sampah} alt="" />
                                <small style={{fontSize : '12px'}}>Kosongkan Keranjang</small>
                            </div>
                        </div>
                        <br /><hr/><br />
                        {cart.map((e,index)=> (
                            <div>
                                <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                                    <img src={e.gambar} alt="" style={{width : '80px', borderRadius : '15px'}}/>
                                    <div style={{width : '40%', display : 'flex', flexDirection : 'column', gap : '5px'}}>
                                        <p style={{fontSize : '14px'}}>{e.nama}</p>
                                        <small style={{color : '#8e94b8'}}>{e.warna} · {e.kode}</small>
                                        <small style={{color : '#6EE7A8', borderRadius : '20px'}}>● Stok {products.find((a)=> e.nama == a.nama).varian.find((b)=> b.kode == e.kode).stok}</small>
                                    </div>
                                    <div style={{display : 'flex' ,backgroundColor : '#1b2044', border : '1px solid #323a6b', gap : '20px', alignItems : 'center', padding : '10px 10px', borderRadius : '100px'}}>
                                        <p style={{color : '#b9beda', fontSize : '20px', cursor : 'pointer', backgroundColor : '#222851', borderRadius : '100px', padding : '8px 17px'}} onClick={()=> kurang(index)}>-</p>
                                        <p style={{ color : 'white'}}>{jumlah[index]}</p>
                                        <p  style={{color : '#b9beda', fontSize : '15px', cursor : 'pointer', backgroundColor : '#222851', borderRadius : '100px', padding : '10px 15px'}} onClick={()=> tambah(index, products.find((a)=> e.nama == a.nama).varian.find((b)=> b.kode == e.kode).stok)}>+</p>
                                    </div>
                                    <h3>Rp {e.harga.toLocaleString('id-ID')}</h3>
                                    <img src={sampah} alt="" style={{width : '40px',backgroundColor : '#1B1F48', border: '1px solid #343B7A', padding : '10px', borderRadius : '10px', cursor : 'pointer'}} onClick={()=> hapusDariCart(index)}/>
                                </div>
                                <br /><br /><hr /><br />
                            </div>
                            
                        ))}
                    </div>
                    <div style={{width : '35%'}}>
                        <div style={{width : '100%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                            <h3>Ringkasan Belanja</h3>
                            <small style={{color : '#8e94b8'}}>{totalBarang} barang dari {jumlah.length} produk</small><br/><br/>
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
                            <button style={{width : '100%', padding : '10px', borderRadius : '50px', backgroundColor : '#C4F54D', border : 'none' , fontWeight : 'bold', cursor : 'pointer', alignItems : 'center', display : 'flex', justifyContent : 'center', gap : '5px'}} onClick={lanjutCheckout}> Lanjut Ke Checkout</button>
                        </div>
                    </div>
                </div>
            </div>
            ) : (
                <div style={{width : '100%', textAlign : 'center', height : '600px', display : 'flex', flexDirection : 'column', gap : '15px', justifyContent : 'center'}}>
                    <h1>Belum ada Produk Di Dalam Keranjang</h1>
                    <small style={{color : 'gray'}}>Silahkan Menambahkan Produk Ke Dalam Keranjang Terlebih Dahulu</small>
                </div>
            )}
        </>
    )
}