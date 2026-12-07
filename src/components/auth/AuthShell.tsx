import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className='grid min-h-dvh bg-white lg:grid-cols-[1.05fr_1fr]'>
      <aside className='relative hidden overflow-hidden bg-noite lg:block'>
        <img
          src='/img/momentos/adoracao.webp'
          alt=''
          aria-hidden
          className='absolute inset-0 h-full w-full object-cover opacity-45'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-noite via-noite/50 to-noite/30' />
        <div className='relative flex h-full flex-col justify-between p-12 text-white'>
          <Link href='/'>
            <Logo tone='claro' className='h-10' />
          </Link>
          <div>
            <p className='font-serif text-4xl italic leading-tight'>
              “Reaviva a chama do dom de Deus que há em ti.”
            </p>
            <p className='mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-chama'>
              2 Timóteo 1,6
            </p>
          </div>
        </div>
      </aside>

      <section className='flex flex-col px-6 py-8 sm:px-12'>
        <div className='flex items-center justify-between'>
          <Link
            href='/store'
            className='inline-flex items-center gap-1.5 text-sm text-tinta-suave transition hover:text-tinta'
          >
            <ArrowLeft className='h-4 w-4' /> Voltar para a loja
          </Link>
          <Logo tone='azul' className='h-7 lg:hidden' />
        </div>

        <div className='mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12'>
          <h1 className='font-display text-4xl leading-none'>{title}</h1>
          <p className='mt-3 text-tinta-suave'>{subtitle}</p>
          <div className='mt-8'>{children}</div>
        </div>
      </section>
    </main>
  );
}
