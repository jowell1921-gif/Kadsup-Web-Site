import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { FormularioEntrar } from '@/components/admin/FormularioEntrar';
import { cerrarSesion } from '@/app/admin/acciones';
import { panelConfigurado, supabaseClavePublica, supabaseUrl } from '@/lib/supabase/configuracion';

export const metadata: Metadata = { title: 'Entrar' };

export default function Entrar({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <section className="mx-auto flex min-h-dvh w-full max-w-[420px] flex-col justify-center px-5 py-16">
      <p className="font-serif text-[22px] text-kadsup">Kadsup</p>
      <h1 className="mt-2 font-serif text-[clamp(32px,6vw,42px)] leading-tight text-noche">Panel de solicitudes</h1>

      <div className="mt-8 rounded-2xl border border-linea bg-white p-6 sm:p-8">
        {panelConfigurado() ? (
          <>
            <Suspense fallback={null}>
              <AvisoPermiso searchParams={searchParams} />
            </Suspense>
            <FormularioEntrar url={supabaseUrl} clave={supabaseClavePublica} />
          </>
        ) : (
          <p className="text-[15px] text-suave">
            El panel todavía no está conectado a la base de datos. Hay que configurar Supabase (ver <code>.env.example</code>).
          </p>
        )}
      </div>
      <Link href="/" className="mt-6 text-[15px] text-suave underline hover:text-kadsup">
        Volver a la web
      </Link>
    </section>
  );
}

async function AvisoPermiso({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (error !== 'sin-permiso') return null;
  return (
    <div role="alert" className="mb-5 rounded-lg bg-[#FEF0C7] px-4 py-3 text-[15px] text-[#7A2E0E]">
      Tu usuario no tiene permiso para ver el panel.
      <form action={cerrarSesion} className="mt-2">
        <button type="submit" className="cursor-pointer font-semibold underline">
          Cerrar sesión y entrar con otro usuario
        </button>
      </form>
    </div>
  );
}
