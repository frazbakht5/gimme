'use server';

import { cookies } from 'next/headers';
import {
  createCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  getCart,
} from '@/lib/shopify/cart';

const CART_COOKIE = 'shopify_cart_id';

async function getCartId() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value;
}

async function setCartId(cartId: string) {
  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE, cartId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 14, // 14 days
    path: '/',
  });
}

export async function addItem(variantId: string) {
  const cartId = await getCartId();

  if (!cartId) {
    const cart = await createCart(variantId);
    await setCartId(cart.id);
    return cart;
  }

  return addToCart(cartId, variantId);
}

export async function updateItem(lineId: string, quantity: number) {
  const cartId = await getCartId();
  if (!cartId) return null;
  return updateCartItem(cartId, lineId, quantity);
}

export async function removeItem(lineId: string) {
  const cartId = await getCartId();
  if (!cartId) return null;
  return removeFromCart(cartId, [lineId]);
}

export async function fetchCart() {
  const cartId = await getCartId();
  if (!cartId) return null;
  return getCart(cartId);
}
