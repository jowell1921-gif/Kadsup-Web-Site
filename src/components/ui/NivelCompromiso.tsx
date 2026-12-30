'use client';

/**
 * Lema de la portada sobre un nivel de burbuja. Al cargar, el nivel llega torcido y se endereza
 * (animación CSS "nivelar" en globals.css). Al pasar el cursor por encima repite ese movimiento.
 */
import { useRef } from 'react';

const CURVA = 'cubic-bezier(0.3, 1.2, 0.5, 1)';
const DURACION = 900;

export function NivelCompromiso({ texto }: { texto: string }) {
  const nivel = useRef<HTMLParagraphElement>(null);
  const burbuja = useRef<HTMLSpanElement>(null);
  const animando = useRef(false);

  function balancear() {
    const n = nivel.current;
    const b = burbuja.current;
    if (!n || !b || animando.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animando.current = true;
    n.animate(
      [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(1.5deg)', offset: 0.45 }, { transform: 'none' }],
      { duration: DURACION, easing: CURVA },
    ).onfinish = () => {
      animando.current = false;
    };
    b.animate(
      [{ transform: 'translateX(-17px)' }, { transform: 'translateX(8px)', offset: 0.45 }, { transform: 'none' }],
      { duration: DURACION, easing: CURVA },
    );
  }

  return (
    <p ref={nivel} className="nivel" onPointerEnter={balancear}>
      <span className="nivel-tapa" aria-hidden="true" />
      <span className="nivel-texto">{texto}</span>
      <span className="nivel-vial" aria-hidden="true">
        <span ref={burbuja} className="nivel-burbuja" />
      </span>
      <span className="nivel-tapa" aria-hidden="true" />
    </p>
  );
}
