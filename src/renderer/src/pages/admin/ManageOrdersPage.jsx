import { DataGrid } from '@mui/x-data-grid';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router';

export default function ManageOrdersPage() {
    const navigate = useNavigate()
    const { orders } = useContext(AuthContext);
    const [filterKategori,setFilterKategori] = useState('')

    const filterOrders = []
    orders.map((e)=> filterKategori == '' ? filterOrders.push(e) : (filterKategori == e.status ? filterOrders.push(e) : ''))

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
            field: "nomor",
            headerName: "No. Pesanan",
            flex: 1.2,
            minWidth: 130
        },
        {
            field: "tanggal",
            headerName: "Tanggal",
            flex: 1.1,
            minWidth: 110
        },
        {
            field: "userId",
            headerName: "Pelanggan",
            flex: 1,
            minWidth: 100
        },
        {
            field: "items",
            headerName: "Produk",
            flex: 0.7,
            minWidth: 80,
            type: "number",
            align: "center",
            headerAlign: "center",
            valueGetter: (value, row) => row.items.length
        },
        {
            field: "total",
            headerName: "Total",
            flex: 1.2,
            minWidth: 120,
            type: "number",
            align: "left",
            headerAlign: "left",
            valueFormatter: (value) => `Rp ${value.toLocaleString("id-ID")}`
        },
        {
            field: "metodePembayaran",
            headerName: "Pembayaran",
            flex: 1.8,
            minWidth: 170
        },
        {
            field: "status",
            headerName: "Status",
            flex: 1,
            minWidth: 100
        },
        {
            field: "action",
            headerName: "Action",
            width: 80,
            align: "center",
            headerAlign: "center",
            sortable: false,
            filterable: false,
            renderCell: (params) => (
                <IconButton aria-label="edit" onClick={() => navigate("/updateorder")}>
                    <EditIcon />
                </IconButton>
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
                    <p style={{color:'#959ABE', fontSize:'13px', margin:'5px 0px'}}>{filterOrders.length} produk ditemukan</p>
                </div>
                <div className="kanan">
                    <div style={{display : 'flex', justifyContent : 'space-between', marginTop : '20px'}}>
                        <div style={{fontSize : '13px', display : 'flex', justifyContent : 'space-evenly', gap : '10px', padding : '5px',textAlign : 'center', alignItems : 'center', backgroundColor : '#222851', color : 'lightgray', borderRadius : '30px'}}>
                            <p style={filterKategori == '' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('')}>Semua</p>
                            <p style={filterKategori == 'Ditinjau' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Ditinjau')}>Ditinjau</p>
                            <p style={filterKategori == 'Diproses' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Diproses')}>Diproses</p>
                            <p style={filterKategori == '>Dikirim' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('>Dikirim')}>Dikirim</p>
                            <p style={filterKategori == 'Selesai' ? filterActive : filterNotActive} onClick={()=> setFilterKategori('Selesai')}>Selesai</p>
                        </div>
                    </div>
                </div>
            </div><br /><br />  
            <div style={{backgroundColor:'#222951',borderRadius:'1.3rem',color:'#F5FAFF'}}>
                <div style={{height:475, width:'100%'}}>
                    <DataGrid
                        rows={filterOrders}
                        columns={columns}
                        getRowId={(row) => row.nomor}
                        hideFooter={orders.length <= 100}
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