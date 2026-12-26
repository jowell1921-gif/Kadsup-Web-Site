import type { MetadataRoute } from 'next';
import { urlAbsoluta } from '@/config/sitio';
import { rutaServicio, servicios } from '@/content/servicios';

/**
 * Mapa del sitio (/sitemap.xml): lista de páginas para los buscadores.
 * Sale del catálogo, así que cada servicio nuevo aparece solo.
 * No se indica la fecha de modificación: Google solo la tiene en cuenta si es exacta.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    '/',
    '/servicios',
    ...servicios.map((s) => rutaServicio(s.slug)),
    '/solicitar-presupuesto',
    '/contacto',
    '/aviso-legal',
    '/politica-privacidad',
    '/politica-cookies',
    '/condiciones-garantia',
  ];
  return rutas.map((ruta) => ({ url: urlAbsoluta(ruta) }));
}
