'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Revelado escalonado con desenfoque al hacer scroll, cada vez que un elemento entra en pantalla.
 * - `data-revelar` en un elemento: aparece cuando entra en pantalla.
 * - `data-revelar-grupo` en un contenedor: sus hijos aparecen uno tras otro.
 * Cuando el elemento sale por completo de la pantalla (por arriba o por abajo) se oculta al instante,
 * sin que se vea, para que vuelva a revelarse al regresar a él.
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

    const elementos = document.querySelectorAll<HTMLElement>('[data-revelar], [data-revelar-grupo] > *');

    // Mostrar: cuando ya se ve al menos un 10 % del elemento
    const mostrar = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) entrada.target.classList.add('revelado');
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
    );
    // Ocultar: solo cuando ha salido del todo, para que nunca desaparezca a la vista
    const ocultar = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) entrada.target.classList.remove('revelado');
      }
    });

    elementos.forEach((el) => {
      mostrar.observe(el);
      ocultar.observe(el);
    });

    return () => {
      mostrar.disconnect();
      ocultar.disconnect();
    };
  }, [ruta]);

  return null;
}
