import { getCollections } from '@/lib/shopify/collections';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Collections | Gimme' };

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">Collections</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((edge: any) => {
          const collection = edge.node;
          return (
            <Link
              key={collection.id}
              href={`/collections/${collection.handle}`}
              className="group overflow-hidden rounded-lg border transition hover:shadow-lg dark:border-neutral-700"
            >
              <div className="relative aspect-video bg-neutral-100 dark:bg-neutral-800">
                {collection.image ? (
                  <Image
                    src={collection.image.url}
                    alt={collection.image.altText ?? collection.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-neutral-400">
                    No image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h2 className="text-lg font-semibold">{collection.title}</h2>
                {collection.description && (
                  <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
                    {collection.description}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
