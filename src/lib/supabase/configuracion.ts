/**
 * Configuración de Supabase (base de datos de las solicitudes y acceso al panel /admin).
 * Variables de entorno (ver .env.example):
 * - NEXT_PUBLIC_SUPABASE_URL: dirección del proyecto.
 * - NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: clave pública. Puede llegar al navegador: los permisos los pone RLS.
 * - SUPABASE_SECRET_KEY: clave secreta. SOLO en el servidor: guarda las solicitudes y hace la limpieza.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
export const supabaseClavePublica = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';

/** Hay proyecto de Supabase para el panel (inicio de sesión y lectura de solicitudes). */
export function panelConfigurado(): boolean {
  return Boolean(supabaseUrl && supabaseClavePublica);
}

/** El servidor puede guardar solicitudes (necesita además la clave secreta). */
export function almacenConfigurado(): boolean {
  return panelConfigurado() && Boolean(process.env.SUPABASE_SECRET_KEY?.trim());
}

/** Almacén privado de las fotos (creado por supabase/migraciones/0001_panel_solicitudes.sql). */
export const ALMACEN_FOTOS = 'fotos-solicitudes';
