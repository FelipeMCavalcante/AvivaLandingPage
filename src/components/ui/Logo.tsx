import { cn } from '@/lib/utils';

/** Logo oficial. `tone="claro"` para fundos escuros. */
export default function Logo({
  tone = 'claro',
  className,
}: {
  tone?: 'claro' | 'azul' | 'escuro';
  className?: string;
}) {
  const src =
    tone === 'claro' ? '/avivabranca2.png' : tone === 'azul' ? '/avivablue.png' : '/AVIVABLACK.png';
  return (
    <img
      src={src}
      alt='Movimento Aviva'
      width={864}
      height={314}
      className={cn('h-9 w-auto select-none', className)}
      draggable={false}
    />
  );
}
