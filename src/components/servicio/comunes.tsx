/**
 * Piezas compartidas por las tres plantillas de página de servicio
 * (arco, lámina y azulejo). Cada plantilla las ordena y viste a su manera.
 */
import Image from 'next/image';
import Link from 'next/link';
import { ClipboardList, Phone } from 'lucide-react';
import { Boton } from '@/components/ui/Boton';
import { BotonWhatsApp } from '@/components/ui/BotonWhatsApp';
import { Contenedor } from '@/components/ui/Seccion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CarruselFotos } from '@/components/ui/CarruselFotos';
import { fotosPorServicio } from '@/content/trabajos';
import { fotosCarrusel } from '@/lib/carrusel';
import { negocio } from '@/config/negocio';
import { rutaPresupuesto, rutaServicio, serviciosRelacionados } from '@/content/servicios';
import { mensajeServicio } from '@/lib/whatsapp';
import { Resenas } from '@/components/sections/Resenas';
import { resenasDeServicio } from '@/content/resenas';
import type { ReactNode } from 'react';
import type { Foto, Servicio } from '@/types/servicio';

/** Migas de pan del servicio: visibles y, con los mismos pasos, como datos estructurados. */
export function Migas({ servicio, claro = false }: { servicio: Servicio; claro?: boolean }) {
  return (
    <Breadcrumbs
      claro={claro}
      elementos={[
        { nombre: 'Inicio', ruta: '/' },
        { nombre: 'Servicios', ruta: '/servicios' },
        { nombre: servicio.nombreCorto, ruta: rutaServicio(servicio.slug) },
      ]}
    />
  );
}

type Tono = 'claro' | 'oscuro';

/** Botones de acción: el principal lleva al formulario con el servicio ya elegido. */
export function AccionesServicio({ servicio, tono = 'claro', telefono = true }: { servicio: Servicio; tono?: Tono; telefono?: boolean }) {
  const oscuro = tono === 'oscuro';
  return (
    <div className="flex flex-wrap gap-3">
      <Boton href={rutaPresupuesto(servicio.slug)} variante={oscuro ? 'claro' : 'principal'} icono={<ClipboardList className="size-5" aria-hidden="true" />}>
        Solicitar presupuesto
      </Boton>
      <BotonWhatsApp mensaje={mensajeServicio(servicio.nombre)} variante={oscuro ? 'contorno-claro' : 'secundario'}>
        WhatsApp
      </BotonWhatsApp>
      {telefono && (
        <Boton href={negocio.telefono.enlace} variante={oscuro ? 'contorno-claro' : 'secundario'} icono={<Phone className="size-[18px]" aria-hidden="true" />}>
          {negocio.telefono.visible}
        </Boton>
      )}
    </div>
  );
}

/**
 * Marco de cabecera del servicio: carrusel con todas las fotos de trabajos,
 * empezando por las de este servicio.
 */
export function CarruselServicio({ servicio, sizes, className = '', controlesAbajo = false, children }: { servicio: Servicio; sizes: string; className?: string; controlesAbajo?: boolean; children?: ReactNode }) {
  const fotos = fotosCarrusel([servicio.imagen, ...servicio.galeria, ...(fotosPorServicio[servicio.slug] ?? [])], servicio.slug);
  return (
    <CarruselFotos fotos={fotos} sizes={sizes} className={className} prioridad controlesAbajo={controlesAbajo} etiqueta={`Fotos de trabajos: ${servicio.nombre.toLowerCase()} y otros servicios`}>
      {children}
    </CarruselFotos>
  );
}

/** Foto que rellena su marco, con encuadre opcional. */
export function FotoMarco({ foto, sizes, className = '', prioridad = false }: { foto: Foto; sizes: string; className?: string; prioridad?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        preload={prioridad}
        sizes={sizes}
        placeholder="blur"
        className="object-cover"
        style={foto.encuadre ? { objectPosition: foto.encuadre } : undefined}
      />
    </div>
  );
}

export function Marca({ incluido }: { incluido: boolean }) {
  return incluido ? (
    <span aria-hidden="true" className="mt-[7px] h-[7px] w-3 flex-none -rotate-45 border-b-2 border-l-2 border-kadsup" />
  ) : (
    <span aria-hidden="true" className="mt-[11px] h-0.5 w-3 flex-none bg-suave" />
  );
}

export function ListaMarcada({ items, incluido, className = '' }: { items: string[]; incluido: boolean; className?: string }) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Marca incluido={incluido} />
          <span className="sr-only">{incluido ? 'Incluido: ' : 'No incluido: '}</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Preguntas del servicio con <details> nativo: accesible y sin JavaScript. */
export function PreguntasServicio({ servicio, titulo = 'Dudas frecuentes' }: { servicio: Servicio; titulo?: string }) {
  if (servicio.preguntas.length === 0) return null;
  return (
    <div>
      <h2 data-revelar className="font-serif text-[clamp(30px,3.2vw,42px)] leading-tight text-kadsup">{titulo}</h2>
      <div data-revelar-grupo className="mt-8 border-t border-linea">
        {servicio.preguntas.map((p) => (
          <details key={p.pregunta} className="group border-b border-linea">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold [&::-webkit-details-marker]:hidden">
              {p.pregunta}
              <span aria-hidden="true" className="relative size-4 flex-none before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-4 before:-translate-y-1/2 before:bg-kadsup after:absolute after:top-0 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:bg-kadsup after:transition-transform group-open:after:scale-y-0" />
            </summary>
            <p className="max-w-[46em] pb-6 text-suave">{p.respuesta}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/** Banda final con la llamada a pedir presupuesto, precedida de las reseñas de ese servicio (si las hay). */
export function CtaServicio({ servicio }: { servicio: Servicio }) {
  return (
    <>
    <Resenas lista={resenasDeServicio(servicio.slug)} titulo={`Opiniones sobre ${servicio.nombre.toLowerCase()}`} maximo={3} />
    <section aria-labelledby="cta-servicio" className="py-20">
      <Contenedor>
        <div data-revelar className="azulejo azulejo-vivo rounded-[22px] p-3.5">
          <div className="flex flex-col items-start justify-between gap-8 rounded-xl bg-noche px-7 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
            <div>
              <h2 id="cta-servicio" className="font-serif text-[clamp(30px,3.4vw,44px)] leading-[1.1]">¿Lo dejamos hecho?</h2>
              <p className="mt-3 max-w-[30em] text-white/80">
                Cuéntanos tu caso de {servicio.nombre.toLowerCase()} y te preparamos un presupuesto sin compromiso.
              </p>
            </div>
            <AccionesServicio servicio={servicio} tono="oscuro" telefono={false} />
          </div>
        </div>
      </Contenedor>
    </section>
    </>
  );
}

/** Otros servicios de la misma categoría. */
export function Relacionados({ servicio }: { servicio: Servicio }) {
  const otros = serviciosRelacionados(servicio);
  if (otros.length === 0) return null;
  return (
    <section aria-labelledby="relacionados" className="border-t border-linea py-20">
      <Contenedor>
        <h2 id="relacionados" className="mb-8 font-serif text-[clamp(28px,3vw,38px)] text-kadsup">También te puede interesar</h2>
        <ul data-revelar-grupo className="grid gap-4 sm:grid-cols-3">
          {otros.map((s) => (
            <li key={s.slug}>
              <Link href={rutaServicio(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-linea bg-white hover:border-kadsup">
                <FotoMarco foto={s.imagen} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[16/10]" />
                <span className="p-5">
                  <span className="block text-lg font-semibold group-hover:text-kadsup">{s.nombre}</span>
                  <span className="mt-1 block text-sm text-suave">{s.resumen}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Contenedor>
    </section>
  );
}
