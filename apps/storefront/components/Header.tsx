import Link from 'next/link';
import { CartDrawer } from './CartDrawer';
import { SearchForm } from './SearchForm';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur dark:border-neutral-700 dark:bg-neutral-900/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Gimme
        </Link>

        <div className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/products" className="transition hover:text-neutral-500">
            Products
          </Link>
          <Link href="/collections" className="transition hover:text-neutral-500">
            Collections
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <SearchForm />
          <CartDrawer />
        </div>
      </nav>
    </header>
  );
}
