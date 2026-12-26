import type { ReactNode } from 'react';
import Link from 'next/link';
import { TriangleAlert } from 'lucide-react';
import { Contenedor } from '@/components/ui/Seccion';
import { PENDIENTE } from '@/config/negocio';

/** Fecha del borrador; se sustituye por la de publicación cuando el titular apruebe los textos. */
export const FECHA_BORRADOR = '24 de diciembre de 2026';

const legales = [
  { href: '/aviso-legal', texto: 'Aviso legal' },
  { href: '/politica-privacidad', texto: 'Política de privacidad' },
  { href: '/politica-cookies', texto: 'Política de cookies' },
  { href: '/condiciones-garantia', texto: 'Condiciones de garantía' },
];

/**
 * Página legal. Mientras los textos sean borrador, se muestra un aviso visible:
 * No deben presentarse como asesoramiento jurídico definitivo.
 */
export function PaginaLegal({ titulo, ruta, children }: { titulo: string; ruta: string; children: ReactNode }) {
  return (
    <section className="pt-10 pb-24">
      <Contenedor className="grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Información legal" className="lg:sticky lg:top-8 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {legales.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.href === ruta ? 'page' : undefined}
                  className="block rounded-lg px-3 py-2 text-[15px] ring-1 ring-linea hover:bg-niebla aria-[current=page]:bg-kadsup aria-[current=page]:text-white aria-[current=page]:ring-kadsup lg:ring-0"
                >
                  {l.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0 max-w-[46em]">
          <h1 className="font-serif text-[clamp(36px,4.2vw,56px)] leading-[1.05] text-kadsup">{titulo}</h1>
          <p className="mt-3 text-sm text-suave">Borrador del {FECHA_BORRADOR}</p>

          <div role="note" className="mt-6 flex gap-3 rounded-xl border-l-4 border-[#B54708] bg-[#FFFAEB] p-4 text-[15px] text-[#7A2E0E]">
            <TriangleAlert className="mt-0.5 size-5 flex-none" aria-hidden="true" />
            <p>
              <strong>Texto provisional pendiente de revisión.</strong> Faltan los datos del titular (marcados en el texto) y debe revisarlo
              un profesional antes de publicarse. No constituye asesoramiento jurídico.
            </p>
          </div>

          <div className="texto-legal mt-4 text-[16.5px]">{children}</div>
        </article>
      </Contenedor>
    </section>
  );
}

/** Dato que debe facilitar el titular: se resalta para que no pase desapercibido. */
export function Pendiente({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-[#FEF0C7] px-1.5 py-0.5 font-semibold text-[#7A2E0E]">
      [Pendiente: {children}]
    </mark>
  );
}

/** Muestra el dato del titular o, si aún no se ha facilitado, el aviso de pendiente. */
export function DatoTitular({ valor, descripcion }: { valor: string; descripcion: string }) {
  return valor === PENDIENTE ? <Pendiente>{descripcion}</Pendiente> : <>{valor}</>;
}

/** Cláusula que necesita revisión jurídica específica. */
export function Revisar({ children }: { children: ReactNode }) {
  return <span className="mt-2 block text-sm font-semibold text-[#B54708]">Revisar: {children}</span>;
}
