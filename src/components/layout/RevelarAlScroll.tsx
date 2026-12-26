'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Revelado escalonado con desenfoque al hacer scroll.
 * - `data-revelar` en un elemento: aparece cuando entra en pantalla.
 * - `data-revelar-grupo` en un contenedor: sus hijos aparecen uno tras otro.
 * La clase `revelar-activo` la pone un script en <head> antes del primer pintado
 * (layout.tsx); sin JavaScript o con movimiento reducido, todo se ve desde el principio.
 */
export function RevelarAlScroll() {
  const ruta = usePathname();

  useEffect(() => {
    const raiz = document.documentElement;
    if (!raiz.classList.contains('revelar-activo')) return;
    raiz.dataset.revelarListo = '1';

    // El retraso escalonado se cuenta dentro de cada grupo
    document.querySelectorAll<HTMLElement>('[data-revelar-grupo]').forEach((grupo) => {
      Array.from(grupo.children).forEach((hijo, i) => {
        if (hijo instanceof HTMLElement) hijo.style.setProperty('--orden', String(i));
      });
    });

    const elementos = document.querySelectorAll<HTMLElement>('[data-revelar]:not(.revelado), [data-revelar-grupo] > :not(.revelado)');
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.classList.add('revelado');
          observador.unobserve(entrada.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
    );
    elementos.forEach((el) => observador.observe(el));

    return () => observador.disconnect();
  }, [ruta]);

  return null;
}
