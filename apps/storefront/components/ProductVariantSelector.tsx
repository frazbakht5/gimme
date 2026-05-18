'use client';

import { useMemo, useState } from 'react';
import { AddToCart } from './AddToCart';

type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: { amount: string; currencyCode: string };
};

export function ProductVariantSelector({ variants }: { variants: Variant[] }) {
  const initialVariant = useMemo(
    () => variants.find((variant) => variant.availableForSale) ?? variants[0],
    [variants],
  );

  const [selectedVariantId, setSelectedVariantId] = useState(initialVariant?.id ?? '');

  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) ?? initialVariant;

  if (!selectedVariant) return null;

  return (
    <div className="space-y-4">
      {variants.length > 1 && (
        <div>
          <h3 className="mb-2 text-sm font-medium">Choose Variant</h3>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => {
              const isSelected = selectedVariant.id === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    isSelected
                      ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-neutral-300 hover:border-neutral-500 dark:border-neutral-600 dark:hover:border-neutral-400'
                  } ${!variant.availableForSale ? 'opacity-50' : ''}`}
                >
                  {variant.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedVariant.selectedOptions?.length > 0 && (
        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          {selectedVariant.selectedOptions.map((option) => (
            <p key={`${selectedVariant.id}-${option.name}`}>
              {option.name}: {option.value}
            </p>
          ))}
        </div>
      )}

      <p className="text-2xl font-semibold">
        {parseFloat(selectedVariant.price.amount).toLocaleString('en-US', {
          style: 'currency',
          currency: selectedVariant.price.currencyCode,
        })}
      </p>

      <AddToCart
        variantId={selectedVariant.id}
        availableForSale={selectedVariant.availableForSale}
      />
    </div>
  );
}
