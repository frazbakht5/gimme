'use client';

import { useCart } from './CartProvider';

export function AddToCart({ variantId, availableForSale }: { variantId: string; availableForSale: boolean }) {
  const { addToCart, isPending } = useCart();

  if (!availableForSale) {
    return (
      <button
        disabled
        className="w-full rounded-lg bg-neutral-300 px-6 py-3 text-sm font-medium text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400"
      >
        Sold Out
      </button>
    );
  }

  return (
    <button
      onClick={() => addToCart(variantId)}
      disabled={isPending}
      className="w-full rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
    >
      {isPending ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}
