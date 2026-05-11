import { getProducts } from '@/lib/shopify/products';
import { ProductCard } from '@/components/ProductCard';

export const metadata = { title: 'All Products | Gimme' };

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold">All Products</h1>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.map((edge: any) => (
          <ProductCard key={edge.node.id} product={edge.node} />
        ))}
      </div>
    </div>
  );
}
