'use client';

import { LayoutDashboard, LogOut, Package, ShoppingBag, Store } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import { supabase } from '@/lib/supabaseClient';
import { isAdminEmail } from '@/lib/shop';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/admin', label: 'Visão geral', icon: LayoutDashboard, exact: true },
  { href: '/admin/orders', label: 'Pedidos', icon: ShoppingBag },
  { href: '/admin/products', label: 'Produtos', icon: Package },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      // não logado → manda pro login
      if (!user) {
        router.replace('/login?from=admin');
        return;
      }
      // logado mas não é admin → volta pra loja
      if (!isAdminEmail(user.email)) {
        router.replace('/store');
        return;
      }
      setEmail(user.email ?? '');
      setChecking(false);
    })();
  }, [router]);

  const logout = async () => {
    await supabase.auth.signOut();
    router.replace('/store');
  };

  if (checking) {
    return (
      <div className='ceu-noite flex min-h-dvh items-center justify-center'>
        <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-nevoa-clara'>
          <span className='h-4 w-4 animate-spin rounded-full border-2 border-chama border-t-transparent' />
          Verificando permissões…
        </div>
      </div>
    );
  }

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname?.startsWith(href);

  return (
    <div className='min-h-dvh bg-papel text-tinta lg:grid lg:grid-cols-[248px_1fr]'>
      {/* Barra lateral (desktop) / superior (mobile) */}
      <aside className='sticky top-0 z-30 bg-noite text-white lg:h-dvh'>
        <div className='flex h-16 items-center gap-3 px-5 lg:h-auto lg:flex-col lg:items-start lg:px-6 lg:pt-7'>
          <Link href='/admin' className='flex items-center gap-2.5'>
            <Logo tone='claro' className='h-7' />
            <span className='rounded-full border border-chama/50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-chama'>
              Admin
            </span>
          </Link>
          <div className='ml-auto flex items-center gap-1 lg:hidden'>
            <Link href='/store' className='grid h-10 w-10 place-items-center rounded-full text-nevoa hover:bg-white/10' aria-label='Ir para a loja'>
              <Store className='h-5 w-5' />
            </Link>
            <button type='button' onClick={logout} className='grid h-10 w-10 place-items-center rounded-full text-nevoa hover:bg-white/10' aria-label='Sair'>
              <LogOut className='h-5 w-5' />
            </button>
          </div>
        </div>

        <nav aria-label='Admin' className='sem-barra flex gap-1 overflow-x-auto border-t border-white/10 px-3 py-2 lg:mt-8 lg:flex-col lg:border-0 lg:px-3'>
          {NAV.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href, exact) ? 'page' : undefined}
              className={cn(
                'flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition',
                isActive(href, exact)
                  ? 'bg-white/10 text-white'
                  : 'text-nevoa hover:bg-white/5 hover:text-white'
              )}
            >
              <Icon className={cn('h-[18px] w-[18px]', isActive(href, exact) && 'text-chama')} />
              {label}
            </Link>
          ))}
        </nav>

        <div className='absolute inset-x-0 bottom-0 hidden border-t border-white/10 p-3 lg:block'>
          <Link href='/store' className='flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-nevoa transition hover:bg-white/5 hover:text-white'>
            <Store className='h-[18px] w-[18px]' /> Ver a loja
          </Link>
          <button type='button' onClick={logout} className='flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-nevoa transition hover:bg-red-500/10 hover:text-red-300'>
            <LogOut className='h-[18px] w-[18px]' /> Sair
          </button>
          <p className='mt-2 truncate px-3.5 text-[11px] text-nevoa/70'>{email}</p>
        </div>
      </aside>

      <div className='min-w-0'>{children}</div>
    </div>
  );
}
