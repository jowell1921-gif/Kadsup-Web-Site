'use client';

import { Suspense, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Muestra su contenido en la web pública y lo oculta en el panel /admin
 * (cabecera, pie, WhatsApp, asistente, banner de cookies y estadísticas).
 *
 * Va dentro de Suspense porque las rutas del panel son dinámicas: en las páginas públicas,
 * que se generan al compilar, la ruta ya se conoce y el contenido sale en el HTML inicial.
 */
export function SoloSitioPublico({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <SegunRuta>{children}</SegunRuta>
    </Suspense>
  );
}

function SegunRuta({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  if (ruta === '/admin' || ruta.startsWith('/admin/')) return null;
  return <>{children}</>;
}
