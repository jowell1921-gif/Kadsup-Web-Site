import { Contenedor } from '@/components/ui/Seccion';
import { preguntasFrecuentes } from '@/content/faq';

/** Preguntas frecuentes con <details> nativo: accesible y sin JavaScript. */
export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="pb-24">
      <Contenedor className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-18">
        <h2 data-revelar id="faq-titulo" className="font-serif text-[clamp(34px,3.8vw,50px)] leading-[1.08] text-kadsup">Preguntas frecuentes</h2>
        <div data-revelar-grupo>
          {preguntasFrecuentes.map((p, i) => (
            <details key={p.pregunta} open={i === 0} className="group border-b border-linea py-5">
              <summary className="flex cursor-pointer list-none justify-between gap-5 text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
                {p.pregunta}
                <span aria-hidden="true" className="mt-1.5 size-2.5 flex-none rotate-45 border-r-2 border-b-2 border-kadsup transition-transform group-open:-rotate-[135deg]" />
              </summary>
              <p className="mt-2.5 max-w-[36em] text-suave">{p.respuesta}</p>
            </details>
          ))}
        </div>
      </Contenedor>
    </section>
  );
}
