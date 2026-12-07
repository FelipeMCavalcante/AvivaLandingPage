import { Suspense } from 'react';
import LoginClient from './ui/LoginClient';

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginClient />
    </Suspense>
  );
}

function LoginSkeleton() {
  return (
    <main className='flex min-h-dvh items-center justify-center bg-white px-6'>
      <div className='w-full max-w-sm space-y-4' aria-hidden>
        <div className='h-10 w-32 animate-pulse rounded bg-papel-2' />
        <div className='h-4 w-56 animate-pulse rounded bg-papel-2' />
        <div className='h-12 animate-pulse rounded-xl bg-papel-2' />
        <div className='h-12 animate-pulse rounded-xl bg-papel-2' />
        <div className='h-12 animate-pulse rounded-full bg-papel-2' />
      </div>
    </main>
  );
}
