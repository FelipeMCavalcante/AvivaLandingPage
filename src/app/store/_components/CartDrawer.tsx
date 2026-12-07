'use client';

import SafeImg from '@/components/ui/SafeImg';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CloseButton, Drawer } from '@/components/ui/Overlay';
import { supabase } from '@/lib/supabaseClient';
import { PLACEHOLDER_IMG, errorMessage, formatBRL } from '@/lib/shop';
import type { OrderItem } from '@/app/_types/shop';
import { useCart } from '../_context/CartContext';
import { createOrder } from '../_services/orders';

interface CartDrawerProps {
  onClose: () => void;
  onFinish?: (items: OrderItem[], total: number) => void;
}

export default function CartDrawer({ onClose, onFinish }: CartDrawerProps) {
  const router = useRouter();
  const { cart, total, removeItem, clearCart } = useCart();
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const finish = async () => {
    setErr(null);
    setSending(true);
    try {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        onClose();
        router.push('/login?from=store');
        return;
      }

      const meta = data.user.user_metadata ?? {};
      const rawName = typeof meta.name === 'string' ? meta.name : '';
      const customerName = rawName.trim() ? rawName : data.user.email ?? 'Cliente';
      const rawPhone = typeof meta.phone === 'string' ? meta.phone : '';
      const customerPhone = rawPhone.trim() ? rawPhone : null;

      const itemsCopy = [...cart];
      const totalCopy = total;

      await createOrder({
        userId: data.user.id,
        customerName,
        customerPhone,
        items: itemsCopy,
        total: totalCopy,
      });

      onClose();
      clearCart();

      if (onFinish) onFinish(itemsCopy as OrderItem[], totalCopy);
      else router.push('/store?paid=1');
    } catch (e) {
      setErr(errorMessage(e, 'Não foi possível registrar o pedido. Tente de novo.'));
    } finally {
      setSending(false);
    }
  };

  return (
    <Drawer onClose={onClose} labelledBy='carrinho-titulo'>
      <div className='flex items-center justify-between border-b border-tinta/10 px-6 py-5'>
        <div>
          <h2 id='carrinho-titulo' className='font-display text-2xl leading-none'>
            Seu carrinho
          </h2>
          <p className='mt-1.5 text-sm text-tinta-suave'>
            {cart.length} {cart.length === 1 ? 'item' : 'itens'}
          </p>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      {cart.length === 0 ? (
        <div className='flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center'>
          <div className='grid h-16 w-16 place-items-center rounded-full bg-papel'>
            <ShoppingBag className='h-7 w-7 text-tinta-suave' />
          </div>
          <p className='text-tinta-suave'>Seu carrinho está vazio.</p>
          <button type='button' onClick={onClose} className='btn btn-vazado'>
            Ver produtos
          </button>
        </div>
      ) : (
        <>
          <ul className='flex-1 divide-y divide-tinta/10 overflow-y-auto px-6'>
            {cart.map((item, i) => (
              <li key={`${item.id}-${i}`} className='flex gap-4 py-4'>
                <SafeImg
                  src={item.images?.[0] || PLACEHOLDER_IMG}
                  alt=''
                  className='h-20 w-16 shrink-0 rounded-lg bg-papel object-cover'
                />
                <div className='min-w-0 flex-1'>
                  <p className='font-semibold leading-snug'>{item.name}</p>
                  {item.size && (
                    <p className='mt-0.5 text-sm text-tinta-suave'>Tamanho {item.size}</p>
                  )}
                  <p className='mt-1.5 font-semibold text-aviva-escuro'>{formatBRL(item.price)}</p>
                </div>
                <button
                  type='button'
                  onClick={() => removeItem(i)}
                  aria-label={`Remover ${item.name}`}
                  className='grid h-9 w-9 shrink-0 place-items-center self-start rounded-full text-tinta-suave transition hover:bg-red-50 hover:text-red-600'
                >
                  <Trash2 className='h-4 w-4' />
                </button>
              </li>
            ))}
          </ul>

          <div className='border-t border-tinta/10 bg-papel/60 px-6 py-5'>
            {err && <p className='aviso-erro mb-4'>{err}</p>}
            <div className='flex items-baseline justify-between'>
              <span className='text-tinta-suave'>Total</span>
              <span className='font-display text-2xl'>{formatBRL(total)}</span>
            </div>
            <button
              type='button'
              onClick={finish}
              disabled={sending}
              className='btn btn-aviva btn-lg mt-4 w-full'
            >
              {sending ? 'Registrando pedido…' : 'Finalizar compra'}
            </button>
            <button
              type='button'
              onClick={clearCart}
              className='mt-2 w-full py-2 text-sm font-medium text-tinta-suave transition hover:text-red-600'
            >
              Limpar carrinho
            </button>
          </div>
        </>
      )}
    </Drawer>
  );
}
