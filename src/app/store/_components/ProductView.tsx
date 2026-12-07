'use client';

import SafeImg from '@/components/ui/SafeImg';
import { Check, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PLACEHOLDER_IMG, PRODUCT_TYPE_LABEL, formatBRL } from '@/lib/shop';
import { cn } from '@/lib/utils';
import { useCart } from '../_context/CartContext';
import type { Product } from '../_services/products';

type Props = {
  product: Product;
  mode?: 'modal' | 'page';
  onClose?: () => void;
};

export default function ProductView({ product, mode = 'page', onClose }: Props) {
  const { addItem } = useCart();

  const images = useMemo(() => (product.images?.length ? product.images : [PLACEHOLDER_IMG]), [product.images]);
  const [activeImg, setActiveImg] = useState(images[0]);

  const isClothing = product.type === 'roupa';
  const sizes = (product.sizes ?? []) as string[];
  const [size, setSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);

  const handleAdd = () => {
    if (isClothing && !size) {
      setSizeError(true);
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      description: product.description,
      price: Number(product.price),
      images: product.images ?? [],
      type: product.type,
      size: isClothing ? size : null,
    });
    if (mode === 'modal' && onClose) onClose();
  };

  return (
    <div
      className={cn(
        'grid gap-8 lg:grid-cols-2 lg:gap-12',
        mode === 'modal' ? 'p-5 sm:p-8' : 'container-aviva py-10 sm:py-14'
      )}
    >
      {/* Galeria */}
      <div className='space-y-3'>
        <div className='relative aspect-square overflow-hidden rounded-3xl bg-papel-2'>
          <SafeImg src={activeImg} alt={product.name} className='h-full w-full object-cover' />
        </div>
        {images.length > 1 && (
          <div className='sem-barra flex gap-3 overflow-x-auto'>
            {images.map((img, i) => (
              <button
                key={img + i}
                type='button'
                onClick={() => setActiveImg(img)}
                aria-label={`Ver imagem ${i + 1}`}
                aria-pressed={activeImg === img}
                className={cn(
                  'h-20 w-20 shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 transition',
                  activeImg === img ? 'ring-aviva' : 'ring-transparent opacity-70 hover:opacity-100'
                )}
              >
                <SafeImg src={img} alt='' className='h-full w-full object-cover' />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Informações */}
      <div className='flex flex-col'>
        <span className='self-start rounded-full bg-aviva/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-aviva-escuro'>
          {PRODUCT_TYPE_LABEL[product.type] ?? 'Produto'}
        </span>

        <h1 className='mt-4 font-display text-3xl leading-[1.02] sm:text-4xl lg:text-5xl'>
          {product.name}
        </h1>
        <p className='mt-4 font-display text-2xl text-aviva-escuro'>{formatBRL(product.price)}</p>

        {product.description && (
          <p className='mt-6 whitespace-pre-line leading-relaxed text-tinta-suave'>
            {product.description}
          </p>
        )}

        {isClothing && (
          <fieldset className='mt-8 border-t border-tinta/10 pt-6'>
            <legend className='sr-only'>Tamanho</legend>
            <div className='flex items-baseline justify-between'>
              <p className='text-sm font-semibold'>Tamanho</p>
              {size && <p className='text-sm text-tinta-suave'>Selecionado: {size}</p>}
            </div>
            <div className='mt-3 flex flex-wrap gap-2'>
              {sizes.map((s) => (
                <button
                  key={s}
                  type='button'
                  onClick={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  aria-pressed={size === s}
                  className={cn(
                    'h-12 min-w-12 rounded-xl border px-4 text-sm font-semibold transition',
                    size === s
                      ? 'border-noite bg-noite text-white'
                      : 'border-tinta/15 bg-white hover:border-tinta/50'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && (
              <p role='alert' className='mt-3 text-sm font-medium text-red-600'>
                Selecione um tamanho para continuar.
              </p>
            )}
          </fieldset>
        )}

        <div className='mt-8 flex gap-3 border-t border-tinta/10 pt-6 lg:mt-auto'>
          <button type='button' onClick={handleAdd} className='btn btn-aviva btn-lg flex-1'>
            <ShoppingBag className='h-5 w-5' />
            Adicionar ao carrinho
          </button>
          {mode === 'modal' && onClose && (
            <button type='button' onClick={onClose} className='btn btn-vazado btn-lg'>
              Fechar
            </button>
          )}
        </div>

        <p className='mt-5 flex items-center gap-2 text-sm text-tinta-suave'>
          <Check className='h-4 w-4 text-emerald-600' /> Pagamento combinado pelo WhatsApp ao
          finalizar o pedido
        </p>
      </div>
    </div>
  );
}
