import { FaInstagram, FaSpotify, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { SOCIAL } from '@/lib/site';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: SOCIAL.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL.youtube, label: 'YouTube', Icon: FaYoutube },
  { href: SOCIAL.whatsappGrupo, label: 'Grupo do WhatsApp', Icon: FaWhatsapp },
  { href: SOCIAL.spotify, label: 'Spotify', Icon: FaSpotify },
];

export default function Social({
  className,
  itemClassName,
}: {
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={cn('flex items-center gap-1', className)}>
      {LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={label}
            title={label}
            className={cn(
              'grid h-10 w-10 place-items-center rounded-full transition',
              itemClassName
            )}
          >
            <Icon className='h-[18px] w-[18px]' />
          </a>
        </li>
      ))}
    </ul>
  );
}
