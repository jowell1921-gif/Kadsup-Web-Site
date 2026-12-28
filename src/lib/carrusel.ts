/**
 * Datos del carrusel de cabecera: qué fotos se muestran y en qué orden.
 * El orden se baraja con una semilla (la página), así el servidor y el navegador generan
 * el mismo orden y no hay desajustes al hidratar, y cada página recorre las fotos de forma distinta.
 */
import type { Foto } from '@/types/servicio';
import { todasLasFotos } from '@/content/trabajos';

/** Foto lista para el componente de cliente: solo lo que necesita, para no engordar la página. */
export interface FotoCarrusel {
  src: string;
  ancho: number;
  alto: number;
  alt: string;
  encuadre?: string;
  /** Miniatura borrosa mientras carga (solo la primera foto). */
  desenfoque?: string;
}

/** Número pseudoaleatorio reproducible a partir de un texto (mulberry32). */
function generador(semilla: string) {
  let h = 1779033703 ^ semilla.length;
  for (let i = 0; i < semilla.length; i++) {
    h = Math.imul(h ^ semilla.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function barajar<T>(lista: readonly T[], semilla: string): T[] {
  const azar = generador(semilla);
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Todas las fotos de trabajos, sin repetir: primero las indicadas (las del servicio de la página,
 * en su orden) y después el resto, barajadas.
 */
export function fotosCarrusel(primeras: Foto[], semilla: string): FotoCarrusel[] {
  const vistas = new Set<string>();
  const nueva = (f: Foto) => !vistas.has(f.src.src) && Boolean(vistas.add(f.src.src));
  const inicio = primeras.filter(nueva);
  const resto = barajar(todasLasFotos.filter(nueva), semilla);
  return [...inicio, ...resto].map((f, i) => ({
    src: f.src.src,
    ancho: f.src.width,
    alto: f.src.height,
    alt: f.alt,
    encuadre: i === 0 ? f.encuadre : undefined,
    desenfoque: i === 0 ? f.src.blurDataURL : undefined,
  }));
}
