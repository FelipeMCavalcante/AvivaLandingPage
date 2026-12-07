'use client';

import { ArrowLeft, ShoppingBag, UserRound } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { useCart } from '../_context/CartContext';

export default function StoreHeader({
  onOpenAccount,
  userName,
}: {
  onOpenAccount: () => void;
  userName?: string | null;
}) {
  const { cart, toggleCart } = useCart();
  const firstName = userName?.split(/[ @]/)[0];

  return (
    <header className='sticky top-0 z-40 border-b border-white/10 bg-noite/90 text-white backdrop-blur-xl'>
      <div className='container-aviva flex h-16 items-center gap-4'>
        <Link href='/store' className='flex items-center gap-3' aria-label='Loja Aviva — início'>
          <Logo tone='claro' className='h-7' />
          <span className='rounded-full border border-chama/50 px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-chama'>
            Loja
          </span>
        </Link>

        <Link
          href='/'
          className='ml-6 hidden items-center gap-1.5 text-sm text-nevoa transition hover:text-white md:inline-flex'
        >
          <ArrowLeft className='h-4 w-4' />
          Voltar ao site
        </Link>

        <div className='ml-auto flex items-center gap-1.5'>
          <button
            type='button'
            onClick={onOpenAccount}
            className='inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm text-nevoa-clara transition hover:bg-white/10 hover:text-white'
            title='Minha conta'
          >
            <UserRound className='h-5 w-5' />
            <span className='hidden max-w-[10rem] truncate sm:inline'>
              {firstName ? `Olá, ${firstName}` : 'Entrar'}
            </span>
          </button>

          <button
            type='button'
            onClick={toggleCart}
            className='relative inline-flex h-10 items-center gap-2 rounded-full bg-white/10 pl-3 pr-4 text-sm font-semibold transition hover:bg-white/15'
            aria-label={`Abrir carrinho, ${cart.length} ${cart.length === 1 ? 'item' : 'itens'}`}
          >
            <ShoppingBag className='h-5 w-5' />
            <span className='hidden sm:inline'>Carrinho</span>
            {cart.length > 0 && (
              <span className='grid h-5 min-w-5 place-items-center rounded-full bg-chama px-1.5 text-[11px] font-bold text-noite'>
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
