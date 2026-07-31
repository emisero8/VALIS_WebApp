import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem, Product, ProductVariant } from '../types';

const WHATSAPP_NUMBER = '543425592327'; // Argentina +54 prefixed, no +


interface CartStore {
  items: CartItem[];
  isOpen: boolean;

  // Actions
  addItem: (product: Product, variant: ProductVariant | null, quantity?: number) => void;
  removeItem: (productId: number, variantId?: number | null) => void;
  updateQuantity: (productId: number, variantId: number | null | undefined, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;

  // Computed
  totalItems: () => number;
  totalPrice: () => number;

  // WhatsApp
  buildWhatsAppUrl: () => string;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(price);

const itemKey = (productId: number, variantId?: number | null) =>
  `${productId}-${variantId ?? 'default'}`;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, variant, quantity = 1) => {
        const key = itemKey(product.id, variant?.id);
        set(state => {
          const existing = state.items.find(
            i => itemKey(i.product.id, i.variant?.id) === key
          );
          if (existing) {
            return {
              items: state.items.map(i =>
                itemKey(i.product.id, i.variant?.id) === key
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { product, variant, quantity }],
          };
        });
      },

      removeItem: (productId, variantId) => {
        const key = itemKey(productId, variantId);
        set(state => ({
          items: state.items.filter(
            i => itemKey(i.product.id, i.variant?.id) !== key
          ),
        }));
      },

      updateQuantity: (productId, variantId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId, variantId);
          return;
        }
        const key = itemKey(productId, variantId);
        set(state => ({
          items: state.items.map(i =>
            itemKey(i.product.id, i.variant?.id) === key
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),

      buildWhatsAppUrl: () => {
        const { items } = get();
        if (items.length === 0) return '';

        const lines = items
          .map(i => {
            const variantInfo = i.variant ? ` (${i.variant.colorName})` : '';
            return `• ${i.product.name}${variantInfo} x${i.quantity} — ${formatPrice(i.product.price * i.quantity)}`;
          })
          .join('\n');

        const total = formatPrice(get().totalPrice());
        const date = new Date().toLocaleDateString('es-AR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });

        const message = `🧳 *PEDIDO VALIS — ${date}*

Hola! Me gustaría realizar el siguiente pedido:

${lines}

━━━━━━━━━━━━━━━━━━
*SUBTOTAL: ${total}*
*Envío: A coordinar*
━━━━━━━━━━━━━━━━━━

Por favor, confirmar disponibilidad, método de pago y coordinar el envío. ¡Muchas gracias!`;

        const encoded = encodeURIComponent(message);
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
      },
    }),
    {
      name: 'valis-cart',
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({ items: state.items }),
    }
  )
);
