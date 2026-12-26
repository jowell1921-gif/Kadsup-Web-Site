import type { Metadata } from 'next';

/**
 * Metadatos de una página: título, descripción, URL canónica y Open Graph coherentes entre sí.
 * Cada página la usa para no heredar la canonical ni el Open Graph de la portada.
 * La imagen para compartir es src/app/opengraph-image.jpg (generada con el logo y la foto de portada).
 */
export function metadatosPagina({
  titulo,
  descripcion,
  ruta,
  tituloCompleto = false,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  /** Si el título ya incluye la marca y no debe llevar " | Kadsup". */
  tituloCompleto?: boolean;
}): Metadata {
  const tituloSocial = tituloCompleto ? titulo : `${titulo} | Kadsup`;
  return {
    title: tituloCompleto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      siteName: 'Kadsup',
      title: tituloSocial,
      description: descripcion,
      url: ruta,
      // Al definir openGraph en la página, Next no hereda la imagen de src/app/opengraph-image.jpg: se indica aquí
      images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'Logo de Kadsup junto a una campana extractora instalada en una cocina' }],
    },
  };
}
