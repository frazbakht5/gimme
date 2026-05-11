'use client';

import { useState } from 'react';
import { useCart } from './CartProvider';
import Image from 'next/image';

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { cart, updateQuantity, removeFromCart, isPending } = useCart();

  const lines = cart?.lines.edges ?? [];
  const totalQuantity = cart?.totalQuantity ?? 0;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative rounded-lg p-2 transition hover:bg-neutral-100 dark:hover:bg-neutral-800"
        aria-label="Open cart"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
        </svg>
        {totalQuantity > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white dark:bg-white dark:text-black">
            {totalQuantity}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />
          <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl dark:bg-neutral-900">
            <div className="flex items-center justify-between border-b p-4 dark:border-neutral-700">
              <h2 className="text-lg font-semibold">Cart ({totalQuantity})</h2>
              <button onClick={() => setOpen(false)} className="rounded p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {lines.length === 0 ? (
                <p className="text-center text-neutral-500">Your cart is empty</p>
              ) : (
                <ul className="space-y-4">
                  {lines.map(({ node: line }) => {
                    const variant = line.merchandise;
                    const product = variant.product;
                    return (
                      <li key={line.id} className="flex gap-4">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
                          {product.featuredImage && (
                            <Image
                              src={product.featuredImage.url}
                              alt={product.featuredImage.altText ?? product.title}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <p className="text-sm font-medium">{product.title}</p>
                            {variant.title !== 'Default Title' && (
                              <p className="text-xs text-neutral-500">{variant.title}</p>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  if (line.quantity === 1) removeFromCart(line.id);
                                  else updateQuantity(line.id, line.quantity - 1);
                                }}
                                disabled={isPending}
                                className="flex h-7 w-7 items-center justify-center rounded border text-sm dark:border-neutral-600"
                              >
                                −
                              </button>
                              <span className="text-sm">{line.quantity}</span>
                              <button
                                onClick={() => updateQuantity(line.id, line.quantity + 1)}
                                disabled={isPending}
                                className="flex h-7 w-7 items-center justify-center rounded border text-sm dark:border-neutral-600"
                              >
                                +
                              </button>
                            </div>
                            <p className="text-sm font-medium">
                              {(parseFloat(variant.price.amount) * line.quantity).toLocaleString('en-US', {
                                style: 'currency',
                                currency: variant.price.currencyCode,
                              })}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {lines.length > 0 && cart && (
              <div className="border-t p-4 dark:border-neutral-700">
                <div className="mb-4 flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>
                    {parseFloat(cart.cost.totalAmount.amount).toLocaleString('en-US', {
                      style: 'currency',
                      currency: cart.cost.totalAmount.currencyCode,
                    })}
                  </span>
                </div>
                <a
                  href={cart.checkoutUrl}
                  className="block w-full rounded-lg bg-black py-3 text-center text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
                >
                  Checkout
                </a>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
