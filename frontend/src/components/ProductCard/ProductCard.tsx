import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import type { Product, ProductVariant } from '../../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'featured' | 'list';
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

export default function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const addItem = useCartStore(s => s.addItem);

  const defaultVariant: ProductVariant | null = product.variants?.[0] ?? null;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, defaultVariant);
  };

  return (
    <article className={`product-card product-card--${layout}`}>
      <Link to={`/producto/${product.id}`} className="product-card__image-wrap">
        {product.tag && <span className="product-card__tag tag">{product.tag}</span>}
        {product.images && product.images.length > 0 ? (
          <img src={product.images[0].url} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-card__placeholder" />
        )}
      </Link>

      <div className="product-card__body">
        {/* Specs (for featured layout) */}
        {layout === 'featured' && (
          <div className="product-card__specs">
            {product.material && (
              <div className="spec-row">
                <span className="spec-key">Material</span>
                <span className="spec-value">{product.material}</span>
              </div>
            )}
            {product.weight && (
              <div className="spec-row">
                <span className="spec-key">Peso</span>
                <span className="spec-value">{product.weight}</span>
              </div>
            )}
            {product.capacity && (
              <div className="spec-row">
                <span className="spec-key">Capacidad</span>
                <span className="spec-value">{product.capacity}</span>
              </div>
            )}
            {product.dimensions && (
              <div className="spec-row">
                <span className="spec-key">Dimensiones</span>
                <span className="spec-value">{product.dimensions}</span>
              </div>
            )}
            {product.hardware && (
              <div className="spec-row">
                <span className="spec-key">Hardware</span>
                <span className="spec-value">{product.hardware}</span>
              </div>
            )}
          </div>
        )}

        <div className="product-card__info">
          <Link to={`/producto/${product.id}`} className="product-card__name">
            {product.name}
          </Link>
          {product.subtitle && (
            <p className="product-card__subtitle">{product.subtitle}</p>
          )}
          <span className="product-card__price text-price">{formatPrice(product.price)}</span>
        </div>

        <button id={`add-to-cart-${product.id}`} className="btn btn-primary product-card__btn" onClick={handleAdd}>
          AÑADIR AL CARRITO
        </button>
      </div>
    </article>
  );
}
