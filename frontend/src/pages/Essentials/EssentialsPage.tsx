import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Backpack, ShoppingBag, Package, User, Headphones, Phone } from 'lucide-react';
import { productsApi } from '../../api/productsApi';
import { useCartStore } from '../../store/cartStore';
import type { Product, ProductVariant } from '../../types';
import './EssentialsPage.css';

const NAV_ITEMS = [
  { label: 'Valijas', path: '/coleccion/valijas', icon: <Briefcase size={15} strokeWidth={1.5} /> },
  { label: 'Mochilas', path: '/coleccion/mochilas', icon: <Backpack size={15} strokeWidth={1.5} /> },
  { label: 'Bolsos', path: '/coleccion/bolsos', icon: <ShoppingBag size={15} strokeWidth={1.5} /> },
  { label: 'Accesorios', path: '/accesorios', icon: <Package size={15} strokeWidth={1.5} /> },
];

const BOTTOM_ITEMS = [
  { label: 'Cuenta', icon: <User size={15} strokeWidth={1.5} /> },
  { label: 'Soporte', icon: <Headphones size={15} strokeWidth={1.5} /> },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

export default function EssentialsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const addItem = useCartStore(s => s.addItem);

  useEffect(() => {
    setLoading(true);
    productsApi.getAll('accesorios')
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = (product: Product, variant: ProductVariant | null) => {
    addItem(product, variant);
  };

  return (
    <div className="catalog-layout">
      {/* Sidebar */}
      <aside className="catalog-sidebar">
        <div className="catalog-sidebar__section">
          <span className="text-label catalog-sidebar__label">Navegación</span>
          <p className="text-body-sm" style={{ color: 'var(--color-secondary)', marginTop: 4 }}>Visitá nuestra tienda</p>
        </div>
        <nav className="catalog-sidebar__nav">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`catalog-sidebar__link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="catalog-sidebar__icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className="catalog-sidebar__nav catalog-sidebar__nav--bottom">
          {BOTTOM_ITEMS.map(item => (
            <span key={item.label} className="catalog-sidebar__link catalog-sidebar__link--disabled">
              <span className="catalog-sidebar__icon">{item.icon}</span>
              {item.label}
            </span>
          ))}
        </nav>
        <div className="catalog-sidebar__whatsapp">
          <a
            href="https://wa.me/543425592327"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm btn-full"
          >
            <Phone size={14} strokeWidth={1.5} />
            Contáctanos
          </a>
        </div>
      </aside>

      {/* Main */}
      <main className="catalog-main">
        <div className="catalog-header">
          <span className="text-label" style={{ color: 'var(--color-secondary)' }}>VALIS TRAVEL &amp; BAGS</span>
          <h1 className="text-headline-lg catalog-header__title essentials-title">
            ACCESORIOS.
          </h1>
          <p className="text-body-sm catalog-header__subtitle">
            Complementos diseñados para integrarse al ecosistema VALIS.<br />
            Alto contraste, durabilidad, funcionalidad.
          </p>
          <hr className="divider" style={{ marginTop: 'var(--space-xl)' }} />
        </div>

        {loading ? (
          <div className="catalog-loading">
            <span className="text-label">CARGANDO...</span>
          </div>
        ) : (
          <>
            {/* Grid */}
            <div className="essentials-grid">
              {products.map(product => (
                <article key={product.id} className="essential-card">
                  <div className="essential-card__img-wrap">
                    {product.tag && <span className="tag essential-card__tag">{product.tag}</span>}
                    <Link to={`/producto/${product.id}`}>
                      {product.images && product.images.length > 0 ? (
                        <img src={product.images[0].url} alt={product.name} loading="lazy" />
                      ) : (
                        <div className="essential-card__placeholder" />
                      )}
                    </Link>
                  </div>
                  <div className="essential-card__body">
                    <div className="essential-card__info">
                      <Link to={`/producto/${product.id}`} className="essential-card__name">
                        {product.name}
                      </Link>
                      {product.subtitle && (
                        <p className="text-body-sm essential-card__subtitle">{product.subtitle}</p>
                      )}
                      <span className="text-price essential-card__price">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <button
                      id={`add-essential-${product.id}`}
                      className="btn btn-primary btn-sm btn-full"
                      onClick={() => handleAdd(product, product.variants?.[0] ?? null)}
                    >
                      AÑADIR +
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Editorial / Feature block */}
            <div className="essentials-feature">
              <div className="essentials-feature__text">
                <span className="tag" style={{ marginBottom: 'var(--space-md)', display: 'inline-block' }}>SISTEMA 01</span>
                <h2 className="text-headline-md essentials-feature__title">DISEÑADO PARA LA INTEGRACIÓN</h2>
                <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginTop: 'var(--space-md)', maxWidth: 320 }}>
                  Cada elemento de la línea de esenciales está diseñado bajo una estricta arquitectura modular.
                  Los componentes se interconectan magnéticamente, permitiendo una personalización absoluta
                  de tu espacio de carga sin sacrificar la rigidez estructural.
                </p>
                <a href="#" className="btn-ghost" style={{ marginTop: 'var(--space-xl)' }}>
                  ── EXPLORAR EL SISTEMA
                </a>
              </div>
              <div className="essentials-feature__img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1620581983-31e2052cd9c5?w=900&q=80"
                  alt="Sistema VALIS"
                />
                <span className="text-label essentials-feature__coords">
                  COORD: 40.4215° N, 75.6972° W
                </span>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
