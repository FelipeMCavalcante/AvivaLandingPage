import { ArrowDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SOCIAL } from '@/lib/site';

export default function Hero() {
  return (
    <section className='ceu-noite grao relative overflow-hidden text-white'>
      <div className='container-aviva grid items-center gap-12 pb-16 pt-32 sm:pt-36 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-24 lg:pt-40'>
        <div className='animate-fade-up'>
          <p className='olho'>Paróquia Nossa Senhora da Glória · Fortaleza</p>

          <h1 className='mt-6 font-display text-[3rem] leading-[0.92] tracking-[-0.03em] sm:text-7xl lg:text-[5.6rem]'>
            Reavivar a{' '}
            <span className='palavra relative inline-block text-[1.12em] leading-[0.8] text-chama [text-shadow:0_0_42px_rgba(244,169,60,.45)]'>
              chama
            </span>{' '}
            do dom de Deus.
          </h1>

          <p className='mt-5 flex items-center gap-3 font-serif text-lg italic text-nevoa before:h-px before:w-8 before:bg-nevoa'>
            2Tm 1,6
          </p>

          <p className='mt-8 max-w-xl text-lg leading-relaxed text-nevoa-clara'>
            O Aviva é um movimento católico de jovens que se encontra para viver{' '}
            <strong className='font-semibold text-white'>louvor, formação e adoração</strong> — e
            sair de cada encontro com o coração aceso.
          </p>

          <div className='mt-9 flex flex-wrap gap-3'>
            <a href='#Us' className='btn btn-chama btn-lg'>
              Conhecer o movimento
              <ArrowDown className='h-4 w-4' />
            </a>
            <a
              href={SOCIAL.whatsappGrupo}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-vazado-claro btn-lg'
            >
              <FaWhatsapp className='h-4 w-4' />
              Entrar no grupo
            </a>
          </div>
        </div>

        {/* Foto em arco, como as janelas da igreja */}
        <figure className='relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:.15s] lg:max-w-none'>
          <div className='relative mx-auto aspect-[3/4] w-[86%] overflow-hidden rounded-b-2xl rounded-t-[999px] border border-chama/40 shadow-brilho ring-[10px] ring-noite/60'>
            <img
              src='/img/momentos/louvor.webp'
              alt='Jovens em louvor durante um encontro do Aviva'
              className='h-full w-full object-cover object-[60%_30%]'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-noite/70 via-transparent to-transparent' />
          </div>
          <figcaption className='absolute -bottom-5 left-0 w-[min(280px,80%)] rounded-2xl border border-white/15 bg-noite-2/90 p-4 backdrop-blur'>
            <p className='text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-nevoa'>
              Encontros quinzenais
            </p>
            <p className='mt-1 font-display text-xl leading-tight'>Jovens de 15 a 30 anos</p>
          </figcaption>
        </figure>
      </div>

      <div className='container-aviva'>
        <ul className='grid grid-cols-3 border-t border-white/10'>
          {[
            ['Louvor', 'a música que abre o coração'],
            ['Formação', 'doutrina sólida'],
            ['Adoração', 'diante do Santíssimo'],
          ].map(([t, s], i) => (
            <li
              key={t}
              className={
                'py-6 sm:py-8 ' + (i > 0 ? 'border-l border-white/10 pl-4 sm:pl-8' : 'pr-4')
              }
            >
              <p className='font-display text-lg sm:text-2xl'>{t}</p>
              <p className='mt-1 text-xs text-nevoa sm:text-sm'>{s}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
