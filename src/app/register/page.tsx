'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AuthShell from '@/components/auth/AuthShell';
import { supabase } from '@/lib/supabaseClient';
import { errorMessage } from '@/lib/shop';

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const register = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, phone } },
      });
      if (error) throw error;
      router.replace('/store');
    } catch (e: unknown) {
      setErrorMsg(errorMessage(e, 'Erro ao criar conta.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title='Criar conta' subtitle='Cadastre-se para comprar na Loja Aviva.'>
      <form onSubmit={register} className='grid gap-4'>
        {errorMsg && <p className='aviso-erro'>{errorMsg}</p>}
        <div>
          <label htmlFor='reg-nome' className='rotulo'>
            Nome
          </label>
          <input
            id='reg-nome'
            required
            autoComplete='name'
            className='campo'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='reg-tel' className='rotulo'>
            Telefone (WhatsApp)
          </label>
          <input
            id='reg-tel'
            inputMode='tel'
            autoComplete='tel'
            className='campo'
            placeholder='(85) 9xxxx-xxxx'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='reg-email' className='rotulo'>
            E-mail
          </label>
          <input
            id='reg-email'
            type='email'
            required
            autoComplete='email'
            className='campo'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor='reg-senha' className='rotulo'>
            Senha
          </label>
          <input
            id='reg-senha'
            type='password'
            required
            minLength={6}
            autoComplete='new-password'
            className='campo'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className='ajuda'>Mínimo de 6 caracteres.</p>
        </div>
        <button type='submit' disabled={loading} className='btn btn-aviva btn-lg mt-2'>
          {loading ? 'Criando…' : 'Criar conta'}
        </button>
      </form>

      <p className='mt-8 text-center text-sm text-tinta-suave'>
        Já tem conta?{' '}
        <Link href='/login' className='font-semibold text-aviva-escuro hover:underline'>
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
