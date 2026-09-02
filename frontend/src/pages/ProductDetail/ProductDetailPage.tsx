import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsApi } from '../../api/productsApi';
import { useCartStore } from '../../store/cartStore';
import type { Product, ProductVariant } from '../../types';
import './ProductDetailPage.css';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const addItem = useCartStore(s => s.addItem);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setImgIdx(0);
    productsApi.getById(Number(id))
      .then(p => {
        setProduct(p);
        const firstVariant = p.variants?.[0] ?? null;
        setSelectedVariant(firstVariant);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-loading">
        <span className="text-label">CARGANDO...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-loading">
        <span className="text-label">PRODUCTO NO ENCONTRADO</span>
        <Link to="/coleccion" className="btn btn-secondary" style={{ marginTop: 'var(--space-lg)' }}>
          VER COLECCIÓN
        </Link>
      </div>
    );
  }

  const baseImages = product.images ? product.images.map(img => img.url) : [];
  const variantImageUrl = selectedVariant?.image?.url;
  
  const images = variantImageUrl
    ? [variantImageUrl, ...baseImages.filter(url => url !== variantImageUrl)]
    : baseImages;

  const categoryPath = `/coleccion/${product.category?.slug ?? ''}`;

  const displayImage = images[imgIdx] ?? null;

  function handleVariantClick(v: ProductVariant) {
    setSelectedVariant(v);
    setImgIdx(0);
  }

  return (
    <main className="product-detail">
      {/* Breadcrumb */}
      <div className="product-detail__breadcrumb">
        <button 
          onClick={() => navigate(-1)} 
          className="product-detail__back-btn"
          aria-label="Volver"
          data-tooltip="Volver atrás"
        >
          <svg width="36" height="24" xmlns="http://www.w3.org/2000/svg" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" stroke="currentColor" fill="none">
            <g>
              <path d="m9,14l-5,-5l5,-5" />
              <path d="m28.08824,16.07843l0,-4.50446a6.02206,2.57398 0 0 0 -6.02206,-2.57398l-18.06618,0" />
            </g>
          </svg>
        </button>
        <Link to="/">Inicio</Link>
        <span>/</span>
        <Link to={categoryPath}>{product.category?.name ?? 'Tienda'}</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <div className="product-detail__grid">
        {/* Image section */}
        <div className="product-detail__img-section">
          {/* Thumbnail strip — only if 2+ images */}
          {images.length > 1 && (
            <div className="product-detail__thumbs">
              {images.map((src, i) => (
                <button
                  key={i}
                  className={`product-detail__thumb ${i === imgIdx ? 'active' : ''}`}
                  onClick={() => setImgIdx(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                >
                  <img src={src} alt={`${product.name} ${i + 1}`} />
                </button>
              ))}
            </div>
          )}

          {/* Main image */}
          <div className="product-detail__img-wrap">
            {product.tag && <span className="tag product-detail__tag">{product.tag}</span>}
            {images.length > 0 ? (
              <img src={displayImage ?? images[0]} alt={product.name} />
            ) : (
              <div className="product-detail__img-placeholder" />
            )}

            {/* Arrow nav */}
            {images.length > 1 && (
              <>
                <button
                  className="product-detail__arrow product-detail__arrow--prev"
                  onClick={() => setImgIdx(i => (i === 0 ? images.length - 1 : i - 1))}
                  aria-label="Imagen anterior"
                >‹</button>
                <button
                  className="product-detail__arrow product-detail__arrow--next"
                  onClick={() => setImgIdx(i => (i === images.length - 1 ? 0 : i + 1))}
                  aria-label="Imagen siguiente"
                >›</button>
              </>
            )}
          </div>

          {product.sku && (
            <div className="product-detail__sku">
              <span className="text-label">SKU: {product.sku}</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-detail__info">
          <div>
            {product.category && (
              <span className="text-label" style={{ color: 'var(--color-secondary)' }}>
                {product.category.name}
              </span>
            )}
            <h1 className="product-detail__name">{product.name}</h1>
            {product.subtitle && (
              <p className="text-body-sm product-detail__subtitle">{product.subtitle}</p>
            )}
            <p className="text-price-lg product-detail__price">{formatPrice(product.price)}</p>
          </div>

          {product.description && (
            <p className="text-body-md product-detail__desc animate-fadeInUp" style={{ opacity: 0, animationDelay: '0.1s' }}>
              {product.description}
            </p>
          )}

          {/* Specs */}
          <div className="product-detail__specs animate-fadeInUp" style={{ opacity: 0, animationDelay: '0.2s' }}>
            <span className="text-label product-detail__specs-label">ESPECIFICACIONES TÉCNICAS</span>
            <div className="product-detail__spec-table">
              {product.material   && <div className="spec-row"><span className="spec-key">Material</span><span className="spec-value">{product.material}</span></div>}
              {product.weight     && <div className="spec-row"><span className="spec-key">Peso</span><span className="spec-value">{product.weight}</span></div>}
              {product.capacity   && <div className="spec-row"><span className="spec-key">Capacidad</span><span className="spec-value">{product.capacity}</span></div>}
              {product.dimensions && <div className="spec-row"><span className="spec-key">Dimensiones</span><span className="spec-value">{product.dimensions}</span></div>}
              {product.hardware   && <div className="spec-row"><span className="spec-key">Hardware</span><span className="spec-value">{product.hardware}</span></div>}
            </div>
          </div>

          {product.variants && product.variants.length > 0 && (
            <div className="product-detail__variants animate-fadeInUp" style={{ opacity: 0, animationDelay: '0.3s' }}>
              <span className="text-label">
                COLOR: {selectedVariant?.colorName ?? 'SELECCIONAR'}
              </span>
              <div className="product-detail__swatches">
                {product.variants.map(v => (
                  <button
                    key={v.id}
                    className={`color-swatch ${selectedVariant?.id === v.id ? 'active' : ''}`}
                    style={{ background: v.colorHex ?? '#000', width: 28, height: 28 }}
                    title={v.colorName + (v.image ? ' ✓' : '')}
                    onClick={() => handleVariantClick(v)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="product-detail__cta animate-fadeInUp" style={{ opacity: 0, animationDelay: '0.4s' }}>
            <button
              id={`add-detail-${product.id}`}
              className="btn btn-primary btn-lg btn-full"
              onClick={() => addItem(product, selectedVariant)}
            >
              AÑADIR AL CARRITO — {formatPrice(product.price)}
            </button>
            <Link to="/carrito" className="btn btn-secondary btn-full">
              VER CARRITO
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
