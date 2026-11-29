import { useContext } from "react"
import { AuthContext } from "../../context/AuthContext"
import panahBack from '../../../public/Assets/panahBack.png'
import {useNavigate} from 'react-router'
import centang from '../../../public/Assets/StatusCentang.png'
import kosong from '../../../public/Assets/StatusKosong.png'

export default function OrderDetailPage() {
    const {detailPesanan, hapusPesanan} = useContext(AuthContext)
    const navigate = useNavigate()

    function batalkanPesanan() {
        hapusPesanan(detailPesanan.id)
        navigate('/orderspage')
    }
    
    return (
        <>
            <h1>Detail Pesanan</h1>
            <p style={{color : 'gray'}}>{detailPesanan.nomor}</p><br />
            <div style={{alignItems : 'center', display : 'flex', gap : '10px', cursor : 'pointer', color : '#3A4066'}} onClick={()=> navigate('/orderspage')}>
                <img src={panahBack} alt="" /> 
                <small>kembali ke Pesanan</small>
            </div>
            <br />
            <div style={{display : 'flex', justifyContent : 'space-between', gap : '20px'}}>
                <div style={{width : '65%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                    <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center', cursor : 'pointer'}}>
                        <div>
                            <small style={{color : 'gray'}}>{detailPesanan.nomor}</small>
                            <h2>Produk dalam Pesanan</h2>
                        </div>
                        <small style={{color : detailPesanan.status == 'Ditinjau' ? '#F5B642' : detailPesanan.status == 'Diproses' ? '#6CB6FF' : detailPesanan.status == 'Dikirim' ? '#A9A8F5' : '#5EE0A0', backgroundColor : detailPesanan.status == 'Ditinjau' ? '#4A3A1F' : detailPesanan.status == 'Diproses' ? '#1E3A5F' : detailPesanan.status == 'Dikirim' ? '#2E3170' : '#1E4D3A', borderRadius : '15px',fontSize : '11px', padding : '5px 10px'}}>{detailPesanan.status}</small>
                    </div>
                    <br /><hr/><br />
                    {detailPesanan.items.map((e)=> (
                        <div>
                            <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                                <img src={e.gambar} alt="" style={{width : '70px', borderRadius : '15px'}}/>
                                <div style={{width : '70%', display : 'flex', flexDirection : 'column', gap : '5px'}}>
                                    <p style={{fontSize : '14px'}}>{e.nama}</p>
                                    <small style={{color : '#8e94b8'}}>{e.warna} · {e.jumlah} barang</small>
                                    <small style={{color : '#6EE7A8', borderRadius : '20px'}}></small>
                                </div>
                                <h3>Rp {e.harga.toLocaleString('id-ID')}</h3></div>
                            <br /><br /><hr /><br />
                        </div>
                    ))}
                </div>
                <div style={{width : '35%'}}>
                    <div style={{width : '100%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <h3>Ringkasan Pembayaran</h3><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%'}}>
                            <small style={{color : '#8e94b8'}}>Subtotal</small>
                            <small>Rp {detailPesanan.subtotal.toLocaleString('id-ID')}</small>
                        </div><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%'}}>
                            <small style={{color : '#8e94b8'}}>Pengiriman</small>
                            <small>{detailPesanan.ongkir}</small>
                        </div><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%'}}>
                            <small style={{color : '#8e94b8'}}>Metode</small>
                            <small>{detailPesanan.metodePembayaran}</small>
                        </div>
                        <br /><hr /><br />
                        <div style={{display : 'flex', justifyContent : 'space-between', width : '100%', marginTop : '5px'}}>
                            <p>Total</p>
                            <h2 style={{color : '#C4F54D'}}>Rp {(detailPesanan.subtotal + detailPesanan.ongkir).toLocaleString('id-ID')}</h2>
                        </div>
                    </div><br />
                    <div style={{width : '100%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                        <small style={{color : '#8e94b8', fontSize : '11px'}}>DIKIRIM KE</small><br />
                        <small>{detailPesanan.alamatPengiriman.penerima}</small><br />
                        <small style={{color : '#8e94b8', fontSize : '12px'}}>{detailPesanan.alamatPengiriman.alamat}</small>
                    </div><br />
                    <button style={{width : '100%', border : '1px solid red', color : 'red', background : 'none', padding : '15px', borderRadius : '25px', cursor : 'pointer'}} disabled={detailPesanan.status == 'Dikirim' || detailPesanan.status == 'Selesai'} onClick={batalkanPesanan}>Batalkan Pesanan</button>
                </div>
            </div><br />
            <div style={{width : '65%',color : 'white', backgroundColor : '#222851', padding : '25px', borderRadius : '20px'}}>
                <h2>Status Pesanan</h2><br /><br />
                <div style={{display : 'flex', gap : '0px', alignItems : 'center'}}>
                    <img src={centang} alt="" style={{width : '20px'}}/>
                    <hr style={{width : '225px'}}/>
                    <img src={detailPesanan.status == 'Diproses' || detailPesanan.status == 'Dikirim' || detailPesanan.status == 'Selesai' ? centang : kosong} alt="" style={{width : '20px'}}/>
                    <hr style={{width : '225px'}}/>
                    <img src={detailPesanan.status == 'Dikirim' || detailPesanan.status == 'Selesai' ? centang : kosong} alt="" style={{width : '20px'}}/>
                    <hr style={{width : '225px'}}/>
                    <img src={detailPesanan.status == 'Selesai' ? centang : kosong} alt="" style={{width : '20px'}}/>
                </div><br />
                <div style={{display : 'flex', justifyContent : 'space-between'}}>
                    <small style={{color : 'white', fontSize : '10px'}}>Ditinjau</small>
                    <small style={{color : detailPesanan.status == 'Diproses' || detailPesanan.status == 'Dikirim' || detailPesanan.status == 'Selesai' ? 'white' : 'gray', fontSize : '10px'}}>Diproses</small>
                    <small style={{color : detailPesanan.status == 'Dikirim' || detailPesanan.status == 'Selesai' ? 'white' : 'gray', fontSize : '10px'}}>Dikirim</small>
                    <small style={{color : detailPesanan.status == 'Selesai' ? 'white' : 'gray', fontSize : '10px'}}>Selesai</small>
                </div>
            </div>
            <br />
        </>
    )
}