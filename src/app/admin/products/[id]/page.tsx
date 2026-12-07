'use client';

import { RefreshCw } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import ProductForm from '@/app/admin/products/ui/ProductForm';
import { supabase } from '@/lib/supabaseClient';
import { PRODUCT_COLUMNS, normalizeProduct } from '@/lib/shop';
import type { Product, ProductType } from '@/app/_types/shop';

export default function AdminEditProductPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [product, setProduct] = useState<Product | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setErr(null);

    const res = await supabase.from('products').select(PRODUCT_COLUMNS).eq('id', id).single();

    if (res.error) {
      setErr(res.error.message);
      setProduct(null);
    } else {
      setProduct(normalizeProduct(res.data as unknown as Record<string, unknown>));
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const onSubmit = async (payload: {
    name: string;
    description: string;
    price: number;
    type: ProductType;
    images: string[];
    sizes: string[] | null;
    active: boolean;
  }) => {
    if (!id) return;
    setSaving(true);
    setErr(null);

    const { error } = await supabase
      .from('products')
      .update({
        name: payload.name,
        description: payload.description,
        price: payload.price,
        type: payload.type,
        images: payload.images,
        sizes: payload.sizes,
        active: payload.active,
      })
      .eq('id', id);

    if (error) {
      setErr(error.message);
      setSaving(false);
      return;
    }

    setSaving(false);
    router.replace('/admin/products');
  };

  return (
    <>
      <PageHeader
        title={product?.name || 'Editar produto'}
        subtitle='Atualize os dados do produto.'
        back={{ href: '/admin/products', label: 'Produtos' }}
        actions={
          <button type='button' onClick={() => void load()} className='btn btn-vazado'>
            <RefreshCw className='h-4 w-4' /> Recarregar
          </button>
        }
      />
      <div className='px-5 py-8 sm:px-8 lg:px-10'>
        {err && <p className='aviso-erro mb-6'>{err}</p>}
        {loading ? (
          <div className='grid gap-6 xl:grid-cols-[1.5fr_1fr]'>
            <div className='h-96 animate-pulse rounded-2xl bg-white' />
            <div className='h-64 animate-pulse rounded-2xl bg-white' />
          </div>
        ) : !product ? (
          <p className='cartao p-10 text-center text-tinta-suave'>Produto não encontrado.</p>
        ) : (
          <ProductForm key={product.id + product.created_at} initial={product} onSubmit={onSubmit} saving={saving} />
        )}
      </div>
    </>
  );
}
