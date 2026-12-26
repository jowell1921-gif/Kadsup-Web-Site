import type { ReactNode } from 'react';

interface CabeceraSeccionProps {
  titulo: string;
  descripcion?: string;
  claro?: boolean;
  id?: string;
}

/** Título de sección con descripción alineada a la derecha en escritorio. */
export function CabeceraSeccion({ titulo, descripcion, claro = false, id }: CabeceraSeccionProps) {
  return (
    <div data-revelar-grupo className="mb-12 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end md:gap-8">
      <h2 id={id} className={`max-w-[16em] font-serif text-[clamp(34px,3.8vw,50px)] leading-[1.08] ${claro ? 'text-white' : 'text-kadsup'}`}>
        {titulo}
      </h2>
      {descripcion && <p className={`max-w-[26em] ${claro ? 'text-white/80' : 'text-suave'}`}>{descripcion}</p>}
    </div>
  );
}

/** Contenedor con el ancho máximo y los márgenes laterales de la web. */
export function Contenedor({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-7 ${className}`}>{children}</div>;
}
