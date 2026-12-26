'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Send, X } from 'lucide-react';
import { EmblemaKadsupIA } from '@/components/ui/EmblemaKadsupIA';
import { LIMITE_CARACTERES, LIMITE_CARACTERES_RESPUESTA, LIMITE_MENSAJES } from '@/config/asistente';
import type { MensajeAsistente } from '@/validations/asistente';

const BIENVENIDA: MensajeAsistente = {
  rol: 'asistente',
  texto: 'Hola, soy Kadsup IA. Puedo contarte qué incluye cada servicio y cómo pedir presupuesto. ¿Qué necesitas instalar o reparar?',
};

/**
 * Chat con el asistente de IA (Mistral o Gemini, llamado siempre desde /api/asistente).
 * Informa del uso de IA y del proveedor, pide no escribir datos personales y no inventa precios.
 */
export function AsistenteIA({ proveedor }: { proveedor: string }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<MensajeAsistente[]>([BIENVENIDA]);
  const [texto, setTexto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const panelId = useId();
  const boton = useRef<HTMLButtonElement>(null);
  const campo = useRef<HTMLTextAreaElement>(null);
  const lista = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    campo.current?.focus();
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [abierto]);

  useEffect(() => {
    lista.current?.scrollTo({ top: lista.current.scrollHeight });
  }, [mensajes, enviando]);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (enviando) return;
    // La bienvenida es fija: no se envía al servidor
    // Las respuestas largas se recortan al reenviarlas como historial (el chat las sigue mostrando enteras)
    const historial: MensajeAsistente[] = [
      ...mensajes.slice(1).map((m) => (m.rol === 'asistente' ? { ...m, texto: m.texto.slice(0, LIMITE_CARACTERES_RESPUESTA) } : m)),
      { rol: 'usuario' as const, texto: texto.trim() },
    ].slice(-LIMITE_MENSAJES);
    // Zod se descarga solo al enviar, no en cada página (el chat está en todas)
    let esquema;
    try {
      ({ esquemaPeticionAsistente: esquema } = await import('@/validations/asistente'));
    } catch {
      setAviso('No he podido enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.');
      return;
    }
    const validacion = esquema.safeParse({ mensajes: historial });
    if (!validacion.success) {
      setAviso(validacion.error.issues[0]?.message ?? 'Revisa tu mensaje.');
      return;
    }
    setAviso(null);
    setMensajes((m) => [...m, historial.at(-1)!]);
    setTexto('');
    setEnviando(true);
    try {
      const r = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validacion.data),
      });
      const datos = (await r.json().catch(() => ({}))) as { respuesta?: string; error?: string };
      if (!r.ok || !datos.respuesta) throw new Error(datos.error ?? 'No he podido responder ahora mismo.');
      setMensajes((m) => [...m, { rol: 'asistente', texto: datos.respuesta! }]);
    } catch (err) {
      setAviso(err instanceof Error ? err.message : 'No he podido responder ahora mismo.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-3 sm:bottom-6 sm:left-6">
      {abierto && (
        <div id={panelId} role="dialog" aria-label="Kadsup IA" className="flex h-[min(540px,calc(100dvh-7rem))] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-12px_rgba(7,39,71,.35)] ring-1 ring-noche/10">
          <div className="azulejo px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="flex size-12 flex-none items-center justify-center rounded-full bg-white text-kadsup [--kia-destello:var(--color-claro)]">
                <EmblemaKadsupIA pensando={enviando} className="size-8" />
              </span>
              <div>
                <p className="font-serif text-[22px] leading-none">Kadsup IA</p>
                <p className="mt-1 text-[13px] text-white/90">{enviando ? 'Pensando…' : 'Te ayuda con tu instalación'}</p>
              </div>
            </div>
            <p className="mt-3 text-[12.5px] leading-snug text-white/85">
              Asistente con inteligencia artificial ({proveedor}). Puede equivocarse: el presupuesto lo confirma el profesional. No escribas datos personales. Para mayores de 18 años.
            </p>
          </div>

          <div ref={lista} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {mensajes.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[15px] leading-snug whitespace-pre-line ${m.rol === 'usuario' ? 'ml-auto bg-kadsup text-white' : 'bg-niebla text-noche'}`}
              >
                <span className="sr-only">{m.rol === 'usuario' ? 'Tú: ' : 'Kadsup IA: '}</span>
                {m.texto}
              </p>
            ))}
            {enviando && (
              <p className="flex w-fit items-center gap-2 rounded-xl bg-niebla px-3.5 py-2.5 text-[15px] text-suave">
                <EmblemaKadsupIA pensando className="size-5 text-kadsup" />
                Kadsup IA está pensando…
              </p>
            )}
          </div>

          <form onSubmit={enviar} className="border-t border-niebla p-3">
            {aviso && <p role="alert" className="mb-2 text-[13px] text-[#a3161d]">{aviso}</p>}
            <div className="flex items-end gap-2">
              <label htmlFor={`${panelId}-campo`} className="sr-only">Tu pregunta</label>
              <textarea
                ref={campo}
                id={`${panelId}-campo`}
                rows={2}
                value={texto}
                maxLength={LIMITE_CARACTERES}
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder="Ej.: ¿Instaláis la tele en pladur?"
                className="flex-1 resize-none rounded-lg border border-linea px-3 py-2 text-[15px] focus:border-kadsup"
              />
              <button type="submit" disabled={enviando || !texto.trim()} aria-label="Enviar pregunta" className="flex size-11 flex-none items-center justify-center rounded-lg bg-kadsup text-white transition-colors hover:bg-noche disabled:opacity-50">
                <Send className="size-4.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      )}
      <button
        ref={boton}
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls={panelId}
        aria-label={abierto ? 'Cerrar Kadsup IA' : 'Abrir Kadsup IA, el asistente'}
        className="flex h-14 items-center gap-2.5 rounded-full bg-white pr-5 pl-2 font-semibold text-kadsup shadow-[0_10px_24px_-8px_rgba(7,39,71,.45)] ring-[1.5px] ring-kadsup transition-colors hover:bg-niebla max-sm:pr-2"
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-kadsup text-white [--kia-destello:#BFD6EA]">
          {abierto ? <X className="size-5" aria-hidden="true" /> : <EmblemaKadsupIA pensando={enviando} className="size-7" />}
        </span>
        <span aria-hidden="true" className="hidden sm:inline">{abierto ? 'Cerrar' : 'Kadsup IA'}</span>
      </button>
    </div>
  );
}
