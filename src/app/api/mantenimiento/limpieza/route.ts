import { NextResponse, type NextRequest } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { almacenConfigurado } from '@/lib/supabase/configuracion';
import { limpiarSolicitudesCaducadas } from '@/lib/solicitudes/limpieza';

/**
 * Borrado programado de las solicitudes caducadas (política de privacidad).
 * Lo llama una tarea programada del alojamiento (por ejemplo, un "cron" diario) con la cabecera
 * Authorization: Bearer <CRON_SECRET>. Sin esa clave no hace nada.
 */
function autorizado(request: NextRequest): boolean {
  const secreto = process.env.CRON_SECRET?.trim();
  if (!secreto) return false;
  const recibido = Buffer.from(request.headers.get('authorization') ?? '');
  const esperado = Buffer.from(`Bearer ${secreto}`);
  return recibido.length === esperado.length && timingSafeEqual(recibido, esperado);
}

export async function GET(request: NextRequest) {
  if (!autorizado(request)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!almacenConfigurado()) return NextResponse.json({ ok: false, error: 'Supabase no está configurado.' }, { status: 503 });
  try {
    const borradas = await limpiarSolicitudesCaducadas();
    return NextResponse.json({ ok: true, borradas });
  } catch (e) {
    console.error('[limpieza]', e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
