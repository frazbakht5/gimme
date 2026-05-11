import { getCollectionByHandle } from '@/lib/shopify/collections';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/ProductCard';

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props) {
  const { handle } = await params;
  const collection = await getCollectionByHandle(handle);
  if (!collection) return { title: 'Collection Not Found' };
  return { title: `${collection.title} | Gimme` };
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params;
  const collection = await getCollectionByHandle(handle);

  if (!collection) notFound();

  const products = collection.products.edges;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold">{collection.title}</h1>
      {collection.description && (
        <p className="mb-8 text-neutral-600 dark:text-neutral-400">
          {collection.description}
        </p>
      )}

      {products.length === 0 ? (
        <p className="text-neutral-500">No products in this collection yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {products.map((edge: any) => (
            <ProductCard key={edge.node.id} product={edge.node} />
          ))}
        </div>
      )}
    </div>
  );
}
