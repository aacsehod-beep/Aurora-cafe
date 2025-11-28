import { create } from "zustand";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category?: string;
}

interface CartStore {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useCartStore = create<CartStore>(
  (set, get): CartStore => ({
    cart: [],

    addToCart: (item: CartItem) => {
      const { cart } = get();
      const existingItem = cart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        set({
          cart: cart.map((cartItem: CartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
              : cartItem
          ),
        });
      } else {
        set({ cart: [...cart, item] });
      }
    },

    removeFromCart: (itemId: number) => {
      set({ cart: get().cart.filter((item: CartItem) => item.id !== itemId) });
    },

    updateQuantity: (itemId: number, quantity: number) => {
      if (quantity <= 0) {
        get().removeFromCart(itemId);
        return;
      }

      set({
        cart: get().cart.map((item: CartItem) =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      });
    },

    clearCart: () => {
      set({ cart: [] });
    },

    getCartTotal: () => {
      return get().cart.reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0);
    },

    getCartCount: () => {
      return get().cart.reduce((count: number, item: CartItem) => count + item.quantity, 0);
    },
  })
);
