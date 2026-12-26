import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import { ServiceCard } from '@/components/sections/ServiciosPrincipales';
import { FichaServicio } from '@/components/sections/PlanoTecnico';
import { Boton } from '@/components/ui/Boton';
import { Contenedor } from '@/components/ui/Seccion';
import { categorias, serviciosDeCategoria } from '@/content/servicios';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Servicios de instalación y manitas en Madrid',
  descripcion: 'Catálogo completo: televisores, termos, campanas, tendederos, sellado de baños, electrodomésticos, lámparas, muebles y más.',
  ruta: '/servicios',
});

export default function Catalogo() {
  return (
    <section className="pt-6 pb-24">
      <Contenedor>
        <div className="entrada">
          <h1 className="font-serif text-[clamp(38px,4.6vw,64px)] leading-[1.05] text-kadsup">Servicios</h1>
          <p className="mt-4 max-w-[34em] text-[19px] text-suave">Doce servicios para tu casa en Madrid. Entra en cada uno para ver qué incluye y qué no.</p>
          <div className="mt-7">
            <Boton href="/solicitar-presupuesto">Solicitar presupuesto</Boton>
          </div>
        </div>
        {categorias.map((c) => (
          <div key={c.id} className="mt-20">
            <h2 data-revelar className="mb-8 font-serif text-[clamp(30px,3.2vw,42px)] text-kadsup">{c.nombre}</h2>
            {c.id === 'principales' ? (
              <div data-revelar-grupo className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {serviciosDeCategoria(c.id).map((s) => <ServiceCard key={s.slug} servicio={s} />)}
              </div>
            ) : (
              <div data-revelar-grupo className="grid gap-px bg-linea ring-1 ring-linea sm:grid-cols-2 lg:grid-cols-4">
                {serviciosDeCategoria(c.id).map((s) => <FichaServicio key={s.slug} servicio={s} />)}
              </div>
            )}
          </div>
        ))}
      </Contenedor>
    </section>
  );
}
