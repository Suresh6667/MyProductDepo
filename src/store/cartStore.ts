import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types/product';

interface CartStore {
  items: CartItem[];
  favorites: number[];
  compareList: number[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: number) => void;
  addToCompare: (productId: number) => void;
  removeFromCompare: (productId: number) => void;
  clearCompare: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      favorites: [],
      compareList: [],

      addToCart: (product) => {
        const existingItem = get().items.find(item => item.id === product.id);
        
        if (existingItem) {
          set(state => ({
            items: state.items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }));
        } else {
          set(state => ({
            items: [...state.items, { ...product, quantity: 1 }]
          }));
        }
      },

      removeFromCart: (productId) => {
        set(state => ({
          items: state.items.filter(item => item.id !== productId)
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }

        set(state => ({
          items: state.items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleFavorite: (productId) => {
        set(state => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter(id => id !== productId)
            : [...state.favorites, productId]
        }));
      },

      addToCompare: (productId) => {
        const currentList = get().compareList;
        if (currentList.length >= 3) {
          return; // Limit to 3 items for comparison
        }
        
        if (!currentList.includes(productId)) {
          set(state => ({
            compareList: [...state.compareList, productId]
          }));
        }
      },

      removeFromCompare: (productId) => {
        set(state => ({
          compareList: state.compareList.filter(id => id !== productId)
        }));
      },

      clearCompare: () => {
        set({ compareList: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      }
    }),
    {
      name: 'ecommerce-store',
      partialize: (state) => ({
        items: state.items,
        favorites: state.favorites,
        compareList: state.compareList
      })
    }
  )
);