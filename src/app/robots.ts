import type { MetadataRoute } from 'next';
import { sitio, urlAbsoluta } from '@/config/sitio';

/**
 * Reglas para los buscadores (/robots.txt).
 * Sin dominio definitivo configurado se bloquea todo, para que no se indexen versiones de prueba.
 */
export default function robots(): MetadataRoute.Robots {
  if (!sitio.indexable) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin'] },
    sitemap: urlAbsoluta('/sitemap.xml'),
    host: sitio.url,
  };
}
