'use client';

import SafeImg from '@/components/ui/SafeImg';
import Link from 'next/link';
import { PLACEHOLDER_IMG, PRODUCT_TYPE_LABEL, formatBRL } from '@/lib/shop';
import type { Product } from '../_services/products';

export default function ProductCard({ product }: { product: Product }) {
  if (!product?.id) return null;

  const image = product.images?.[0] || PLACEHOLDER_IMG;
  const hoverImage = product.images?.[1];

  return (
    <Link
      href={`/store/${product.id}`}
      scroll={false}
      className='group flex flex-col rounded-3xl outline-none'
    >
      <div className='relative aspect-[4/5] overflow-hidden rounded-3xl bg-papel-2'>
        <SafeImg
          src={image}
          alt={product.name}
          loading='lazy'
          className='absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]'
        />
        {hoverImage && (
          <SafeImg
            src={hoverImage}
            alt=''
            loading='lazy'
            className='absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100'
          />
        )}
        <span className='absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-tinta backdrop-blur'>
          {PRODUCT_TYPE_LABEL[product.type] ?? product.type}
        </span>
        <span className='absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-noite py-2.5 text-center text-sm font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
          Ver detalhes
        </span>
      </div>

      <div className='mt-4 flex items-start justify-between gap-3 px-1'>
        <div className='min-w-0'>
          <h3 className='truncate font-semibold text-tinta transition group-hover:text-aviva-escuro'>
            {product.name}
          </h3>
          {product.description && (
            <p className='mt-1 line-clamp-1 text-sm text-tinta-suave'>{product.description}</p>
          )}
        </div>
        <p className='shrink-0 font-display text-lg'>{formatBRL(product.price)}</p>
      </div>
    </Link>
  );
}
