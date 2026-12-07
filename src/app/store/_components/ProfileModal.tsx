'use client';

import { useState } from 'react';
import { CloseButton, Modal } from '@/components/ui/Overlay';
import { supabase } from '@/lib/supabaseClient';
import { errorMessage } from '@/lib/shop';

export default function ProfileModal({
  initialName,
  initialPhone,
  email,
  onClose,
  onSaved,
}: {
  initialName: string;
  initialPhone: string;
  email: string | null;
  onClose: () => void;
  onSaved: (name: string, phone: string) => void;
}) {
  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState(initialPhone);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr(null);
    try {
      const { error } = await supabase.auth.updateUser({ data: { name, phone } });
      if (error) throw error;
      onSaved(name, phone);
      onClose();
    } catch (e) {
      setErr(errorMessage(e, 'Não foi possível salvar.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal onClose={onClose} labelledBy='perfil-titulo' className='max-w-sm'>
      <CloseButton onClick={onClose} className='absolute right-3 top-3' />
      <form onSubmit={save} className='p-7'>
        <h2 id='perfil-titulo' className='font-display text-2xl'>
          Meu perfil
        </h2>
        <p className='mt-1 text-sm text-tinta-suave'>{email ?? '—'}</p>

        {err && <p className='aviso-erro mt-5'>{err}</p>}

        <div className='mt-6 grid gap-4'>
          <div>
            <label htmlFor='perfil-nome' className='rotulo'>
              Nome
            </label>
            <input
              id='perfil-nome'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='campo'
              placeholder='Seu nome'
              autoComplete='name'
            />
          </div>
          <div>
            <label htmlFor='perfil-tel' className='rotulo'>
              Telefone (WhatsApp)
            </label>
            <input
              id='perfil-tel'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className='campo'
              placeholder='(85) 9xxxx-xxxx'
              inputMode='tel'
              autoComplete='tel'
            />
            <p className='ajuda'>Usamos para avisar sobre o seu pedido.</p>
          </div>
        </div>

        <button type='submit' disabled={saving} className='btn btn-aviva btn-lg mt-6 w-full'>
          {saving ? 'Salvando…' : 'Salvar'}
        </button>
      </form>
    </Modal>
  );
}
