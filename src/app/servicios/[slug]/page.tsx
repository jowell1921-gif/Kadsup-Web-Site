import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ComponentType } from 'react';
import { DisenoArco } from '@/components/servicio/DisenoArco';
import { DisenoAzulejo } from '@/components/servicio/DisenoAzulejo';
import { DisenoLamina } from '@/components/servicio/DisenoLamina';
import { negocio } from '@/config/negocio';
import { obtenerServicio, rutaServicio, servicios } from '@/content/servicios';
import { JsonLd } from '@/components/seo/JsonLd';
import { grafo, nodoPreguntas, nodoServicio } from '@/lib/seo/datos-estructurados';
import { metadatosPagina } from '@/lib/seo/metadatos';
import type { DisenoServicio, Servicio } from '@/types/servicio';

// Se generan las rutas de los 12 servicios del catálogo; cualquier otra ruta responde 404 (ver proxy.ts).
// (Con Cache Components no se admite `dynamicParams`.)
export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/servicios/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) return {};
  return metadatosPagina({
    titulo: `${servicio.nombre} en Madrid`,
    descripcion: `${servicio.resumen} Presupuesto sin compromiso en ${negocio.zona}.`,
    ruta: rutaServicio(servicio.slug),
  });
}

/** Cada servicio elige una de las tres plantillas en src/content/servicios.ts (campo `diseno`). */
const plantillas: Record<DisenoServicio, ComponentType<{ servicio: Servicio }>> = {
  arco: DisenoArco,
  lamina: DisenoLamina,
  azulejo: DisenoAzulejo,
};

export default async function PaginaServicio({ params }: PageProps<'/servicios/[slug]'>) {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) notFound();

  const Plantilla = plantillas[servicio.diseno];
  return (
    <>
      {/* El servicio y sus preguntas (las mismas que se ven en la página) como datos estructurados */}
      <JsonLd datos={grafo(nodoServicio(servicio), ...(servicio.preguntas.length ? [nodoPreguntas(servicio.preguntas)] : []))} />
      <Plantilla servicio={servicio} />
    </>
  );
}
