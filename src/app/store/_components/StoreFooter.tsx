import Link from 'next/link';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Logo from '@/components/ui/Logo';
import { SOCIAL } from '@/lib/site';
import { STORE_WHATSAPP, STORE_WHATSAPP_LABEL } from '@/lib/shop';

export default function StoreFooter() {
  return (
    <footer className='mt-20 bg-noite text-nevoa-clara'>
      <div className='container-aviva grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]'>
        <div>
          <Logo tone='claro' className='h-8' />
          <p className='mt-4 max-w-xs text-sm leading-relaxed text-nevoa'>
            Peças do Movimento Aviva para levar o encontro com você.
          </p>
        </div>

        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-nevoa'>Navegação</p>
          <ul className='mt-4 grid gap-2.5 text-sm'>
            <li>
              <Link href='/store' className='transition hover:text-white'>
                Produtos
              </Link>
            </li>
            <li>
              <Link href='/' className='transition hover:text-white'>
                Site do movimento
              </Link>
            </li>
            <li>
              <Link href='/login?from=store' className='transition hover:text-white'>
                Minha conta
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-nevoa'>Atendimento</p>
          <ul className='mt-4 grid gap-3 text-sm'>
            <li>
              <a
                href={`https://wa.me/${STORE_WHATSAPP}`}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 transition hover:text-white'
              >
                <FaWhatsapp className='h-4 w-4' /> {STORE_WHATSAPP_LABEL}
              </a>
            </li>
            <li>
              <a
                href={SOCIAL.instagram}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 transition hover:text-white'
              >
                <FaInstagram className='h-4 w-4' /> @aviva.gloria
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className='border-t border-white/10'>
        <p className='container-aviva py-5 text-xs text-nevoa'>
          © {new Date().getFullYear()} Loja Aviva · Paróquia Nossa Senhora da Glória
        </p>
      </div>
    </footer>
  );
}
