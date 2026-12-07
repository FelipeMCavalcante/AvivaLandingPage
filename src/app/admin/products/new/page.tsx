'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import ProductForm from '@/app/admin/products/ui/ProductForm';
import { supabase } from '@/lib/supabaseClient';
import type { ProductType } from '@/app/_types/shop';

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (payload: {
    name: string;
    description: string;
    price: number;
    type: ProductType;
    images: string[];
    sizes: string[] | null;
    active: boolean;
  }) => {
    setSaving(true);
    setErr(null);

    const { error } = await supabase.from('products').insert({
      name: payload.name,
      description: payload.description,
      price: payload.price,
      type: payload.type,
      images: payload.images,
      sizes: payload.sizes,
      active: payload.active,
    });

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
        title='Novo produto'
        subtitle='Cadastre um item para a Loja Aviva.'
        back={{ href: '/admin/products', label: 'Produtos' }}
      />
      <div className='px-5 py-8 sm:px-8 lg:px-10'>
        {err && <p className='aviso-erro mb-6'>{err}</p>}
        <ProductForm onSubmit={onSubmit} saving={saving} />
      </div>
    </>
  );
}
