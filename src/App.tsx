import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdminAuthProvider } from './admin/contexts/AdminAuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Customize from './pages/Customize';
import Cart from './pages/Cart';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/components/AdminLayout';
import ProtectedAdminRoute from './admin/components/ProtectedAdminRoute';
import Dashboard from './admin/modules/dashboard/Dashboard';
import ProductList from './admin/modules/products/ProductList';
import OrderList from './admin/modules/orders/OrderList';
import CategoryList from './admin/modules/categories/CategoryList';
import UserList from './admin/modules/users/UserList';
import Analytics from './admin/modules/analytics/Analytics';
import Settings from './admin/modules/settings/Settings';
export function App() {
  return (
    <AuthProvider>
      <AdminAuthProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route
                path="/*"
                element={
                <div className="flex flex-col min-h-screen bg-gray-50">
                    <Navbar />
                    <div className="flex-grow">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route
                        path="/product/:id"
                        element={<ProductDetail />} />
                      
                        <Route path="/customize" element={<Customize />} />
                        <Route path="/customize/:id" element={<Customize />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                      </Routes>
                    </div>
                    <Footer />
                  </div>
                } />
              
              {/* Admin Login Route */}
              <Route path="/admin-login" element={<AdminLogin />} />
              {/* Protected Admin Routes */}
              <Route
                path="/admindashboard/*"
                element={
                <ProtectedAdminRoute>
                    <AdminLayout>
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<ProductList />} />
                        <Route path="/orders" element={<OrderList />} />
                        <Route path="/categories" element={<CategoryList />} />
                        <Route path="/users" element={<UserList />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<Settings />} />
                      </Routes>
                    </AdminLayout>
                  </ProtectedAdminRoute>
                } />
              
            </Routes>
          </Router>
        </CartProvider>
      </AdminAuthProvider>
    </AuthProvider>);

}