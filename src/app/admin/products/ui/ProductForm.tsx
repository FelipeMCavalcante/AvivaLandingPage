'use client';

import { ImageOff, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PRODUCT_TYPE_LABEL, formatBRL } from '@/lib/shop';
import { cn } from '@/lib/utils';
import type { Product, ProductType } from '@/app/_types/shop';

type Payload = {
  name: string;
  description: string;
  price: number;
  type: ProductType;
  images: string[];
  sizes: string[] | null;
  active: boolean;
};

const SUGESTOES_TAMANHO = ['PP', 'P', 'M', 'G', 'GG', 'XG'];

export default function ProductForm({
  initial,
  onSubmit,
  saving,
}: {
  initial?: Partial<Product>;
  onSubmit: (payload: Payload) => Promise<void>;
  saving: boolean;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [price, setPrice] = useState<string>(initial?.price != null ? String(initial.price) : '');
  const [type, setType] = useState<ProductType>((initial?.type as ProductType) ?? 'outro');
  const [imagesText, setImagesText] = useState((initial?.images ?? []).join('\n'));
  const [sizes, setSizes] = useState<string[]>(initial?.sizes ?? []);
  const [novoTamanho, setNovoTamanho] = useState('');
  const [active, setActive] = useState<boolean>(initial?.active ?? true);

  const images = useMemo(
    () =>
      imagesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    [imagesText]
  );

  const toggleSize = (s: string) =>
    setSizes((curr) => (curr.includes(s) ? curr.filter((x) => x !== s) : [...curr, s]));

  const addCustomSize = () => {
    const s = novoTamanho.trim();
    if (s && !sizes.includes(s)) setSizes((c) => [...c, s]);
    setNovoTamanho('');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      name,
      description,
      price: Number(price.replace(',', '.')) || 0,
      type,
      images,
      sizes: type === 'roupa' ? sizes : null,
      active,
    });
  };

  return (
    <form onSubmit={submit} className='grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]'>
      <div className='space-y-6'>
        <section className='cartao space-y-5 p-6'>
          <h2 className='font-semibold'>Informações</h2>
          <div>
            <label htmlFor='pf-nome' className='rotulo'>
              Nome
            </label>
            <input id='pf-nome' required className='campo' value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor='pf-desc' className='rotulo'>
              Descrição
            </label>
            <textarea
              id='pf-desc'
              className='campo min-h-[120px]'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className='grid gap-5 sm:grid-cols-2'>
            <div>
              <label htmlFor='pf-preco' className='rotulo'>
                Preço (R$)
              </label>
              <input
                id='pf-preco'
                inputMode='decimal'
                required
                className='campo'
                placeholder='0,00'
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div>
              <span className='rotulo'>Tipo</span>
              <div role='radiogroup' className='grid grid-cols-3 gap-1 rounded-xl bg-papel p-1'>
                {(['roupa', 'acessorio', 'outro'] as ProductType[]).map((t) => (
                  <button
                    key={t}
                    type='button'
                    role='radio'
                    aria-checked={type === t}
                    onClick={() => setType(t)}
                    className={cn(
                      'rounded-lg py-2 text-sm font-medium transition',
                      type === t ? 'bg-white text-tinta shadow-sm' : 'text-tinta-suave hover:text-tinta'
                    )}
                  >
                    {PRODUCT_TYPE_LABEL[t]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {type === 'roupa' && (
          <section className='cartao p-6'>
            <h2 className='font-semibold'>Tamanhos</h2>
            <p className='ajuda'>Clique para marcar os tamanhos disponíveis.</p>
            <div className='mt-4 flex flex-wrap gap-2'>
              {Array.from(new Set([...SUGESTOES_TAMANHO, ...sizes])).map((s) => (
                <button
                  key={s}
                  type='button'
                  onClick={() => toggleSize(s)}
                  aria-pressed={sizes.includes(s)}
                  className={cn(
                    'h-11 min-w-11 rounded-xl border px-3 text-sm font-semibold transition',
                    sizes.includes(s) ? 'border-noite bg-noite text-white' : 'border-tinta/15 hover:border-tinta/50'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className='mt-4 flex gap-2'>
              <input
                className='campo py-2.5'
                placeholder='Outro tamanho (ex.: Infantil 10)'
                value={novoTamanho}
                onChange={(e) => setNovoTamanho(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomSize();
                  }
                }}
              />
              <button type='button' onClick={addCustomSize} className='btn btn-vazado shrink-0'>
                <Plus className='h-4 w-4' /> Adicionar
              </button>
            </div>
            {sizes.length > 0 && (
              <p className='mt-4 text-sm text-tinta-suave'>
                Ordem na loja: <span className='font-medium text-tinta'>{sizes.join(' · ')}</span>
              </p>
            )}
          </section>
        )}

        <section className='cartao p-6'>
          <h2 className='font-semibold'>Imagens</h2>
          <label htmlFor='pf-imgs' className='ajuda mb-3 block'>
            Cole uma URL por linha. A primeira é a capa.
          </label>
          <textarea
            id='pf-imgs'
            className='campo min-h-[110px] font-mono text-xs'
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            placeholder='https://…'
          />
          {images.length > 0 && (
            <ul className='mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4'>
              {images.map((src, i) => (
                <li key={src + i} className='relative aspect-square overflow-hidden rounded-xl bg-papel'>
                  <Thumb src={src} />
                  {i === 0 && (
                    <span className='absolute left-1.5 top-1.5 rounded-md bg-noite px-1.5 py-0.5 text-[10px] font-semibold text-white'>
                      Capa
                    </span>
                  )}
                  <button
                    type='button'
                    onClick={() => setImagesText(images.filter((_, j) => j !== i).join('\n'))}
                    aria-label='Remover imagem'
                    className='absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-tinta hover:bg-white'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Coluna lateral: publicação + prévia */}
      <aside className='space-y-6 xl:sticky xl:top-6'>
        <section className='cartao p-6'>
          <h2 className='font-semibold'>Publicação</h2>
          <label className='mt-4 flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-papel px-4 py-3'>
            <span>
              <span className='block text-sm font-semibold'>Produto ativo</span>
              <span className='text-xs text-tinta-suave'>Aparece na loja para os clientes</span>
            </span>
            <input
              type='checkbox'
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className='h-5 w-5 accent-aviva'
            />
          </label>
          <button type='submit' disabled={saving} className='btn btn-aviva btn-lg mt-5 w-full'>
            {saving ? 'Salvando…' : 'Salvar produto'}
          </button>
          <Link href='/admin/products' className='mt-2 block py-2 text-center text-sm text-tinta-suave hover:text-tinta'>
            Cancelar
          </Link>
        </section>

        <section>
          <p className='mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-tinta-suave'>Prévia na loja</p>
          <div className='cartao p-4'>
            <div className='relative aspect-[4/5] overflow-hidden rounded-2xl bg-papel-2'>
              {images[0] ? <Thumb key={images[0]} src={images[0]} /> : null}
            </div>
            <div className='mt-3 flex items-start justify-between gap-3'>
              <p className='font-semibold'>{name || 'Nome do produto'}</p>
              <p className='shrink-0 font-display'>{formatBRL(Number(price.replace(',', '.')) || 0)}</p>
            </div>
          </div>
        </section>
      </aside>
    </form>
  );
}

function Thumb({ src }: { src: string }) {
  const [broken, setBroken] = useState(false);
  if (broken)
    return (
      <div className='grid h-full w-full place-items-center text-tinta-suave'>
        <ImageOff className='h-5 w-5' />
      </div>
    );
  return <img src={src} alt='' onError={() => setBroken(true)} className='h-full w-full object-cover' />;
}
