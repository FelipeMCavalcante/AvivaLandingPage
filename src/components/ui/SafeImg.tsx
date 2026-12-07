'use client';

import { useState } from 'react';
import { PLACEHOLDER_IMG } from '@/lib/shop';

/** <img> que troca para o placeholder se a URL do produto falhar. */
export default function SafeImg({
  src,
  alt,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement> & { src?: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  const finalSrc = !src || failed === src ? PLACEHOLDER_IMG : src;
  return <img {...rest} src={finalSrc} alt={alt ?? ''} onError={() => setFailed(src ?? null)} />;
}
