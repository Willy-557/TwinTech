import { DataGrid } from '@mui/x-data-grid';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router';

export default function ManageProductsPage() {
    const navigate = useNavigate()
    const { products } = useContext(AuthContext);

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
            <h2>Kelola Barang</h2>
            <br />
            <h5>Daftar Barang</h5>
            <p>{products.length} produk ditemukan</p>
            <br />
            <div style={{ height: 400, width: "100%" }}>
                <DataGrid
                    rows={products}
                    columns={columns}
                    getRowId={(row) => row.kode}
                />
            </div>
        </>
    );
}