import { useCartStore } from '../../store/cartStore';
import './CartFab.css';

export default function CartFab() {
  const openCart = useCartStore(s => s.openCart);
  const isOpen = useCartStore(s => s.isOpen);
  // Derive count inline so Zustand re-renders on every items change
  const count = useCartStore(s => s.items.reduce((acc, i) => acc + i.quantity, 0));

  if (count === 0 || isOpen) return null;

  return (
    <button
      id="cart-fab"
      className="cart-fab"
      onClick={openCart}
      aria-label={`Abrir carrito — ${count} ${count === 1 ? 'artículo' : 'artículos'}`}
    >
      {/* Cart icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>

      {/* Badge */}
      <span className="cart-fab__badge" aria-hidden="true">
        {count > 99 ? '99+' : count}
      </span>
    </button>
  );
}
