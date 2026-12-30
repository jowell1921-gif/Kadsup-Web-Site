/**
 * Redes sociales del negocio en el orden pedido: Instagram, Wallapop, Facebook y TikTok.
 * Una red sin enlace (url en null en src/config/negocio.ts) no se muestra.
 * Los logotipos se dibujan en un solo color; con colorMarca, cada uno va sobre el color de su red.
 */
import type { ReactNode } from 'react';
import { negocio } from '@/config/negocio';
import { IconoInstagram } from '@/components/ui/CanalesContacto';

const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function IconoFacebook({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" />
    </svg>
  );
}

export function IconoTikTok({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.6 3h-3.2v12.2a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .9.1V9.2a6 6 0 1 0 5.1 6V9.1a7.6 7.6 0 0 0 4.4 1.4V7.3a4.4 4.4 0 0 1-4.4-4.3z" />
    </svg>
  );
}

export function IconoWallapop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...trazo}>
      {/* Etiqueta de precio: Wallapop es una web de compraventa */}
      <path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1l8 8a1.4 1.4 0 0 1 0 2l-7 7a1.4 1.4 0 0 1-2 0z" />
      <circle cx="8.2" cy="8.2" r="1.3" />
    </svg>
  );
}

interface Red {
  clave: string;
  nombre: string;
  url: string | null;
  icono: (className: string) => ReactNode;
  /** Fondo con el color de la marca (se usa en la portada). */
  fondo: string;
}

const redes: Red[] = [
  { clave: 'instagram', nombre: 'Instagram', url: negocio.instagram.url, icono: (c) => <IconoInstagram className={c} />,
    fondo: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)' },
  { clave: 'wallapop', nombre: 'Wallapop', url: negocio.wallapop.url, icono: (c) => <IconoWallapop className={c} />, fondo: '#13c1ac' },
  { clave: 'facebook', nombre: 'Facebook', url: negocio.facebook.url, icono: (c) => <IconoFacebook className={c} />, fondo: '#1877f2' },
  { clave: 'tiktok', nombre: 'TikTok', url: negocio.tiktok.url, icono: (c) => <IconoTikTok className={c} />, fondo: '#000000' },
];

/** Devuelve las redes como elementos <li>: quien lo usa pone la lista alrededor. */
export function RedesSociales({
  claseEnlace,
  claseIcono,
  colorMarca = false,
}: {
  claseEnlace: string;
  claseIcono: string;
  colorMarca?: boolean;
}) {
  return (
    <>
      {redes
        .filter((r): r is Red & { url: string } => Boolean(r.url))
        .map((r) => (
          <li key={r.clave}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${r.nombre} de ${negocio.nombre} (se abre en otra pestaña)`}
              title={r.nombre}
              className={claseEnlace}
              style={colorMarca ? { background: r.fondo } : undefined}
            >
              {r.clave === 'tiktok' && colorMarca ? (
                // Logotipo de TikTok con sus dos sombras de color (cian y rosa) sobre negro
                <span className="relative">
                  <span className="absolute -top-px -left-px text-[#25f4ee]">{r.icono(claseIcono)}</span>
                  <span className="absolute top-px left-px text-[#fe2c55]">{r.icono(claseIcono)}</span>
                  <span className="relative text-white">{r.icono(claseIcono)}</span>
                </span>
              ) : (
                r.icono(claseIcono)
              )}
            </a>
          </li>
        ))}
    </>
  );
}
