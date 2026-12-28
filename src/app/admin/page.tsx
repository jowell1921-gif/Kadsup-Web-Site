import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { Camera, ChevronRight } from 'lucide-react';
import { CabeceraPanel } from '@/components/admin/CabeceraPanel';
import { Contenedor } from '@/components/ui/Seccion';
import { exigirAdministrador } from '@/lib/solicitudes/acceso';
import { limpiarSiToca } from '@/lib/solicitudes/limpieza';
import { EtiquetaEstado } from '@/components/admin/EtiquetaEstado';
import { ESTADOS, esEstado, etiquetasEstado, type EstadoSolicitud, type Solicitud } from '@/lib/solicitudes/tipos';
import { formatearFechaCorta, nombreServicioSolicitud } from '@/lib/solicitudes/formato';

export const metadata: Metadata = { title: 'Solicitudes' };

type Parametros = Promise<{ estado?: string; borrada?: string }>;

export default function PanelSolicitudes({ searchParams }: { searchParams: Parametros }) {
  return (
    <Suspense fallback={<Cargando />}>
      <Panel searchParams={searchParams} />
    </Suspense>
  );
}

function Cargando() {
  return <p className="p-10 text-center text-suave">Cargando solicitudes…</p>;
}

async function Panel({ searchParams }: { searchParams: Parametros }) {
  const { supabase, correo } = await exigirAdministrador();
  const { estado, borrada } = await searchParams;
  const filtro: EstadoSolicitud | null = esEstado(estado) ? estado : null;

  // Borrado automático de las caducadas (política de privacidad), como mucho cada 6 horas
  await limpiarSiToca();

  const [{ data, error }, { data: estados }] = await Promise.all([
    (filtro ? supabase.from('solicitudes').select('*').eq('estado', filtro) : supabase.from('solicitudes').select('*'))
      .order('creada_en', { ascending: false })
      .limit(200),
    supabase.from('solicitudes').select('estado'),
  ]);
  const solicitudes = (data ?? []) as Solicitud[];
  const recuento = new Map<EstadoSolicitud, number>();
  for (const { estado: e } of (estados ?? []) as { estado: EstadoSolicitud }[]) recuento.set(e, (recuento.get(e) ?? 0) + 1);
  const total = (estados ?? []).length;

  return (
    <>
      <CabeceraPanel correo={correo} />
      <Contenedor className="py-10">
        <h1 className="font-serif text-[clamp(30px,4vw,42px)] text-noche">Solicitudes de presupuesto</h1>
        {borrada && (
          <p role="status" className="mt-4 rounded-lg bg-white px-4 py-3 text-[15px] ring-1 ring-linea">
            Solicitud borrada.
          </p>
        )}

        {/* Filtros por estado, con el número de solicitudes de cada uno */}
        <nav aria-label="Filtrar por estado" className="mt-6 flex flex-wrap gap-2">
          <Filtro href="/admin" activo={filtro === null} texto="Todas" numero={total} />
          {ESTADOS.map((e) => (
            <Filtro key={e} href={`/admin?estado=${e}`} activo={filtro === e} texto={etiquetasEstado[e]} numero={recuento.get(e) ?? 0} />
          ))}
        </nav>

        {error ? (
          <p role="alert" className="mt-8 rounded-lg bg-[#FEF3F2] px-4 py-3 text-[#B42318]">
            No se han podido cargar las solicitudes. Recarga la página en unos segundos.
          </p>
        ) : solicitudes.length === 0 ? (
          <p className="mt-8 rounded-xl bg-white p-8 text-center text-suave ring-1 ring-linea">
            {filtro ? `No hay solicitudes en «${etiquetasEstado[filtro]}».` : 'Todavía no ha llegado ninguna solicitud. Aparecerán aquí en cuanto alguien rellene el formulario.'}
          </p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {solicitudes.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/admin/solicitudes/${s.id}`}
                  className="group flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-linea hover:ring-kadsup sm:p-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[17px] font-semibold text-noche">{s.nombre}</span>
                      <EtiquetaEstado estado={s.estado} />
                    </span>
                    <span className="mt-1 block text-[15px] text-suave">
                      {nombreServicioSolicitud(s.servicio)} · CP {s.codigo_postal} · {formatearFechaCorta(s.creada_en)}
                      {s.fotos.length > 0 && (
                        <span className="ml-2 inline-flex items-center gap-1">
                          <Camera className="size-3.5" aria-hidden="true" /> {s.fotos.length}
                          <span className="sr-only">{s.fotos.length === 1 ? 'foto' : 'fotos'}</span>
                        </span>
                      )}
                    </span>
                    <span className="mt-1 line-clamp-1 block text-[15px] text-noche/80">{s.descripcion}</span>
                  </span>
                  <ChevronRight className="size-5 flex-none text-suave group-hover:text-kadsup" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-8 text-sm text-suave">
          Las solicitudes no contratadas se borran solas 6 meses después del último cambio, y las aceptadas a los 6 años, como indica la política de
          privacidad.
        </p>
      </Contenedor>
    </>
  );
}

function Filtro({ href, activo, texto, numero }: { href: string; activo: boolean; texto: string; numero: number }) {
  return (
    <Link
      href={href}
      aria-current={activo ? 'page' : undefined}
      className="rounded-full bg-white px-4 py-2 text-[15px] font-semibold ring-1 ring-linea hover:ring-kadsup aria-[current=page]:bg-kadsup aria-[current=page]:text-white aria-[current=page]:ring-kadsup"
    >
      {texto} <span className="font-normal opacity-80">({numero})</span>
    </Link>
  );
}

