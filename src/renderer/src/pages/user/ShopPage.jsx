import { useContext, useState} from 'react'
import banner from '../../../../renderer/public/Assets/Banner.jpg'
import belanja from '../../../../renderer/public/Assets/BelanjaHitam.png'
import { AuthContext } from '../../context/AuthContext'
import {useNavigate} from 'react-router'

export default function ShopPage() {
    const {products, setProductSelected} = useContext(AuthContext)
    const [filterKategori,setFilterKategori] = useState('')
    const [searchProduct,setSearchProduct] = useState('')
    const navigate = useNavigate()

    const filterProducts = []
    products.map((e)=> filterKategori == '' ? filterProducts.push(e) : (filterKategori == e.kategori ? filterProducts.push(e) : ''))
    
    const searchProducts = []
    filterProducts.map((e)=> searchProduct == '' ? searchProducts.push(e) : (e.nama.toLowerCase().includes(searchProduct.toLowerCase()) ? searchProducts.push(e) : ''))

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

    function pilihDetail(barang) {
      setProductSelected(barang)
      console.log(barang)
      navigate('/productdetail')
    }

    return (
        <>
            <div style={{width : '100%'}}>
                <div style={{display : 'flex', justifyContent : 'space-between', width : '100%', alignItems : 'center'}}>
                    <div style={{width : '50%'}}>
                        <h2>Selamat Datang di TwinTech</h2>
                        <small style={{color : 'gray', fontSize : '12px'}}>Temukan perangkat yang pas untuk aktivitasmu.</small>
                    </div>
                    <div style={{width : '50%', textAlign : 'end'}}>
                        <input type="text" style={{width : '100%', padding : '10px', borderRadius : '100px', border : '1px solid lightgray'}} placeholder="Cari produk..." value={searchProduct} onChange={(e)=> setSearchProduct(e.target.value)}/>
                    </div>
                </div>
                <div style={{position : 'relative', minHeight: '260px'}}>
                    <img src={banner} alt="" style={{width : '100%', marginTop : '20px', borderRadius : '30px'}}/>
                    <div style={{ position : 'absolute', zIndex : '1', top: '60px', left: '48px'}}>
                        <small style={{color : '#C4F54D', fontWeight : 'bold', fontSize : '10px'}}>MADE FOR YOUR EVERYDAY</small>
                        <h1 style={{color : 'white', marginTop : '20px', marginBottom : '10px'}}>Bikin setup-mu <br />lebih maksimal.</h1>
                        <small style={{color : 'gray', fontSize : '10px'}}>Jelajahi aksesoris elektronik dengan pilihan warna dan stok yang transparan</small>
                        <div style={{display : 'flex', gap : '10px', marginTop : '10px'}}>
                            <button style={{alignItems : 'center',display : 'flex', gap : '10px', fontWeight : 'bold', backgroundColor : '#C4F54D', padding : '12px 20px', borderRadius : '50px', border : 'none'}}><img src={belanja} alt="" /> Belanja Sekarang</button>
                            <button style={{alignItems : 'center',display : 'flex', gap : '10px', fontWeight : 'bold', backgroundColor : 'transparent', padding : '12px 20px', borderRadius : '50px', border : '2px solid #323A6B', color : 'white'}}>Lihat Promo</button>
                        </div>
                    </div>
                </div>
                <div style={{display : 'flex', justifyContent : 'space-between', marginTop : '20px'}}>
                    <h4>Jelajahi Produk</h4>
                    <div style={{fontSize : '13px', display : 'flex', justifyContent : 'space-evenly', gap : '10px', padding : '5px',textAlign : 'center', alignItems : 'center', backgroundColor : '#222851', color : 'lightgray', borderRadius : '30px'}}>
                        <p style={filterKategori == '' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('')}>Semua Produk</p> {/*Semua Produk */}
                        <p style={filterKategori == 'Kabel Data & Charger' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Kabel Data & Charger')}>Cable</p> {/* Cable data & Charger*/}
                        <p style={filterKategori == 'Charger' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Charger')}>Charger</p> {/* Charger*/}
                        <p style={filterKategori == 'USB Hub & Adapter' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('USB Hub & Adapter')}>Adapter</p> {/* USB Hub & Adaptor*/}
                        <p style={filterKategori == 'Mouse' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Mouse')}>Mouse</p> {/* Mouse */}
                        <p style={filterKategori == 'Keyboard' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Keyboard')}>Keyboard</p> {/* Mouse */}
                    </div>
                </div>
                <div style={{display : 'grid', gridTemplateColumns : '1fr 1fr 1fr 1fr', gap : '30px', marginTop : '25px'}}>
                   {searchProducts.length == 0 ? (
                      <div style={{width : '430%', height : '200px', alignItems : 'flex-end', justifyContent : 'center', display : 'flex'}}>
                          <div style={{textAlign : 'center', display : 'flex', flexDirection : 'column', gap : '5px', color : 'grey'}}>
                            <h1>Produk Tidak Ditemukan</h1>
                            <h2>Sementara itu, Silahkan lihat produk lainnya.</h2>
                          </div>    
                      </div>
                    )  : ''}
                   {searchProducts.map((e)=> (
                     <div style={{backgroundColor : '#222851', textAlign : 'center', borderRadius : '10%', cursor : 'pointer', paddingBottom : '10px'}} onClick={()=> pilihDetail(e)}>
                        <img src={`../../../public/${e.images}`} style={{width : '250px', paddingTop : '15px', borderRadius : '12%'}} /><br/>
                        <div style={{textAlign : 'start', padding : '10px 30px', paddingBottom : '15px', display : 'flex', flexDirection : 'column', gap : '10px'}}>
                            <small style={{color : 'gray', fontSize : '10px', fontWeight : 'bold'}}>{e.kategori.toUpperCase()}</small>
                            <p style={{ color : 'white', fontSize : '12px', fontWeight : 'bold'}}>{e.nama}</p>
                            <small style={{color : e.stokTotal == 0 ? '#F28B9B' : '#6EE7A8'}}>● Stok {e.stokTotal == 0 ? 'habis' : e.stokTotal}</small>
                        </div>
                    </div>
                   ))}
                </div>
            </div>    
        </>
    )
}