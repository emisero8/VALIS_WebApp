import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/CartDrawer/CartDrawer';
import CartFab from './components/CartFab/CartFab';
import PageTransition from './components/PageTransition/PageTransition';
import HomePage from './pages/Home/HomePage';
import CollectionPage from './pages/Collection/CollectionPage';
import CartPage from './pages/Cart/CartPage';
import ProductDetailPage from './pages/ProductDetail/ProductDetailPage';
import AdminApp from './admin/AdminApp';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

function AppRouter() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    );
  }

  return (
    <div className="app-shell">
      <Navbar />
      <CartDrawer />
      {pathname !== '/' && <CartFab />}
      <div className="app-content">
        <PageTransition>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/coleccion" element={<Navigate to="/coleccion/valijas" replace />} />
            <Route path="/coleccion/:categorySlug" element={<CollectionPage />} />
            {/* Accesorios y Esenciales redirigen a la colección correspondiente */}
            <Route path="/accesorios" element={<Navigate to="/coleccion/accesorios" replace />} />
            <Route path="/esenciales" element={<Navigate to="/coleccion/accesorios" replace />} />
            <Route path="/carrito" element={<CartPage />} />
            <Route path="/producto/:id" element={<ProductDetailPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </div>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      fontFamily: 'var(--font-mono)',
    }}>
      <span style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-secondary)' }}>
        ERROR 404
      </span>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, fontWeight: 700, letterSpacing: '-0.04em' }}>
        PÁGINA NO ENCONTRADA
      </h1>
      <a href="/" className="btn btn-primary" style={{ marginTop: 16 }}>
        VOLVER AL INICIO
      </a>
    </div>
  );
}

