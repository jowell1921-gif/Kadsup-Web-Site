'use client';

/**
 * Carrusel de fotos de trabajos para los marcos de cabecera (arco, lámina y azulejo).
 * - Pasa solo de derecha a izquierda cada pocos segundos, con flechas a cada lado.
 * - Se para al pasar el ratón o el foco por encima, cuando no está en pantalla, con la pestaña
 *   oculta y con el botón de pausa (obligatorio para contenido que se mueve solo, WCAG 2.2.2).
 * - Con "reducir movimiento" no avanza solo y cambia de foto sin animación.
 * - Solo carga la foto visible y la siguiente; el resto se pide al llegar a ellas.
 */
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from 'react';
import type { FotoCarrusel } from '@/lib/carrusel';

const INTERVALO_MS = 5000;

interface Props {
  fotos: FotoCarrusel[];
  sizes: string;
  /** Forma y tamaño del marco (redondeos, proporción, alto…). */
  className?: string;
  prioridad?: boolean;
  etiqueta?: string;
  /** En la plantilla azulejo la placa del título tapa el lado izquierdo en escritorio: los controles bajan. */
  controlesAbajo?: boolean;
  /** Elementos encima de la foto (p. ej. el rótulo del servicio). */
  children?: ReactNode;
}

type Sentido = 1 | -1;

function Diapositiva({ foto, sizes, clase = '', prioridad = false, oculta = false, alTerminar }: {
  foto: FotoCarrusel;
  sizes: string;
  clase?: string;
  prioridad?: boolean;
  oculta?: boolean;
  alTerminar?: () => void;
}) {
  return (
    <div className={`absolute inset-0 ${clase}`} aria-hidden={oculta || undefined} onAnimationEnd={(e) => e.target === e.currentTarget && alTerminar?.()}>
      <Image
        src={foto.src}
        alt={oculta ? '' : foto.alt}
        fill
        sizes={sizes}
        preload={prioridad}
        loading={prioridad ? undefined : 'eager'}
        placeholder={foto.desenfoque ? 'blur' : 'empty'}
        blurDataURL={foto.desenfoque}
        className="object-cover"
        style={foto.encuadre ? { objectPosition: foto.encuadre } : undefined}
      />
    </div>
  );
}

const claseBoton =
  'grid size-11 place-items-center rounded-full bg-white/90 text-noche shadow-sm ring-1 ring-noche/10 transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white';

export function CarruselFotos({ fotos, sizes, className = '', prioridad = false, etiqueta = 'Fotos de trabajos realizados', controlesAbajo = false, children }: Props) {
  const total = fotos.length;
  const [actual, setActual] = useState(0);
  const [saliente, setSaliente] = useState<{ indice: number; sentido: Sentido } | null>(null);
  const [movido, setMovido] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [encima, setEncima] = useState(false);
  const [visible, setVisible] = useState(true);
  const [anuncio, setAnuncio] = useState('');
  const raiz = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);

  function ir(sentido: Sentido, porUsuario: boolean) {
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nueva = (actual + sentido + total) % total;
    setSaliente(reducido ? null : { indice: actual, sentido });
    setActual(nueva);
    setMovido(true);
    if (porUsuario) setAnuncio(`Foto ${nueva + 1} de ${total}: ${fotos[nueva].alt}`);
  }

  // Solo avanza cuando el carrusel está en pantalla
  useEffect(() => {
    const nodo = raiz.current;
    if (!nodo || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(([entrada]) => setVisible(entrada.isIntersecting), { threshold: 0.2 });
    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  // Avance automático (se reinicia tras cada cambio para dar a cada foto su tiempo)
  const activo = total > 1 && !pausado && !encima && visible;
  useEffect(() => {
    if (!activo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const temporizador = window.setInterval(() => {
      if (!document.hidden) ir(1, false);
    }, INTERVALO_MS);
    return () => window.clearInterval(temporizador);
    // `ir` se recrea en cada render; basta con reiniciar al cambiar de foto o de estado
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo, actual]);

  if (total === 0) return null;
  const siguiente = (actual + 1) % total;
  const entrada = saliente ? (saliente.sentido === 1 ? 'diapo-entrar-der' : 'diapo-entrar-izq') : '';
  const salida = saliente?.sentido === 1 ? 'diapo-salir-izq' : 'diapo-salir-der';

  function alTocar(e: TouchEvent) {
    toque.current = e.touches[0]?.clientX ?? null;
  }
  function alSoltar(e: TouchEvent) {
    if (toque.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? toque.current) - toque.current;
    toque.current = null;
    if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1, true);
  }

  const posicionFlechas = controlesAbajo ? 'top-1/2 -translate-y-1/2 md:top-auto md:bottom-5 md:translate-y-0' : 'top-1/2 -translate-y-1/2';

  return (
    <div
      ref={raiz}
      role="region"
      aria-roledescription="carrusel"
      aria-label={etiqueta}
      data-movido={movido ? '' : undefined}
      className={`relative overflow-hidden bg-niebla ${className}`}
      onMouseEnter={() => setEncima(true)}
      onMouseLeave={() => setEncima(false)}
      onFocus={() => setEncima(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setEncima(false);
      }}
      onTouchStart={alTocar}
      onTouchEnd={alSoltar}
    >
      {saliente && (
        <Diapositiva key={`sale-${saliente.indice}`} foto={fotos[saliente.indice]} sizes={sizes} clase={salida} oculta alTerminar={() => setSaliente(null)} />
      )}
      <Diapositiva key={`foto-${actual}`} foto={fotos[actual]} sizes={sizes} clase={entrada} prioridad={prioridad && !movido} />
      {/* La siguiente foto se carga por adelantado, fuera del marco */}
      {total > 1 && <Diapositiva key={`espera-${siguiente}`} foto={fotos[siguiente]} sizes={sizes} clase="translate-x-full" oculta />}

      {children}

      {total > 1 && (
        <>
          <button type="button" onClick={() => ir(-1, true)} aria-label="Foto anterior" className={`${claseBoton} absolute left-3 z-10 ${posicionFlechas}`}>
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => ir(1, true)} aria-label="Foto siguiente" className={`${claseBoton} absolute right-3 z-10 ${posicionFlechas}`}>
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? 'Reanudar el paso automático de fotos' : 'Pausar el paso automático de fotos'}
            aria-pressed={pausado}
            className={`absolute z-10 grid size-9 place-items-center rounded-full bg-noche/70 text-white transition-colors hover:bg-noche focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white ${controlesAbajo ? 'top-3 right-3' : 'right-4 bottom-4'}`}
          >
            {pausado ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
          <p className="sr-only" aria-live="polite">{anuncio}</p>
        </>
      )}
    </div>
  );
}
