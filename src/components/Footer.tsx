import Logo from '@/components/ui/Logo';
import Social from '@/components/ui/Social';
import { DEV_CREDIT_URL, NAVIGATION } from '@/lib/site';

export default function Footer() {
  return (
    <footer id='Footer' className='bg-noite text-nevoa-clara'>
      <div className='container-aviva grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]'>
        <div className='flex items-start gap-5'>
          <img
            src='/paroquiabranca.png'
            alt='Paróquia Nossa Senhora da Glória'
            className='h-20 w-auto opacity-90'
          />
          <div>
            <Logo tone='claro' className='h-8' />
            <p className='mt-4 max-w-xs text-sm leading-relaxed text-nevoa'>
              Movimento de jovens da Paróquia Nossa Senhora da Glória · Fortaleza-CE
            </p>
          </div>
        </div>

        <nav aria-label='Rodapé'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-nevoa'>Navegue</p>
          <ul className='mt-4 grid gap-2.5'>
            {NAVIGATION.map((n) => (
              <li key={n.name}>
                <a href={n.href} className='text-sm transition hover:text-white'>
                  {n.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-nevoa'>Acompanhe</p>
          <Social
            className='-ml-2 mt-3'
            itemClassName='text-nevoa-clara hover:bg-white/10 hover:text-white'
          />
        </div>
      </div>

      <div className='border-t border-white/10'>
        <div className='container-aviva flex flex-col items-center justify-between gap-3 py-5 text-xs text-nevoa sm:flex-row'>
          <p>© {new Date().getFullYear()} Movimento Aviva</p>
          <a
            href={DEV_CREDIT_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='group inline-flex items-center gap-2 transition hover:text-white'
          >
            Desenvolvido por
            <img
              src='/fc-cinza.png'
              alt='Felipe Cavalcante'
              className='h-5 w-auto opacity-70 brightness-200 transition group-hover:opacity-100'
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
