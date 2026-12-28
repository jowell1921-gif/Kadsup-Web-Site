/**
 * Comprobación de acceso al panel. Se hace en cada página y en cada acción del servidor:
 * el proxy solo redirige a quien no ha iniciado sesión, pero quien protege los datos es esto y RLS.
 */
import { redirect } from 'next/navigation';
import { clienteSesion } from '@/lib/supabase/servidor';

export async function exigirAdministrador() {
  const supabase = await clienteSesion();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect('/admin/entrar');

  const { data: esAdmin, error } = await supabase.rpc('es_administrador');
  if (error || esAdmin !== true) redirect('/admin/entrar?error=sin-permiso');

  return { supabase, usuarioId: data.user.id, correo: data.user.email ?? '' };
}
