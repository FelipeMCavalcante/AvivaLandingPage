'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CloseButton, Modal } from '@/components/ui/Overlay';
import ProductView from '../../_components/ProductView';
import { getProductById, Product } from '../../_services/products';

export default function ProductModalRoute() {
  const router = useRouter();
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

  const close = () => router.back();

  return (
    <Modal onClose={close} className='max-w-5xl'>
      <CloseButton onClick={close} className='absolute right-3 top-3 z-10 bg-white/80 backdrop-blur' />
      {loading ? (
        <div className='grid gap-8 p-5 sm:p-8 lg:grid-cols-2'>
          <div className='aspect-square animate-pulse rounded-3xl bg-papel-2' />
          <div className='space-y-4'>
            <div className='h-10 w-3/4 animate-pulse rounded bg-papel-2' />
            <div className='h-6 w-1/4 animate-pulse rounded bg-papel-2' />
          </div>
        </div>
      ) : !product ? (
        <p className='p-10 text-center font-semibold text-red-600'>Produto não encontrado.</p>
      ) : (
        <ProductView product={product} mode='modal' onClose={close} />
      )}
    </Modal>
  );
}
