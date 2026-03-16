import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Lazy-loaded pages
const HomePage = lazy(() => import('./pages/home/HomePage'));
const ProductCatalogPage = lazy(() => import('./pages/product/ProductCatalogPage'));
const ProductDetailPage = lazy(() => import('./pages/product/ProductDetailPage'));
const CheckoutPage = lazy(() => import('./pages/checkout/CheckoutPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/profile/ProfilePage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminInventory = lazy(() => import('./pages/admin/AdminInventory'));

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Admin Routes (own layout) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="inventory" element={<AdminInventory />} />
          <Route path="products" element={<AdminDashboard />} />
          <Route path="purchase-orders" element={<AdminDashboard />} />
          <Route path="analytics" element={<AdminDashboard />} />
        </Route>

        {/* Public Routes (main layout) */}
        <Route element={<Layout><Routes><Route path="*" element={null} /></Routes></Layout>}>
          <Route path="*" element={null} />
        </Route>

        {/* Wrap everything else in Layout */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/products" element={<Layout><ProductCatalogPage /></Layout>} />
        <Route path="/product/:slug" element={<Layout><ProductDetailPage /></Layout>} />
        <Route path="/cart" element={<Layout><CheckoutPage /></Layout>} />
        <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
        <Route path="/login" element={<Layout><LoginPage /></Layout>} />
        <Route path="/register" element={<Layout><RegisterPage /></Layout>} />
        <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/profile/*" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/brand/:brandSlug" element={<Layout><ProductCatalogPage /></Layout>} />
        <Route path="/collections" element={<Layout><ProductCatalogPage /></Layout>} />
        <Route path="/wishlist" element={<Layout><ProductCatalogPage /></Layout>} />
      </Routes>
    </Suspense>
  );
}
