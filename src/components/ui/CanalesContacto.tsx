/**
 * Teléfono, WhatsApp e Instagram como iconos con su texto debajo. Cada uno es un enlace directo.
 * Se usa en la página de contacto y en el pie. Los logotipos se dibujan con el mismo trazo que
 * los iconos de Lucide y en el azul de la web (Lucide ya no incluye logotipos de marcas).
 */
import { Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { negocio } from '@/config/negocio';
import { enlaceWhatsApp } from '@/lib/whatsapp';

const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function IconoInstagram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...trazo}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconoWhatsApp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...trazo}>
      {/* Bocadillo redondo con la cola abajo a la izquierda */}
      <path d="M3.2 20.8l1.3-4.3a8.8 8.8 0 1 1 3.1 3.1z" />
      {/* Auricular */}
      <path
        d="M9 8.4c.2-.4.6-.5.9-.4l.9.3.6 1.6-.7.8c.5 1 1.3 1.8 2.3 2.3l.8-.7 1.6.6.3.9c.1.3 0 .7-.4.9-.6.4-1.4.5-2.1.2a8 8 0 0 1-4.4-4.4c-.3-.7-.2-1.5.2-2.1z"
        fill="currentColor"
        strokeWidth={1}
      />
    </svg>
  );
}

interface Canal {
  clave: string;
  href: string | null;
  icono: ReactNode;
  texto: string;
  /** Texto completo para lectores de pantalla. */
  etiqueta: string;
  externo?: boolean;
}

function canales(tamanoIcono: string): Canal[] {
  const whatsapp = enlaceWhatsApp();
  return [
    {
      clave: 'telefono',
      href: negocio.telefono.enlace,
      icono: <Phone className={tamanoIcono} aria-hidden="true" />,
      texto: negocio.telefono.visible,
      etiqueta: `Llamar al ${negocio.telefono.visible}`,
    },
    {
      clave: 'whatsapp',
      href: whatsapp,
      icono: <IconoWhatsApp className={tamanoIcono} />,
      texto: 'WhatsApp',
      etiqueta: 'Escribir por WhatsApp (se abre en otra pestaña)',
      externo: true,
    },
    {
      clave: 'instagram',
      href: negocio.instagram.url,
      icono: <IconoInstagram className={tamanoIcono} />,
      texto: negocio.instagram.usuario.replace(/^@/, ''),
      etiqueta: `Instagram de ${negocio.nombre} (se abre en otra pestaña)`,
      externo: true,
    },
  ];
}

const estilos = {
  // Página de contacto: tarjetas blancas con el icono grande en un círculo azul
  pagina: {
    li: 'bg-white',
    enlace: 'flex h-full flex-col items-center justify-center gap-3 p-8 text-center transition-colors hover:bg-niebla',
    circulo: 'grid size-16 place-items-center rounded-full bg-kadsup text-white transition-colors group-hover:bg-noche',
    icono: 'size-8',
    texto: 'font-semibold text-noche',
  },
  // Pie oscuro: círculos con borde claro
  pie: {
    li: '',
    enlace: 'flex flex-col items-center gap-1.5 text-center text-[13px] text-white/80 hover:text-white',
    circulo: 'grid size-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/25 transition-colors group-hover:bg-white group-hover:text-noche',
    icono: 'size-6',
    texto: '',
  },
} as const;

/** Devuelve los tres canales como elementos <li>: quien lo usa pone la lista alrededor. */
export function CanalesContacto({ variante = 'pagina' }: { variante?: keyof typeof estilos }) {
  const e = estilos[variante];
  return (
    <>
      {canales(e.icono).map((c) => (
        <li key={c.clave} className={e.li}>
          {c.href ? (
            <a
              href={c.href}
              aria-label={c.etiqueta}
              {...(c.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group ${e.enlace}`}
            >
              <span className={e.circulo}>{c.icono}</span>
              <span className={e.texto}>{c.texto}</span>
            </a>
          ) : (
            <span className={`${e.enlace} opacity-60`}>
              <span className={e.circulo}>{c.icono}</span>
              <span className={e.texto}>{c.texto}</span>
            </span>
          )}
        </li>
      ))}
    </>
  );
}
