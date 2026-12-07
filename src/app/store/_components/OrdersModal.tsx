'use client';

import { Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CloseButton, Modal } from '@/components/ui/Overlay';
import StatusBadge from '@/components/ui/StatusBadge';
import { supabase } from '@/lib/supabaseClient';
import { ORDER_COLUMNS, formatBRL, formatDateTime, groupItems, normalizeOrder } from '@/lib/shop';
import type { Order } from '@/app/_types/shop';

export default function OrdersModal({ onClose }: { onClose: () => void }) {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user) {
        setOrders([]);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('orders')
        .select(ORDER_COLUMNS)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      setOrders(error ? [] : ((data ?? []) as Record<string, unknown>[]).map(normalizeOrder));
      setLoading(false);
    })();
  }, []);

  return (
    <Modal onClose={onClose} labelledBy='pedidos-titulo' className='max-w-lg'>
      <div className='sticky top-0 z-10 flex items-center justify-between border-b border-tinta/10 bg-white px-7 py-5'>
        <h2 id='pedidos-titulo' className='font-display text-2xl'>
          Meus pedidos
        </h2>
        <CloseButton onClick={onClose} />
      </div>

      <div className='p-5 sm:p-7'>
        {loading ? (
          <div className='space-y-3'>
            {[0, 1, 2].map((i) => (
              <div key={i} className='h-24 animate-pulse rounded-2xl bg-papel' />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className='flex flex-col items-center gap-3 py-10 text-center'>
            <Package className='h-10 w-10 text-nevoa' />
            <p className='text-tinta-suave'>Você ainda não possui pedidos.</p>
          </div>
        ) : (
          <ul className='space-y-3'>
            {orders.map((o) => (
              <li key={o.id} className='rounded-2xl border border-tinta/10 p-4'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <span className='text-sm text-tinta-suave'>{formatDateTime(o.created_at)}</span>
                  <StatusBadge status={o.status} />
                </div>
                <p className='mt-3 text-sm'>
                  {groupItems(o.items)
                    .map((i) => `${i.quantity}× ${i.name}${i.size ? ` (${i.size})` : ''}`)
                    .join(' · ') || '—'}
                </p>
                <p className='mt-2 font-display text-lg'>{formatBRL(o.total)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
