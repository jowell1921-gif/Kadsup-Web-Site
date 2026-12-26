import Image from 'next/image';
import Link from 'next/link';
import { CabeceraSeccion, Contenedor } from '@/components/ui/Seccion';
import { rutaServicio, serviciosComplementarios } from '@/content/servicios';

/** Cuadrícula de los ocho servicios complementarios: foto si la hay, si no, pared de azulejo. */
export function ServiciosComplementarios() {
  return (
    <section aria-labelledby="complementarios-titulo" className="bg-niebla py-24">
      <Contenedor>
        <CabeceraSeccion
          id="complementarios-titulo"
          titulo="Más trabajos para tu casa"
          descripcion="Siempre sobre tomas y puntos de luz existentes, y con anclajes pensados para tu pared."
        />
        <ul data-revelar-grupo className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {serviciosComplementarios.map((s) => (
            <li key={s.slug}>
              <Link
                href={rutaServicio(s.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#d5ddeb] bg-white transition-colors hover:border-kadsup"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {s.imagen ? (
                    <Image
                      src={s.imagen.src}
                      alt={s.imagen.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      placeholder="blur"
                    />
                  ) : (
                    <span aria-hidden="true" className="azulejo azulejo-vivo absolute inset-0" />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 px-5.5 py-5">
                  <h3 className="text-lg leading-tight font-semibold group-hover:text-kadsup">{s.nombre}</h3>
                  <p className="text-sm text-suave">{s.resumen}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
