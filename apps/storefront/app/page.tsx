import { getHomepage } from '@/lib/sanity/homepage';
import { urlFor } from '@/lib/sanity/image';
import { getProducts } from '@/lib/shopify/products';
import { ProductCard } from '@/components/ProductCard';
import Link from 'next/link';

export default async function HomePage() {
  const [homepage, products] = await Promise.all([
    getHomepage(),
    getProducts(),
  ]);

  return (
    <main>
      {/* Sanity Hero */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-neutral-900 text-white">
        {homepage?.heroImage && (
          <img
            src={urlFor(homepage.heroImage).width(1920).quality(80).url()}
            alt={homepage.heroTitle ?? 'Hero'}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="relative z-10 px-6 text-center">
          <h1 className="text-5xl font-bold md:text-6xl">
            {homepage?.heroTitle ?? 'Welcome to Gimme'}
          </h1>
          {homepage?.heroSubtitle && (
            <p className="mt-4 text-xl text-neutral-300">
              {homepage.heroSubtitle}
            </p>
          )}
          <Link
            href="/products"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
          >
            Shop All Products
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-sm font-medium underline transition hover:text-neutral-500">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((edge: any) => (
            <ProductCard key={edge.node.id} product={edge.node} />
          ))}
        </div>
      </section>
    </main>
  );
}
