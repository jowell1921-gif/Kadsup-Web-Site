/**
 * Borrado automático según la política de privacidad:
 * - Solicitudes no contratadas: 6 meses después del último cambio (último contacto).
 * - Solicitudes aceptadas: 6 años después del último cambio (obligaciones fiscales y contables).
 * Las fotos se borran a la vez que la solicitud.
 *
 * Se ejecuta al abrir el panel (como mucho una vez cada 6 horas) y, si el alojamiento lo permite,
 * con una tarea programada que llame a /api/mantenimiento/limpieza.
 */
import { almacenConfigurado, ALMACEN_FOTOS } from '@/lib/supabase/configuracion';
import { clienteServicio } from '@/lib/supabase/servidor';
import { ANOS_CONSERVACION_CONTRATADAS, MESES_CONSERVACION_NO_CONTRATADAS } from '@/lib/solicitudes/tipos';

const INTERVALO_MS = 6 * 60 * 60_000;
let ultimaLimpieza = 0;

function haceMeses(meses: number): string {
  const fecha = new Date();
  fecha.setMonth(fecha.getMonth() - meses);
  return fecha.toISOString();
}

/** Borra las solicitudes caducadas. Devuelve cuántas ha borrado. */
export async function limpiarSolicitudesCaducadas(): Promise<number> {
  const supabase = clienteServicio();
  const limiteNoContratadas = haceMeses(MESES_CONSERVACION_NO_CONTRATADAS);
  const limiteContratadas = haceMeses(ANOS_CONSERVACION_CONTRATADAS * 12);

  const { data, error } = await supabase
    .from('solicitudes')
    .select('id, fotos')
    .or(`and(estado.neq.aceptada,actualizada_en.lt.${limiteNoContratadas}),and(estado.eq.aceptada,actualizada_en.lt.${limiteContratadas})`)
    .limit(200);
  if (error) throw new Error(`No se pudieron consultar las solicitudes caducadas: ${error.message}`);
  const caducadas = (data ?? []) as { id: string; fotos: string[] }[];
  if (caducadas.length === 0) return 0;

  const fotos = caducadas.flatMap((s) => s.fotos);
  if (fotos.length > 0) {
    const { error: errorFotos } = await supabase.storage.from(ALMACEN_FOTOS).remove(fotos);
    if (errorFotos) throw new Error(`No se pudieron borrar las fotos caducadas: ${errorFotos.message}`);
  }
  const { error: errorBorrado } = await supabase.from('solicitudes').delete().in('id', caducadas.map((s) => s.id));
  if (errorBorrado) throw new Error(`No se pudieron borrar las solicitudes caducadas: ${errorBorrado.message}`);
  return caducadas.length;
}

/** Limpieza "de paso" al abrir el panel. Nunca rompe la página si falla: solo lo registra. */
export async function limpiarSiToca(): Promise<void> {
  if (!almacenConfigurado() || Date.now() - ultimaLimpieza < INTERVALO_MS) return;
  ultimaLimpieza = Date.now();
  try {
    const borradas = await limpiarSolicitudesCaducadas();
    if (borradas > 0) console.info(`[limpieza] Solicitudes caducadas borradas: ${borradas}`);
  } catch (e) {
    console.error('[limpieza]', e instanceof Error ? e.message : e);
  }
}
