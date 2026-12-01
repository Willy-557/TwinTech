import Button from '@mui/material/Button';
import CheckIcon from '@mui/icons-material/Check';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';

export default function ProductFormPage() {
    const {products} = useContext(AuthContext)

    const navigate = useNavigate()
    const [nama, setNama] = useState("")
    const [kategori, setKategori] = useState("")
    const [harga, setHarga] = useState(0)
    const [stok, setStok] = useState(0)
    const [deskripsi, setDeskripsi] = useState("")

    function simpanEdit() {
        navigate("/manageproduct")
        setNama("")
        setKategori("")
        setHarga("")
        setStok("")
        setDeskripsi("")
    }


    return (<>
        <div className="back" style={{display:'flex', alignItems:'center', cursor:'pointer', gap:'5px', color:'#222951', fontSize:'14px'}} onClick={() => navigate("/manageproduct")}>
            <ArrowBackIosIcon style={{fontSize:'14px'}}/>
            Kembali ke Kelola Barang
        </div>
        <br />
        <div className="header" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h2 style={{margin:'0px', color:'#17192B'}}>
                Edit Barang
            </h2>

            <div className="gabung" style={{display:'flex', gap:'10px'}}>
                <Button size="large" style={{borderRadius:'2rem', border:'1px solid #C5C8D6',color:'#17192B',padding:'8px 22px', textTransform:'none'}} onClick={() => navigate("/manageproduct")}>
                    Batal
                </Button>

                <Button size="large" style={{borderRadius:'2rem',backgroundColor:'#C5F34B',color:'#17192B',display:'flex',gap:'8px',alignItems:'center',padding:'8px 22px',textTransform:'none', fontWeight:'600'}} onClick={simpanEdit}>
                    <CheckIcon fontSize="small"/>
                    Simpan Perubahan
                </Button>
            </div>
        </div>
        <br />
        <div className="box" style={{backgroundColor:'#222951',color:'#F5FAFF',padding:'28px',borderRadius:'1.5rem'}}>
            <h4 style={{color:'#F5FAFF', margin:'0px 0px 5px 0px', fontSize:'18px'}}>Informasi Produk</h4>
            <p style={{color:'#959ABE', margin:'0px', fontSize:'12px'}}>Data utama yang tampil di halaman belanja.</p>
            <br />
            <p style={{color:'#B4BCE1', margin:'5px 0px', fontSize:'13px'}}>Nama Produk</p>
            <input type="text" style={{
                backgroundColor:'#1B2045',
                border:'1px solid #353B63',
                borderRadius:'0.8rem',
                padding:'13px 15px',
                width:'100%',
                boxSizing:'border-box',
                color:'#F5FAFF',
                outline:'none',
                fontFamily:'inherit',
                fontSize:'14px'
            }}
            value={nama}
            onChange={(e) => setNama(e.target.value)}/>
            <br /><br />
            <p style={{color:'#B4BCE1', margin:'5px 0px', fontSize:'13px'}}>Kategori</p>
            <input type="text" style={{
                backgroundColor:'#1B2045',
                border:'1px solid #353B63',
                borderRadius:'0.8rem',
                padding:'13px 15px',
                width:'100%',
                boxSizing:'border-box',
                color:'#F5FAFF',
                outline:'none',
                fontFamily:'inherit',
                fontSize:'14px'
            }}
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}/>
            <br /><br />
            <div className="pemisah" style={{display:'flex', gap:'16px'}}>
                <div className="kotak" style={{flex:1, minWidth:0}}>
                    <p style={{color:'#B4BCE1', margin:'5px 0px', fontSize:'13px'}}>Harga</p>
                    <div style={{position:'relative'}}>
                        <span style={{
                            position:'absolute',
                            left:'15px',
                            top:'50%',
                            transform:'translateY(-50%)',
                            color:'#959ABE',
                            fontSize:'14px'
                        }}>
                            Rp
                        </span>
                        <input type="text" style={{
                            backgroundColor:'#1B2045',
                            border:'1px solid #353B63',
                            borderRadius:'0.8rem',
                            padding:'13px 15px 13px 40px',
                            width:'100%',
                            boxSizing:'border-box',
                            color:'#F5FAFF',
                            outline:'none',
                            fontFamily:'inherit',
                            fontSize:'14px'
                        }}
                        value={harga}
                        onChange={(e) => setHarga(e.target.value)}
                        />
                    </div>
                </div>
                <div className="kotak" style={{flex:1, minWidth:0}}>
                    <p style={{color:'#B4BCE1', margin:'5px 0px', fontSize:'13px'}}>
                        Stok
                    </p>
                    <input type="text" style={{
                        backgroundColor:'#1B2045',
                        border:'1px solid #353B63',
                        borderRadius:'0.8rem',
                        padding:'13px 15px',
                        width:'100%',
                        color:'#F5FAFF',
                        outline:'none',
                        fontSize:'14px'
                    }}
                    value={stok}
                    onChange={(e) => setStok(e.target.value)}/>
                </div>
            </div>
            <br />
            <p style={{color:'#B4BCE1', margin:'5px 0px', fontSize:'13px'}}>Deskripsi</p>
            <textarea style={{
                backgroundColor:'#1B2045',
                border:'1px solid #353B63',
                borderRadius:'0.8rem',
                padding:'13px 15px',
                width:'100%',
                height:'150px',
                boxSizing:'border-box',
                color:'#F5FAFF',
                outline:'none',
                fontSize:'14px',
                resize:'none',
                display:'block'
            }}
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}/>
        </div>
    </>)
}