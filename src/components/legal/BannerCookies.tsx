'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { categoriasCookies, type CategoriaCookies } from '@/config/cookies';
import {
  aceptarTodo,
  alPedirPreferencias,
  guardarConsentimiento,
  leerConsentimiento,
  rechazarTodo,
  useConsentimiento,
} from '@/lib/consentimiento';

/**
 * Aviso de cookies (primera capa) y panel de preferencias (segunda capa), según la guía de la AEPD:
 * aceptar y rechazar con el mismo peso, nada marcado de antemano, sin bloquear la navegación
 * y con la opción de cambiar la decisión en cualquier momento ("Configurar cookies" en el pie).
 */
export function BannerCookies() {
  const consentimiento = useConsentimiento();
  const dialogo = useRef<HTMLDialogElement>(null);
  const [elecciones, setElecciones] = useState<Partial<Record<CategoriaCookies, boolean>>>({});

  function abrirPanel() {
    setElecciones(leerConsentimiento()?.categorias ?? {});
    dialogo.current?.showModal();
  }

  useEffect(() => alPedirPreferencias(abrirPanel), []);

  function cerrarCon(accion: () => void) {
    accion();
    dialogo.current?.close();
  }

  // undefined: aún no se sabe (servidor / primer render); null: no ha decidido
  const mostrarBanner = consentimiento === null;

  const boton =
    'inline-flex items-center justify-center rounded-[10px] px-5 py-3 text-[15px] font-semibold transition-colors';

  return (
    <>
      {mostrarBanner && (
        <section
          aria-labelledby="cookies-titulo"
          className="aviso-cookies fixed inset-x-3 bottom-3 z-[60] rounded-2xl bg-white p-5 shadow-[0_24px_60px_-18px_rgba(7,39,71,.45)] ring-1 ring-linea sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[520px] sm:p-6"
        >
          <h2 id="cookies-titulo" className="font-serif text-[22px] text-kadsup">Tu privacidad</h2>
          <p className="mt-2 text-[15px] text-suave">
            Esta web solo usa el almacenamiento necesario para funcionar y recordar esta elección. No usamos cookies de analítica ni de
            publicidad; si algún día las añadimos, solo se activarán si las aceptas. Más información en la{' '}
            <Link href="/politica-cookies" className="font-semibold text-kadsup underline">política de cookies</Link>.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            {/* Aceptar y rechazar con el mismo estilo: ninguna opción se destaca sobre la otra */}
            <button type="button" onClick={aceptarTodo} className={`${boton} bg-kadsup text-white hover:bg-noche`}>Aceptar</button>
            <button type="button" onClick={rechazarTodo} className={`${boton} bg-kadsup text-white hover:bg-noche`}>Rechazar</button>
            <button type="button" onClick={abrirPanel} className={`${boton} col-span-2 text-kadsup ring-[1.5px] ring-kadsup ring-inset hover:bg-niebla sm:col-span-1`}>
              Configurar
            </button>
          </div>
        </section>
      )}

      <dialog
        ref={dialogo}
        aria-labelledby="preferencias-titulo"
        className="panel-cookies m-auto w-[min(560px,calc(100vw-24px))] rounded-2xl bg-white p-0 text-noche shadow-[0_30px_80px_-20px_rgba(7,39,71,.5)] backdrop:bg-noche/45"
      >
        <form
          method="dialog"
          onSubmit={(e) => {
            e.preventDefault();
            cerrarCon(() => guardarConsentimiento(elecciones));
          }}
          className="flex max-h-[min(720px,calc(100dvh-24px))] flex-col"
        >
          <div className="flex items-start justify-between gap-4 border-b border-niebla px-6 pt-6 pb-4">
            <div>
              <h2 id="preferencias-titulo" className="font-serif text-[26px] text-kadsup">Preferencias de cookies</h2>
              <p className="mt-1 text-sm text-suave">Elige qué permites. Puedes cambiarlo cuando quieras desde el pie de la web.</p>
            </div>
            <button type="button" onClick={() => dialogo.current?.close()} className="flex size-10 flex-none items-center justify-center rounded-full hover:bg-niebla">
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Cerrar sin guardar</span>
            </button>
          </div>

          <ul className="grid gap-3 overflow-y-auto px-6 py-5">
            {categoriasCookies.map((c) => {
              const activa = c.obligatoria || elecciones[c.id] === true;
              const idDescripcion = `cookies-${c.id}-descripcion`;
              return (
                <li key={c.id} className="rounded-xl bg-cal p-4 ring-1 ring-linea">
                  <div className="flex items-center justify-between gap-4">
                    <span id={`cookies-${c.id}`} className="font-semibold">{c.nombre}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={activa}
                      aria-labelledby={`cookies-${c.id}`}
                      aria-describedby={idDescripcion}
                      disabled={c.obligatoria}
                      onClick={() => setElecciones((e) => ({ ...e, [c.id]: !activa }))}
                      className="interruptor relative h-7 w-12 flex-none rounded-full bg-[#b9c6d3] transition-colors aria-checked:bg-kadsup disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <span aria-hidden="true" className="absolute top-1 left-1 size-5 rounded-full bg-white shadow transition-transform" />
                    </button>
                  </div>
                  <p id={idDescripcion} className="mt-2 text-sm text-suave">
                    {c.descripcion}
                    {c.obligatoria && <span className="mt-1 block font-semibold text-noche">Siempre activas</span>}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="grid gap-2.5 border-t border-niebla px-6 py-4 sm:grid-cols-3">
            <button type="button" onClick={() => cerrarCon(rechazarTodo)} className={`${boton} text-kadsup ring-[1.5px] ring-kadsup ring-inset hover:bg-niebla`}>Rechazar todo</button>
            <button type="button" onClick={() => cerrarCon(aceptarTodo)} className={`${boton} text-kadsup ring-[1.5px] ring-kadsup ring-inset hover:bg-niebla`}>Aceptar todo</button>
            <button type="submit" className={`${boton} bg-kadsup text-white hover:bg-noche`}>Guardar</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
