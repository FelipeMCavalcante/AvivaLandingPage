'use client';

import { ArrowLeft, ArrowRight, Download, Images } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaSpotify } from 'react-icons/fa';
import { CloseButton, Modal } from '@/components/ui/Overlay';
import { SERIES, type Serie as SerieT } from '@/lib/site';

export default function Serie() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<SerieT | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section id='Serie' className='ceu-noite overflow-hidden py-20 text-white sm:py-28'>
      <div className='container-aviva'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
          <div className='max-w-2xl'>
            <p className='olho'>Séries</p>
            <h2 className='titulo mt-5'>
              Cada série, um <span className='palavra text-chama'>caminho</span>.
            </h2>
            <p className='mt-5 text-lg text-nevoa-clara'>
              Todas as séries do movimento Aviva e seu direcionamento. Toque em uma capa para ouvir a
              playlist, ver as fotos e baixar o material.
            </p>
          </div>

          <div className='flex gap-2'>
            <button
              type='button'
              onClick={() => scrollBy(-1)}
              disabled={edges.start}
              aria-label='Séries anteriores'
              className='grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-white disabled:opacity-30'
            >
              <ArrowLeft className='h-5 w-5' />
            </button>
            <button
              type='button'
              onClick={() => scrollBy(1)}
              disabled={edges.end}
              aria-label='Próximas séries'
              className='grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:border-white disabled:opacity-30'
            >
              <ArrowRight className='h-5 w-5' />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateEdges}
        className='sem-barra mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 xl:px-[calc((100vw_-_80rem)/2_+_2rem)] xl:scroll-px-[calc((100vw_-_80rem)/2_+_2rem)] scroll-px-5 sm:scroll-px-8'
      >
        {SERIES.map((s, i) => (
          <button
            key={s.title}
            type='button'
            onClick={() => setSelected(s)}
            className='group w-[72%] shrink-0 snap-start text-left sm:w-[42%] lg:w-[23%]'
          >
            <div className='relative aspect-[6/7] overflow-hidden rounded-2xl bg-noite-2 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-1 group-hover:ring-chama/60'>
              <img
                src={s.src}
                alt={`Capa da série ${s.title}`}
                loading='lazy'
                className='h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]'
              />
            </div>
            <div className='mt-4 flex items-baseline justify-between gap-3'>
              <h3 className='font-display text-lg leading-tight'>{s.title}</h3>
              <span className='font-serif text-lg italic text-nevoa tabular-nums'>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <p className='mt-1 text-sm text-nevoa transition group-hover:text-chama'>
              Ver série →
            </p>
          </button>
        ))}
      </div>

      {selected && <SerieModal serie={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function SerieModal({ serie, onClose }: { serie: SerieT; onClose: () => void }) {
  return (
    <Modal onClose={onClose} dark labelledBy='serie-titulo' className='max-w-3xl'>
      <CloseButton
        onClick={onClose}
        className='absolute right-3 top-3 z-10 bg-noite/60 text-white hover:bg-noite hover:text-white'
      />
      <div className='grid sm:grid-cols-[1fr_1.1fr]'>
        <div className='relative aspect-[6/5] sm:aspect-auto'>
          <img src={serie.src} alt='' className='absolute inset-0 h-full w-full object-cover' />
          <div className='absolute inset-0 bg-gradient-to-t from-noite via-noite/10 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-noite' />
        </div>

        <div className='flex flex-col gap-6 p-7 sm:p-9'>
          <div>
            <p className='olho'>Série</p>
            <h2 id='serie-titulo' className='mt-3 font-display text-4xl leading-none'>
              {serie.title}
            </h2>
          </div>

          <div className='grid gap-3'>
            {serie.playlistUrl && (
              <a
                href={serie.playlistUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#1DB954]/60 hover:bg-white/10'
              >
                <FaSpotify className='h-8 w-8 shrink-0 text-[#1DB954]' />
                <span>
                  <span className='block font-semibold'>Ouvir a playlist</span>
                  <span className='text-sm text-nevoa'>No Spotify</span>
                </span>
              </a>
            )}

            {serie.photosUrl && (
              <a
                href={serie.photosUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-aviva-claro/60 hover:bg-white/10'
              >
                <Images className='h-8 w-8 shrink-0 text-aviva-claro' />
                <span>
                  <span className='block font-semibold'>Ver as fotos</span>
                  <span className='text-sm text-nevoa'>Álbum no Google Drive</span>
                </span>
              </a>
            )}
          </div>

          {serie.pdfUrl && (
            <a href={serie.pdfUrl} download className='btn btn-chama btn-lg mt-auto'>
              <Download className='h-4 w-4' />
              Baixar o direcionamento
            </a>
          )}
        </div>
      </div>
    </Modal>
  );
}
