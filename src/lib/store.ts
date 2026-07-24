"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  color: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: string, color: string) => void;
  updateQuantity: (id: string, color: string, quantity: number) => void;
  clearCart: () => void;
  setOpen: (open: boolean) => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.id === item.id && i.color === item.color
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id && i.color === item.color
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity }] };
        }),
      removeItem: (id, color) =>
        set((state) => ({
          items: state.items.filter((i) => !(i.id === id && i.color === color)),
        })),
      updateQuantity: (id, color, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => !(i.id === id && i.color === color))
              : state.items.map((i) =>
                  i.id === id && i.color === color ? { ...i, quantity } : i
                ),
        })),
      clearCart: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "vipchic-cart" }
  )
);

interface FavoritesState {
  ids: string[];
  isOpen: boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  isFavorite: (id: string) => boolean;
  setOpen: (open: boolean) => void;
  count: () => number;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      isOpen: false,
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((i) => i !== id)
            : [...state.ids, id],
        })),
      remove: (id) =>
        set((state) => ({ ids: state.ids.filter((i) => i !== id) })),
      isFavorite: (id) => get().ids.includes(id),
      setOpen: (open) => set({ isOpen: open }),
      count: () => get().ids.length,
    }),
    { name: "vipchic-favorites" }
  )
);

interface UIState {
  searchOpen: boolean;
  orderProduct: ProductForOrder | null;
  viewProduct: ViewProduct | null;
  setSearchOpen: (open: boolean) => void;
  setOrderProduct: (p: ProductForOrder | null) => void;
  setViewProduct: (p: ViewProduct | null) => void;
}

export interface ProductForOrder {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface ViewProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  oldPrice?: number | null;
  images: string[];
  colors: { name: string; code: string; image?: string }[];
  sizes: string[];
  category: string;
  badge?: string | null;
  inStock: boolean;
  stockQty: number;
  rating: number;
  reviewCount: number;
}

export const useUI = create<UIState>((set) => ({
  searchOpen: false,
  orderProduct: null,
  viewProduct: null,
  setSearchOpen: (open) => set({ searchOpen: open }),
  setOrderProduct: (p) => set({ orderProduct: p }),
  setViewProduct: (p) => set({ viewProduct: p }),
}));
