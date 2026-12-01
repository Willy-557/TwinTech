import { DataGrid } from '@mui/x-data-grid';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router';

export default function ManageProductsPage() {
    const navigate = useNavigate()
    const { products } = useContext(AuthContext);
    const [filterKategori,setFilterKategori] = useState('')

    const filterProducts = []
    products.map((e)=> filterKategori == '' ? filterProducts.push(e) : (filterKategori == e.kategori ? filterProducts.push(e) : ''))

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

    const columns = [
        { 
            field: "kode", 
            headerName: "ID", 
            width: 70 
        },
        { 
            field: "nama", 
            headerName: "Nama Produk", 
            flex: 1 
        },
        { 
            field: "kategori", 
            headerName: "Kategori", 
            width: 150 
        },
        { 
            field: "harga", 
            headerName: "Harga", 
            width: 130 
        },
        { 
            field: "stokTotal", 
            headerName: "Stok", 
            width: 100, 
            type: "number" 
        },
        { 
            field: "action", 
            headerName: "Action", 
            width: 150,
            renderCell: (params) => (
                <>
                    <IconButton aria-label="delete">
                        <DeleteIcon />
                    </IconButton>

                    <IconButton aria-label="edit" onClick={() => navigate("/productform")}>
                        <EditIcon />
                    </IconButton>
                </>
            )
        },
    ];

    return (
        <>
            <h2 style={{color:'#17192B', margin:'0px'}}>Kelola Barang</h2>
            <br />
            <div className="kotakk" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div className="kiri">
                    <h5 style={{margin:'0px', fontSize:'18px'}}>Daftar Barang</h5>
                    <p style={{color:'#959ABE', fontSize:'13px', margin:'5px 0px'}}>{filterProducts.length} produk ditemukan</p>
                </div>
                <div className="kanan">
                    <div style={{display : 'flex', justifyContent : 'space-between', marginTop : '20px'}}>
                        <div style={{fontSize : '13px', display : 'flex', justifyContent : 'space-evenly', gap : '10px', padding : '5px',textAlign : 'center', alignItems : 'center', backgroundColor : '#222851', color : 'lightgray', borderRadius : '30px'}}>
                            <p style={filterKategori == '' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('')}>Semua Produk</p> {/*Semua Produk */}
                            <p style={filterKategori == 'Kabel Data & Charger' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Kabel Data & Charger')}>Cable</p> {/* Cable data & Charger*/}
                            <p style={filterKategori == 'Charger' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Charger')}>Charger</p> {/* Charger*/}
                            <p style={filterKategori == 'USB Hub & Adapter' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('USB Hub & Adapter')}>Adapter</p> {/* USB Hub & Adaptor*/}
                            <p style={filterKategori == 'Mouse' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Mouse')}>Mouse</p> {/* Mouse */}
                            <p style={filterKategori == 'Keyboard' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Keyboard')}>Keyboard</p> {/* Mouse */}
                        </div>
                    </div>
                </div>
            </div><br /><br />  
            <div style={{backgroundColor:'#222951',borderRadius:'1.3rem',color:'#F5FAFF'}}>
                <div style={{height:475, width:'100%'}}>
                    <DataGrid
                        rows={filterProducts}
                        columns={columns}
                        getRowId={(row) => row.kode}
                        hideFooter={products.length <= 100}
                        sx={{
                            backgroundColor:'#222951',
                            color:'#F5FAFF',
                            border:'none',
                            borderRadius:'12px',
                            fontSize:'14px',
                            '--DataGrid-rowBorderColor':'#353B63',
                            '& .MuiDataGrid-columnHeader, & .MuiDataGrid-filler': {
                                backgroundColor:'#1B2045',
                                color:'#B4BCE1'
                            },

                            '& .MuiDataGrid-cell': {
                                borderColor:'#353B63'
                            },

                            '& .MuiDataGrid-row:hover': {
                                backgroundColor:'#2B335D'
                            },

                            '& .MuiDataGrid-columnSeparator': {
                                display:'none'
                            },

                            '& .cell-id, & .cell-kategori': {
                                color:'#B4BCE1'
                            },

                            '& .MuiTablePagination-root, & .MuiIconButton-root': {
                                color:'#B4BCE1'
                            },
                            '& .MuiDataGrid-scrollbar': {
                                scrollbarWidth: 'none',
                                '&::-webkit-scrollbar': {
                                    display: 'none'
                                }
                            }
                        }}
                    />
                </div>
            </div>
        </>
    );
}