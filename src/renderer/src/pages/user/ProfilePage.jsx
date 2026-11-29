import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../../context/AuthContext"
import {useNavigate} from 'react-router'
import panahBack from '../../../public/Assets/PanahBack.png'

export default function ProfilePage() {
    const {userNow, setCurrentPage, ubahDataUser} = useContext(AuthContext)
    const navigate = useNavigate()

    const [nama,setNama] = useState('')
    const [email,setEmail] = useState('')
    const [error,setError] = useState(false)
    
    useEffect(()=> {
        setNama(userNow.nama)
        setEmail(userNow.email)
    },[])

    function beranda() {
        setCurrentPage('shoppage')
        navigate('/shoppage')
    }
    return (
        <>
            <div style={{alignItems : 'center', display : 'flex', gap : '10px', cursor : 'pointer', color : '#3A4066'}} onClick={beranda}>
                <img src={panahBack} alt="" /> 
                <small>kembali ke Beranda</small>
            </div>
            <br />
            <h1>Edit Data Diri</h1>
            <br />
            <div style={{width : '55%', backgroundColor : '#222851', padding : '25px', borderRadius : '20px', marginTop : '20px', color : 'white'}}>
                <h2>Informasi Penerima</h2>
                <br />
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Nama</label><br />
                <input type="text" placeholder="Contoh : Rumah, Kantor, Apartement" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={nama} onChange={(e)=> setNama(e.target.value)}/><br/><br/>
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Email</label><br />
                <input type="text" placeholder="Masukkan Nama Lengkap" style={{color : 'white', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={email} onChange={(e)=> setEmail(e.target.value)}/><br/><br/>
                <label style={{fontSize : '11px', color : '#B8BCD0'}}>Nomor Telepon</label><br />
                <input type="text" placeholder="Nama jalan, RT, RW" style={{color : '#8e94b8', backgroundColor : '#1b2044',border : '1px solid #7B68EE', padding : '15px', width : '100%', borderRadius : '10px', marginTop : '5px'}} value={userNow.telepon} disabled={true}/><br/><br/>
                <small style={{fontSize : '10px', color : '#ff7452', marginLeft : '5px', display : error ? '' : 'none'}}>Inputan Tidak Boleh Kosong!</small>
                <button style={{width : '100%', padding : '10px', borderRadius : '50px', backgroundColor : '#C4F54D', border : '2px solid black' , fontWeight : 'bold', cursor : 'pointer'}} onClick={()=> ubahDataUser(nama,email)}>Simpan Perubahan</button>
            </div>
        </>
    )
}