'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { isAdminEmail } from '@/lib/shop';
import type { OrderItem } from '@/app/_types/shop';
import { useCart } from '../_context/CartContext';
import AccountDrawer from './AccountDrawer';
import CartDrawer from './CartDrawer';
import CheckoutModal from './CheckoutModal';
import OrdersModal from './OrdersModal';
import ProfileModal from './ProfileModal';
import StoreFooter from './StoreFooter';
import StoreHeader from './StoreHeader';

type User = { email: string | null; name: string; phone: string };

/** Moldura da loja: cabeçalho, rodapé, carrinho, conta e modais. */
export default function StoreChrome({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isCartOpen, closeCart } = useCart();

  const [user, setUser] = useState<User | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{ items: OrderItem[]; total: number } | null>(
    null
  );

  const loadUser = useCallback(async () => {
    const { data } = await supabase.auth.getUser();
    const u = data.user;
    if (!u) {
      setUser(null);
      return null;
    }
    const meta = u.user_metadata ?? {};
    const next = {
      email: u.email ?? null,
      name: typeof meta.name === 'string' ? meta.name : '',
      phone: typeof meta.phone === 'string' ? meta.phone : '',
    };
    setUser(next);
    return next;
  }, []);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  const openAccount = async () => {
    const u = await loadUser();
    if (!u) {
      router.push('/login?from=store');
      return;
    }
    setAccountOpen(true);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setAccountOpen(false);
    setProfileOpen(false);
    setOrdersOpen(false);
    await loadUser();
    router.push('/store');
  };

  return (
    <div className='flex min-h-screen flex-col bg-papel text-tinta'>
      <StoreHeader onOpenAccount={openAccount} userName={user?.name || user?.email || null} />

      <div className='flex-1'>{children}</div>

      <StoreFooter />

      {isCartOpen && (
        <CartDrawer
          onClose={closeCart}
          onFinish={(items, total) => setCheckoutData({ items, total })}
        />
      )}

      {checkoutData && (
        <CheckoutModal
          items={checkoutData.items}
          total={checkoutData.total}
          onClose={() => setCheckoutData(null)}
        />
      )}

      {accountOpen && (
        <AccountDrawer
          userEmail={user?.email ?? null}
          userName={user?.name || null}
          isAdmin={isAdminEmail(user?.email)}
          onClose={() => setAccountOpen(false)}
          onOpenProfile={() => {
            setAccountOpen(false);
            setProfileOpen(true);
          }}
          onOpenOrders={() => {
            setAccountOpen(false);
            setOrdersOpen(true);
          }}
          onGoAdmin={() => router.push('/admin')}
          onLogout={logout}
        />
      )}

      {profileOpen && (
        <ProfileModal
          initialName={user?.name ?? ''}
          initialPhone={user?.phone ?? ''}
          email={user?.email ?? null}
          onClose={() => setProfileOpen(false)}
          onSaved={(name, phone) => setUser((u) => (u ? { ...u, name, phone } : u))}
        />
      )}

      {ordersOpen && <OrdersModal onClose={() => setOrdersOpen(false)} />}
    </div>
  );
}
