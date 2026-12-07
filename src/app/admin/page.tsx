'use client';

import SafeImg from '@/components/ui/SafeImg';
import { ArrowRight, Plus, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import StatusBadge from '@/components/ui/StatusBadge';
import { supabase } from '@/lib/supabaseClient';
import {
  ORDER_COLUMNS,
  PLACEHOLDER_IMG,
  PRODUCT_COLUMNS,
  PRODUCT_TYPE_LABEL,
  errorMessage,
  formatBRL,
  formatDateTime,
  normalizeOrder,
  normalizeProduct,
} from '@/lib/shop';
import { cn } from '@/lib/utils';
import type { Order, Product } from '@/app/_types/shop';

type Row = Record<string, unknown>;

export default function AdminHomePage() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [statuses, setStatuses] = useState<string[]>([]);
  const [activeCount, setActiveCount] = useState(0);

  const stats = useMemo(
    () => ({
      totalOrders: statuses.length,
      awaiting: statuses.filter((s) => s === 'aguardando comprovante').length,
      preparing: statuses.filter((s) => s === 'em separação').length,
      delivered: statuses.filter((s) => s === 'entregue').length,
      activeProducts: activeCount,
    }),
    [statuses, activeCount]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const [ordersRes, prodRes, statusRes, activeRes] = await Promise.all([
        supabase.from('orders').select(ORDER_COLUMNS).order('created_at', { ascending: false }).limit(8),
        supabase.from('products').select(PRODUCT_COLUMNS).order('created_at', { ascending: false }).limit(8),
        supabase.from('orders').select('status'),
        supabase.from('products').select('id', { count: 'exact', head: true }).eq('active', true),
      ]);
      if (ordersRes.error) throw ordersRes.error;
      if (prodRes.error) throw prodRes.error;
      if (statusRes.error) throw statusRes.error;
      setStatuses(((statusRes.data ?? []) as Row[]).map((r) => String(r.status ?? '')));
      setActiveCount(activeRes.count ?? 0);
      setOrders(((ordersRes.data ?? []) as Row[]).map(normalizeOrder));
      setProducts(((prodRes.data ?? []) as Row[]).map(normalizeProduct));
    } catch (e: unknown) {
      setErr(errorMessage(e, 'Erro ao carregar dados do admin.'));
      setOrders([]);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <>
      <PageHeader
        title='Visão geral'
        subtitle='Gerencie produtos e acompanhe pedidos da Loja Aviva.'
        actions={
          <>
            <button type='button' onClick={() => void load()} className='btn btn-vazado'>
              <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} />
              Recarregar
            </button>
            <Link href='/admin/products/new' className='btn btn-aviva'>
              <Plus className='h-4 w-4' /> Novo produto
            </Link>
          </>
        }
      />

      <div className='space-y-8 px-5 py-8 sm:px-8 lg:px-10'>
        {err && <p className='aviso-erro'>{err}</p>}

        <div className='grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5'>
          <Stat title='Pedidos' value={stats.totalOrders} loading={loading} destaque />
          <Stat title='Aguardando comprovante' value={stats.awaiting} loading={loading} />
          <Stat title='Em separação' value={stats.preparing} loading={loading} />
          <Stat title='Entregues' value={stats.delivered} loading={loading} />
          <Stat title='Produtos ativos' value={stats.activeProducts} loading={loading} />
        </div>

        <div className='grid gap-6 xl:grid-cols-[1.3fr_1fr]'>
          <Panel title='Últimos pedidos' href='/admin/orders'>
            {loading ? (
              <Skeleton />
            ) : orders.length === 0 ? (
              <Empty>Nenhum pedido ainda.</Empty>
            ) : (
              <ul className='divide-y divide-tinta/10'>
                {orders.map((o) => (
                  <li key={o.id}>
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className='flex items-center gap-4 px-5 py-4 transition hover:bg-papel/60'
                    >
                      <div className='min-w-0 flex-1'>
                        <p className='truncate font-semibold'>{o.customer_name}</p>
                        <p className='mt-0.5 truncate text-xs text-tinta-suave'>
                          {formatDateTime(o.created_at)} ·{' '}
                          {o.items.map((i) => i.name).filter(Boolean).join(', ') || '—'}
                        </p>
                      </div>
                      <StatusBadge status={o.status} className='hidden sm:inline-flex' />
                      <span className='w-24 text-right font-semibold'>{formatBRL(o.total)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title='Produtos recentes' href='/admin/products'>
            {loading ? (
              <Skeleton />
            ) : products.length === 0 ? (
              <Empty>Nenhum produto ainda.</Empty>
            ) : (
              <ul className='divide-y divide-tinta/10'>
                {products.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/admin/products/${p.id}`}
                      className='flex items-center gap-3 px-5 py-3 transition hover:bg-papel/60'
                    >
                      <SafeImg
                        src={p.images[0] || PLACEHOLDER_IMG}
                        alt=''
                        className='h-11 w-11 shrink-0 rounded-lg bg-papel object-cover'
                      />
                      <div className='min-w-0 flex-1'>
                        <p className='truncate font-semibold'>{p.name}</p>
                        <p className='text-xs text-tinta-suave'>
                          {PRODUCT_TYPE_LABEL[p.type] ?? p.type} ·{' '}
                          <span className={p.active ? 'text-emerald-700' : 'text-red-600'}>
                            {p.active ? 'ativo' : 'inativo'}
                          </span>
                        </p>
                      </div>
                      <span className='font-semibold'>{formatBRL(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}

function Stat({
  title,
  value,
  loading,
  destaque,
}: {
  title: string;
  value: number;
  loading: boolean;
  destaque?: boolean;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl p-5',
        destaque ? 'ceu-noite text-white' : 'border border-tinta/10 bg-white'
      )}
    >
      <p className={cn('text-xs', destaque ? 'text-nevoa' : 'text-tinta-suave')}>{title}</p>
      <p className='mt-2 font-display text-4xl tabular-nums leading-none'>
        {loading ? <span className='inline-block h-9 w-10 animate-pulse rounded bg-current opacity-10' /> : value}
      </p>
    </div>
  );
}

function Panel({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className='cartao overflow-hidden'>
      <div className='flex items-center justify-between border-b border-tinta/10 px-5 py-4'>
        <h2 className='font-semibold'>{title}</h2>
        <Link href={href} className='inline-flex items-center gap-1 text-sm font-semibold text-aviva-escuro hover:underline'>
          Ver todos <ArrowRight className='h-4 w-4' />
        </Link>
      </div>
      {children}
    </section>
  );
}

function Skeleton() {
  return (
    <div className='space-y-3 p-5'>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className='h-12 animate-pulse rounded-xl bg-papel' />
      ))}
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className='px-5 py-10 text-center text-sm text-tinta-suave'>{children}</p>;
}
