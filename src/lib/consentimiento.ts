/**
 * Consentimiento de cookies guardado en el navegador (solo cliente).
 * Las herramientas opcionales deben comprobar `tieneConsentimiento('analitica')` (o usar
 * `useConsentimiento`) antes de cargarse; sin consentimiento no se carga nada.
 */
import { useSyncExternalStore } from 'react';
import {
  CLAVE_CONSENTIMIENTO,
  MESES_VALIDEZ,
  VERSION_CONSENTIMIENTO,
  categoriasOpcionales,
  type CategoriaCookies,
} from '@/config/cookies';

export interface Consentimiento {
  version: number;
  /** Fecha ISO de la decisión, como registro del consentimiento. */
  fecha: string;
  categorias: Partial<Record<CategoriaCookies, boolean>>;
}

const EVENTO_CAMBIO = 'kadsup:consentimiento';
const EVENTO_ABRIR = 'kadsup:abrir-preferencias-cookies';

let cache: { bruto: string | null; valor: Consentimiento | null } = { bruto: null, valor: null };

/** Lee la decisión guardada. Devuelve null si no hay, si es de otra versión o si ha caducado. */
export function leerConsentimiento(): Consentimiento | null {
  let bruto: string | null = null;
  try {
    bruto = localStorage.getItem(CLAVE_CONSENTIMIENTO);
  } catch {
    // Almacenamiento bloqueado: vale la elección hecha en esta visita, si la hay
    return cache.bruto === '__memoria__' ? cache.valor : null;
  }
  if (bruto === cache.bruto) return cache.valor;
  let valor: Consentimiento | null = null;
  try {
    const datos = bruto ? (JSON.parse(bruto) as Consentimiento) : null;
    const caducidad = new Date(datos?.fecha ?? 0);
    caducidad.setMonth(caducidad.getMonth() + MESES_VALIDEZ);
    if (datos && datos.version === VERSION_CONSENTIMIENTO && caducidad > new Date()) valor = datos;
  } catch {
    valor = null;
  }
  cache = { bruto, valor };
  return valor;
}

export function guardarConsentimiento(categorias: Partial<Record<CategoriaCookies, boolean>>) {
  const valor: Consentimiento = { version: VERSION_CONSENTIMIENTO, fecha: new Date().toISOString(), categorias };
  try {
    localStorage.setItem(CLAVE_CONSENTIMIENTO, JSON.stringify(valor));
  } catch {
    // Si el navegador no deja guardar, la elección vale solo para esta visita
    cache = { bruto: '__memoria__', valor };
  }
  window.dispatchEvent(new Event(EVENTO_CAMBIO));
}

export const aceptarTodo = () => guardarConsentimiento(Object.fromEntries(categoriasOpcionales.map((c) => [c.id, true])));
export const rechazarTodo = () => guardarConsentimiento(Object.fromEntries(categoriasOpcionales.map((c) => [c.id, false])));

export function tieneConsentimiento(categoria: CategoriaCookies): boolean {
  if (categoria === 'necesarias') return true;
  return leerConsentimiento()?.categorias[categoria] === true;
}

function suscribir(aviso: () => void) {
  window.addEventListener(EVENTO_CAMBIO, aviso);
  window.addEventListener('storage', aviso);
  return () => {
    window.removeEventListener(EVENTO_CAMBIO, aviso);
    window.removeEventListener('storage', aviso);
  };
}

/**
 * Estado del consentimiento en React. En el servidor y en el primer render vale `undefined`
 * (todavía no se sabe), así el HTML estático no depende del navegador.
 */
export function useConsentimiento(): Consentimiento | null | undefined {
  return useSyncExternalStore(suscribir, leerConsentimiento, () => undefined);
}

/** Abre el panel de preferencias desde cualquier parte (pie de página, política de cookies). */
export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

export function alPedirPreferencias(accion: () => void) {
  window.addEventListener(EVENTO_ABRIR, accion);
  return () => window.removeEventListener(EVENTO_ABRIR, accion);
}
