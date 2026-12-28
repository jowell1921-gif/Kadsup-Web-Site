import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import { MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { CanalesContacto } from '@/components/ui/CanalesContacto';
import { BloquePresupuesto } from '@/components/forms/BloquePresupuesto';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Contacto',
  descripcion: `Contacta con Kadsup por teléfono o con el formulario. Instalaciones, montajes y reparaciones en ${negocio.zona}.`,
  ruta: '/contacto',
});

/** Tarjeta informativa con el mismo formato que los canales de contacto (icono arriba, texto debajo). */
function Canal({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <li className="flex flex-col items-center justify-center gap-3 bg-white p-8 text-center">
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-niebla text-kadsup">{icono}</span>
      <div>
        <h2 className="font-semibold text-noche">{titulo}</h2>
        <div className="mt-1 text-[15px] text-suave">{children}</div>
      </div>
    </li>
  );
}

export default function Contacto() {
  return (
    <>
      <section className="pt-10 pb-14">
        <Contenedor>
          <div className="entrada">
            <h1 className="font-serif text-[clamp(38px,4.6vw,64px)] leading-[1.05] text-kadsup">Contacto</h1>
            <p className="mt-4 max-w-[32em] text-[19px] text-suave">Cuéntanos qué necesitas. Te respondemos con un presupuesto sin compromiso.</p>
          </div>
          <ul data-revelar-grupo className="mt-10 grid gap-px bg-linea ring-1 ring-linea sm:grid-cols-2 lg:grid-cols-4">
            <CanalesContacto />
            <Canal icono={<MapPin className="size-8" />} titulo="Zona de trabajo">
              {negocio.zona}. Vamos a tu domicilio.
            </Canal>
          </ul>
        </Contenedor>
      </section>
      <section aria-labelledby="formulario-titulo" className="cuadricula border-t border-linea py-16">
        <Contenedor>
          <div className="mx-auto max-w-[880px]">
            <h2 id="formulario-titulo" className="mb-8 font-serif text-[clamp(30px,3.2vw,42px)] text-kadsup">Solicita tu presupuesto</h2>
            <div data-revelar>
              <BloquePresupuesto />
            </div>
          </div>
        </Contenedor>
      </section>
    </>
  );
}
