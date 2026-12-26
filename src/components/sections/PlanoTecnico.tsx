import Link from 'next/link';
import type { Servicio } from '@/types/servicio';
import { CabeceraSeccion, Contenedor } from '@/components/ui/Seccion';
import { rutaServicio, serviciosPrincipales } from '@/content/servicios';

/** Lámina técnica de un televisor montado en pared, con cotas (de la propuesta 2). */
export function LaminaTelevisor() {
  return (
    <figure data-revelar className="lamina border border-noche bg-white p-5">
      <svg viewBox="0 0 520 310" fill="none" stroke="var(--color-noche)" strokeWidth={1.5} className="block h-auto w-full" role="img" aria-labelledby="lamina-titulo">
        <title id="lamina-titulo">Dibujo técnico de un televisor fijado a la pared, con medidas y nivel comprobado</title>
        <g stroke="var(--color-linea)"><path d="M0 300h520" /><path d="M40 0v300M480 0v300" /></g>
        <rect className="cota" pathLength={1} x="110" y="70" width="300" height="172" rx="3" strokeWidth={2.5} />
        <rect x="120" y="80" width="280" height="152" fill="var(--color-niebla)" stroke="none" />
        <path d="M230 150h60M260 120v60" stroke="var(--color-kadsup)" strokeDasharray="4 4" />
        <circle cx="260" cy="150" r="4" fill="var(--color-kadsup)" stroke="none" />
        <g className="cota" stroke="var(--color-kadsup)"><path pathLength={1} d="M110 40v18M410 40v18M110 48h300" /><path pathLength={1} d="M440 70h18M440 242h18M450 70v172" /></g>
        <g fill="var(--color-kadsup)" stroke="none" fontSize="13" fontFamily="var(--font-sans)">
          <text x="232" y="38">a medida</text>
          <text transform="translate(474 186) rotate(-90)">fijación</text>
        </g>
        <rect x="200" y="262" width="120" height="16" rx="8" />
        <circle cx="260" cy="270" r="5" fill="var(--color-kadsup)" stroke="none" />
        <path d="M254 262v16M266 262v16" />
        <text x="204" y="298" fill="var(--color-suave)" stroke="none" fontSize="13" fontFamily="var(--font-sans)">nivel comprobado</text>
      </svg>
      <figcaption className="mt-4 flex justify-between border-t border-linea pt-3 text-[13px] text-suave">
        <span>Pared de ladrillo o pladur apta</span>
        <span>Lámina 01</span>
      </figcaption>
    </figure>
  );
}

/** Ficha técnica: lo que incluye un servicio, en lista de comprobación. */
export function FichaServicio({ servicio, maximo = 3 }: { servicio: Servicio; maximo?: number }) {
  return (
    <Link href={rutaServicio(servicio.slug)} className="group flex flex-col gap-3 bg-white p-6 ring-1 ring-linea transition-shadow hover:ring-kadsup">
      <h3 className="text-[19px] font-semibold leading-tight tracking-[-0.01em] group-hover:text-kadsup">{servicio.nombre}</h3>
      <ul className="grid gap-2 text-[14.5px]">
        {servicio.incluye.slice(0, maximo).map((item) => (
          <li key={item} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[6px] h-[7px] w-3 flex-none -rotate-45 border-b-2 border-l-2 border-kadsup" />
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-auto pt-2 text-sm font-semibold text-kadsup">Ver qué incluye</span>
    </Link>
  );
}

export function PlanoTecnico() {
  return (
    <section aria-labelledby="plano-titulo" className="cuadricula border-y border-linea py-24">
      <Contenedor>
        <CabeceraSeccion
          id="plano-titulo"
          titulo="Lo que incluye cada trabajo, antes de empezar"
          descripcion="Revisamos la pared, el soporte y las conexiones antes de instalar. Sin sorpresas: sabes qué entra y qué no."
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <LaminaTelevisor />
          <div data-revelar-grupo className="grid gap-px bg-linea ring-1 ring-linea sm:grid-cols-2">
            {serviciosPrincipales.map((s) => (
              <FichaServicio key={s.slug} servicio={s} />
            ))}
          </div>
        </div>
      </Contenedor>
    </section>
  );
}
