import { getHomepage } from '@/lib/sanity/homepage';
import { urlFor } from '@/lib/sanity/image';

export default async function HomePage() {
  const homepage = await getHomepage();

  return (
    <main className="p-10">
      <h1 className="text-5xl font-bold">
        {homepage.heroTitle}
      </h1>

      <p className="mt-4 text-xl">
        {homepage.heroSubtitle}
      </p>

      {homepage.heroImage && (
        <img
          src={urlFor(homepage.heroImage).width(1200).url()}
          alt={homepage.heroTitle ?? 'Hero image'}
          className="mt-8 w-full max-w-4xl rounded-lg object-cover"
        />
      )}
    </main>
  );
}
