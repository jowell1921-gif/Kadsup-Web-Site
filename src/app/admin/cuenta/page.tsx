import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CabeceraPanel } from '@/components/admin/CabeceraPanel';
import { FormularioContrasena, FormularioCorreo } from '@/components/admin/FormularioCuenta';
import { Contenedor } from '@/components/ui/Seccion';
import { exigirAdministrador } from '@/lib/solicitudes/acceso';

export const metadata: Metadata = { title: 'Cuenta' };

export default function Cuenta() {
  return (
    <Suspense fallback={<p className="p-10 text-center text-suave">Cargando…</p>}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const { correo } = await exigirAdministrador();
  return (
    <>
      <CabeceraPanel correo={correo} />
      <Contenedor className="max-w-[640px] py-10">
        <h1 className="font-serif text-[clamp(30px,5vw,40px)] leading-tight text-noche">Cuenta</h1>
        <p className="mt-2 text-suave">Correo y contraseña con los que se entra al panel.</p>

        <section aria-labelledby="titulo-correo" className="mt-8 rounded-2xl border border-linea bg-white p-6 sm:p-8">
          <h2 id="titulo-correo" className="mb-5 text-xl font-semibold">Cambiar el correo</h2>
          <FormularioCorreo correoActual={correo} />
        </section>

        <section aria-labelledby="titulo-contrasena" className="mt-6 rounded-2xl border border-linea bg-white p-6 sm:p-8">
          <h2 id="titulo-contrasena" className="mb-5 text-xl font-semibold">Cambiar la contraseña</h2>
          <FormularioContrasena />
        </section>
      </Contenedor>
    </>
  );
}
