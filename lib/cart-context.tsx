"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import type { CartItem } from "./types";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  isCheckoutOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (perfumeId: string, ml: number) => void;
  updateQuantity: (perfumeId: string, ml: number, qty: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  discount: number;
  discountPercent: number;
  total: number;
}

export const COMBO_THRESHOLD = 3;
export const COMBO_DISCOUNT = 0.1;

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "arocant-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const openCheckout = useCallback(() => {
    setIsOpen(false);
    setIsCheckoutOpen(true);
  }, []);
  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  const addItem = useCallback((item: CartItem) => {
    setItems((current) => {
      const existing = current.find(
        (i) => i.perfumeId === item.perfumeId && i.ml === item.ml,
      );
      if (existing) {
        return current.map((i) =>
          i.perfumeId === item.perfumeId && i.ml === item.ml
            ? { ...i, quantity: i.quantity + item.quantity }
            : i,
        );
      }
      return [...current, item];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((perfumeId: string, ml: number) => {
    setItems((current) =>
      current.filter((i) => !(i.perfumeId === perfumeId && i.ml === ml)),
    );
  }, []);

  const updateQuantity = useCallback(
    (perfumeId: string, ml: number, qty: number) => {
      if (qty <= 0) {
        removeItem(perfumeId, ml);
        return;
      }
      setItems((current) =>
        current.map((i) =>
          i.perfumeId === perfumeId && i.ml === ml
            ? { ...i, quantity: qty }
            : i,
        ),
      );
    },
    [removeItem],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const qualifiesForCombo = itemCount >= COMBO_THRESHOLD;
  const discountPercent = qualifiesForCombo ? COMBO_DISCOUNT : 0;
  const discount = Math.round(subtotal * discountPercent);
  const total = subtotal - discount;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        isCheckoutOpen,
        openCart,
        closeCart,
        openCheckout,
        closeCheckout,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        discount,
        discountPercent,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
