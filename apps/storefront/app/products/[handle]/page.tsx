import { getProductByHandle } from '@/lib/shopify/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ProductVariantSelector } from '@/components/ProductVariantSelector';

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return { title: 'Product Not Found' };
  return { title: `${product.title} | Gimme` };
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) notFound();

  const variants = product.variants.edges;
  const images = product.images.edges;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Images */}
        <div className="space-y-4">
          {images.map((edge: any, i: number) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-800">
              <Image
                src={edge.node.url}
                alt={edge.node.altText ?? product.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>

          {product.description && (
            <p className="text-neutral-600 dark:text-neutral-400">{product.description}</p>
          )}

          <ProductVariantSelector variants={variants.map((edge: any) => edge.node)} />
        </div>
      </div>
    </div>
  );
}
