import { useContext, useState } from "react"
import {useNavigate} from 'react-router'
import { AuthContext } from "../../context/AuthContext"

export default function OrdersPage() {
    const {userNow, orders, setDetailPesanan} = useContext(AuthContext)
    const [filterKategori,setFilterKategori] = useState('')
    const navigate = useNavigate()

    const filterOrdersUser = orders.filter((e)=> e.userId == userNow.id)

    const filterOrders = filterOrdersUser.filter((e)=> filterKategori == '' ? e : filterKategori == e.status ? e : '')

    const filterActive = {
        backgroundColor : '#C4F54D',
        color : 'black',
        padding : '5px 15px',
        borderRadius : '30px',
        cursor : 'pointer'
    }

    const filterNotActive = {
        padding : '5px 15px',
        cursor : 'pointer'
    }
    
    function klikPesanan(pesanan) {
        setDetailPesanan(pesanan)
        navigate('/orderdetail')
    }
    
    return (
        <>  
            <h1>Pesanan Saya</h1><br />
            <div>
                <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                    <div>
                        <h2>Daftar Pesanan</h2>
                        <small style={{color : 'gray'}}>{filterOrders.length} pesanan ditemukan</small>
                    </div>
                    <div style={{fontSize : '13px', display : 'flex', justifyContent : 'space-evenly', gap : '10px', padding : '5px',textAlign : 'center', alignItems : 'center', backgroundColor : '#222851', color : 'lightgray', borderRadius : '30px'}}>
                        <p style={filterKategori == '' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('')}>Semua</p>
                        <p style={filterKategori == 'Ditinjau' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Ditinjau')}>Ditinjau</p>
                        <p style={filterKategori == 'Diproses' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Diproses')}>Diproses</p>
                        <p style={filterKategori == 'Dikirim' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Dikirim')}>Dikirim</p>
                        <p style={filterKategori == 'Selesai' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Selesai')}>Selesai</p>
                    </div>
                </div>
                <br /><br />
                <div style={{display : 'flex', flexDirection : 'column', width : '100%', gap : '15px'}}>
                    {filterOrders.length > 0 ? (
                        filterOrders.map((e)=> (
                            <div style={{backgroundColor : ' #222851', padding : '20px', borderRadius : '20px', color : 'white', cursor : 'pointer'}} onClick={()=> klikPesanan(e)}>
                                <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                                    <div style={{display : 'flex', gap : '100px'}}>
                                        <div>
                                            <small style={{color : 'gray', fontSize : '11px'}}>NOMOR PESANAN</small>
                                            <p style={{fontSize : '14px'}}>{e.nomor}</p>
                                        </div>
                                        <div>
                                            <small style={{color : 'gray', fontSize : '11px'}}>TANGGAL</small>
                                            <p style={{fontSize : '14px'}}>{new Date(e.tanggal).toLocaleDateString('id-ID', {day: 'numeric',month: 'long',year: 'numeric'})}</p>
                                        </div>
                                    </div>
                                    <small style={{color : e.status == 'Ditinjau' ? '#F5B642' : e.status == 'Diproses' ? '#6CB6FF' : e.status == 'Dikirim' ? '#A9A8F5' : '#5EE0A0', backgroundColor : e.status == 'Ditinjau' ? '#4A3A1F' : e.status == 'Diproses' ? '#1E3A5F' : e.status == 'Dikirim' ? '#2E3170' : '#1E4D3A', borderRadius : '15px',fontSize : '11px', padding : '5px 10px'}}>{e.status}</small>
                                </div>
                                <br /><hr /><br />
                                <div style={{display : 'flex', justifyContent : 'space-between', alignItems : 'center'}}>
                                    <div style={{display : 'flex', gap : '15px', alignItems : 'center', justifyContent : 'space-between', width : '85%'}}>
                                        {e.items.map((a, index)=> (
                                            index < 3 ? (    
                                                <div style={{display : 'flex', gap : '10px', alignItems : 'center'}}>
                                                    <img src={a.gambar} alt="" style={{width : '50px', borderRadius : '10px'}}/>
                                                    <div>
                                                        <small style={{fontSize : '11px', color : 'white'}}>{a.nama}</small><br />
                                                        <small style={{fontSize : '10px', color : 'gray'}}>{a.jumlah} barang</small>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p style={{color : 'gray', border : '1px dashed gray', padding : '15px', borderRadius : '15px'}}>+{ + e.items.length - 3}</p>
                                            )
                                        ))}
                                        
                                    </div>
                                    <div>
                                        <p style={{color : 'gray'}}>{`>`}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{display : 'flex', flexDirection : 'column', gap : '10px', width : '100%', height : '500px', alignItems : 'center', justifyContent : 'center'}}>
                            <h1>Belum Ada Pesanan Pada Status {filterKategori}</h1>
                            <p style={{color : 'gray'}}>Silahkan Cari Pesanan dengan Status Lainnya</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}