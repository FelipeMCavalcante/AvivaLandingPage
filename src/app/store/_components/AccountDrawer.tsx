'use client';

import { ChevronRight, LayoutDashboard, LogOut, Package, UserRound } from 'lucide-react';
import { CloseButton, Drawer } from '@/components/ui/Overlay';

type Props = {
  userEmail: string | null;
  userName: string | null;
  isAdmin: boolean;
  onClose: () => void;
  onOpenProfile: () => void;
  onOpenOrders: () => void;
  onGoAdmin: () => void;
  onLogout: () => void;
};

export default function AccountDrawer({
  userEmail,
  userName,
  isAdmin,
  onClose,
  onOpenProfile,
  onOpenOrders,
  onGoAdmin,
  onLogout,
}: Props) {
  const initial = (userName || userEmail || '?').trim().charAt(0).toUpperCase();

  return (
    <Drawer onClose={onClose} labelledBy='conta-titulo' className='max-w-sm'>
      <div className='ceu-noite px-6 pb-7 pt-5 text-white'>
        <div className='flex justify-end'>
          <CloseButton onClick={onClose} className='text-nevoa hover:bg-white/10 hover:text-white' />
        </div>
        <div className='flex items-center gap-4'>
          <div className='grid h-14 w-14 place-items-center rounded-full bg-chama font-display text-2xl text-noite'>
            {initial}
          </div>
          <div className='min-w-0'>
            <h2 id='conta-titulo' className='truncate font-display text-xl'>
              {userName || 'Minha conta'}
            </h2>
            <p className='truncate text-sm text-nevoa'>{userEmail ?? '—'}</p>
          </div>
        </div>
      </div>

      <nav className='flex-1 p-3'>
        <MenuItem icon={<UserRound className='h-5 w-5' />} onClick={onOpenProfile}>
          Dados do perfil
        </MenuItem>
        <MenuItem icon={<Package className='h-5 w-5' />} onClick={onOpenOrders}>
          Histórico de pedidos
        </MenuItem>
        {isAdmin && (
          <MenuItem
            icon={<LayoutDashboard className='h-5 w-5' />}
            onClick={onGoAdmin}
            className='bg-aviva/10 text-aviva-escuro hover:bg-aviva/15'
          >
            Ir para o Admin
          </MenuItem>
        )}
      </nav>

      <div className='border-t border-tinta/10 p-3'>
        <MenuItem
          icon={<LogOut className='h-5 w-5' />}
          onClick={onLogout}
          className='text-red-600 hover:bg-red-50'
          chevron={false}
        >
          Sair da conta
        </MenuItem>
      </div>
    </Drawer>
  );
}

function MenuItem({
  icon,
  children,
  onClick,
  className = 'hover:bg-papel',
  chevron = true,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  chevron?: boolean;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left font-medium transition ${className}`}
    >
      {icon}
      <span className='flex-1'>{children}</span>
      {chevron && <ChevronRight className='h-4 w-4 opacity-40' />}
    </button>
  );
}
