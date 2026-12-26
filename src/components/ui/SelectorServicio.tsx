'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface OpcionSelector {
  valor: string;
  /** Texto que completa la frase, p. ej. "instalar un televisor". */
  etiqueta: string;
  /** Nombre del servicio, como apoyo bajo la etiqueta. */
  detalle: string;
}

export interface GrupoSelector {
  nombre: string;
  opciones: OpcionSelector[];
}

interface Props {
  grupos: GrupoSelector[];
  valor: string;
  onCambio: (valor: string) => void;
  /** id del texto que da nombre al control (la etiqueta visible). */
  etiquetadoPor: string;
}

/**
 * Desplegable propio para la frase "Necesito…" (patrón ARIA "select-only combobox").
 * Teclado: flechas, Inicio/Fin, Intro o Espacio para elegir, Escape para cerrar y
 * escribir letras para saltar a una opción. Se abre hacia arriba si no cabe debajo.
 * En móvil el panel ocupa el ancho del contenedor posicionado más cercano (ver TableroHerramientas).
 */
export function SelectorServicio({ grupos, valor, onCambio, etiquetadoPor }: Props) {
  const opciones = grupos.flatMap((g) => g.opciones);
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(() => Math.max(0, opciones.findIndex((o) => o.valor === valor)));
  const [haciaArriba, setHaciaArriba] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const busqueda = useRef({ texto: '', hasta: 0 });
  const id = useId();
  const idLista = `${id}-lista`;
  const idOpcion = (i: number) => `${id}-op-${i}`;

  const seleccionada = opciones.find((o) => o.valor === valor) ?? opciones[0];

  function abrir() {
    setActivo(Math.max(0, opciones.findIndex((o) => o.valor === valor)));
    const caja = boton.current?.getBoundingClientRect();
    if (caja) {
      const abajo = window.innerHeight - caja.bottom;
      setHaciaArriba(abajo < 360 && caja.top > abajo);
    }
    setAbierto(true);
  }

  function cerrar(devolverFoco = true) {
    setAbierto(false);
    if (devolverFoco) boton.current?.focus();
  }

  function elegir(i: number) {
    onCambio(opciones[i].valor);
    cerrar();
  }

  // La opción activa siempre queda a la vista dentro de la lista
  useLayoutEffect(() => {
    if (!abierto) return;
    document.getElementById(idOpcion(activo))?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto, activo]);

  // Clic fuera: cierra sin robar el foco
  useEffect(() => {
    if (!abierto) return;
    function alPulsar(e: PointerEvent) {
      if (!raiz.current?.contains(e.target as Node)) cerrar(false);
    }
    document.addEventListener('pointerdown', alPulsar);
    return () => document.removeEventListener('pointerdown', alPulsar);
  }, [abierto]);

  function saltarPorTexto(letra: string) {
    const ahora = Date.now();
    const b = busqueda.current;
    b.texto = ahora < b.hasta ? b.texto + letra : letra;
    b.hasta = ahora + 700;
    const inicio = b.texto.length === 1 ? activo + 1 : activo;
    for (let k = 0; k < opciones.length; k++) {
      const i = (inicio + k) % opciones.length;
      if (opciones[i].etiqueta.toLocaleLowerCase('es').startsWith(b.texto)) return i;
    }
    return -1;
  }

  function alTeclear(e: KeyboardEvent<HTMLButtonElement>) {
    const ultimo = opciones.length - 1;
    if (!abierto) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        abrir();
        if (e.key === 'Home') setActivo(0);
        if (e.key === 'End') setActivo(ultimo);
      } else if (e.key.length === 1 && /\S/.test(e.key)) {
        const i = saltarPorTexto(e.key.toLocaleLowerCase('es'));
        if (i >= 0) onCambio(opciones[i].valor);
      }
      return;
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActivo((i) => Math.min(ultimo, i + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActivo((i) => Math.max(0, i - 1));
        break;
      case 'Home':
        e.preventDefault();
        setActivo(0);
        break;
      case 'End':
        e.preventDefault();
        setActivo(ultimo);
        break;
      case 'PageDown':
        e.preventDefault();
        setActivo((i) => Math.min(ultimo, i + 5));
        break;
      case 'PageUp':
        e.preventDefault();
        setActivo((i) => Math.max(0, i - 5));
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        elegir(activo);
        break;
      case 'Escape':
        e.preventDefault();
        cerrar();
        break;
      case 'Tab':
        onCambio(opciones[activo].valor);
        setAbierto(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const i = saltarPorTexto(e.key.toLocaleLowerCase('es'));
          if (i >= 0) setActivo(i);
        }
    }
  }

  // Posición de la primera opción de cada grupo dentro de la lista completa
  const desplazamientos = grupos.map((_, gi) => grupos.slice(0, gi).reduce((n, g) => n + g.opciones.length, 0));

  return (
    <div ref={raiz} className="inline-block max-w-full min-w-0 align-baseline sm:relative">
      <button
        ref={boton}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-controls={idLista}
        aria-labelledby={`${etiquetadoPor} ${id}-valor`}
        aria-activedescendant={abierto ? idOpcion(activo) : undefined}
        onClick={() => (abierto ? cerrar() : abrir())}
        onKeyDown={alTeclear}
        className="group/selector flex max-w-full min-w-0 cursor-pointer items-center gap-3 border-b-[3px] border-kadsup pb-0.5 text-left text-kadsup transition-colors hover:border-noche hover:text-noche"
      >
        <span id={`${id}-valor`} className="min-w-0 sm:truncate">{seleccionada.etiqueta}</span>
        <span
          aria-hidden="true"
          className={`flex size-[1.15em] flex-none items-center justify-center rounded-full bg-niebla transition-[transform,background-color] duration-300 group-hover/selector:bg-kadsup group-hover/selector:text-white ${abierto ? 'rotate-180 bg-kadsup text-white' : ''}`}
        >
          <ChevronDown className="size-[0.6em]" strokeWidth={2.6} />
        </span>
      </button>

      <ul
        ref={lista}
        id={idLista}
        role="listbox"
        aria-labelledby={etiquetadoPor}
        hidden={!abierto}
        className={`selector-panel absolute left-0 z-40 max-h-[min(380px,60vh)] w-full sm:w-[400px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-2 text-base font-normal tracking-normal text-noche shadow-[0_24px_48px_-16px_rgba(7,39,71,.38)] ring-1 ring-linea ${haciaArriba ? 'bottom-full mb-3 origin-bottom' : 'top-full mt-3 origin-top'}`}
      >
        {grupos.map((g, gi) => (
          <li key={g.nombre} role="presentation">
            <p id={`${id}-g-${gi}`} role="presentation" className="sticky top-0 z-10 -mx-2 bg-white/95 px-4 pt-3 pb-1.5 text-[12.5px] font-semibold text-suave backdrop-blur-sm">
              {g.nombre}
            </p>
            <ul role="group" aria-labelledby={`${id}-g-${gi}`}>
              {g.opciones.map((o, oi) => {
                const i = desplazamientos[gi] + oi;
                const elegida = o.valor === valor;
                return (
                  <li
                    key={o.valor}
                    id={idOpcion(i)}
                    role="option"
                    aria-selected={elegida}
                    onPointerEnter={() => setActivo(i)}
                    onClick={() => elegir(i)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${i === activo ? 'bg-niebla' : ''}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className={`block leading-snug font-semibold ${elegida ? 'text-kadsup' : ''}`}>{o.etiqueta}</span>
                      <span className="block truncate text-[13px] leading-snug text-suave">{o.detalle}</span>
                    </span>
                    <Check aria-hidden="true" className={`size-[18px] flex-none text-kadsup ${elegida ? '' : 'invisible'}`} strokeWidth={2.6} />
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
