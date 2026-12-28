import type { StaticImageData } from 'next/image';
import type { SlugServicio } from '@/content/slugs';
import type { Pregunta } from '@/content/faq';

/** Herramientas dibujadas en el tablero interactivo. */
export type Herramienta = 'nivel' | 'taladro' | 'llave' | 'destornillador' | 'cinta' | 'silicona';

/** Grupo del menú desplegable y del catálogo. */
export type CategoriaServicio = 'principales' | 'cocina-bano' | 'montaje-decoracion';

/**
 * Plantilla de la página de detalle:
 * - arco: foto en arco y galería en mosaico (la dirección de la portada).
 * - lamina: ficha técnica sobre cuadrícula de plano, con cotas.
 * - azulejo: paneles de azulejo y fotos encadenadas en tira.
 */
export type DisenoServicio = 'arco' | 'lamina' | 'azulejo';

export interface Foto {
  src: StaticImageData;
  alt: string;
  /** Encuadre dentro del marco (object-position), útil cuando se repite una misma foto. */
  encuadre?: string;
}

export interface Servicio {
  slug: SlugServicio;
  nombre: string;
  /** Nombre corto para el menú. */
  nombreCorto: string;
  /** Texto de la frase "Necesito…" del tablero. */
  frase: string;
  resumen: string;
  /** Servicios principales: más protagonismo visual y comercial. */
  principal: boolean;
  categoria: CategoriaServicio;
  diseno: DisenoServicio;
  /** Etiqueta corta sobre la foto de la tarjeta. */
  rotulo?: string;
  /** Foto de tarjeta y cabecera. */
  imagen: Foto;
  /** Foto de su tarjeta en "Los servicios que más nos piden" de la portada, si es distinta. */
  fotoPortada?: Foto;
  /** Fotos adicionales de la página de detalle (con la principal suman al menos tres). */
  galeria: [Foto, Foto, ...Foto[]];
  /** Párrafos de explicación del servicio. */
  introduccion: string[];
  /** Situaciones en las que el servicio encaja. */
  situaciones: string[];
  /** Pasos del trabajo, sacados de lo que incluye el servicio. */
  proceso: { titulo: string; texto: string }[];
  herramientas: Herramienta[];
  incluye: string[];
  noIncluye: string[];
  /** Condiciones que el cliente debe conocer antes de contratar. */
  condiciones: string[];
  /** Preguntas propias del servicio. */
  preguntas: Pregunta[];
}
