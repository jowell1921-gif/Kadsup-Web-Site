import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle, Phone } from 'lucide-react';
import { CabeceraPanel } from '@/components/admin/CabeceraPanel';
import { EtiquetaEstado } from '@/components/admin/EtiquetaEstado';
import { GestionSolicitud } from '@/components/admin/GestionSolicitud';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';
import { exigirAdministrador } from '@/lib/solicitudes/acceso';
import { formatearFechaLarga, nombreServicioSolicitud, telefonoInternacional } from '@/lib/solicitudes/formato';
import type { Solicitud } from '@/lib/solicitudes/tipos';
import { ALMACEN_FOTOS } from '@/lib/supabase/configuracion';

export const metadata: Metadata = { title: 'Solicitud' };

type Parametros = Promise<{ id: string }>;

export default function FichaSolicitud({ params }: { params: Parametros }) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-suave">Cargando solicitud…</p>}>
      <Ficha params={params} />
    </Suspense>
  );
}

async function Ficha({ params }: { params: Parametros }) {
  const { supabase, correo } = await exigirAdministrador();
  const { id } = await params;
  const { data } = /^[0-9a-f-]{36}$/i.test(id) ? await supabase.from('solicitudes').select('*').eq('id', id).maybeSingle() : { data: null };
  const s = data as Solicitud | null;

  if (!s) {
    return (
      <>
        <CabeceraPanel correo={correo} />
        <Contenedor className="py-10">
          <h1 className="font-serif text-[32px] text-noche">Solicitud no encontrada</h1>
          <p className="mt-3 text-suave">Puede que se haya borrado.</p>
          <Link href="/admin" className="mt-6 inline-block font-semibold text-kadsup underline">
            Volver a las solicitudes
          </Link>
        </Contenedor>
      </>
    );
  }

  // Enlaces temporales (1 hora) para ver las fotos del almacén privado
  const { data: firmadas } = s.fotos.length
    ? await supabase.storage.from(ALMACEN_FOTOS).createSignedUrls(s.fotos, 3600)
    : { data: [] };
  const fotos = (firmadas ?? []).flatMap((f) => (f.signedUrl ? [f.signedUrl] : []));

  const servicio = nombreServicioSolicitud(s.servicio);
  const telefono = telefonoInternacional(s.telefono);
  const mensajeWhatsApp = `Hola ${s.nombre.split(' ')[0]}, te escribo de ${negocio.nombre} por tu solicitud de presupuesto de ${servicio.toLowerCase()}.`;
  const accion = 'inline-flex items-center gap-2 rounded-[10px] px-5 py-3 text-[15px] font-semibold';

  return (
    <>
      <CabeceraPanel correo={correo} />
      <Contenedor className="py-10">
        <Link href="/admin" className="inline-flex items-center gap-2 text-[15px] font-semibold text-kadsup hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> Todas las solicitudes
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <article className="rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-serif text-[clamp(28px,4vw,38px)] leading-tight text-noche">{s.nombre}</h1>
              <EtiquetaEstado estado={s.estado} />
            </div>
            <p className="mt-2 text-[15px] text-suave">Recibida el {formatearFechaLarga(s.creada_en)}</p>

            {/* Contactar con un toque, pensado para el móvil */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:+${telefono}`} className={`${accion} bg-kadsup text-white hover:bg-noche`}>
                <Phone className="size-4" aria-hidden="true" /> Llamar
              </a>
              <a
                href={`https://wa.me/${telefono}?text=${encodeURIComponent(mensajeWhatsApp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${accion} text-kadsup ring-[1.5px] ring-inset ring-kadsup hover:bg-kadsup hover:text-white`}
              >
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </a>
              {s.correo && (
                <a href={`mailto:${s.correo}`} className={`${accion} text-kadsup ring-[1.5px] ring-inset ring-kadsup hover:bg-kadsup hover:text-white`}>
                  <Mail className="size-4" aria-hidden="true" /> Correo
                </a>
              )}
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-4 text-[16px] sm:grid-cols-2">
              <Dato titulo="Servicio" valor={servicio} />
              <Dato titulo="Código postal" valor={s.codigo_postal} />
              <Dato titulo="Teléfono" valor={s.telefono} />
              <Dato titulo="Correo" valor={s.correo ?? 'No indicado'} />
            </dl>

            <h2 className="mt-8 text-[15px] font-semibold text-suave">Descripción del trabajo</h2>
            <p className="mt-2 text-[16.5px] whitespace-pre-line text-noche">{s.descripcion}</p>

            {fotos.length > 0 && (
              <>
                <h2 className="mt-8 text-[15px] font-semibold text-suave">Fotos ({fotos.length})</h2>
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {fotos.map((url, i) => (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg ring-1 ring-linea hover:ring-kadsup">
                        {/* Enlaces firmados y temporales: no pasan por el optimizador de imágenes */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt={`Foto ${i + 1} enviada por ${s.nombre}`} className="aspect-square w-full object-cover" loading="lazy" />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>

          <aside className="rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-8 lg:self-start">
            <GestionSolicitud id={s.id} estado={s.estado} notas={s.notas} />
          </aside>
        </div>
      </Contenedor>
    </>
  );
}

function Dato({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div>
      <dt className="text-[14px] text-suave">{titulo}</dt>
      <dd className="font-semibold break-words text-noche">{valor}</dd>
    </div>
  );
}
