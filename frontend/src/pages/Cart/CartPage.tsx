import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import './CartPage.css';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

export default function CartPage() {
  const items = useCartStore(s => s.items);
  const removeItem = useCartStore(s => s.removeItem);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const totalPrice = useCartStore(s => s.totalPrice)();
  const buildWhatsAppUrl = useCartStore(s => s.buildWhatsAppUrl);

  const handleConfirm = () => {
    const url = buildWhatsAppUrl();
    if (url) window.open(url, '_blank');
  };

  return (
    <div className="cart-page">
      {/* Header */}
      <div className="cart-page__header">
        <Link to="/coleccion" className="cart-page__back">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          <span className="text-label">VOLVER AL CATÁLOGO</span>
        </Link>
        <div className="cart-page__title-wrap">
          <h1 className="text-headline-lg cart-page__title">REVISAR PEDIDO</h1>
          <hr className="divider cart-page__divider" />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="cart-page__empty">
          <p className="text-headline-md" style={{ textTransform: 'uppercase' }}>Carrito vacío</p>
          <p className="text-body-md" style={{ color: 'var(--color-on-surface-variant)', marginTop: 8 }}>
            No hay productos en tu carrito todavía.
          </p>
          <Link to="/coleccion" className="btn btn-primary" style={{ marginTop: 'var(--space-xl)', alignSelf: 'flex-start' }}>
            VER COLECCIÓN →
          </Link>
        </div>
      ) : (
        <div className="cart-page__body">
          {/* Items */}
          <div className="cart-page__items">
            <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--space-lg)' }}>
              Revisa tu selección. Al confirmar, serás redirigido a WhatsApp para coordinar el pago y la logística con nuestro equipo.
            </p>

            {items.map(item => (
              <div key={`${item.product.id}-${item.variant?.id ?? 'default'}`} className="cart-page-item">
                <div className="cart-page-item__img">
                  {(() => {
                    const img = item.variant?.image?.url || item.product.images?.[0]?.url;
                    return img ? (
                      <img src={img} alt={item.product.name} />
                    ) : (
                      <div style={{ background: 'var(--color-surface-high)', width: '100%', height: '100%' }} />
                    );
                  })()}
                </div>

                <div className="cart-page-item__info">
                  <div className="cart-page-item__header">
                    <div>
                      <p className="cart-page-item__name">{item.product.name}</p>
                      {item.variant && (
                        <p className="text-label" style={{ color: 'var(--color-secondary)', marginTop: 4 }}>
                          COLOR: {item.variant.colorName}
                          {item.product.capacity ? ` / ${item.product.capacity}` : ''}
                        </p>
                      )}
                    </div>
                    <button
                      className="cart-page-item__remove"
                      onClick={() => removeItem(item.product.id, item.variant?.id)}
                    >
                      ✕
                    </button>
                  </div>

                  <div className="cart-page-item__footer">
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item.product.id, item.variant?.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.variant?.id, item.quantity + 1)}>+</button>
                    </div>
                    <span className="text-price">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Panel */}
          <div className="cart-page__summary">
            <div className="cart-summary-panel">
              <h2 className="cart-summary-panel__title">RESUMEN DEL PEDIDO</h2>
              <hr className="divider" />

              <div className="cart-summary-panel__rows">
                <div className="cart-summary-panel__row">
                  <span className="text-label">SUBTOTAL</span>
                  <span className="text-price">{formatPrice(totalPrice)}</span>
                </div>
                <div className="cart-summary-panel__row">
                  <span className="text-label">ENVÍO</span>
                  <span className="text-label" style={{ textTransform: 'none', letterSpacing: 0, fontFamily: 'var(--font-mono)' }}>
                    Calculado vía WhatsApp
                  </span>
                </div>
                <hr className="divider" />
                <div className="cart-summary-panel__row cart-summary-panel__total-row">
                  <span>TOTAL ESTIMADO</span>
                  <span className="text-price-lg">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <p className="cart-summary-panel__note">
                Al confirmar, serás redirigido a WhatsApp para finalizar los detalles de pago,
                método de envío y asegurar la reserva de tu equipo VALIS. Nuestro Concierge
                gestionará el proceso personalmente.
              </p>

              <button
                id="confirm-whatsapp-page"
                className="btn btn-primary btn-full btn-lg cart-summary-panel__cta"
                onClick={handleConfirm}
              >
                <span>CONFIRMAR VÍA WHATSAPP</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                </svg>
              </button>

              <div className="cart-summary-panel__secure">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4"/>
                </svg>
                <span className="text-label">TRANSACCIÓN SEGURA</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
