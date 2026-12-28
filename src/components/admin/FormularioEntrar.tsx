'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

/** Inicio de sesión del panel con correo y contraseña (usuarios creados en Supabase, sin registro público). */
export function FormularioEntrar({ url, clave }: { url: string; clave: string }) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const datos = new FormData(e.currentTarget);
    setEnviando(true);
    setError(null);
    const supabase = createBrowserClient(url, clave);
    const { error } = await supabase.auth.signInWithPassword({
      email: String(datos.get('correo') ?? '').trim(),
      password: String(datos.get('contrasena') ?? ''),
    });
    if (error) {
      setError(error.status === 429 ? 'Demasiados intentos. Espera unos minutos.' : 'El correo o la contraseña no son correctos.');
      setEnviando(false);
      return;
    }
    router.replace('/admin');
    router.refresh();
  }

  const campo = 'mt-1.5 block w-full rounded-[10px] border border-linea bg-white px-4 py-3 text-[16px] focus:border-kadsup';
  return (
    <form onSubmit={entrar} className="grid gap-5">
      <label className="block text-[15px] font-semibold">
        Correo electrónico
        <input name="correo" type="email" autoComplete="username" required className={campo} />
      </label>
      <label className="block text-[15px] font-semibold">
        Contraseña
        <input name="contrasena" type="password" autoComplete="current-password" required minLength={8} className={campo} />
      </label>
      {error && (
        <p role="alert" className="rounded-lg bg-[#FEF3F2] px-4 py-3 text-[15px] text-[#B42318]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={enviando}
        className="cursor-pointer rounded-[10px] bg-kadsup px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-noche disabled:cursor-wait disabled:opacity-70"
      >
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
