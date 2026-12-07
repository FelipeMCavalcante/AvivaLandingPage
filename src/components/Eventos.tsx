import { ArrowUpRight } from 'lucide-react';
import { EVENTOS } from '@/lib/site';
import { cn } from '@/lib/utils';

export default function Eventos() {
  return (
    <section id='Eventos' className='bg-white py-20 text-tinta sm:py-28'>
      <div className='container-aviva'>
        <div className='max-w-2xl'>
          <p className='olho text-chama-funda'>Eventos</p>
          <h2 className='titulo mt-5'>
            Fique por dentro dos nossos <span className='palavra text-aviva-escuro'>eventos</span>.
          </h2>
        </div>

        <div className='mt-14 grid gap-6'>
          {EVENTOS.map((ev) => (
            <article
              key={ev.title}
              className={cn(
                'group grid overflow-hidden rounded-3xl border border-tinta/10 bg-papel',
                'md:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)]'
              )}
            >
              <div className='relative aspect-[4/5] self-start overflow-hidden bg-noite-2'>
                <img
                  src={ev.src}
                  alt={`Arte do evento ${ev.title}`}
                  loading='lazy'
                  className='absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]'
                />
              </div>

              <div className='flex flex-col p-7 sm:p-10 lg:p-14'>
                <h3 className='font-display text-3xl leading-none sm:text-4xl'>{ev.title}</h3>
                {ev.description && (
                  <p className='mt-5 whitespace-pre-line text-[0.98rem] leading-relaxed text-tinta-suave'>
                    {ev.description}
                  </p>
                )}
                <div className='mt-8 pt-2 md:mt-auto'>
                  <a
                    href={ev.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='btn btn-tinta btn-lg'
                  >
                    {ev.cta ?? 'Ver mais'}
                    <ArrowUpRight className='h-4 w-4' />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
