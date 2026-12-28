/**
 * Guarda una solicitud del formulario en Supabase, con sus fotos en el almacén privado.
 * Solo se usa desde el Route Handler del formulario (servidor), con datos ya validados.
 */
import { randomUUID } from 'node:crypto';
import { ALMACEN_FOTOS } from '@/lib/supabase/configuracion';
import { clienteServicio } from '@/lib/supabase/servidor';
import type { FotoAdjunta } from '@/lib/presupuesto/correo';
import type { DatosPresupuesto } from '@/validations/presupuesto';

const TIPO_POR_EXTENSION: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

/** Devuelve el id de la solicitud guardada. Si algo falla, no deja fotos sueltas y lanza un error. */
export async function guardarSolicitud(datos: DatosPresupuesto, fotos: FotoAdjunta[]): Promise<string> {
  const supabase = clienteServicio();
  const id = randomUUID();

  // Las fotos van en una carpeta con el id de la solicitud, con el nombre que pone el servidor
  const rutas: string[] = [];
  for (const foto of fotos) {
    const ruta = `${id}/${foto.nombre}`;
    const extension = foto.nombre.split('.').pop() ?? '';
    const { error } = await supabase.storage
      .from(ALMACEN_FOTOS)
      .upload(ruta, foto.contenido, { contentType: TIPO_POR_EXTENSION[extension], upsert: false });
    if (error) {
      await borrarFotos(rutas);
      throw new Error(`No se pudo subir una foto: ${error.message}`);
    }
    rutas.push(ruta);
  }

  const { error } = await supabase.from('solicitudes').insert({
    id,
    nombre: datos.nombre,
    telefono: datos.telefono,
    correo: datos.correo || null,
    servicio: datos.servicio,
    codigo_postal: datos.codigoPostal,
    descripcion: datos.descripcion,
    fotos: rutas,
  });
  if (error) {
    await borrarFotos(rutas);
    throw new Error(`No se pudo guardar la solicitud: ${error.message}`);
  }
  return id;
}

async function borrarFotos(rutas: string[]) {
  if (rutas.length === 0) return;
  await clienteServicio().storage.from(ALMACEN_FOTOS).remove(rutas);
}
