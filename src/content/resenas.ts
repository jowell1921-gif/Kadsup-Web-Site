import type { SlugServicio } from '@/content/slugs';

/**
 * Reseñas que se muestran en la web. SOLO reseñas reales, copiadas del Perfil de Empresa en Google
 * (o de otra fuente verificable) con permiso del cliente que la escribió. Nunca inventar ni retocar el texto.
 *
 * Mientras la lista esté vacía, la sección de reseñas no aparece en la web.
 *
 * No se publican como datos estructurados (estrellas en Google): Google no las muestra cuando un negocio
 * publica reseñas sobre sí mismo en su web. Lo que posiciona son las reseñas del Perfil de Empresa.
 */
export interface Resena {
  /** Nombre como aparece en la reseña original, o nombre e inicial del apellido ("María G."). */
  autor: string;
  /** Texto literal de la reseña. */
  texto: string;
  /** Puntuación de 1 a 5. */
  puntuacion: 1 | 2 | 3 | 4 | 5;
  /** Fecha de la reseña, en formato AAAA-MM-DD. */
  fecha: string;
  /** Servicio al que se refiere, si se sabe. Así aparece también en la página de ese servicio. */
  servicio?: SlugServicio;
  /** Enlace a la reseña original, si existe. */
  enlace?: string;
  /** Dónde se publicó. */
  fuente: 'Google';
}

export const resenas: Resena[] = [
  // Ejemplo de formato (no descomentar con datos inventados):
  // { autor: 'María G.', texto: '…', puntuacion: 5, fecha: '2026-11-20', servicio: 'instalacion-televisores', fuente: 'Google' },
];

/** Reseñas de un servicio concreto, de la más reciente a la más antigua. */
export function resenasDeServicio(slug: SlugServicio): Resena[] {
  return ordenarPorFecha(resenas.filter((r) => r.servicio === slug));
}

export function ordenarPorFecha(lista: Resena[]): Resena[] {
  return [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha));
}
