/**
 * Dirección pública de la web y si los buscadores pueden indexarla.
 *
 * SITIO_URL (variable de entorno, p. ej. https://www.kadsup.es) se rellena cuando exista el dominio.
 * Mientras no esté, la web se marca como "no indexar" y robots.txt bloquea a los buscadores:
 * así ninguna versión de prueba aparece en Google antes de publicar (CLAUDE.md: no publicar sin autorización).
 * Las variables se leen al compilar.
 */
const configurada = process.env.SITIO_URL?.trim().replace(/\/+$/, '') || null;

export const sitio = {
  /** URL base sin barra final. Sin dominio, se usa la local para que las rutas absolutas sean válidas. */
  url: configurada ?? 'http://localhost:3000',
  /** Solo se permite indexar con el dominio definitivo configurado. */
  indexable: configurada !== null && process.env.SITIO_NO_INDEXAR !== '1',
  /** Código de verificación de Google Search Console (meta etiqueta), si se usa ese método. */
  verificacionGoogle: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  idioma: 'es-ES',
} as const;

/** URL absoluta de una ruta de la web. */
export function urlAbsoluta(ruta = '/'): string {
  return `${sitio.url}${ruta === '/' ? '' : ruta}` || sitio.url;
}
