/**
 * Rutas de los servicios (CLAUDE.md, sección 4). Archivo ligero, sin imágenes,
 * para poder usarlo también en el Proxy.
 */
export const SLUGS_SERVICIOS = [
  'instalacion-televisores',
  'instalacion-termos-electricos',
  'instalacion-campanas-extractoras',
  'manitas-hogar',
  'instalacion-tendederos',
  'sellado-silicona',
  'cortinas-estores-cuadros',
  'instalacion-lavadoras-lavavajillas',
  'instalacion-vitroceramicas-hornos',
  'montaje-fregaderos-lavabos-grifos',
  'instalacion-lamparas-ventiladores',
  'montaje-muebles',
] as const;

export type SlugServicio = (typeof SLUGS_SERVICIOS)[number];

export function esSlugServicio(valor: string): valor is SlugServicio {
  return (SLUGS_SERVICIOS as readonly string[]).includes(valor);
}
