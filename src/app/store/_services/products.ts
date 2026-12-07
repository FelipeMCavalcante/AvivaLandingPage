import { supabase } from '@/lib/supabaseClient';
import type { Product } from '@/app/_types/shop';
import { PRODUCT_COLUMNS, normalizeProduct } from '@/lib/shop';

type Row = Record<string, unknown>;

export async function listProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return ((data ?? []) as Row[]).map(normalizeProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('id', id)
    .single();

  if (error) {
    // “no rows” no PostgREST costuma vir como PGRST116
    const code = (error as unknown as { code?: string })?.code;
    if (code === 'PGRST116') return null;
    throw error;
  }

  if (!data) return null;
  return normalizeProduct(data as Row);
}

export type { Product };
