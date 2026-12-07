/* Conteúdo do site institucional — editar aqui atualiza a página inteira. */

export const NAVIGATION = [
  { name: 'Movimento', href: '/#Us' },
  { name: 'Séries', href: '/#Serie' },
  { name: 'Eventos', href: '/#Eventos' },
  { name: 'Benfeitoria', href: '/#Santos' },
  { name: 'Loja', href: '/store' },
];

export const SOCIAL = {
  instagram: 'https://www.instagram.com/aviva.gloria/',
  youtube: 'https://www.youtube.com/@paroquiagloriafor',
  whatsappGrupo: 'https://chat.whatsapp.com/Kqm0VFCLG0B9e0ZZuISikF',
  spotify:
    'https://open.spotify.com/user/31yihj4m6b5qe3onb5o742ovnyey?si=e4f00603f8fa4a07',
};

export const DEV_CREDIT_URL = 'https://felipecavalcante.dev.br';

export const PIX_COPIA_E_COLA =
  '00020126810014br.gov.bcb.pix0132secretaria@paroquiagloria.org.br0223OFERTA EM PROL DO AVIVA5204000053039865802BR5910----------6009FORTALEZA62090505AVIVA630451D9';

export type Serie = {
  src: string;
  title: string;
  pdfUrl?: string;
  photosUrl?: string;
  playlistUrl?: string;
};

export const SERIES: Serie[] = [
  {
    src: '/img/series/serie1.webp',
    title: 'FAROL',
    pdfUrl: '/movimento-aviva-farol.pdf',
    playlistUrl: 'https://open.spotify.com/playlist/6bDHa87vbMKRUGQqemz9M6',
  },
  {
    src: '/img/series/serie2.webp',
    title: 'MESA',
    pdfUrl: '/movimento-aviva-mesa.pdf',
    playlistUrl: 'https://open.spotify.com/playlist/1UWM7VbUdYkGbfqG57SYjy',
  },
  {
    src: '/img/series/serie3.webp',
    title: 'NÃO TENHAM MEDO',
    pdfUrl: '/movimento-aviva-naotenhamedo.pdf',
    photosUrl:
      'https://drive.google.com/drive/folders/1sbzxLMg-v_tVD-uscAIBHKzvylnArPmO?usp=sharing',
    playlistUrl: 'https://open.spotify.com/playlist/1V3iwsRwdZAh6pYi710GMO',
  },
  {
    src: '/img/series/serie-familia.webp',
    title: 'FAMÍLIA',
    pdfUrl: '/movimento-aviva-familia.pdf',
    photosUrl:
      'https://drive.google.com/drive/folders/1vlNMnIdh8P7gF_FBWWMMQ6tQdAAX216H?usp=sharing',
    playlistUrl: 'https://open.spotify.com/playlist/73mHOlO5jFbpqRofRJN0pt',
  },
  {
    src: '/img/series/totus.webp',
    title: 'TOTUS TUUS MARIAE',
    pdfUrl: '/movimento-aviva-totus-tuus-mariae.pdf',
    playlistUrl: 'https://open.spotify.com/playlist/6rl0ImjIAySCvOuNQekMfN',
  },
];

export type Evento = {
  src: string;
  title: string;
  description: string;
  link: string;
  cta?: string;
};

export const EVENTOS: Evento[] = [
  {
    src: '/img/eventos/avivamento.webp',
    title: 'Avivamento',
    description: `O Avivamento é um tempo de promessa cumprida. É quando nos reunimos para permitir que o Espírito Santo reacenda em nós o fogo da fé, cure feridas, desperte carismas e nos impulsione à santidade.

Em 2025, acontecerá nos dias 6 e 7 de dezembro, no Centro Universitário UNI7, em Fortaleza. Serão dois dias de profundo louvor, formação e adoração - o transbordar do que é o Aviva em cada um dos nossos encontros.

É tempo de viver o novo de Deus (de novo e de novo).

O AVIVAMENTO COMEÇOU!!`,
    link: 'https://www.e-inscricao.com/paroquia-nossa-senhora-da-gloria/avivamento-2025',
    cta: 'Inscrição',
  },
  {
    src: '/img/eventos/aviva-camp.webp',
    title: 'Aviva Camp 2025',
    description: '',
    link: 'https://drive.google.com/drive/folders/1DZVcE5SnhNEj8kfyFg0WVoIwb6QMiI23?usp=sharing',
    cta: 'Ver fotos',
  },
];
