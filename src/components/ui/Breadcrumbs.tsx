import Link from 'next/link';
import { Fragment } from 'react';
import { JsonLd } from '@/components/seo/JsonLd';
import { grafo, nodoMigas } from '@/lib/seo/datos-estructurados';

export interface Miga {
  nombre: string;
  ruta: string;
}

/**
 * Migas de pan. El último elemento es la página actual. Emite el BreadcrumbList
 * con los mismos pasos que se ven, como pide Google.
 */
export function Breadcrumbs({ elementos, claro = false }: { elementos: Miga[]; claro?: boolean }) {
  return (
    <>
      <JsonLd datos={grafo(nodoMigas(elementos))} />
      <nav aria-label="Migas de pan" className={`text-sm ${claro ? 'text-white/80' : 'text-suave'}`}>
        <ol className="flex flex-wrap items-center gap-x-1.5">
          {elementos.map((e, i) => {
            const ultima = i === elementos.length - 1;
            return (
              <Fragment key={e.ruta}>
                <li>
                  {ultima ? (
                    <span aria-current="page">{e.nombre}</span>
                  ) : (
                    <Link href={e.ruta} className="hover:underline">{e.nombre}</Link>
                  )}
                </li>
                {!ultima && <li aria-hidden="true">/</li>}
              </Fragment>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
