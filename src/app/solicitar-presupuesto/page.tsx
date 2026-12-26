import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import { Phone } from 'lucide-react';
import { BloquePresupuesto } from '@/components/forms/BloquePresupuesto';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Solicitar presupuesto sin compromiso',
  descripcion: `Cuéntanos el trabajo que necesitas en tu casa y te preparamos un presupuesto gratuito y sin compromiso en ${negocio.zona}.`,
  ruta: '/solicitar-presupuesto',
});

const pasos = ['Cuéntanos qué necesitas', 'Recibe tu presupuesto sin compromiso', 'Concertamos el trabajo y realizamos la instalación'];

export default function SolicitarPresupuesto() {
  return (
    <section className="cuadricula border-t border-linea pt-12 pb-24">
      <Contenedor className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div className="entrada lg:sticky lg:top-8 lg:self-start">
          <h1 className="font-serif text-[clamp(38px,4.6vw,60px)] leading-[1.05] text-kadsup">Pide tu presupuesto</h1>
          <p className="mt-5 max-w-[26em] text-[19px] text-suave">
            Gratuito y sin compromiso. Cuanto mejor nos expliques el trabajo, más ajustado será.
          </p>
          <ol className="mt-9 grid gap-4">
            {pasos.map((p, i) => (
              <li key={p} className="flex items-center gap-4">
                <span aria-hidden="true" className="flex size-10 flex-none items-center justify-center rounded-full bg-kadsup font-serif text-lg text-white">{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
          <a href={negocio.telefono.enlace} className="mt-10 inline-flex items-center gap-3 text-[17px] font-semibold text-kadsup hover:underline">
            <Phone className="size-5" aria-hidden="true" />
            ¿Prefieres llamar? {negocio.telefono.visible}
          </a>
        </div>
        {/* Sin revelado al scroll: está en la primera pantalla y debe verse sin esperar al JavaScript */}
        <div className="entrada">
          <BloquePresupuesto />
        </div>
      </Contenedor>
    </section>
  );
}
