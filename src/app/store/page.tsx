'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ProductType } from '@/app/_types/shop';
import { PRODUCT_TYPE_LABEL } from '@/lib/shop';
import { cn } from '@/lib/utils';
import ProductGrid from './_components/ProductGrid';
import { listProducts, type Product } from './_services/products';

type Filtro = 'todos' | ProductType;

export default function StorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filtro, setFiltro] = useState<Filtro>('todos');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await listProducts();
        setProducts(Array.isArray(data) ? data.filter(Boolean) : []);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // só mostra filtros dos tipos que existem no catálogo
  const tipos = useMemo(
    () => Array.from(new Set(products.map((p) => p.type))) as ProductType[],
    [products]
  );
  const visiveis = filtro === 'todos' ? products : products.filter((p) => p.type === filtro);

  return (
    <>
      <section className='ceu-noite grao overflow-hidden text-white'>
        <div className='container-aviva pb-24 pt-14 sm:pb-28 sm:pt-20'>
          <p className='olho'>Loja Aviva</p>
          <h1 className='mt-5 max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-7xl'>
            Vista o que você <span className='palavra text-chama'>vive</span>.
          </h1>
          <p className='mt-6 max-w-xl text-lg text-nevoa-clara'>
            Camisas e itens do Movimento Aviva. Escolha, finalize o pedido e combine o pagamento
            pelo WhatsApp.
          </p>
        </div>
      </section>

      <section id='produtos' className='container-aviva relative z-10 -mt-12 sm:-mt-14'>
        <div className='rounded-[2rem] bg-white p-5 shadow-cartao sm:p-8 lg:p-10'>
          <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <h2 className='font-display text-2xl'>Produtos</h2>
            {tipos.length > 1 && (
              <div role='group' aria-label='Filtrar por tipo' className='flex flex-wrap gap-2'>
                {(['todos', ...tipos] as Filtro[]).map((t) => (
                  <button
                    key={t}
                    type='button'
                    onClick={() => setFiltro(t)}
                    aria-pressed={filtro === t}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition',
                      filtro === t
                        ? 'bg-noite text-white'
                        : 'bg-papel text-tinta-suave hover:text-tinta'
                    )}
                  >
                    {t === 'todos' ? 'Todos' : PRODUCT_TYPE_LABEL[t] ?? t}
                  </button>
                ))}
              </div>
            )}
          </div>

          {error ? (
            <p className='aviso-erro'>
              Não foi possível carregar os produtos agora. Atualize a página em instantes.
            </p>
          ) : (
            <ProductGrid products={visiveis} loading={loading} />
          )}
        </div>
      </section>
    </>
  );
}
