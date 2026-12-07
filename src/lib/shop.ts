import type { Order, OrderItem, Product, ProductType } from '@/app/_types/shop';

/* ---------- Configurações da loja ---------- */
export const ADMIN_EMAIL = 'felipe.de.moraes.cavalcante@gmail.com';
export const STORE_WHATSAPP = '5585986075881';
export const STORE_WHATSAPP_LABEL = '(85) 98607-5881';
export const PLACEHOLDER_IMG = '/imgLoja/placeholder.svg';

export const isAdminEmail = (email?: string | null) =>
  !!email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

/* ---------- Status de pedido ---------- */
export const ORDER_STATUSES = [
  'aguardando comprovante',
  'em separação',
  'pronto para retirada',
  'entregue',
  'cancelado',
] as const;

type Tone = { label: string; className: string; dot: string };

const STATUS_TONE: Record<string, Tone> = {
  'aguardando comprovante': {
    label: 'Aguardando comprovante',
    className: 'bg-amber-50 text-amber-800 ring-amber-200',
    dot: 'bg-amber-500',
  },
  'em separação': {
    label: 'Em separação',
    className: 'bg-blue-50 text-blue-800 ring-blue-200',
    dot: 'bg-aviva',
  },
  'pronto para retirada': {
    label: 'Pronto para retirada',
    className: 'bg-violet-50 text-violet-800 ring-violet-200',
    dot: 'bg-violet-500',
  },
  // valor antigo, mantido para pedidos já gravados
  pronto: {
    label: 'Pronto',
    className: 'bg-violet-50 text-violet-800 ring-violet-200',
    dot: 'bg-violet-500',
  },
  entregue: {
    label: 'Entregue',
    className: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
  cancelado: {
    label: 'Cancelado',
    className: 'bg-gray-100 text-gray-600 ring-gray-200',
    dot: 'bg-gray-400',
  },
};

export function statusTone(status: string): Tone {
  return (
    STATUS_TONE[status] ?? {
      label: status,
      className: 'bg-gray-100 text-gray-700 ring-gray-200',
      dot: 'bg-gray-400',
    }
  );
}

export const PRODUCT_TYPE_LABEL: Record<ProductType, string> = {
  roupa: 'Roupa',
  acessorio: 'Acessório',
  outro: 'Outro',
};

/* ---------- Formatação ---------- */
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatBRL = (v: number) => brl.format(Number(v) || 0);

export const formatDateTime = (iso: string) =>
  iso
    ? new Date(iso).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

export const formatDate = (iso: string) =>
  iso ? new Date(iso).toLocaleDateString('pt-BR') : '—';

/** Agrupa itens iguais (mesmo produto e tamanho) somando a quantidade. */
export function groupItems<T extends { name: string; size?: string | null; price: number }>(
  items: T[]
) {
  const map = new Map<string, T & { quantity: number }>();
  for (const it of items) {
    const key = `${it.name}-${it.size || ''}`;
    const curr = map.get(key);
    if (curr) curr.quantity++;
    else map.set(key, { ...it, quantity: 1 });
  }
  return Array.from(map.values());
}

/* ---------- Normalização das linhas do Supabase ---------- */
type Row = Record<string, unknown>;

const asString = (v: unknown, fallback = '') => (typeof v === 'string' ? v : fallback);
const asNumber = (v: unknown, fallback = 0) =>
  typeof v === 'number' ? v : Number(v ?? fallback) || fallback;
const asBool = (v: unknown, fallback = false) => (typeof v === 'boolean' ? v : fallback);
const asStringArray = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

function asItems(v: unknown): OrderItem[] {
  if (!Array.isArray(v)) return [];
  return v.map((it) => {
    const r = (it ?? {}) as Row;
    return {
      id: asString(r.id),
      name: asString(r.name),
      price: asNumber(r.price),
      size: typeof r.size === 'string' ? r.size : null,
      images: asStringArray(r.images),
    };
  });
}

export function normalizeOrder(row: Row): Order {
  return {
    id: asString(row.id),
    created_at: asString(row.created_at),
    total: asNumber(row.total),
    status: asString(row.status, 'aguardando comprovante'),
    customer_name: asString(row.customer_name, 'Cliente'),
    customer_phone:
      row.customer_phone === null || typeof row.customer_phone === 'string'
        ? (row.customer_phone as string | null)
        : null,
    items: asItems(row.items),
  };
}

export function normalizeProduct(row: Row): Product {
  return {
    id: asString(row.id),
    name: asString(row.name),
    description: asString(row.description),
    price: asNumber(row.price),
    type: (asString(row.type) as ProductType) || 'outro',
    images: asStringArray(row.images),
    sizes: Array.isArray(row.sizes) ? asStringArray(row.sizes) : null,
    active: asBool(row.active, true),
    created_at: asString(row.created_at),
  };
}

export const ORDER_COLUMNS = 'id,created_at,total,status,customer_name,customer_phone,items';
export const PRODUCT_COLUMNS = 'id,name,description,price,type,images,sizes,active,created_at';

export const errorMessage = (e: unknown, fallback: string) =>
  (e as { message?: string })?.message ?? fallback;
