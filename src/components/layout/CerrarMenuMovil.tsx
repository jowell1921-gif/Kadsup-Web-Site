'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** El menú móvil es un <details> nativo: al navegar a otra página se cierra (también el desplegable de servicios). */
export function CerrarMenuMovil() {
  const ruta = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>('details[data-menu-movil], details[data-menu-movil] details').forEach((d) => {
      d.open = false;
    });
  }, [ruta]);
  return null;
}
