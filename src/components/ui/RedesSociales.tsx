/**
 * Redes sociales del negocio en el orden pedido: Instagram, Wallapop, Facebook y TikTok, y después WhatsApp.
 * Una red sin enlace (url en null en src/config/negocio.ts) no se muestra.
 * Los logotipos se dibujan en un solo color; con colorMarca, cada uno va sobre el color de su red.
 */
import type { ReactNode } from 'react';
import { negocio } from '@/config/negocio';
import { IconoInstagram, IconoWhatsApp } from '@/components/ui/CanalesContacto';
import { enlaceWhatsApp } from '@/lib/whatsapp';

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
    // Nube de Wallapop, tomada de su logotipo oficial (web-static.wallapop.com)
    <svg viewBox="11 9.5 26 26" aria-hidden="true" className={className} fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M35.365 22.003c-.437-2.2-1.814-3.245-2.162-3.462a.46.46 0 0 1-.232-.444c.122-4.045-2.744-7.536-6.744-7.526-2.556.007-4.152 1.151-5.47 2.722-.15.177-.411.158-.615.05-2.582-1.38-5.657-.45-6.957 2.106-1.128 2.216-.68 4.74 1.151 6.385a.55.55 0 0 1 .094.693c-1.598 2.572-.872 5.994 1.625 7.64a5.23 5.23 0 0 0 4.573.596c.271-.08.467 0 .599.21 1.657 2.515 4.983 3.233 7.467 1.569a5.62 5.62 0 0 0 2.429-4.017c.024-.2.152-.39.342-.44 3.697-.974 4.205-4.55 3.9-6.082m-6.172 5.369a3.7 3.7 0 0 1-.57 1.882c-1.063 1.684-3.25 2.161-4.886 1.066-1.635-1.095-2.098-3.348-1.035-5.032a.765.765 0 0 0-.212-1.043.73.73 0 0 0-1.026.214 5.48 5.48 0 0 0-.981 3.79.506.506 0 0 1-.393.555 3.6 3.6 0 0 1-2.56-.421c-1.777-1.039-2.4-3.364-1.392-5.195.113-.202.322-.324.557-.261.455.13.925.192 1.396.187a.683.683 0 0 0 .668-.698.686.686 0 0 0-.631-.686c-.663-.042-1.28-.189-1.823-.585-1.662-1.21-1.938-3.448-.785-5.068 1.1-1.547 3.307-1.866 4.902-.56.007.005.054.054.06.06.314.234.858.105 1.035-.25.345-.697.895-1.164 1.182-1.379 2.266-1.695 5.166-1.446 6.984.747 1.87 2.256 1.566 5.546-.805 7.519-.315.261-.341.752-.076 1.068.253.3.704.353 1.012.113.808-.628 1.558-1.485 2.022-2.413a.6.6 0 0 1 .194-.232c.234-.144.534-.03.673.211.288.5.54 1.246.572 1.825.113 2.006-1.424 3.73-3.37 3.846-.459.019-.71.286-.712.74" />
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
  { clave: 'whatsapp', nombre: 'WhatsApp', url: enlaceWhatsApp(), icono: (c) => <IconoWhatsApp className={c} />, fondo: '#25d366' },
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
              aria-label={
                r.clave === 'whatsapp'
                  ? 'Escribir por WhatsApp (se abre en otra pestaña)'
                  : `${r.nombre} de ${negocio.nombre} (se abre en otra pestaña)`
              }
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
