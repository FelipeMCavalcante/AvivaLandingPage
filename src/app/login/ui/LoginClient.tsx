'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import AuthShell from '@/components/auth/AuthShell';
import { supabase } from '@/lib/supabaseClient';
import { errorMessage } from '@/lib/shop';

export default function LoginClient() {
  const router = useRouter();
  const search = useSearchParams();
  const from = search.get('from') ?? 'store';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.replace(from === 'admin' ? '/admin' : '/store');
    } catch (e: unknown) {
      setErrorMsg(errorMessage(e, 'Erro ao fazer login.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title='Entrar' subtitle='Acesse sua conta para comprar e acompanhar seus pedidos.'>
      <form onSubmit={login} className='grid gap-4'>
        {errorMsg && <p className='aviso-erro'>{errorMsg}</p>}
        <div>
          <label htmlFor='login-email' className='rotulo'>
            E-mail
          </label>
          <input
            id='login-email'
            type='email'
            required
            autoComplete='email'
            className='campo'
            placeholder='voce@email.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='login-senha' className='rotulo'>
            Senha
          </label>
          <input
            id='login-senha'
            type='password'
            required
            autoComplete='current-password'
            className='campo'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type='submit' disabled={loading} className='btn btn-aviva btn-lg mt-2'>
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>

      <p className='mt-8 text-center text-sm text-tinta-suave'>
        Ainda não tem conta?{' '}
        <Link href='/register' className='font-semibold text-aviva-escuro hover:underline'>
          Criar conta
        </Link>
      </p>
    </AuthShell>
  );
}
