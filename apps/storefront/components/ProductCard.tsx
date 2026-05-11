import Link from 'next/link';
import Image from 'next/image';

type ProductCardProps = {
  product: {
    id: string;
    title: string;
    handle: string;
    featuredImage: { url: string; altText?: string | null } | null;
    priceRange: {
      minVariantPrice: { amount: string; currencyCode: string };
    };
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const price = product.priceRange.minVariantPrice;

  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block overflow-hidden rounded-lg border border-neutral-200 bg-white transition hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-neutral-400">
            No image
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
          {product.title}
        </h3>
        <p className="mt-1 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
          {parseFloat(price.amount).toLocaleString('en-US', {
            style: 'currency',
            currency: price.currencyCode,
          })}
        </p>
      </div>
    </Link>
  );
}
