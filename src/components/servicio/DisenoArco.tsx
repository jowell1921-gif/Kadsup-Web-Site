/**
 * Plantilla "arco": la misma dirección que la portada. Foto principal en marco de arco,
 * galería en mosaico junto a las situaciones y proceso en línea.
 */
import { Contenedor } from '@/components/ui/Seccion';
import type { Servicio } from '@/types/servicio';
import { AccionesServicio, CarruselServicio, CtaServicio, FotoMarco, ListaMarcada, Migas, PreguntasServicio, Relacionados } from './comunes';

export function DisenoArco({ servicio }: { servicio: Servicio }) {
  // El mosaico muestra tres fotos; el resto de fotos del servicio pasan en el carrusel de cabecera
  const [primera, ...resto] = servicio.galeria.slice(0, 3);
  return (
    <>
      <section className="pt-6 pb-20">
        <Contenedor>
          <Migas servicio={servicio} />
          <div className="mt-8 grid items-center gap-12 md:grid-cols-[1.1fr_.9fr]">
            <div className="entrada">
              <h1 className="font-serif text-[clamp(38px,4.8vw,66px)] leading-[1.04] text-kadsup">{servicio.nombre} en Madrid</h1>
              <p className="mt-5 max-w-[30em] text-[19px] text-suave">{servicio.introduccion[0]}</p>
              <div className="mt-8">
                <AccionesServicio servicio={servicio} />
              </div>
            </div>
            <div className="arco relative">
              <CarruselServicio servicio={servicio} sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/5] rounded-[320px_320px_14px_14px]">
                {servicio.rotulo && (
                  <span className="pointer-events-none absolute bottom-5 left-5 z-10 rounded-full bg-cal px-4 py-2 text-sm font-semibold text-noche">{servicio.rotulo}</span>
                )}
              </CarruselServicio>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Situaciones + mosaico de fotos */}
      <section aria-labelledby="situaciones" className="bg-niebla py-20">
        <Contenedor className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 id="situaciones" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Te ayudamos si…</h2>
            <ul data-revelar-grupo className="mt-8 grid gap-3">
              {servicio.situaciones.map((s) => (
                <li key={s} className="rounded-xl bg-white px-5 py-4 ring-1 ring-linea">{s}</li>
              ))}
            </ul>
            {servicio.introduccion.slice(1).map((p) => (
              <p key={p} data-revelar className="mt-8 max-w-[34em] text-suave">{p}</p>
            ))}
          </div>
          <div data-revelar-grupo className={`grid gap-3.5 ${resto.length > 1 ? 'grid-cols-2 grid-rows-2' : 'grid-cols-2'}`}>
            <FotoMarco foto={primera} sizes="(min-width: 1024px) 25vw, 50vw" className={`rounded-[160px_160px_12px_12px] ${resto.length > 1 ? 'row-span-2 min-h-[420px]' : 'aspect-[3/4]'}`} />
            {resto.map((f) => (
              <FotoMarco key={f.alt} foto={f} sizes="(min-width: 1024px) 25vw, 50vw" className={`rounded-xl ${resto.length > 1 ? 'min-h-[200px]' : 'aspect-[3/4]'}`} />
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Qué incluye */}
      <section aria-labelledby="incluye" className="py-20">
        <Contenedor>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div data-revelar>
              <h2 id="incluye" className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Qué incluye</h2>
              <ListaMarcada items={servicio.incluye} incluido className="mt-6 text-[17px]" />
            </div>
            <div data-revelar className="grid content-start gap-8">
              {servicio.noIncluye.length > 0 && (
                <div className="rounded-2xl bg-white p-7 ring-1 ring-linea">
                  <h3 className="text-xl font-semibold">Qué no incluye</h3>
                  <ListaMarcada items={servicio.noIncluye} incluido={false} className="mt-4 text-suave" />
                </div>
              )}
              <div className="rounded-2xl bg-white p-7 ring-1 ring-linea">
                <h3 className="text-xl font-semibold">Antes de empezar</h3>
                <ul className="mt-3 grid gap-2 text-suave">
                  {servicio.condiciones.map((c) => <li key={c}>{c}</li>)}
                </ul>
                <div className="mt-6">
                  <AccionesServicio servicio={servicio} telefono={false} />
                </div>
              </div>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Proceso */}
      <section aria-labelledby="proceso" className="border-y border-linea bg-white py-20">
        <Contenedor>
          <h2 id="proceso" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Cómo lo hacemos</h2>
          <ol data-revelar-grupo className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {servicio.proceso.map((p, i) => (
              <li key={p.titulo} className="border-t-2 border-kadsup pt-5">
                <span className="font-serif text-[40px] leading-none text-claro">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{p.titulo}</h3>
                <p className="mt-1.5 text-suave">{p.texto}</p>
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
