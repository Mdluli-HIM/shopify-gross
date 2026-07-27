"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Product } from "@/features/home/types";

type CartItem = Product & {
  quantity: number;
};

type CartState = {
  items: Record<string, CartItem>;
  addItem: (product: Product) => void;
  increaseItem: (productId: string) => void;
  decreaseItem: (productId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: {},

      addItem: (product) =>
        set((state) => {
          const existingItem = state.items[product.id];

          return {
            items: {
              ...state.items,
              [product.id]: {
                ...product,
                quantity: existingItem ? existingItem.quantity + 1 : 1,
              },
            },
          };
        }),

      increaseItem: (productId) =>
        set((state) => {
          const item = state.items[productId];

          if (!item) {
            return state;
          }

          return {
            items: {
              ...state.items,
              [productId]: {
                ...item,
                quantity: item.quantity + 1,
              },
            },
          };
        }),

      decreaseItem: (productId) =>
        set((state) => {
          const item = state.items[productId];

          if (!item) {
            return state;
          }

          if (item.quantity <= 1) {
            const nextItems = { ...state.items };
            delete nextItems[productId];

            return {
              items: nextItems,
            };
          }

          return {
            items: {
              ...state.items,
              [productId]: {
                ...item,
                quantity: item.quantity - 1,
              },
            },
          };
        }),

      clearCart: () => set({ items: {} }),
    }),
    {
      name: "freshdash-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
