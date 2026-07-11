import { create } from 'zustand';
import { Book } from '../services/mockData';
import { api } from '../services/api';

export interface CartItem {
  book: Book;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isCheckingOut: boolean;
  orderId: string | null;
  error: string | null;
  
  // Actions
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: (details: { fullName: string; email: string; address: string }) => Promise<boolean>;
  resetCheckoutState: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isCheckingOut: false,
  orderId: null,
  error: null,

  addToCart: (book: Book) => {
    set((state) => {
      const existingIndex = state.items.findIndex((item) => item.book.id === book.id);
      if (existingIndex !== -1) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1,
        };
        return { items: updatedItems };
      }
      return { items: [...state.items, { book, quantity: 1 }] };
    });
  },

  removeFromCart: (bookId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.book.id !== bookId),
    }));
  },

  updateQuantity: (bookId: string, quantity: number) => {
    set((state) => {
      if (quantity <= 0) {
        return { items: state.items.filter((item) => item.book.id !== bookId) };
      }
      return {
        items: state.items.map((item) =>
          item.book.id === bookId ? { ...item, quantity } : item
        ),
      };
    });
  },

  clearCart: () => {
    set({ items: [] });
  },

  checkout: async (details: { fullName: string; email: string; address: string }) => {
    const { items } = get();
    if (items.length === 0) {
      set({ error: 'Your cart is empty.' });
      return false;
    }

    set({ isCheckingOut: true, error: null, orderId: null });

    try {
      const orderItems = items.map((item) => ({
        id: item.book.id,
        quantity: item.quantity,
      }));

      const response = await api.submitCheckout({
        ...details,
        items: orderItems,
      });

      if (response.success) {
        set({
          orderId: response.orderId,
          items: [], // clear cart on success
          isCheckingOut: false,
        });
        return true;
      }
      
      set({ error: 'Checkout failed. Please try again.', isCheckingOut: false });
      return false;
    } catch (err: any) {
      set({
        error: err.message || 'An error occurred during checkout.',
        isCheckingOut: false,
      });
      return false;
    }
  },

  resetCheckoutState: () => {
    set({ error: null, orderId: null, isCheckingOut: false });
  },
}));

// Selectors for calculating totals
export const selectCartTotalItems = (state: CartState) =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotalPrice = (state: CartState) =>
  state.items.reduce((total, item) => total + item.book.price * item.quantity, 0);
