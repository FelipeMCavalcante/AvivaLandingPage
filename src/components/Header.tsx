'use client';

import { Menu, ShoppingBag, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import Social from '@/components/ui/Social';
import { NAVIGATION } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const links = NAVIGATION.filter((n) => n.href !== '/store');

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid || open
          ? 'border-b border-white/10 bg-noite/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className='container-aviva flex h-[72px] items-center gap-6'>
        <Link href='/' aria-label='Movimento Aviva — início' className='shrink-0'>
          <Logo tone='claro' className='h-8 sm:h-9' />
        </Link>

        <nav aria-label='Principal' className='ml-auto hidden lg:block'>
          <ul className='flex items-center gap-1'>
            {links.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className='rounded-full px-3.5 py-2 text-[0.92rem] font-medium text-nevoa-clara transition hover:bg-white/5 hover:text-white'
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Social
          className='hidden border-l border-white/10 pl-3 lg:flex'
          itemClassName='text-nevoa hover:bg-white/5 hover:text-white'
        />

        <Link href='/store' className='btn btn-chama btn-sm ml-auto hidden sm:inline-flex lg:ml-0'>
          <ShoppingBag className='h-4 w-4' />
          Loja Aviva
        </Link>

        <button
          type='button'
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls='menu-movel'
          className='ml-auto grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white sm:ml-0 lg:hidden'
        >
          <span className='sr-only'>{open ? 'Fechar menu' : 'Abrir menu'}</span>
          {open ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
        </button>
      </div>

      {open && (
        <div id='menu-movel' className='animate-fade-in border-t border-white/10 lg:hidden'>
          <nav aria-label='Menu' className='container-aviva pb-6 pt-2'>
            <ul>
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className='flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl text-white'
                  >
                    {item.name}
                    <span aria-hidden className='text-base text-chama'>
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Social className='mt-5 -ml-2' itemClassName='text-nevoa-clara hover:text-white' />
          </nav>
        </div>
      )}
    </header>
  );
}
