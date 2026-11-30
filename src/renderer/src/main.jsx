import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router'
import './styles/base.css'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import RoleGuard from './components/RoleGuard'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import DashboardPage from './pages/admin/DashboardPage'
import ManageOrdersPage from './pages/admin/ManageOrdersPage'
import ManageProductsPage from './pages/admin/ManageProductsPage'
import ProductFormPage from './pages/admin/ProductFormPage'
import UpdateOrderStatusPage from './pages/admin/UpdateOrderStatusPage'
import HomePage from './pages/user/HomePage'
import CheckoutPage from './pages/user/CheckoutPage'
import OrderDetailPage from './pages/user/OrderDetailPage'
import OrdersPage from './pages/user/OrdersPage'
import ProductDetailPage from './pages/user/ProductDetailPage'
import ShopPage from './pages/user/ShopPage'
import AddAddressPage from './pages/user/AddAddressPage'

const admin = (el) => <RoleGuard allow="admin">{el}</RoleGuard>
const member = (el) => <RoleGuard allow="member">{el}</RoleGuard>

// Hash router: aplikasi Electron dimuat dari file://, jadi BrowserRouter tidak bisa dipakai.
const router = createHashRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: member(<HomePage />) },
      { path: 'admin', element: admin(<DashboardPage />) },
      { path: 'manageorder', element: admin(<ManageOrdersPage />) },
      { path: 'manageproduct', element: admin(<ManageProductsPage />) },
      { path: 'productform', element: admin(<ProductFormPage />) },
      { path: 'updateorder', element: admin(<UpdateOrderStatusPage />) },
      { path: 'checkoutpage', element: member(<CheckoutPage />) },
      { path: 'orderdetail', element: member(<OrderDetailPage />) },
      { path: 'orderspage', element: member(<OrdersPage />) },
      { path: 'productdetail', element: member(<ProductDetailPage />) },
      { path: 'shoppage', element: member(<ShopPage />) },
      { path: 'addaddress', element: member(<AddAddressPage />) }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
)
