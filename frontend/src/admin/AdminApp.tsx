import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminProductList from './pages/AdminProductList';
import AdminProductForm from './pages/AdminProductForm';
import AdminStock from './pages/AdminStock';
import './admin.css';

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

const PAGE_TITLES: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/productos': 'Productos',
  '/admin/productos/nuevo': 'Nuevo Producto',
  '/admin/stock': 'Stock',
};

function getPageTitle(pathname: string): string {
  if (pathname.match(/\/admin\/productos\/\d+/)) return 'Editar Producto';
  return PAGE_TITLES[pathname] ?? 'Admin';
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const { username, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Cerrar sidebar al navegar
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Bloquear scroll del body cuando sidebar está abierta en mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className="admin-root">
      <div className={`admin-shell${sidebarOpen ? ' sidebar-open' : ''}`}>

        {/* Mobile overlay */}
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />

        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="admin-sidebar__logo">
            <div className="admin-sidebar__logo-mark">V</div>
            <div className="admin-sidebar__logo-text">
              <span>VALIS</span>
              <span>Admin Panel</span>
            </div>
            {/* Botón cerrar (solo mobile) */}
            <button
              className="admin-sidebar__close"
              onClick={() => setSidebarOpen(false)}
              aria-label="Cerrar menú"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <nav className="admin-sidebar__nav">
            <div className="admin-nav-section">General</div>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
              Dashboard
            </NavLink>

            <div className="admin-nav-section">Catálogo</div>
            <NavLink
              to="/admin/productos"
              className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}
              end
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Productos
            </NavLink>

            <button
              className="admin-nav-item"
              onClick={() => navigate('/admin/productos/nuevo')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="16"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
              Nuevo Producto
            </button>

            <NavLink
              to="/admin/stock"
              className={({ isActive }) => `admin-nav-item${isActive ? ' active' : ''}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
              Stock
            </NavLink>

            <div className="admin-nav-section">Tienda</div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-nav-item"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15,3 21,3 21,9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Ver Tienda
            </a>
          </nav>

          <div className="admin-sidebar__footer">
            <button className="admin-nav-item" onClick={handleLogout} style={{ color: 'var(--adm-danger)', width: '100%' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16,17 21,12 16,7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Cerrar sesión
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="admin-main">
          <div className="admin-topbar">
            {/* Hamburger — solo visible en mobile */}
            <button
              className="admin-topbar__hamburger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>

            <span className="admin-topbar__title">
              {/* En desktop muestra "VALIS Admin", en mobile muestra el título de la página */}
              <span className="admin-topbar__title--desktop">VALIS Admin</span>
              <span className="admin-topbar__title--mobile">{pageTitle}</span>
            </span>

            <div className="admin-topbar__actions">
              <div className="admin-user-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <span className="admin-user-badge__name">{username}</span>
              </div>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={
        <div className="admin-root"><AdminLogin /></div>
      } />
      <Route path="*" element={
        <AdminGuard>
          <AdminShell>
            <Routes>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="productos" element={<AdminProductList />} />
              <Route path="productos/nuevo" element={<AdminProductForm />} />
              <Route path="productos/:id" element={<AdminProductForm />} />
              <Route path="stock" element={<AdminStock />} />
            </Routes>
          </AdminShell>
        </AdminGuard>
      } />
    </Routes>
  );
}
