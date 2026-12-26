/**
 * Emblema de Kadsup IA: llave y destornillador cruzados, con un destello que indica la inteligencia artificial.
 * Animaciones (globals.css, prefijo kia-): al aparecer las herramientas se abren en cruz; en reposo "chocan"
 * de vez en cuando; con `pensando` trabajan como unas tijeras. Sin animación con movimiento reducido.
 */
export function EmblemaKadsupIA({ pensando = false, className = 'size-7' }: { pensando?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={`kia ${pensando ? 'kia-pensando' : ''} ${className}`}>
      {/* Llave fija: boca abierta arriba (queda arriba a la derecha) y mango */}
      <g className="kia-llave" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.6 5.6a5 5 0 1 0 6.8 0" strokeWidth="2.6" />
        <path d="M20 14.4V35" strokeWidth="3.4" />
      </g>
      {/* Destornillador: mango arriba (queda arriba a la izquierda), vástago y punta */}
      <g className="kia-destornillador" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="16.4" y="5" width="7.2" height="12" rx="3" fill="currentColor" strokeWidth="1" />
        <path d="M20 17v16" strokeWidth="2.4" />
        <path d="M20 33v2" strokeWidth="1.6" />
      </g>
      {/* Destello de la IA, entre las dos herramientas */}
      <path
        className="kia-destello"
        d="M20 1.5c.45 2.3 1.25 3.1 3.6 3.6-2.35.45-3.15 1.25-3.6 3.6-.45-2.35-1.25-3.15-3.6-3.6 2.35-.5 3.15-1.3 3.6-3.6Z"
        fill="var(--kia-destello, currentColor)"
      />
    </svg>
  );
}
