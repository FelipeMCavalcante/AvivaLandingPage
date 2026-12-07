'use client';

import SafeImg from '@/components/ui/SafeImg';
import { RefreshCw } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import PageHeader from '@/components/admin/PageHeader';
import StatusBadge from '@/components/ui/StatusBadge';
import { supabase } from '@/lib/supabaseClient';
import {
  ORDER_COLUMNS,
  ORDER_STATUSES,
  PLACEHOLDER_IMG,
  errorMessage,
  formatBRL,
  formatDateTime,
  normalizeOrder,
  statusTone,
} from '@/lib/shop';
import { cn } from '@/lib/utils';
import type { Order } from '@/app/_types/shop';

export default function AdminOrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await supabase.from('orders').select(ORDER_COLUMNS).eq('id', id).single();
      if (res.error) throw res.error;
      setOrder(normalizeOrder(res.data as unknown as Record<string, unknown>));
    } catch (e: unknown) {
      setErrorMsg(errorMessage(e, 'Erro ao carregar o pedido.'));
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const itemsTotal = useMemo(
    () => (order?.items ?? []).reduce((acc, it) => acc + (it.price || 0), 0),
    [order]
  );

  const updateStatus = async (status: string) => {
    if (!order) return;
    const prev = order;
    setOrder({ ...order, status });
    const { error } = await supabase.from('orders').update({ status }).eq('id', order.id);
    if (error) {
      setOrder(prev);
      alert('Erro ao atualizar status: ' + error.message);
    }
  };

  const openWhatsapp = () => {
    if (!order?.customer_phone) return;
    const phone = order.customer_phone.replace(/\D/g, '');
    const msg = encodeURIComponent(
      `Olá, ${order.customer_name}! Seu pedido está com status: ${order.status}.`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <PageHeader
        title={order ? `Pedido de ${order.customer_name}` : 'Pedido'}
        subtitle={order ? formatDateTime(order.created_at) : 'Detalhes do pedido.'}
        back={{ href: '/admin/orders', label: 'Pedidos' }}
        actions={
          <button type='button' onClick={() => void load()} className='btn btn-vazado'>
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} /> Recarregar
          </button>
        }
      />

      <div className='px-5 py-8 sm:px-8 lg:px-10'>
        {errorMsg && <p className='aviso-erro mb-6'>{errorMsg}</p>}

        {loading ? (
          <div className='grid gap-6 lg:grid-cols-[1.4fr_1fr]'>
            <div className='h-72 animate-pulse rounded-2xl bg-white' />
            <div className='h-56 animate-pulse rounded-2xl bg-white' />
          </div>
        ) : !order ? (
          <p className='cartao p-10 text-center text-tinta-suave'>Pedido não encontrado.</p>
        ) : (
          <div className='grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]'>
            <section className='cartao overflow-hidden'>
              <h2 className='border-b border-tinta/10 px-5 py-4 font-semibold'>
                Itens <span className='text-tinta-suave'>({order.items.length})</span>
              </h2>
              {order.items.length === 0 ? (
                <p className='px-5 py-10 text-center text-sm text-tinta-suave'>Sem itens.</p>
              ) : (
                <ul className='divide-y divide-tinta/10'>
                  {order.items.map((it, idx) => (
                    <li key={`${it.id}-${idx}`} className='flex items-center gap-4 px-5 py-4'>
                      <SafeImg
                        src={it.images?.[0] || PLACEHOLDER_IMG}
                        alt=''
                        className='h-14 w-12 shrink-0 rounded-lg bg-papel object-cover'
                      />
                      <div className='min-w-0 flex-1'>
                        <p className='font-semibold'>
                          {it.name}
                          {it.size && (
                            <span className='ml-2 rounded-md bg-papel px-1.5 py-0.5 text-xs font-semibold text-tinta-suave'>
                              {it.size}
                            </span>
                          )}
                        </p>
                        <p className='mt-0.5 truncate font-mono text-[11px] text-tinta-suave'>
                          ID: {it.id || '—'}
                        </p>
                      </div>
                      <span className='font-semibold'>{formatBRL(it.price)}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className='flex items-baseline justify-between border-t border-tinta/10 bg-papel/50 px-5 py-4'>
                <span className='text-sm text-tinta-suave'>Soma dos itens: {formatBRL(itemsTotal)}</span>
                <span className='font-display text-2xl'>{formatBRL(order.total)}</span>
              </div>
            </section>

            <aside className='space-y-6'>
              <section className='cartao p-5'>
                <h2 className='text-xs font-semibold uppercase tracking-[0.16em] text-tinta-suave'>Status</h2>
                <div className='mt-3'>
                  <StatusBadge status={order.status} />
                </div>
                <label htmlFor='status' className='rotulo mt-5'>
                  Alterar status
                </label>
                <select
                  id='status'
                  value={order.status}
                  onChange={(e) => updateStatus(e.target.value)}
                  className='campo'
                >
                  {!(ORDER_STATUSES as readonly string[]).includes(order.status) && (
                    <option value={order.status}>{statusTone(order.status).label}</option>
                  )}
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {statusTone(s).label}
                    </option>
                  ))}
                </select>
              </section>

              <section className='cartao p-5'>
                <h2 className='text-xs font-semibold uppercase tracking-[0.16em] text-tinta-suave'>Cliente</h2>
                <p className='mt-3 font-display text-xl'>{order.customer_name}</p>
                <p className='mt-1 text-sm text-tinta-suave'>{order.customer_phone ?? 'Sem telefone cadastrado'}</p>
                {order.customer_phone && (
                  <button type='button' onClick={openWhatsapp} className='btn btn-whats mt-5 w-full'>
                    <FaWhatsapp className='h-4 w-4' /> Avisar pelo WhatsApp
                  </button>
                )}
              </section>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
