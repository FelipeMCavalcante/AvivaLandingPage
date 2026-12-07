'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PIX_COPIA_E_COLA } from '@/lib/site';
import { cn } from '@/lib/utils';

type CopyState = 'idle' | 'ok' | 'erro';

export default function Santos() {
  const [state, setState] = useState<CopyState>('idle');

  const handleCopy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PIX_COPIA_E_COLA);
      ok = true;
    } catch (err) {
      console.error('Clipboard API falhou → tentando fallback:', err);
      const input = document.createElement('textarea');
      input.value = PIX_COPIA_E_COLA;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try {
        ok = document.execCommand('copy');
      } catch (fallbackErr) {
        console.error('execCommand falhou:', fallbackErr);
      }
      document.body.removeChild(input);
    }
    setState(ok ? 'ok' : 'erro');
    setTimeout(() => setState('idle'), ok ? 2500 : 6000);
  };

  return (
    <section id='Santos' className='relative isolate overflow-hidden bg-noite py-20 text-white sm:py-28'>
      <img
        src='/img/momentos/oracao.webp'
        alt=''
        aria-hidden
        className='absolute inset-0 -z-10 h-full w-full object-cover opacity-20'
      />
      <div className='absolute inset-0 -z-10 bg-gradient-to-r from-noite via-noite/90 to-noite/60' />

      <div className='container-aviva grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20'>
        <div>
          <p className='olho'>Benfeitoria</p>
          <h2 className='titulo mt-5'>
            A sua doação nos faz ir <span className='palavra text-chama'>além</span>.
          </h2>
          <p className='mt-6 max-w-[52ch] text-lg leading-relaxed text-nevoa-clara'>
            Contribua com a evangelização promovida pelo nosso movimento pelo{' '}
            <strong className='font-semibold text-white'>QR Code</strong> ou pela{' '}
            <strong className='font-semibold text-white'>chave copia e cola</strong>. A oferta vai
            para a conta da paróquia, em prol do Aviva.
          </p>

          <div className='mt-9 max-w-xl rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur'>
            <p
              className={cn(
                'select-all px-3 pt-2 font-mono text-xs text-nevoa',
                state === 'erro' ? 'break-all' : 'truncate'
              )}
              title={PIX_COPIA_E_COLA}
            >
              {PIX_COPIA_E_COLA}
            </p>
            <button
              type='button'
              onClick={handleCopy}
              className={cn(
                'btn btn-lg mt-2 w-full',
                state === 'ok' ? 'bg-emerald-400 text-noite' : 'btn-chama'
              )}
            >
              {state === 'ok' ? (
                <>
                  <Check className='h-4 w-4' /> Chave Pix copiada!
                </>
              ) : (
                <>
                  <Copy className='h-4 w-4' /> Copiar chave Pix
                </>
              )}
            </button>
          </div>
          <p role='status' aria-live='polite' className='mt-3 min-h-[1.25rem] text-sm text-chama'>
            {state === 'erro' && 'Não foi possível copiar automaticamente. Selecione o código acima e copie manualmente.'}
          </p>
        </div>

        <figure className='mx-auto w-full max-w-[320px]'>
          <div className='rounded-[2rem] bg-white p-5 shadow-brilho'>
            <img
              src='/qr-pix.png'
              alt='QR Code Pix para doação ao Movimento Aviva'
              className='aspect-square w-full'
            />
          </div>
          <figcaption className='mt-4 text-center text-sm text-nevoa'>
            Abra o app do seu banco e escaneie
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
