'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { exigirAdministrador } from '@/lib/solicitudes/acceso';
import { esEstado } from '@/lib/solicitudes/tipos';
import { ALMACEN_FOTOS } from '@/lib/supabase/configuracion';
import { clienteSesion } from '@/lib/supabase/servidor';

/*
 * Acciones del panel. Cada una vuelve a comprobar que quien la pide es administrador:
 * una acción del servidor se puede llamar directamente, sin pasar por la página.
 * Usan la sesión del usuario, así que la base de datos (RLS) también las limita.
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ResultadoAccion = { ok: true } | { ok: false; error: string };

export async function cambiarEstado(id: string, estado: string): Promise<ResultadoAccion> {
  if (!UUID.test(id) || !esEstado(estado)) return { ok: false, error: 'Datos no válidos.' };
  const { supabase } = await exigirAdministrador();
  const { error } = await supabase.from('solicitudes').update({ estado }).eq('id', id);
  if (error) return { ok: false, error: 'No se ha podido cambiar el estado.' };
  revalidatePath('/admin');
  revalidatePath(`/admin/solicitudes/${id}`);
  return { ok: true };
}

export async function guardarNotas(id: string, notas: string): Promise<ResultadoAccion> {
  if (!UUID.test(id) || typeof notas !== 'string' || notas.length > 3000) return { ok: false, error: 'Las notas son demasiado largas (máximo 3000 caracteres).' };
  const { supabase } = await exigirAdministrador();
  const { error } = await supabase.from('solicitudes').update({ notas: notas.trim() }).eq('id', id);
  if (error) return { ok: false, error: 'No se han podido guardar las notas.' };
  revalidatePath(`/admin/solicitudes/${id}`);
  return { ok: true };
}

export async function borrarSolicitud(id: string): Promise<ResultadoAccion> {
  if (!UUID.test(id)) return { ok: false, error: 'Datos no válidos.' };
  const { supabase } = await exigirAdministrador();
  const { data, error: errorLectura } = await supabase.from('solicitudes').select('fotos').eq('id', id).maybeSingle();
  if (errorLectura || !data) return { ok: false, error: 'No se ha encontrado la solicitud.' };

  const fotos = (data as { fotos: string[] }).fotos;
  if (fotos.length > 0) {
    const { error: errorFotos } = await supabase.storage.from(ALMACEN_FOTOS).remove(fotos);
    if (errorFotos) return { ok: false, error: 'No se han podido borrar las fotos. La solicitud no se ha borrado.' };
  }
  const { error } = await supabase.from('solicitudes').delete().eq('id', id);
  if (error) return { ok: false, error: 'No se ha podido borrar la solicitud.' };
  revalidatePath('/admin');
  redirect('/admin?borrada=1');
}

export async function cerrarSesion() {
  const supabase = await clienteSesion();
  await supabase.auth.signOut();
  redirect('/admin/entrar');
}
