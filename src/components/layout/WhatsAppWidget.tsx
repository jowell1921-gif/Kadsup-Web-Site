'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { IconoWhatsApp } from '@/components/ui/IconoWhatsApp';
import { MOTIVO_WHATSAPP_PENDIENTE } from '@/components/ui/BotonWhatsApp';
import { serviciosPrincipales } from '@/content/servicios';
import { enlaceWhatsApp, mensajeServicio } from '@/lib/whatsapp';
import { negocio } from '@/config/negocio';

/**
 * Botón flotante de WhatsApp con accesos directos: cada opción abre la conversación
 * con el mensaje del servicio ya escrito. Sin número configurado, las opciones se
 * muestran desactivadas y se ofrece el teléfono.
 */
export function WhatsAppWidget() {
  const [abierto, setAbierto] = useState(false);
  const panelId = useId();
  const boton = useRef<HTMLButtonElement>(null);

  // Escape cierra el panel y devuelve el foco al botón
  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [abierto]);

  const opciones = [
    ...serviciosPrincipales.map((s) => ({ texto: s.nombre, href: enlaceWhatsApp(mensajeServicio(s.nombre)) })),
    { texto: 'Otro trabajo', href: enlaceWhatsApp() },
  ];
  const disponible = opciones.every((o) => o.href !== null);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {abierto && (
        <div id={panelId} role="dialog" aria-label="Escribir por WhatsApp" className="aparecer w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-12px_rgba(7,39,71,.35)] ring-1 ring-noche/10">
          <div className="azulejo px-5 py-4 text-white">
            <p className="font-serif text-xl">¿En qué te ayudamos?</p>
            <p className="mt-1 text-sm text-white/85">
              {disponible ? 'Elige el trabajo y te abrimos WhatsApp con el mensaje escrito.' : `WhatsApp: ${MOTIVO_WHATSAPP_PENDIENTE.toLowerCase()}.`}
            </p>
          </div>
          <ul className="p-2">
            {opciones.map((o) => (
              <li key={o.texto}>
                {o.href ? (
                  <a href={o.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-[15px] font-medium hover:bg-niebla">
                    {o.texto}
                    <IconoWhatsApp className="size-4 text-kadsup" />
                  </a>
                ) : (
                  <span aria-disabled="true" className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-suave">
                    {o.texto}
                    <IconoWhatsApp className="size-4 opacity-50" />
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="border-t border-niebla px-5 py-3 text-sm text-suave">
            También puedes llamarnos al{' '}
            <a href={negocio.telefono.enlace} className="font-semibold text-kadsup hover:underline">{negocio.telefono.visible}</a>
          </p>
        </div>
      )}
      <button
        ref={boton}
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls={panelId}
        aria-label={abierto ? 'Cerrar el menú de WhatsApp' : 'Abrir el menú de WhatsApp'}
        className="flex h-14 items-center gap-2.5 rounded-full bg-kadsup px-5 font-semibold text-white shadow-[0_10px_24px_-8px_rgba(7,39,71,.55)] transition-colors hover:bg-noche"
      >
        {abierto ? <X className="size-5" aria-hidden="true" /> : <IconoWhatsApp className="size-5" />}
        <span aria-hidden="true" className="hidden sm:inline">{abierto ? 'Cerrar' : 'WhatsApp'}</span>
      </button>
    </div>
  );
}
