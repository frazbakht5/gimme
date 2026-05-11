import { searchProducts } from '@/lib/shopify/products';
import { ProductCard } from '@/components/ProductCard';

type Props = { searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { q } = await searchParams;
  return { title: q ? `Search: ${q} | Gimme` : 'Search | Gimme' };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;

  const results = q ? await searchProducts(q) : [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">
        {q ? `Results for "${q}"` : 'Search'}
      </h1>

      {!q && (
        <p className="text-neutral-500">Enter a search term in the search bar above.</p>
      )}

      {q && results.length === 0 && (
        <p className="text-neutral-500">No products found for &ldquo;{q}&rdquo;.</p>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {results.map((edge: any) => (
            <ProductCard key={edge.node.id} product={edge.node} />
          ))}
        </div>
      )}
    </div>
  );
}
