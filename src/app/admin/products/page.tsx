'use client';

import SafeImg from '@/components/ui/SafeImg';
import { Pencil, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { supabase } from '@/lib/supabaseClient';
import { PLACEHOLDER_IMG, PRODUCT_COLUMNS, PRODUCT_TYPE_LABEL, formatBRL, normalizeProduct } from '@/lib/shop';
import { cn } from '@/lib/utils';
import type { Product } from '@/app/_types/shop';

export default function AdminProductsPage() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    const res = await supabase
      .from('products')
      .select(PRODUCT_COLUMNS)
      .order('created_at', { ascending: false });
    if (res.error) {
      setErr(res.error.message);
      setProducts([]);
    } else {
      setProducts(((res.data ?? []) as Record<string, unknown>[]).map(normalizeProduct));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const toggleActive = async (id: string, active: boolean) => {
    setBusy(id);
    const { error } = await supabase.from('products').update({ active }).eq('id', id);
    if (error) alert(error.message);
    await load();
    setBusy(null);
  };

  return (
    <>
      <PageHeader
        title='Produtos'
        subtitle='Crie e gerencie os produtos da loja.'
        actions={
          <Link href='/admin/products/new' className='btn btn-aviva'>
            <Plus className='h-4 w-4' /> Novo produto
          </Link>
        }
      />

      <div className='px-5 py-8 sm:px-8 lg:px-10'>
        {err && <p className='aviso-erro mb-6'>{err}</p>}

        <div className='cartao overflow-hidden'>
          {loading ? (
            <div className='space-y-3 p-5'>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className='h-16 animate-pulse rounded-xl bg-papel' />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className='flex flex-col items-center gap-4 px-5 py-14 text-center'>
              <p className='text-sm text-tinta-suave'>Nenhum produto.</p>
              <Link href='/admin/products/new' className='btn btn-aviva'>
                <Plus className='h-4 w-4' /> Cadastrar o primeiro
              </Link>
            </div>
          ) : (
            <ul className='divide-y divide-tinta/10'>
              {products.map((p) => (
                <li
                  key={p.id}
                  className={cn('flex flex-wrap items-center gap-4 px-5 py-4', !p.active && 'bg-papel/40')}
                >
                  <SafeImg
                    src={p.images[0] || PLACEHOLDER_IMG}
                    alt=''
                    className={cn('h-14 w-14 shrink-0 rounded-xl bg-papel object-cover', !p.active && 'opacity-50 grayscale')}
                  />
                  <div className='min-w-0 flex-1'>
                    <p className='truncate font-semibold'>{p.name}</p>
                    <p className='mt-0.5 text-sm text-tinta-suave'>
                      {PRODUCT_TYPE_LABEL[p.type] ?? p.type} · {formatBRL(p.price)}
                      {p.sizes?.length ? ` · ${p.sizes.join(', ')}` : ''}
                    </p>
                  </div>

                  <div className='flex items-center gap-3'>
                    <button
                      type='button'
                      role='switch'
                      aria-checked={p.active}
                      disabled={busy === p.id}
                      onClick={() => toggleActive(p.id, !p.active)}
                      className='inline-flex items-center gap-2 text-sm font-medium disabled:opacity-50'
                      title={p.active ? 'Desativar' : 'Ativar'}
                    >
                      <span
                        className={cn(
                          'relative h-6 w-11 rounded-full transition',
                          p.active ? 'bg-emerald-500' : 'bg-tinta/20'
                        )}
                      >
                        <span
                          className={cn(
                            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
                            p.active ? 'left-[22px]' : 'left-0.5'
                          )}
                        />
                      </span>
                      <span className={cn('w-14 text-left', p.active ? 'text-emerald-700' : 'text-tinta-suave')}>
                        {p.active ? 'Ativo' : 'Inativo'}
                      </span>
                    </button>
                    <Link href={`/admin/products/${p.id}`} className='btn btn-vazado btn-sm'>
                      <Pencil className='h-3.5 w-3.5' /> Editar
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
