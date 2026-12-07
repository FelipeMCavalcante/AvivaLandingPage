import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PageHeader({
  title,
  subtitle,
  back,
  actions,
}: {
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
  actions?: React.ReactNode;
}) {
  return (
    <header className='border-b border-tinta/10 bg-white'>
      <div className='flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-10'>
        <div>
          {back && (
            <Link
              href={back.href}
              className='mb-3 inline-flex items-center gap-1.5 text-sm text-tinta-suave transition hover:text-tinta'
            >
              <ArrowLeft className='h-4 w-4' /> {back.label}
            </Link>
          )}
          <h1 className='font-display text-3xl leading-none'>{title}</h1>
          {subtitle && <p className='mt-2 text-sm text-tinta-suave'>{subtitle}</p>}
        </div>
        {actions && <div className='flex flex-wrap gap-2'>{actions}</div>}
      </div>
    </header>
  );
}
