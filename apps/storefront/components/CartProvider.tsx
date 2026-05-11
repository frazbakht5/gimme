'use client';

import { createContext, useContext, useState, useOptimistic, useTransition } from 'react';

type CartLine = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: { amount: string; currencyCode: string };
    product: {
      title: string;
      handle: string;
      featuredImage: { url: string; altText: string | null } | null;
    };
  };
};

type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    totalAmount: { amount: string; currencyCode: string };
  };
  lines: { edges: { node: CartLine }[] };
} | null;

type CartContextType = {
  cart: Cart;
  isPending: boolean;
  addToCart: (variantId: string) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeFromCart: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export function CartProvider({
  children,
  initialCart,
}: {
  children: React.ReactNode;
  initialCart: Cart;
}) {
  const [cart, setCart] = useState<Cart>(initialCart);
  const [isPending, startTransition] = useTransition();

  async function handleAddToCart(variantId: string) {
    startTransition(async () => {
      const { addItem } = await import('@/lib/shopify/actions');
      const updatedCart = await addItem(variantId);
      if (updatedCart) setCart(updatedCart);
    });
  }

  async function handleUpdateQuantity(lineId: string, quantity: number) {
    startTransition(async () => {
      const { updateItem } = await import('@/lib/shopify/actions');
      const updatedCart = await updateItem(lineId, quantity);
      if (updatedCart) setCart(updatedCart);
    });
  }

  async function handleRemoveFromCart(lineId: string) {
    startTransition(async () => {
      const { removeItem } = await import('@/lib/shopify/actions');
      const updatedCart = await removeItem(lineId);
      if (updatedCart) setCart(updatedCart);
    });
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isPending,
        addToCart: handleAddToCart,
        updateQuantity: handleUpdateQuantity,
        removeFromCart: handleRemoveFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
