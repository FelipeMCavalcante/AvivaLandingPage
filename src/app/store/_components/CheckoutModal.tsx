'use client';

import { Check } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { CloseButton, Modal } from '@/components/ui/Overlay';
import { STORE_WHATSAPP, formatBRL, groupItems } from '@/lib/shop';
import type { OrderItem } from '@/app/_types/shop';

interface CheckoutModalProps {
  items: OrderItem[];
  total: number;
  onClose: () => void;
}

export default function CheckoutModal({ items, total, onClose }: CheckoutModalProps) {
  const grouped = groupItems(items);

  const formatMessage = () => {
    let message = `*Novo Pedido - Loja Aviva*\n\n`;
    message += `Gostaria de finalizar meu pedido com os seguintes itens:\n\n`;
    grouped.forEach((item) => {
      message += `• *${item.quantity}x ${item.name}*${item.size ? ` (${item.size})` : ''} - R$ ${(
        Number(item.price) * item.quantity
      ).toFixed(2)}\n`;
    });
    message += `\n*Total: R$ ${total.toFixed(2)}*\n\n`;
    message += `Aguardo instruções para o pagamento.`;
    return encodeURIComponent(message);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${STORE_WHATSAPP}?text=${formatMessage()}`, '_blank');
  };

  return (
    <Modal onClose={onClose} labelledBy='checkout-titulo' className='max-w-md'>
      <CloseButton onClick={onClose} className='absolute right-3 top-3' />
      <div className='p-7'>
        <div className='text-center'>
          <div className='mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100'>
            <Check className='h-7 w-7 text-emerald-600' strokeWidth={3} />
          </div>
          <h2 id='checkout-titulo' className='mt-4 font-display text-2xl'>
            Pedido recebido!
          </h2>
          <p className='mt-2 text-tinta-suave'>
            Seu pedido foi registrado. Agora é só enviar pelo WhatsApp para combinar o pagamento.
          </p>
        </div>

        <div className='mt-6 rounded-2xl bg-papel p-4'>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-tinta-suave'>
            Resumo do pedido
          </p>
          <ul className='mt-3 max-h-44 space-y-2 overflow-y-auto pr-1'>
            {grouped.map((item, i) => (
              <li key={i} className='flex justify-between gap-3 text-sm'>
                <span>
                  {item.quantity}× {item.name}
                  {item.size && <span className='text-tinta-suave'> ({item.size})</span>}
                </span>
                <span className='shrink-0 font-semibold'>
                  {formatBRL(Number(item.price) * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className='mt-3 flex items-baseline justify-between border-t border-tinta/10 pt-3'>
            <span className='font-semibold'>Total</span>
            <span className='font-display text-xl'>{formatBRL(total)}</span>
          </div>
        </div>

        <button type='button' onClick={handleWhatsApp} className='btn btn-whats btn-lg mt-6 w-full'>
          <FaWhatsapp className='h-5 w-5' />
          Enviar via WhatsApp
        </button>
        <button
          type='button'
          onClick={onClose}
          className='mt-2 w-full py-2 text-sm font-medium text-tinta-suave hover:text-tinta'
        >
          Voltar para a loja
        </button>
        <p className='mt-2 text-center text-[11px] text-tinta-suave'>
          Ao clicar em enviar, você será redirecionado para o WhatsApp.
        </p>
      </div>
    </Modal>
  );
}
