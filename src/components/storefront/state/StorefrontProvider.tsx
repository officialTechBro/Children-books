"use client";

import { createContext, useContext, useMemo, useState } from "react";

import type { ReactNode } from "react";

interface StorefrontContextValue {
  cartFlowVersion: number;
  cartItems: Readonly<Record<number, number>>;
  cartCount: number;
  favoriteIds: ReadonlySet<number>;
  addToCart(productId: number, quantity?: number): void;
  clearCart(): void;
  openCart(): void;
  removeFromCart(productId: number): void;
  toggleFavorite(productId: number): void;
  updateCartQuantity(productId: number, quantity: number): void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<Readonly<Record<number, number>>>({});
  const [cartFlowVersion, setCartFlowVersion] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState<ReadonlySet<number>>(() => new Set());

  const value = useMemo<StorefrontContextValue>(
    () => ({
      cartFlowVersion,
      cartItems,
      cartCount: Object.values(cartItems).reduce((total, quantity) => total + quantity, 0),
      favoriteIds,
      addToCart(productId, quantity = 1) {
        setCartItems((current) => ({
          ...current,
          [productId]: (current[productId] ?? 0) + quantity,
        }));
      },
      clearCart() {
        setCartItems({});
      },
      openCart() {
        setCartFlowVersion((current) => current + 1);
      },
      removeFromCart(productId) {
        setCartItems((current) => {
          const next = { ...current };
          delete next[productId];
          return next;
        });
      },
      toggleFavorite(productId) {
        setFavoriteIds((current) => {
          const next = new Set(current);
          if (next.has(productId)) next.delete(productId);
          else next.add(productId);
          return next;
        });
      },
      updateCartQuantity(productId, quantity) {
        if (quantity < 1) return;
        setCartItems((current) => ({ ...current, [productId]: Math.min(quantity, 10) }));
      },
    }),
    [cartFlowVersion, cartItems, favoriteIds],
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontContextValue {
  const context = useContext(StorefrontContext);
  if (!context) throw new Error("useStorefront must be used within StorefrontProvider");
  return context;
}
