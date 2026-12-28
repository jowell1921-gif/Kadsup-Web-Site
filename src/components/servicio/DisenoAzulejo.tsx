/**
 * Plantilla "azulejo": la pared de azulejo madrileño como protagonista.
 * Foto a todo lo ancho con placa enmarcada en azulejo, galería en tira con marcos de azulejo
 * y el proceso sobre una pared de azulejo.
 */
import { Contenedor } from '@/components/ui/Seccion';
import type { Servicio } from '@/types/servicio';
import { AccionesServicio, CarruselServicio, CtaServicio, FotoMarco, ListaMarcada, Migas, PreguntasServicio, Relacionados } from './comunes';

export function DisenoAzulejo({ servicio }: { servicio: Servicio }) {
  return (
    <>
      <section className="pt-6">
        <Contenedor>
          <Migas servicio={servicio} />
        </Contenedor>
        {/* Foto grande a la derecha y placa enmarcada en azulejo montada encima, a la izquierda */}
        <Contenedor className="relative mt-6">
          <CarruselServicio
            servicio={servicio}
            sizes="(min-width: 768px) 66vw, 100vw"
            controlesAbajo
            className="arco ml-auto h-[46vh] min-h-[300px] rounded-2xl md:h-[70vh] md:max-h-[700px] md:w-[66%]"
          />
          <div className="relative -mt-20 md:absolute md:top-1/2 md:left-7 md:mt-0 md:w-[54%] md:-translate-y-[55%]">
            <div className="azulejo azulejo-vivo revelado max-w-[620px] rounded-[20px] p-3">
              <div className="entrada rounded-xl bg-cal px-6 py-8 sm:px-10 sm:py-10">
                <h1 className="font-serif text-[clamp(34px,4.2vw,56px)] leading-[1.05] text-kadsup">{servicio.nombre} en Madrid</h1>
                <p className="mt-4 text-[18px] text-suave">{servicio.resumen}</p>
                <div className="mt-7">
                  <AccionesServicio servicio={servicio} telefono={false} />
                </div>
              </div>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Explicación a dos columnas */}
      <section aria-labelledby="explicacion" className="py-20">
        <Contenedor>
          <h2 id="explicacion" data-revelar className="max-w-[18em] font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">
            Lo que hacemos en tu casa
          </h2>
          <div data-revelar-grupo className="mt-8 grid gap-8 md:grid-cols-2">
            {servicio.introduccion.map((p) => (
              <p key={p} className="text-[17.5px]">{p}</p>
            ))}
          </div>
        </Contenedor>
      </section>

      {/* Galería en tira con marcos de azulejo */}
      <section aria-label="Fotos del servicio" className="pb-20">
        <Contenedor>
          <ul data-revelar-grupo className={`grid gap-4 ${servicio.galeria.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {servicio.galeria.slice(0, 6).map((f) => (
              <li key={f.alt} className="azulejo azulejo-vivo rounded-2xl p-2">
                <FotoMarco foto={f} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5] rounded-[10px]" />
                <p className="px-2 pt-2 pb-1 text-sm text-white/90">{f.alt}</p>
              </li>
            ))}
          </ul>
        </Contenedor>
      </section>

      {/* Qué incluye en piezas, como un alicatado */}
      <section aria-labelledby="incluye" className="bg-niebla py-20">
        <Contenedor>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 id="incluye" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">Qué incluye</h2>
            <div data-revelar>
              <AccionesServicio servicio={servicio} telefono={false} />
            </div>
          </div>
          {/* Cada pieza dibuja su propia junta: si la última fila queda incompleta, el hueco queda blanco */}
          <ul data-revelar-grupo className="mt-10 grid overflow-hidden rounded-2xl bg-white ring-1 ring-linea sm:grid-cols-2 lg:grid-cols-3">
            {servicio.incluye.map((item) => (
              <li key={item} className="flex gap-3 p-6 shadow-[inset_-1px_-1px_0_var(--color-linea)]">
                <span aria-hidden="true" className="mt-[7px] h-[7px] w-3 flex-none -rotate-45 border-b-2 border-l-2 border-kadsup" />
                {item}
              </li>
            ))}
          </ul>
          <div className={`mt-8 grid gap-6 md:grid-cols-2 ${servicio.noIncluye.length > 0 ? 'lg:grid-cols-3' : ''}`}>
            {servicio.noIncluye.length > 0 && (
              <div data-revelar className="rounded-2xl bg-white p-7 ring-1 ring-linea">
                <h3 className="text-xl font-semibold">Qué no incluye</h3>
                <ListaMarcada items={servicio.noIncluye} incluido={false} className="mt-4 text-suave" />
              </div>
            )}
            <div data-revelar className="rounded-2xl bg-white p-7 ring-1 ring-linea">
              <h3 className="text-xl font-semibold">Antes de empezar</h3>
              <ul className="mt-3 grid gap-2 text-suave">
                {servicio.condiciones.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div data-revelar className="rounded-2xl bg-white p-7 ring-1 ring-linea">
              <h3 className="text-xl font-semibold">Te ayudamos si…</h3>
              <ul className="mt-3 grid gap-2 text-suave">
                {servicio.situaciones.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
        </Contenedor>
      </section>

      {/* Proceso sobre la pared de azulejo */}
      <section aria-labelledby="proceso" className="azulejo py-20">
        <Contenedor>
          <h2 id="proceso" data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-white">Cómo lo hacemos</h2>
          <ol data-revelar-grupo className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicio.proceso.map((p, i) => (
              <li key={p.titulo} className="rounded-xl bg-cal p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-kadsup font-serif text-lg text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.titulo}</h3>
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
