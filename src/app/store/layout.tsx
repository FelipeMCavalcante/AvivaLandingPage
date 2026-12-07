'use client';

import { CartProvider } from './_context/CartContext';
import StoreChrome from './_components/StoreChrome';

export default function StoreLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <CartProvider>
      <StoreChrome>{children}</StoreChrome>
      {modal}
    </CartProvider>
  );
}
