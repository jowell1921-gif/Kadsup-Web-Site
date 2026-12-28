'use client';

import { useState, useTransition } from 'react';
import { borrarSolicitud, cambiarEstado, guardarNotas, type ResultadoAccion } from '@/app/admin/acciones';
import { ESTADOS, etiquetasEstado, type EstadoSolicitud } from '@/lib/solicitudes/tipos';

/** Cambiar el estado, escribir notas internas y borrar una solicitud. */
export function GestionSolicitud({ id, estado, notas }: { id: string; estado: EstadoSolicitud; notas: string }) {
  const [pendiente, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(null);
  const [texto, setTexto] = useState(notas);
  const [confirmarBorrado, setConfirmarBorrado] = useState(false);

  function ejecutar(accion: () => Promise<ResultadoAccion>, textoOk: string) {
    setMensaje(null);
    iniciar(async () => {
      const r = await accion();
      setMensaje(r.ok ? { tipo: 'ok', texto: textoOk } : { tipo: 'error', texto: r.error });
    });
  }

  return (
    <div className="grid gap-8">
      <fieldset>
        <legend className="text-[15px] font-semibold">Estado</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {ESTADOS.map((e) => (
            <button
              key={e}
              type="button"
              disabled={pendiente}
              aria-pressed={estado === e}
              onClick={() => estado !== e && ejecutar(() => cambiarEstado(id, e), `Estado cambiado a «${etiquetasEstado[e]}».`)}
              className="cursor-pointer rounded-full bg-white px-4 py-2 text-[15px] font-semibold ring-1 ring-linea hover:ring-kadsup disabled:cursor-wait aria-pressed:bg-kadsup aria-pressed:text-white aria-pressed:ring-kadsup"
            >
              {etiquetasEstado[e]}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="notas" className="text-[15px] font-semibold">
          Notas internas <span className="font-normal text-suave">(solo las ve el negocio)</span>
        </label>
        <textarea
          id="notas"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={3000}
          rows={5}
          placeholder="Por ejemplo: llamar el jueves por la tarde, presupuesto enviado por WhatsApp…"
          className="mt-2 block w-full rounded-[10px] border border-linea bg-white px-4 py-3 text-[16px] focus:border-kadsup"
        />
        <button
          type="button"
          disabled={pendiente || texto === notas}
          onClick={() => ejecutar(() => guardarNotas(id, texto), 'Notas guardadas.')}
          className="mt-3 cursor-pointer rounded-[10px] bg-kadsup px-5 py-3 text-[15px] font-semibold text-white hover:bg-noche disabled:cursor-not-allowed disabled:opacity-50"
        >
          Guardar notas
        </button>
      </div>

      <p aria-live="polite" className={mensaje?.tipo === 'error' ? 'text-[15px] font-semibold text-[#B42318]' : 'text-[15px] text-[#05603A]'}>
        {pendiente ? 'Guardando…' : mensaje?.texto}
      </p>

      {/* Borrado en dos pasos, sin ventanas emergentes del navegador */}
      <div className="border-t border-linea pt-6">
        {confirmarBorrado ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[15px] font-semibold text-[#B42318]">¿Borrar la solicitud y sus fotos? No se puede deshacer.</span>
            <button
              type="button"
              disabled={pendiente}
              onClick={() => ejecutar(() => borrarSolicitud(id), 'Solicitud borrada.')}
              className="cursor-pointer rounded-[10px] bg-[#B42318] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#912018] disabled:cursor-wait"
            >
              Sí, borrar
            </button>
            <button type="button" onClick={() => setConfirmarBorrado(false)} className="cursor-pointer px-3 py-3 text-[15px] font-semibold underline">
              Cancelar
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmarBorrado(true)}
            className="cursor-pointer rounded-[10px] px-5 py-3 text-[15px] font-semibold text-[#B42318] ring-1 ring-inset ring-[#B42318] hover:bg-[#FEF3F2]"
          >
            Borrar solicitud
          </button>
        )}
      </div>
    </div>
  );
}
