'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ImagePlus, Loader2, X } from 'lucide-react';
import { esSlugServicio } from '@/content/slugs';
import {
  esquemaPresupuesto,
  FOTOS,
  SERVICIO_OTRO,
  type DatosPresupuesto,
  type RespuestaPresupuesto,
} from '@/validations/presupuesto';

export interface OpcionServicio {
  slug: string;
  nombre: string;
  grupo: string;
}

interface Props {
  /** Si el envío está configurado en el servidor (Resend y buzón del negocio). */
  activo: boolean;
  servicios: OpcionServicio[];
  telefono: { visible: string; enlace: string };
}

interface FotoPreparada {
  id: string;
  archivo: File;
  vista: string;
}

/** Reduce la foto en el navegador para que el envío no supere el límite del servidor. */
async function prepararFoto(archivo: File): Promise<File> {
  const mapa = await createImageBitmap(archivo);
  const escala = Math.min(1, FOTOS.ladoMaximo / Math.max(mapa.width, mapa.height));
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(mapa.width * escala);
  lienzo.height = Math.round(mapa.height * escala);
  lienzo.getContext('2d')?.drawImage(mapa, 0, 0, lienzo.width, lienzo.height);
  mapa.close();
  const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, 'image/jpeg', 0.84));
  if (!blob) throw new Error('No se pudo preparar la foto');
  return new File([blob], 'foto.jpg', { type: 'image/jpeg' });
}

export function FormularioPresupuesto({ activo, servicios, telefono }: Props) {
  const [enviado, setEnviado] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [fotos, setFotos] = useState<FotoPreparada[]>([]);
  const [errorFotos, setErrorFotos] = useState<string | null>(null);
  const [preparando, setPreparando] = useState(false);
  const inicio = useRef(0);
  const entradaFotos = useRef<HTMLInputElement>(null);
  const aviso = useRef<HTMLDivElement>(null);
  const id = useId();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DatosPresupuesto>({
    resolver: zodResolver(esquemaPresupuesto),
    defaultValues: { nombre: '', telefono: '', correo: '', codigoPostal: '', descripcion: '' },
  });

  useEffect(() => {
    inicio.current = Date.now();
    // Servicio preseleccionado desde los botones de cada página: /solicitar-presupuesto?servicio=slug
    const slug = new URLSearchParams(window.location.search).get('servicio');
    if (slug && esSlugServicio(slug)) setValue('servicio', slug);
  }, [setValue]);

  // Se liberan las vistas previas al quitar fotos o al salir
  const vistas = useRef<string[]>([]);
  useEffect(() => {
    vistas.current = fotos.map((f) => f.vista);
  }, [fotos]);
  useEffect(() => () => vistas.current.forEach((v) => URL.revokeObjectURL(v)), []);

  async function anadirFotos(lista: FileList | null) {
    if (!lista?.length) return;
    setErrorFotos(null);
    const libres = FOTOS.maximo - fotos.length;
    const elegidas = Array.from(lista).slice(0, libres);
    if (lista.length > libres) setErrorFotos(`Puedes adjuntar hasta ${FOTOS.maximo} fotos.`);
    setPreparando(true);
    const nuevas: FotoPreparada[] = [];
    for (const archivo of elegidas) {
      if (!archivo.type.startsWith('image/')) {
        setErrorFotos('Solo se admiten fotos (JPG, PNG o WebP).');
        continue;
      }
      try {
        const preparada = await prepararFoto(archivo);
        if (preparada.size > FOTOS.bytesPorFoto) {
          setErrorFotos('Alguna foto pesa demasiado incluso reducida.');
          continue;
        }
        nuevas.push({ id: crypto.randomUUID(), archivo: preparada, vista: URL.createObjectURL(preparada) });
      } catch {
        setErrorFotos('No hemos podido abrir alguna foto. Prueba con otra en JPG o envíanosla por WhatsApp.');
      }
    }
    setFotos((actuales) => [...actuales, ...nuevas]);
    setPreparando(false);
    if (entradaFotos.current) entradaFotos.current.value = '';
  }

  function quitarFoto(idFoto: string) {
    setFotos((actuales) => {
      const quitada = actuales.find((f) => f.id === idFoto);
      if (quitada) URL.revokeObjectURL(quitada.vista);
      return actuales.filter((f) => f.id !== idFoto);
    });
  }

  async function enviar(datos: DatosPresupuesto) {
    setErrorGeneral(null);
    const cuerpo = new FormData();
    for (const [clave, valor] of Object.entries(datos)) cuerpo.append(clave, String(valor));
    cuerpo.append('inicio', String(inicio.current));
    cuerpo.append('web', (document.getElementById(`${id}-web`) as HTMLInputElement | null)?.value ?? '');
    fotos.forEach((f) => cuerpo.append('fotos', f.archivo));

    let respuesta: RespuestaPresupuesto;
    try {
      const r = await fetch('/api/presupuesto', { method: 'POST', body: cuerpo });
      respuesta = (await r.json()) as RespuestaPresupuesto;
    } catch {
      respuesta = { ok: false, error: 'No hay conexión con el servidor. Revisa tu conexión e inténtalo de nuevo.' };
    }

    if (respuesta.ok) {
      // Solo se confirma cuando el servidor ha enviado la solicitud de verdad
      setEnviado(true);
      requestAnimationFrame(() => aviso.current?.focus());
      return;
    }
    for (const [campo, mensaje] of Object.entries(respuesta.campos ?? {})) {
      if (campo === 'fotos') setErrorFotos(mensaje);
      else setError(campo as keyof DatosPresupuesto, { message: mensaje });
    }
    setErrorGeneral(respuesta.error);
    requestAnimationFrame(() => aviso.current?.focus());
  }

  if (enviado) {
    return (
      <div ref={aviso} tabIndex={-1} role="status" className="rounded-2xl bg-white p-8 ring-1 ring-linea outline-none sm:p-10">
        <CheckCircle2 className="size-10 text-kadsup" aria-hidden="true" />
        <h2 className="mt-4 font-serif text-[32px] leading-tight text-kadsup">Solicitud enviada</h2>
        <p className="mt-3 max-w-[32em] text-suave">
          Hemos recibido tu solicitud. Te contactaremos en el teléfono que nos has dejado para darte el presupuesto. Si es urgente, llámanos al{' '}
          <a href={telefono.enlace} className="font-semibold text-kadsup underline">{telefono.visible}</a>.
        </p>
      </div>
    );
  }

  const grupos = [...new Set(servicios.map((s) => s.grupo))];
  const ocupado = isSubmitting || preparando;

  return (
    <form onSubmit={(e) => void handleSubmit(enviar)(e)} noValidate className="rounded-2xl bg-white p-6 ring-1 ring-linea sm:p-10">
      {!activo && (
        <div role="note" className="mb-8 rounded-xl bg-niebla p-5 text-[15px]">
          <p className="font-semibold">El formulario aún no está activo</p>
          <p className="mt-1 text-suave">
            Se activará cuando el negocio tenga configurado su correo. Mientras tanto, pide tu presupuesto llamando al{' '}
            <a href={telefono.enlace} className="font-semibold text-kadsup underline">{telefono.visible}</a>.
          </p>
        </div>
      )}

      <div ref={aviso} tabIndex={-1} aria-live="assertive" className="outline-none">
        {errorGeneral && <p className="mb-6 rounded-xl border-l-4 border-[#B42318] bg-[#FEF3F2] p-4 text-[15px] text-[#7A271A]">{errorGeneral}</p>}
      </div>

      <fieldset disabled={!activo || isSubmitting} className="grid gap-6 disabled:opacity-70 sm:grid-cols-2">
        <legend className="sr-only">Datos de la solicitud</legend>

        <Campo id={`${id}-nombre`} etiqueta="Nombre" error={errors.nombre?.message}>
          <input id={`${id}-nombre`} autoComplete="name" {...register('nombre')} {...atributosError(`${id}-nombre`, errors.nombre)} className={claseCampo} />
        </Campo>

        <Campo id={`${id}-telefono`} etiqueta="Teléfono" error={errors.telefono?.message}>
          <input id={`${id}-telefono`} type="tel" inputMode="tel" autoComplete="tel" {...register('telefono')} {...atributosError(`${id}-telefono`, errors.telefono)} className={claseCampo} />
        </Campo>

        <Campo id={`${id}-correo`} etiqueta="Correo electrónico" opcional error={errors.correo?.message}>
          <input id={`${id}-correo`} type="email" autoComplete="email" {...register('correo')} {...atributosError(`${id}-correo`, errors.correo)} className={claseCampo} />
        </Campo>

        <Campo id={`${id}-cp`} etiqueta="Código postal" error={errors.codigoPostal?.message}>
          <input id={`${id}-cp`} inputMode="numeric" autoComplete="postal-code" maxLength={5} {...register('codigoPostal')} {...atributosError(`${id}-cp`, errors.codigoPostal)} className={claseCampo} />
        </Campo>

        <Campo id={`${id}-servicio`} etiqueta="Servicio" error={errors.servicio?.message} ancho>
          <select id={`${id}-servicio`} defaultValue="" {...register('servicio')} {...atributosError(`${id}-servicio`, errors.servicio)} className={`${claseCampo} cursor-pointer`}>
            <option value="" disabled>Elige un servicio</option>
            {grupos.map((g) => (
              <optgroup key={g} label={g}>
                {servicios.filter((s) => s.grupo === g).map((s) => (
                  <option key={s.slug} value={s.slug}>{s.nombre}</option>
                ))}
              </optgroup>
            ))}
            <option value={SERVICIO_OTRO}>Otro trabajo</option>
          </select>
        </Campo>

        <Campo id={`${id}-descripcion`} etiqueta="Describe el trabajo" error={errors.descripcion?.message} ancho ayuda="Qué necesitas, dónde va y cualquier detalle útil: tipo de pared, modelo del equipo, medidas…">
          <textarea id={`${id}-descripcion`} rows={5} {...register('descripcion')} {...atributosError(`${id}-descripcion`, errors.descripcion, true)} className={`${claseCampo} resize-y`} />
        </Campo>

        <div className="sm:col-span-2">
          <p id={`${id}-fotos-etiqueta`} className="mb-1.5 text-[15px] font-semibold">
            Fotos del trabajo <span className="font-normal text-suave">(opcional, hasta {FOTOS.maximo})</span>
          </p>
          <p className="mb-3 text-sm text-suave">Ayudan a darte un presupuesto más ajustado. Se reducen antes de enviarlas.</p>
          <ul className="flex flex-wrap gap-3" aria-labelledby={`${id}-fotos-etiqueta`}>
            {fotos.map((f, i) => (
              <li key={f.id} className="relative size-24 overflow-hidden rounded-lg ring-1 ring-linea">
                {/* Vista previa local (blob:), no pasa por next/image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.vista} alt={`Foto ${i + 1} adjunta`} className="size-full object-cover" />
                <button type="button" onClick={() => quitarFoto(f.id)} className="absolute top-1 right-1 flex size-7 items-center justify-center rounded-full bg-noche/80 text-white hover:bg-noche">
                  <X className="size-4" aria-hidden="true" />
                  <span className="sr-only">Quitar foto {i + 1}</span>
                </button>
              </li>
            ))}
            {fotos.length < FOTOS.maximo && (
              <li>
                <label className="flex size-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-linea text-sm text-suave hover:border-kadsup hover:text-kadsup has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-claro">
                  {preparando ? <Loader2 className="size-6 animate-spin" aria-hidden="true" /> : <ImagePlus className="size-6" aria-hidden="true" />}
                  {preparando ? 'Preparando' : 'Añadir'}
                  <input
                    ref={entradaFotos}
                    type="file"
                    accept={FOTOS.tipos.join(',')}
                    multiple
                    className="sr-only"
                    aria-describedby={errorFotos ? `${id}-fotos-error` : undefined}
                    onChange={(e) => anadirFotos(e.target.files)}
                  />
                </label>
              </li>
            )}
          </ul>
          {errorFotos && <p id={`${id}-fotos-error`} className="mt-2 text-sm text-[#B42318]">{errorFotos}</p>}
        </div>

        {/* Campo trampa para robots: invisible y fuera del orden de tabulación */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-web`}>No rellenes este campo</label>
          <input id={`${id}-web`} name="web" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer gap-3 text-[15px]">
            <input type="checkbox" {...register('privacidad')} {...atributosError(`${id}-privacidad`, errors.privacidad)} className="mt-1 size-5 flex-none accent-kadsup" />
            <span>He leído la información básica de privacidad y acepto que se usen mis datos para responder a esta solicitud.</span>
          </label>
          {errors.privacidad?.message && <p id={`${id}-privacidad-error`} className="mt-2 text-sm text-[#B42318]">{errors.privacidad.message}</p>}
          <InfoPrivacidad />
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={!activo || ocupado}
            className="inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-kadsup px-7 py-4 text-[16px] font-semibold text-white transition-colors hover:bg-noche disabled:cursor-not-allowed disabled:opacity-55"
          >
            {isSubmitting && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
            {isSubmitting ? 'Enviando…' : 'Enviar solicitud'}
          </button>
          {!activo && <span className="text-sm text-suave">Envío pendiente de configurar</span>}
        </div>
      </fieldset>
    </form>
  );
}

const claseCampo =
  'block w-full rounded-[10px] border border-linea bg-cal px-4 py-3 text-[16px] text-noche aria-[invalid=true]:border-[#B42318] focus:border-kadsup focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-claro disabled:cursor-not-allowed';

function atributosError(idCampo: string, error: unknown, conAyuda = false) {
  const descripciones = [error ? `${idCampo}-error` : '', conAyuda ? `${idCampo}-ayuda` : ''].filter(Boolean).join(' ');
  return { 'aria-invalid': Boolean(error), 'aria-describedby': descripciones || undefined };
}

function Campo({ id, etiqueta, opcional, error, ayuda, ancho, children }: { id: string; etiqueta: string; opcional?: boolean; error?: string; ayuda?: string; ancho?: boolean; children: ReactNode }) {
  return (
    <div className={ancho ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1.5 block text-[15px] font-semibold">
        {etiqueta} {opcional && <span className="font-normal text-suave">(opcional)</span>}
      </label>
      {ayuda && <p id={`${id}-ayuda`} className="mb-2 text-sm text-suave">{ayuda}</p>}
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-[#B42318]">{error}</p>}
    </div>
  );
}

/**
 * Primera capa de información (RGPD, art. 13). BORRADOR: los datos del titular están pendientes
 * y el texto debe revisarlo el responsable antes de publicar (CLAUDE.md, sección 11).
 */
function InfoPrivacidad() {
  return (
    <details className="mt-3 text-sm text-suave">
      <summary className="cursor-pointer font-semibold text-kadsup">Información básica de privacidad</summary>
      <dl className="mt-3 grid gap-2 rounded-xl bg-niebla p-4 sm:grid-cols-[auto_1fr] sm:gap-x-5">
        <dt className="font-semibold text-noche">Responsable</dt>
        <dd>Kadsup (datos del titular pendientes de publicar).</dd>
        <dt className="font-semibold text-noche">Finalidad</dt>
        <dd>Responder a tu solicitud y prepararte el presupuesto.</dd>
        <dt className="font-semibold text-noche">Legitimación</dt>
        <dd>Medidas precontractuales a petición tuya y tu consentimiento al enviar el formulario.</dd>
        <dt className="font-semibold text-noche">Destinatarios</dt>
        <dd>Los proveedores de alojamiento y de correo que hacen llegar la solicitud al negocio. No se ceden datos a terceros salvo obligación legal.</dd>
        <dt className="font-semibold text-noche">Derechos</dt>
        <dd>Acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo al correo del negocio (pendiente de publicar).</dd>
        <dt className="font-semibold text-noche">Más información</dt>
        <dd>
          En la{' '}
          <a href="/politica-privacidad" target="_blank" className="font-semibold text-kadsup underline">
            política de privacidad
          </a>{' '}
          (se abre en otra pestaña para no perder lo que has escrito).
        </dd>
      </dl>
    </details>
  );
}
