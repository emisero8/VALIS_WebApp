import { useCartStore } from '../../store/cartStore';
import './CartDrawer.css';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

export default function CartDrawer() {
  const isOpen = useCartStore(s => s.isOpen);
  const closeCart = useCartStore(s => s.closeCart);
  const items = useCartStore(s => s.items);
  const removeItem = useCartStore(s => s.removeItem);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const totalPrice = useCartStore(s => s.totalPrice)();
  const buildWhatsAppUrl = useCartStore(s => s.buildWhatsAppUrl);

  if (!isOpen) return null;

  const handleConfirm = () => {
    const url = buildWhatsAppUrl();
    if (url) window.open(url, '_blank');
  };

  return (
    <>
      <div className="cart-overlay" onClick={closeCart} />
      <aside className="cart-drawer">
        {/* Header */}
        <div className="cart-drawer__header">
          <div>
            <span className="text-label" style={{ color: 'var(--color-secondary)' }}>CARRITO</span>
            <h2 className="cart-drawer__title">
              {items.length === 0 ? 'Vacío' : `${items.length} ítem${items.length !== 1 ? 's' : ''}`}
            </h2>
          </div>
          <button id="close-cart" className="cart-drawer__close" onClick={closeCart}>✕</button>
        </div>

        {/* Items */}
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <p className="text-label">Tu carrito está vacío</p>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={`${item.product.id}-${item.variant?.id ?? 'default'}`}
                className="cart-item"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                {/* Image */}
                <div className="cart-item__img">
                  {(() => {
                    const img = item.variant?.image?.url || item.product.images?.[0]?.url;
                    return img ? (
                      <img src={img} alt={item.product.name} />
                    ) : (
                      <div className="cart-item__img-placeholder" />
                    );
                  })()}
                </div>

                {/* Info */}
                <div className="cart-item__info">
                  <div className="cart-item__header">
                    <div>
                      <p className="cart-item__name">{item.product.name}</p>
                      {item.variant && (
                        <p className="text-label cart-item__variant">
                          COLOR: {item.variant.colorName}
                        </p>
                      )}
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeItem(item.product.id, item.variant?.id)}
                      aria-label="Eliminar"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="cart-item__footer">
                    {/* Qty */}
                    <div className="qty-control">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant?.id, item.quantity - 1)}
                        aria-label="Reducir cantidad"
                      >−</button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant?.id, item.quantity + 1)}
                        aria-label="Aumentar cantidad"
                      >+</button>
                    </div>
                    <span className="text-price">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="cart-drawer__summary">
            <div className="cart-summary">
              <div className="cart-summary__row">
                <span className="text-label">SUBTOTAL</span>
                <span className="text-price">{formatPrice(totalPrice)}</span>
              </div>
              <div className="cart-summary__row">
                <span className="text-label">ENVÍO</span>
                <span className="text-label" style={{ textTransform: 'none', letterSpacing: 0 }}>
                  Calculado vía WhatsApp
                </span>
              </div>
              <div className="cart-summary__divider" />
              <div className="cart-summary__row cart-summary__total">
                <span>TOTAL ESTIMADO</span>
                <span className="text-price-lg">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <p className="cart-drawer__note">
              Al confirmar, serás redirigido a WhatsApp para finalizar los detalles de pago, método de envío y asegurar la reserva de tu equipo VALIS.
            </p>

            <button
              id="confirm-whatsapp"
              className="btn btn-primary btn-full cart-drawer__whatsapp"
              onClick={handleConfirm}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
              </svg>
              CONFIRMAR VÍA WHATSAPP →
            </button>

            <button
              id="keep-shopping"
              className="btn cart-drawer__keep-shopping btn-full"
              onClick={closeCart}
            >
              SEGUIR COMPRANDO
            </button>

            <div className="cart-drawer__secure">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <span className="text-label">TRANSACCIÓN SEGURA</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
