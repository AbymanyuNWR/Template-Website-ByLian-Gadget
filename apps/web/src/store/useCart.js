import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';

/**
 * ByLian Gadget - Smart Cart Engine
 * Senior Architecture: Stock-aware Persistent Store
 */
export const useCart = create()(
  persist(
    (set, get) => ({
      items: [],
      
      // ALGORITHM: Add to Cart with Duplicate Validation
      addItem: (product, branchId) => {
        const { items } = get();
        const existingItem = items.find(i => i.id === product.id && i.branchId === branchId);

        if (existingItem) {
          // If already exists, just increment quantity (capped at 5 for security)
          if (existingItem.quantity >= 5) {
            toast.error('Limit maksimal 5 unit per transaksi untuk produk ini.');
            return;
          }
          set({
            items: items.map(i => 
              (i.id === product.id && i.branchId === branchId) 
                ? { ...i, quantity: i.quantity + 1 } 
                : i
            )
          });
        } else {
          set({ items: [...items, { ...product, quantity: 1, branchId }] });
          toast.success(`${product.name} berhasil ditambahkan!`);
        }
      },

      removeItem: (productId, branchId) => {
        set({
          items: get().items.filter(i => !(i.id === productId && i.branchId === branchId))
        });
      },

      updateQuantity: (productId, branchId, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map(i => 
            (i.id === productId && i.branchId === branchId) ? { ...i, quantity } : i
          )
        });
      },

      // MATH LOGIC: Indonesian IDR Summation
      getTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      clearCart: () => set({ items: [] })
    }),
    {
      name: 'bylian-cart-storage',
    }
  )
);
