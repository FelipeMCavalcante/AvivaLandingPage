'use client';

import { ShoppingBag } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '../_services/products';

export default function ProductGrid({
  products,
  loading,
}: {
  products: Product[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className='grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4'>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} aria-hidden>
            <div className='aspect-[4/5] animate-pulse rounded-3xl bg-papel-2' />
            <div className='mt-4 h-4 w-2/3 animate-pulse rounded bg-papel-2' />
            <div className='mt-2 h-3 w-1/3 animate-pulse rounded bg-papel-2' />
          </div>
        ))}
        <span className='sr-only'>Carregando produtos…</span>
      </div>
    );
  }

  const safeProducts = (products ?? []).filter(Boolean);

  if (safeProducts.length === 0) {
    return (
      <div className='flex flex-col items-center gap-3 rounded-3xl border border-dashed border-tinta/15 py-20 text-center'>
        <ShoppingBag className='h-10 w-10 text-nevoa' />
        <p className='text-tinta-suave'>Nenhum produto disponível no momento.</p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4'>
      {safeProducts.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
