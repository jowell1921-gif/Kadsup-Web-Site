/**
 * Clientes de Supabase para el servidor. No importar desde componentes de cliente.
 */
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { supabaseClavePublica, supabaseUrl } from '@/lib/supabase/configuracion';

/**
 * Cliente con la sesión del usuario (cookies). Respeta RLS: solo ve lo que permite su rol.
 * Se crea uno nuevo en cada petición.
 */
export async function clienteSesion() {
  const almacen = await cookies();
  return createServerClient(supabaseUrl, supabaseClavePublica, {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll: (lista) => {
        try {
          for (const { name, value, options } of lista) almacen.set(name, value, options);
        } catch {
          // En un Server Component no se pueden escribir cookies: el proxy ya renueva la sesión en cada petición a /admin
        }
      },
    },
  });
}

/**
 * Cliente con la clave secreta: se salta RLS. Solo para guardar solicitudes desde el formulario
 * y para la limpieza automática. Nunca con datos que decida el visitante sin validar.
 */
export function clienteServicio() {
  const secreta = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!secreta) throw new Error('Falta SUPABASE_SECRET_KEY');
  return createClient(supabaseUrl, secreta, { auth: { persistSession: false, autoRefreshToken: false } });
}
