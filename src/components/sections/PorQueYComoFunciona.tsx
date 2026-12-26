import { CabeceraSeccion, Contenedor } from '@/components/ui/Seccion';

// Solo ventajas respaldadas por la información del cliente (CLAUDE.md, sección 6)
const ventajas = [
  { titulo: 'Atención profesional', texto: 'Hablas directamente con quien hace el trabajo.' },
  { titulo: 'Presupuestos sin compromiso', texto: 'Conoces el precio antes de decidir.' },
  { titulo: 'Herramientas adecuadas', texto: 'Llevamos lo necesario para cada instalación.' },
  { titulo: 'Trabajos limpios y cuidados', texto: 'La zona queda recogida al terminar.' },
  { titulo: 'Asesoramiento personalizado', texto: 'Te ayudamos a elegir soporte, anclajes y materiales.' },
  { titulo: 'Madrid y alrededores', texto: 'Vamos a tu domicilio con todo lo necesario.' },
];

const pasos = [
  { titulo: 'Cuéntanos qué necesitas', texto: 'Por WhatsApp, teléfono o formulario. Si puedes, envía fotos.' },
  { titulo: 'Recibe tu presupuesto sin compromiso', texto: 'Gratis, con lo que incluye el trabajo.' },
  { titulo: 'Realizamos la instalación', texto: 'Concertamos el día y vamos a tu casa.' },
];

export function PorQue() {
  return (
    <section aria-labelledby="porque-titulo" className="py-24">
      <Contenedor className="grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-18">
        <h2 data-revelar id="porque-titulo" className="font-serif text-[clamp(34px,3.8vw,50px)] leading-[1.08] text-kadsup">Por qué elegirnos</h2>
        <ul data-revelar-grupo className="grid gap-x-10 sm:grid-cols-2">
          {ventajas.map((v) => (
            <li key={v.titulo} className="flex gap-4 border-b border-linea py-5">
              <span aria-hidden="true" className="mt-2 size-3 flex-none rotate-45 bg-claro" />
              <div>
                <h3 className="text-[17px] font-semibold">{v.titulo}</h3>
                <p className="text-[15px] text-suave">{v.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}

export function ComoFunciona() {
  return (
    <section id="como" aria-labelledby="como-titulo" className="pb-24">
      <Contenedor>
        <CabeceraSeccion id="como-titulo" titulo="Cómo funciona" />
        <ol data-revelar-grupo className="grid gap-8 md:grid-cols-3 md:gap-5">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="border-t-[3px] border-kadsup pt-5.5">
              <span aria-hidden="true" className="mb-3.5 block font-serif text-[44px] leading-none text-claro">{i + 1}</span>
              <h3 className="mb-1.5 text-xl font-semibold">{p.titulo}</h3>
              <p className="text-suave">{p.texto}</p>
            </li>
          ))}
        </ol>
      </Contenedor>
    </section>
  );
}
