import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * ByLian Gadget - Global Singularity Store
 * Focus: Zero-latency State Management
 */
export const useStore = create(
  persist(
    (set) => ({
      user: null,
      cart: [],
      theme: 'dark',
      
      setUser: (user) => set({ user }),
      
      addToCart: (product) => set((state) => ({ 
        cart: [...state.cart, product] 
      })),
      
      clearCart: () => set({ cart: [] }),
      
      setTheme: (theme) => set({ theme })
    }),
    {
      name: 'bylian-storage', // Persistent identification
    }
  )
);
