'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CategoriaServicio } from '@/types/servicio';

export interface GrupoMenu {
  id: CategoriaServicio;
  nombre: string;
  servicios: { slug: string; nombre: string; href: string }[];
}

/**
 * Desplegable "Servicios" de escritorio. Se abre con clic, teclado o al pasar el ratón;
 * se cierra con Escape, al salir con el foco, al hacer clic fuera o al navegar.
 */
export function MenuServicios({ grupos }: { grupos: GrupoMenu[] }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const idPanel = useId();
  const ruta = usePathname();
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Si el panel se abrió al pasar el ratón, el clic que sigue no debe cerrarlo
  const abiertoPorRaton = useRef(false);

  // Al cambiar de página se cierra
  const [rutaAnterior, setRutaAnterior] = useState(ruta);
  if (ruta !== rutaAnterior) {
    setRutaAnterior(ruta);
    setAbierto(false);
  }

  useEffect(() => {
    if (!abierto) return;
    function alPulsar(e: PointerEvent) {
      if (!contenedor.current?.contains(e.target as Node)) setAbierto(false);
    }
    function alTeclear(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    }
    document.addEventListener('pointerdown', alPulsar);
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.removeEventListener('pointerdown', alPulsar);
      document.removeEventListener('keydown', alTeclear);
    };
  }, [abierto]);

  function entrar() {
    if (temporizador.current) clearTimeout(temporizador.current);
    if (!abierto) abiertoPorRaton.current = true;
    setAbierto(true);
  }
  function salir() {
    // Pequeño margen para que el ratón pueda cruzar el hueco hasta el panel
    temporizador.current = setTimeout(() => {
      abiertoPorRaton.current = false;
      setAbierto(false);
    }, 160);
  }

  const activo = ruta.startsWith('/servicios');

  return (
    <div
      ref={contenedor}
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && entrar()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && salir()}
      onBlur={(e) => {
        if (!contenedor.current?.contains(e.relatedTarget as Node)) setAbierto(false);
      }}
    >
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={idPanel}
        onClick={() => {
          if (abiertoPorRaton.current) {
            abiertoPorRaton.current = false;
            setAbierto(true);
          } else setAbierto((v) => !v);
        }}
        className={`flex items-center gap-1.5 underline-offset-[6px] hover:text-kadsup hover:underline ${activo ? 'text-kadsup' : ''}`}
      >
        Servicios
        <ChevronDown className={`size-4 transition-transform duration-200 ${abierto ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div
        id={idPanel}
        hidden={!abierto}
        className="menu-panel absolute top-full left-1/2 z-40 mt-5 w-[min(920px,calc(100vw-40px))] -translate-x-[38%] rounded-2xl bg-white p-7 shadow-[0_24px_48px_-20px_rgba(7,39,71,.35)] ring-1 ring-linea"
      >
        <div className="grid grid-cols-3 gap-8">
          {grupos.map((g) => (
            <div key={g.id}>
              <p className="mb-3 border-b border-niebla pb-2 text-[13px] font-semibold text-suave">{g.nombre}</p>
              <ul className="grid gap-0.5">
                {g.servicios.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={s.href}
                      aria-current={ruta === s.href ? 'page' : undefined}
                      className="-mx-2.5 block rounded-lg px-2.5 py-2 text-[15px] hover:bg-niebla hover:text-kadsup aria-[current=page]:text-kadsup aria-[current=page]:font-semibold"
                    >
                      {s.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-niebla pt-5 text-[15px]">
          <Link href="/servicios" className="font-semibold text-kadsup hover:underline">Ver todos los servicios</Link>
          <Link href="/solicitar-presupuesto" className="font-semibold text-kadsup hover:underline">Solicitar presupuesto</Link>
        </div>
      </div>
    </div>
  );
}
