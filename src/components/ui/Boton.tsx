import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variante = 'principal' | 'secundario' | 'claro' | 'contorno-claro';

const estilos: Record<Variante, string> = {
  // Azul Kadsup sobre fondo claro
  principal: 'bg-kadsup text-white hover:bg-noche',
  // Contorno azul sobre fondo claro
  secundario: 'text-kadsup ring-[1.5px] ring-inset ring-kadsup hover:bg-kadsup hover:text-white',
  // Blanco sobre fondo azul
  claro: 'bg-white text-noche hover:bg-niebla',
  // Contorno blanco sobre fondo azul
  'contorno-claro': 'text-white ring-[1.5px] ring-inset ring-white/75 hover:bg-white hover:text-kadsup',
};

const base = 'inline-flex items-center justify-center gap-2.5 rounded-[10px] px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200';

interface BotonProps extends Omit<ComponentProps<typeof Link>, 'className'> {
  variante?: Variante;
  icono?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Enlace con aspecto de botón. Todas las acciones de la web son navegación o enlaces externos. */
export function Boton({ variante = 'principal', icono, className = '', children, ...props }: BotonProps) {
  return (
    <Link {...props} className={`${base} ${estilos[variante]} ${className}`}>
      {icono}
      {children}
    </Link>
  );
}

interface BotonDesactivadoProps {
  variante?: Variante;
  icono?: ReactNode;
  className?: string;
  motivo: string;
  children: ReactNode;
}

/** Acción que todavía no está disponible: se ve, pero no navega, y explica el motivo. */
export function BotonDesactivado({ variante = 'principal', icono, className = '', motivo, children }: BotonDesactivadoProps) {
  return (
    <span role="link" aria-disabled="true" title={motivo} className={`${base} ${estilos[variante]} cursor-not-allowed opacity-55 hover:bg-[unset] ${className}`}>
      {icono}
      <span>
        {children}
        <span className="block text-[11px] font-medium opacity-90">{motivo}</span>
      </span>
    </span>
  );
}
