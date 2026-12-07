'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';
import { cn } from '@/lib/utils';

/** Fecha com ESC e trava a rolagem da página enquanto aberto. */
function useOverlay(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}

export function CloseButton({
  onClick,
  className,
  label = 'Fechar',
}: {
  onClick: () => void;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-label={label}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full text-tinta-suave transition hover:bg-tinta/5 hover:text-tinta',
        className
      )}
    >
      <X className='h-5 w-5' />
    </button>
  );
}

export function Modal({
  onClose,
  children,
  className,
  labelledBy,
  dark = false,
}: {
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
  dark?: boolean;
}) {
  useOverlay(onClose);

  return (
    <div className='fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4'>
      <button
        type='button'
        aria-label='Fechar'
        tabIndex={-1}
        onClick={onClose}
        className='absolute inset-0 animate-fade-in bg-noite/60 backdrop-blur-sm'
      />
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby={labelledBy}
        className={cn(
          'relative max-h-[92dvh] w-full animate-pop-in overflow-y-auto rounded-t-3xl shadow-elevado sm:rounded-3xl',
          dark ? 'bg-noite text-white' : 'bg-white text-tinta',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Drawer({
  onClose,
  children,
  labelledBy,
  className,
}: {
  onClose: () => void;
  children: React.ReactNode;
  labelledBy?: string;
  className?: string;
}) {
  useOverlay(onClose);

  return (
    <div className='fixed inset-0 z-[55]'>
      <button
        type='button'
        aria-label='Fechar'
        tabIndex={-1}
        onClick={onClose}
        className='absolute inset-0 animate-fade-in bg-noite/50 backdrop-blur-sm'
      />
      <aside
        role='dialog'
        aria-modal='true'
        aria-labelledby={labelledBy}
        className={cn(
          'absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in-right flex-col bg-white shadow-elevado',
          className
        )}
      >
        {children}
      </aside>
    </div>
  );
}
