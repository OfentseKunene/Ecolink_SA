import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cartItems: [],
  total: 0,
  setCart: (items: any, total: any) => set({ cartItems: items, total }),
}));