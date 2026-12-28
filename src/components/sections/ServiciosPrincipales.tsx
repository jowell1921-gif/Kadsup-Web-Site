import Image from 'next/image';
import Link from 'next/link';
import type { Foto, Servicio } from '@/types/servicio';
import { CabeceraSeccion, Contenedor } from '@/components/ui/Seccion';
import { rutaServicio, serviciosPrincipales } from '@/content/servicios';

/** Tarjeta de servicio principal: foto con rótulo de placa. */
export function ServiceCard({ servicio, foto = servicio.imagen }: { servicio: Servicio; foto?: Foto }) {
  return (
    <Link href={rutaServicio(servicio.slug)} className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] bg-niebla">
        {foto && (
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            placeholder="blur"
          />
        )}
      </div>
      <div className="relative mx-3 -mt-9 rounded-[10px] border-2 border-white bg-kadsup px-4.5 py-4 text-white outline outline-kadsup transition-colors group-hover:bg-noche group-hover:outline-noche">
        <h3 className="font-serif text-[21px] leading-[1.15]">{servicio.nombre}</h3>
      </div>
      <p className="px-3.5 pt-4 text-[15px] text-suave">{servicio.resumen}</p>
    </Link>
  );
}

export function ServiciosPrincipales() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="pb-24">
      <Contenedor>
        <CabeceraSeccion
          id="servicios-titulo"
          titulo="Los servicios que más nos piden"
          descripcion="Elige el tuyo y verás qué incluye, qué no y cómo pedir presupuesto."
        />
        <div data-revelar-grupo className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {serviciosPrincipales.map((s) => (
            <ServiceCard key={s.slug} servicio={s} foto={s.fotoPortada} />
          ))}
        </div>
      </Contenedor>
    </section>
  );
}
