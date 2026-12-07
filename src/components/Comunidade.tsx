import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { SOCIAL } from '@/lib/site';

export default function Comunidade() {
  return (
    <section id='Contact' className='bg-chama text-noite'>
      <div className='container-aviva flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between'>
        <div className='max-w-2xl'>
          <h2 className='font-display text-4xl leading-[0.95] tracking-[-0.02em] sm:text-5xl'>
            Chega mais. <span className='palavra'>Tem lugar pra você.</span>
          </h2>
          <p className='mt-4 text-lg text-noite/80'>
            Entre no grupo do WhatsApp e fique por dentro de todos os avisos dos nossos eventos e
            encontros.
          </p>
        </div>
        <div className='flex flex-wrap gap-3'>
          <a
            href={SOCIAL.whatsappGrupo}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-tinta btn-lg'
          >
            <FaWhatsapp className='h-5 w-5' />
            Entrar no grupo
          </a>
          <a
            href={SOCIAL.instagram}
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-lg border border-noite/25 hover:border-noite'
          >
            <FaInstagram className='h-5 w-5' />
            @aviva.gloria
          </a>
        </div>
      </div>
    </section>
  );
}
