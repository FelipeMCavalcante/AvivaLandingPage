import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@fontsource-variable/onest';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';

const ozikBold = localFont({
  src: '../../src/fonts/OZIK-Bold.otf',
  variable: '--font-ozikBold',
});

const neueMachinaBold = localFont({
  src: '../../src/fonts/NeueMachina-Bold.ttf',
  variable: '--font-neueMachinaBold',
});

const neueMachinaLight = localFont({
  src: '../../src/fonts/NeueMachina-Light.otf',
  variable: '--font-neueMachinaLight',
});

export const metadata: Metadata = {
  title: {
    default: 'Movimento Aviva — Paróquia Nossa Senhora da Glória',
    template: '%s · Movimento Aviva',
  },
  description:
    'Movimento católico de evangelização de jovens da Paróquia Nossa Senhora da Glória, em Fortaleza-CE. Louvor, formação e adoração.',
  openGraph: {
    title: 'Movimento Aviva',
    description: 'Reavivar a chama do dom de Deus com louvor, formação e adoração.',
    images: ['/img/og.jpg'],
    locale: 'pt_BR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A1130',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR'>
      <body
        className={[ozikBold.variable, neueMachinaBold.variable, neueMachinaLight.variable].join(
          ' '
        )}
      >
        {children}
      </body>
    </html>
  );
}
