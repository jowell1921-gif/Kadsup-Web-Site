/**
 * Cookies y almacenamiento del navegador que usa la web. Es la única fuente de datos
 * para el banner, el panel de preferencias y la política de cookies: si se añade una herramienta
 * (p. ej. analítica), se declara aquí y se sube VERSION_CONSENTIMIENTO para volver a pedir permiso.
 */

export type CategoriaCookies = 'necesarias' | 'analitica';

export interface ElementoAlmacenado {
  nombre: string;
  titular: string;
  finalidad: string;
  duracion: string;
  tipo: 'Cookie' | 'Almacenamiento local';
}

export interface DefinicionCategoria {
  id: CategoriaCookies;
  nombre: string;
  descripcion: string;
  /** Las necesarias no se pueden desactivar. */
  obligatoria: boolean;
  elementos: ElementoAlmacenado[];
}

/** Cambia esta versión cuando cambie lo que se pide: el banner vuelve a aparecer. */
export const VERSION_CONSENTIMIENTO = 1;

/** La AEPD recomienda renovar el consentimiento como máximo cada 24 meses. */
export const MESES_VALIDEZ = 24;

export const CLAVE_CONSENTIMIENTO = 'kadsup-consentimiento';

export const categoriasCookies: DefinicionCategoria[] = [
  {
    id: 'necesarias',
    nombre: 'Necesarias',
    descripcion: 'Imprescindibles para que la web funcione y para recordar tu elección sobre las cookies. No se pueden desactivar.',
    obligatoria: true,
    elementos: [
      {
        nombre: CLAVE_CONSENTIMIENTO,
        titular: 'Kadsup (propia)',
        finalidad: 'Guardar tus preferencias de cookies para no volver a preguntarte.',
        duracion: `${MESES_VALIDEZ} meses`,
        tipo: 'Almacenamiento local',
      },
      {
        nombre: 'sb-…-auth-token',
        titular: 'Kadsup (propia, mediante Supabase)',
        finalidad: 'Mantener abierta la sesión del panel privado de gestión. Solo se crea al personal del negocio que inicia sesión, nunca a los visitantes.',
        duracion: 'Hasta cerrar la sesión',
        tipo: 'Cookie',
      },
    ],
  },
  {
    id: 'analitica',
    nombre: 'Analítica',
    descripcion:
      'Herramientas de analítica que usen cookies. Ahora mismo la web no usa ninguna: las visitas se cuentan con Cloudflare Web Analytics, que no usa cookies. Si algún día añadimos una que las use, solo se cargará con tu permiso.',
    obligatoria: false,
    // PENDIENTE: declarar aquí la herramienta (nombre de sus cookies, titular y duración) cuando se elija
    elementos: [],
  },
];

export const categoriasOpcionales = categoriasCookies.filter((c) => !c.obligatoria);
