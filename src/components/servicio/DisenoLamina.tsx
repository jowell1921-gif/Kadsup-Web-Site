/**
 * Plantilla "lámina": ficha técnica sobre cuadrícula de plano (de la propuesta 2).
 * Pensada para los servicios con conexiones (termos, placas, lavadoras, lámparas),
 * donde importa dejar claro qué entra y qué no.
 */
import { Contenedor } from '@/components/ui/Seccion';
import type { ReactNode } from 'react';
import type { Foto, Servicio } from '@/types/servicio';
import { AccionesServicio, CarruselServicio, CtaServicio, FotoMarco, ListaMarcada, Migas, PreguntasServicio, Relacionados } from './comunes';

/** Foto enmarcada como una lámina, con cotas que se dibujan al aparecer. */
function FotoLamina({ foto, rotulo, prioridad = false, sizes, proporcion = 'aspect-[4/5]', marco, leyenda }: { foto?: Foto; rotulo: string; prioridad?: boolean; sizes: string; proporcion?: string; marco?: ReactNode; leyenda?: string }) {
  return (
    <figure data-revelar className="lamina border border-noche bg-white p-4 sm:p-5">
      <div className="relative pt-7 pr-7">
        {marco ?? (foto && <FotoMarco foto={foto} prioridad={prioridad} sizes={sizes} className={proporcion} />)}
        {/* Cotas: horizontal arriba y vertical a la derecha (ver .cota-h y .cota-v en globals.css) */}
        <span aria-hidden="true" className="cota-h absolute top-2.5 right-7 left-0" />
        <span aria-hidden="true" className="cota-v absolute top-7 right-2.5 bottom-0" />
      </div>
      <figcaption className="mt-4 flex justify-between gap-4 border-t border-linea pt-3 text-[13px] text-suave">
        <span>{leyenda ?? foto?.alt}</span>
        <span className="flex-none">{rotulo}</span>
      </figcaption>
    </figure>
  );
}

export function DisenoLamina({ servicio }: { servicio: Servicio }) {
  const filas = [
    { titulo: 'Incluye', contenido: <ListaMarcada items={servicio.incluye} incluido /> },
    ...(servicio.noIncluye.length ? [{ titulo: 'No incluye', contenido: <ListaMarcada items={servicio.noIncluye} incluido={false} className="text-suave" /> }] : []),
    {
      titulo: 'Condiciones',
      contenido: (
        <ul className="grid gap-2 text-suave">
          {servicio.condiciones.map((c) => <li key={c}>{c}</li>)}
        </ul>
      ),
    },
  ];

  return (
    <>
      <section className="cuadricula border-b border-linea pt-6 pb-20">
        <Contenedor>
          <Migas servicio={servicio} />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_.85fr]">
            <div className="entrada">
              <h1 className="font-serif text-[clamp(38px,4.6vw,62px)] leading-[1.05] text-kadsup">{servicio.nombre} en Madrid</h1>
              <p className="mt-5 max-w-[30em] text-[19px] text-suave">{servicio.resumen}</p>
              <div className="mt-8">
                <AccionesServicio servicio={servicio} />
              </div>
            </div>
            <FotoLamina
              rotulo={servicio.nombreCorto}
              sizes="(min-width: 1024px) 38vw, 100vw"
              leyenda="Fotos de trabajos realizados"
              marco={<CarruselServicio servicio={servicio} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/5]" />}
            />
          </div>
        </Contenedor>
      </section>

      {/* Explicación y situaciones */}
      <section aria-labelledby="explicacion" className="py-20">
        <Contenedor className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div data-revelar-grupo>
            <h2 id="explicacion" className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">El servicio, en detalle</h2>
            {servicio.introduccion.map((p) => (
              <p key={p} className="mt-5 max-w-[36em] text-[17.5px]">{p}</p>
            ))}
          </div>
          <div data-revelar className="self-start border border-noche bg-white">
            <p className="border-b border-noche px-6 py-3 text-[15px] font-semibold">Cuándo lo necesitas</p>
            <ul className="divide-y divide-linea">
              {servicio.situaciones.map((s) => (
                <li key={s} className="px-6 py-4 text-suave">{s}</li>
              ))}
            </ul>
          </div>
        </Contenedor>
      </section>

      {/* Ficha técnica: incluye / no incluye / condiciones */}
      <section aria-labelledby="ficha" className="cuadricula border-y border-linea py-20">
        <Contenedor>
          <h2 id="ficha" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Ficha del trabajo</h2>
          <div data-revelar className="mt-8 border border-noche bg-white">
            {filas.map((f) => (
              <div key={f.titulo} className="grid border-b border-noche last:border-b-0 md:grid-cols-[220px_1fr]">
                <h3 className="border-b border-linea bg-niebla px-6 py-4 font-semibold md:border-r md:border-b-0 md:border-noche">{f.titulo}</h3>
                <div className="px-6 py-5">{f.contenido}</div>
              </div>
            ))}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-noche px-6 py-5 sm:flex-row sm:items-center">
              <p className="text-suave">¿Encaja con tu caso? Te lo confirmamos en el presupuesto.</p>
              <AccionesServicio servicio={servicio} telefono={false} />
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Detalles en imágenes */}
      <section aria-labelledby="detalles" className="py-20">
        <Contenedor>
          <h2 id="detalles" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">En imágenes</h2>
          <div className={`mt-8 grid gap-6 ${servicio.galeria.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {servicio.galeria.slice(0, 6).map((f) => (
              <FotoLamina key={f.alt} foto={f} rotulo={servicio.nombreCorto} sizes="(min-width: 768px) 40vw, 100vw" proporcion="aspect-[4/3]" />
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Proceso en vertical, como una secuencia de montaje */}
      <section aria-labelledby="proceso" className="border-y border-linea bg-white py-20">
        <Contenedor className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <h2 id="proceso" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Paso a paso</h2>
          <ol data-revelar-grupo className="relative grid gap-8 before:absolute before:top-5 before:bottom-5 before:left-5 before:border-l-2 before:border-dashed before:border-claro">
            {servicio.proceso.map((p, i) => (
              <li key={p.titulo} className="relative flex gap-6">
                <span className="z-10 flex size-10 flex-none items-center justify-center rounded-full border-2 border-kadsup bg-white font-semibold text-kadsup">{i + 1}</span>
                <div className="pt-1.5">
                  <h3 className="text-lg font-semibold">{p.titulo}</h3>
                  <p className="mt-1 text-suave">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Contenedor>
      </section>

      <section className="py-20">
        <Contenedor>
          <div className="mx-auto max-w-[900px]">
            <PreguntasServicio servicio={servicio} />
          </div>
        </Contenedor>
      </section>

      <CtaServicio servicio={servicio} />
      <Relacionados servicio={servicio} />
    </>
  );
}
