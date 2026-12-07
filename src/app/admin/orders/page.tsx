'use client';

import { ChevronRight, RefreshCw, Search } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import PageHeader from '@/components/admin/PageHeader';
import { supabase } from '@/lib/supabaseClient';
import {
  ORDER_COLUMNS,
  ORDER_STATUSES,
  errorMessage,
  formatBRL,
  formatDateTime,
  normalizeOrder,
  statusTone,
} from '@/lib/shop';
import { cn } from '@/lib/utils';
import type { Order } from '@/app/_types/shop';

export default function AdminOrdersPage() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await supabase
        .from('orders')
        .select(ORDER_COLUMNS)
        .order('created_at', { ascending: false });
      if (res.error) throw res.error;
      setOrders(((res.data ?? []) as Record<string, unknown>[]).map(normalizeOrder));
    } catch (e: unknown) {
      setErrorMsg(errorMessage(e, 'Erro ao carregar pedidos.'));
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    orders.forEach((o) => (c[o.status] = (c[o.status] ?? 0) + 1));
    return c;
  }, [orders]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter(
      (o) =>
        (statusFilter === 'todos' || o.status === statusFilter) &&
        (!q ||
          o.customer_name.toLowerCase().includes(q) ||
          (o.customer_phone ?? '').includes(q) ||
          o.items.some((i) => i.name.toLowerCase().includes(q)))
    );
  }, [orders, statusFilter, query]);

  const updateStatus = async (orderId: string, status: string) => {
    const prev = orders;
    setOrders((curr) => curr.map((o) => (o.id === orderId ? { ...o, status } : o))); // otimista
    const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
    if (error) {
      setOrders(prev);
      alert('Erro ao atualizar status: ' + error.message);
    }
  };

  return (
    <>
      <PageHeader
        title='Pedidos'
        subtitle={`${orders.length} ${orders.length === 1 ? 'pedido' : 'pedidos'} · acompanhe e atualize o status.`}
        actions={
          <button type='button' onClick={() => void load()} className='btn btn-vazado'>
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} /> Recarregar
          </button>
        }
      />

      <div className='space-y-5 px-5 py-8 sm:px-8 lg:px-10'>
        {errorMsg && <p className='aviso-erro'>{errorMsg}</p>}

        <div className='flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between'>
          <div role='group' aria-label='Filtrar por status' className='sem-barra -mx-1 flex gap-2 overflow-x-auto px-1'>
            {(['todos', ...ORDER_STATUSES] as string[]).map((s) => (
              <button
                key={s}
                type='button'
                onClick={() => setStatusFilter(s)}
                aria-pressed={statusFilter === s}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition',
                  statusFilter === s ? 'bg-noite text-white' : 'bg-white text-tinta-suave ring-1 ring-tinta/10 hover:text-tinta'
                )}
              >
                {s === 'todos' ? 'Todos' : statusTone(s).label}
                <span className={cn('tabular-nums text-xs', statusFilter === s ? 'text-nevoa' : 'text-tinta-suave/70')}>
                  {s === 'todos' ? orders.length : counts[s] ?? 0}
                </span>
              </button>
            ))}
          </div>

          <label className='relative block lg:w-72'>
            <span className='sr-only'>Buscar pedido</span>
            <Search className='pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-suave' />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Buscar cliente, telefone ou item'
              className='campo py-2.5 pl-10'
            />
          </label>
        </div>

        <div className='cartao overflow-hidden'>
          {loading ? (
            <div className='space-y-3 p-5'>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className='h-16 animate-pulse rounded-xl bg-papel' />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <p className='px-5 py-14 text-center text-sm text-tinta-suave'>Nenhum pedido encontrado.</p>
          ) : (
            <ul className='divide-y divide-tinta/10'>
              {filtered.map((o) => (
                <li key={o.id} className='flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:gap-6'>
                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
                      <p className='font-semibold'>{o.customer_name}</p>
                      <span className='text-xs text-tinta-suave'>{formatDateTime(o.created_at)}</span>
                    </div>
                    <p className='mt-1 truncate text-sm text-tinta-suave'>
                      {o.items.map((i) => i.name + (i.size ? ` (${i.size})` : '')).filter(Boolean).join(', ') || '—'}
                    </p>
                    {o.customer_phone && (
                      <p className='mt-1 text-xs text-tinta-suave'>
                        WhatsApp: <span className='font-medium text-tinta'>{o.customer_phone}</span>
                      </p>
                    )}
                  </div>

                  <p className='font-display text-lg md:w-28 md:text-right'>{formatBRL(o.total)}</p>

                  <div className='flex items-center gap-2'>
                    <label className='sr-only' htmlFor={`st-${o.id}`}>
                      Status do pedido
                    </label>
                    <select
                      id={`st-${o.id}`}
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      className={cn(
                        'rounded-full border-0 py-2 pl-3 pr-8 text-sm font-semibold ring-1 ring-inset',
                        statusTone(o.status).className
                      )}
                    >
                      {!(ORDER_STATUSES as readonly string[]).includes(o.status) && (
                        <option value={o.status}>{statusTone(o.status).label}</option>
                      )}
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {statusTone(s).label}
                        </option>
                      ))}
                    </select>
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className='btn btn-tinta btn-sm'
                      aria-label={`Detalhes do pedido de ${o.customer_name}`}
                    >
                      Detalhes <ChevronRight className='h-4 w-4' />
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
