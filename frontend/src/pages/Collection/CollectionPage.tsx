import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Briefcase, Backpack, ShoppingBag, Package, User, Headphones, Phone } from 'lucide-react';
import { productsApi } from '../../api/productsApi';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import type { Product } from '../../types';

import './CollectionPage.css';

const NAV_ITEMS = [
  { label: 'Valijas', path: '/coleccion/valijas', icon: <Briefcase size={15} strokeWidth={1.5} /> },
  { label: 'Mochilas', path: '/coleccion/mochilas', icon: <Backpack size={15} strokeWidth={1.5} /> },
  { label: 'Bolsos', path: '/coleccion/bolsos', icon: <ShoppingBag size={15} strokeWidth={1.5} /> },
  { label: 'Accesorios', path: '/coleccion/accesorios', icon: <Package size={15} strokeWidth={1.5} /> },
];

const BOTTOM_ITEMS = [
  { label: 'Cuenta', icon: <User size={15} strokeWidth={1.5} /> },
  { label: 'Soporte', icon: <Headphones size={15} strokeWidth={1.5} /> },
];

export default function CollectionPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const location = useLocation();
  const revealRef = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    setLoading(true);
    productsApi.getAll(categorySlug || 'valijas')
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [categorySlug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categorySlug]);

  return (
    <div className="catalog-layout" ref={revealRef}>
      {/* Sidebar */}
      <aside className="catalog-sidebar">
        <div className="catalog-sidebar__section">
          <span className="text-label catalog-sidebar__label">Navegación</span>
          <p className="text-body-sm" style={{ color: 'var(--color-secondary)', marginTop: 4 }}>
            Visitá nuestra tienda
          </p>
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

      {/* Main Content */}
      <main className="catalog-main">
        <div className="catalog-header">
          <span className="text-label reveal stagger-1" style={{ color: 'var(--color-secondary)' }}>VALIS TRAVEL & BAGS</span>
          <h1 className="text-headline-lg catalog-header__title reveal stagger-2">
            {categorySlug === 'mochilas' ? (<>MOCHILAS</>) :
              categorySlug === 'bolsos' ? (<>BOLSOS</>) :
                categorySlug === 'accesorios' ? (<>ACCESORIOS</>) :
                  (<>VALIJAS<span style={{ display: 'block', fontSize: '0.6em', fontWeight: 400, opacity: 0.8, letterSpacing: '0.05em', marginTop: '-0.2em' }}>COLECCIÓN PRINCIPAL</span></>)}
          </h1>
          <p className="text-body-sm catalog-header__subtitle reveal stagger-3">
            {categorySlug === 'mochilas'
              ? 'Funcionalidad táctica para cada trayecto. Materiales premium.'
              : categorySlug === 'bolsos'
                ? 'Diseño y elegancia sin concesiones. Cueros de primera selección.'
                : categorySlug === 'accesorios'
                  ? 'Complementos diseñados para integrarse al ecosistema VALIS.'
                  : 'Equipaje táctico diseñado para el nómada moderno. Resistencia balística. Precisión milimétrica.'}
          </p>
        </div>

        {loading ? (
          <div className="catalog-loading">
            <span className="text-label">CARGANDO...</span>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product, idx) => (
              <ProductCardItem key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ── Add-to-cart block ────────────────────────────────────────
import { useCartStore } from '../../store/cartStore';
import type { ProductVariant } from '../../types';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

// ── Product Card with image carousel ─────────────────────────
function ProductCardItem({ product, index = 0 }: { product: Product; index?: number }) {
  const images = product.images ? product.images.map(img => img.url) : [];
  const [imgIdx, setImgIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants?.[0] ?? null
  );

  // Variant image takes priority; fall back to carousel index
  const displayImage = selectedVariant?.image?.url ?? images[imgIdx] ?? null;

  function handleVariantChange(v: ProductVariant) {
    setSelectedVariant(v);
    if (!v.image?.url) setImgIdx(0); // reset carousel when no variant image
  }

  // Show carousel nav only when no variant-specific image is active
  const showCarouselNav = images.length > 1 && !selectedVariant?.image?.url;

  return (
    <article
      className="product-card reveal--scale"
      style={{ transitionDelay: `${index * 0.07}s` }}
    >
      <div className="product-card__img-wrap">
        {product.tag && <span className="tag product-card__tag">{product.tag}</span>}
        <Link to={`/producto/${product.id}`}>
          {displayImage ? (
            <img src={displayImage} alt={product.name} loading="lazy" />
          ) : (
            <div className="product-card__placeholder" />
          )}
        </Link>
        {showCarouselNav && (
          <div className="product-card__nav">
            <button
              className="product-card__nav-btn"
              onClick={e => { e.preventDefault(); setImgIdx(i => (i === 0 ? images.length - 1 : i - 1)); }}
              aria-label="Imagen anterior"
            >‹</button>
            <span className="product-card__nav-dots">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`product-card__dot ${i === imgIdx ? 'active' : ''}`}
                  onClick={e => { e.preventDefault(); setImgIdx(i); }}
                />
              ))}
            </span>
            <button
              className="product-card__nav-btn"
              onClick={e => { e.preventDefault(); setImgIdx(i => (i === images.length - 1 ? 0 : i + 1)); }}
              aria-label="Imagen siguiente"
            >›</button>
          </div>
        )}
      </div>
      <div className="product-card__body">
        <div>
          <Link to={`/producto/${product.id}`} className="product-card__name">
            {product.name}
          </Link>
          {product.subtitle && (
            <p className="text-body-sm product-card__subtitle">{product.subtitle}</p>
          )}
        </div>
        <AddToCartBlock
          product={product}
          selectedVariant={selectedVariant}
          onVariantChange={handleVariantChange}
        />
      </div>
    </article>
  );
}

function AddToCartBlock({
  product,
  selectedVariant,
  onVariantChange,
}: {
  product: Product;
  selectedVariant: ProductVariant | null;
  onVariantChange: (v: ProductVariant) => void;
}) {
  const addItem = useCartStore(s => s.addItem);

  return (
    <div className="product-card__cart-block">
      {product.variants && product.variants.length > 1 && (
        <div className="product-card__variants">
          {product.variants.map(v => (
            <button
              key={v.id}
              className={`color-swatch ${selectedVariant?.id === v.id ? 'active' : ''}`}
              style={{ background: v.colorHex ?? '#000' }}
              title={v.colorName}
              onClick={() => onVariantChange(v)}
            />
          ))}
        </div>
      )}
      <div className="product-card__price-row">
        <span className="text-price">{formatPrice(product.price)}</span>
        <button
          id={`add-cart-collection-${product.id}`}
          className="btn btn-primary btn-sm product-card__add-btn"
          onClick={() => addItem(product, selectedVariant)}
        >
          + AÑADIR
        </button>
      </div>
    </div>
  );
}
