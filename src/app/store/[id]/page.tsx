'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductView from '../_components/ProductView';
import { getProductById, Product } from '../_services/products';

export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setProduct(await getProductById(params.id));
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [params.id]);

  return (
    <div className='bg-white'>
      <div className='container-aviva pt-6'>
        <Link
          href='/store'
          className='inline-flex items-center gap-1.5 text-sm text-tinta-suave transition hover:text-tinta'
        >
          <ArrowLeft className='h-4 w-4' /> Todos os produtos
        </Link>
      </div>

      {loading ? (
        <div className='container-aviva grid gap-8 py-10 lg:grid-cols-2'>
          <div className='aspect-square animate-pulse rounded-3xl bg-papel-2' />
          <div className='space-y-4'>
            <div className='h-10 w-3/4 animate-pulse rounded bg-papel-2' />
            <div className='h-6 w-1/4 animate-pulse rounded bg-papel-2' />
          </div>
        </div>
      ) : !product ? (
        <div className='container-aviva py-24 text-center'>
          <p className='font-display text-2xl'>Produto não encontrado.</p>
          <Link href='/store' className='btn btn-tinta mt-6'>
            Voltar para a loja
          </Link>
        </div>
      ) : (
        <ProductView product={product} mode='page' />
      )}
    </div>
  );
}
