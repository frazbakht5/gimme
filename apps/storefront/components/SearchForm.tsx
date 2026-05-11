'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function SearchForm() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
      setQuery('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="w-36 rounded-lg border bg-neutral-50 px-3 py-2 text-sm outline-none transition focus:w-52 focus:border-neutral-400 dark:border-neutral-600 dark:bg-neutral-800 dark:focus:border-neutral-400"
      />
    </form>
  );
}
