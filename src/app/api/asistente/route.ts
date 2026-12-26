import { NextResponse, type NextRequest } from 'next/server';
import { esquemaPeticionAsistente } from '@/validations/asistente';
import { ErrorLimiteProveedor, proveedorAsistente, responderAsistente } from '@/lib/asistente/proveedor';
import { crearLimitador } from '@/lib/limite-peticiones';
import { ipDe, origenPermitido } from '@/lib/peticion';

// Por IP: 8 preguntas por minuto y 40 al día
const comprobarLimite = crearLimitador([
  { maximo: 8, ventanaMs: 60_000 },
  { maximo: 40, ventanaMs: 24 * 60 * 60_000 },
]);

// 12 mensajes como máximo: 500 caracteres por pregunta y 1.500 por respuesta, con margen para tildes y JSON
const TAMANO_MAXIMO_BYTES = 24_000;

function error(mensaje: string, estado: number) {
  return NextResponse.json({ error: mensaje }, { status: estado });
}

export async function POST(request: NextRequest) {
  const proveedor = proveedorAsistente();
  if (!proveedor) {
    return error('El asistente no está disponible ahora mismo.', 503);
  }

  if (!origenPermitido(request)) return error('Petición no permitida.', 403);

  if (!comprobarLimite(ipDe(request))) {
    return error('Has hecho muchas preguntas seguidas. Espera un poco o escríbenos directamente.', 429);
  }

  const cuerpo = await request.text();
  if (cuerpo.length > TAMANO_MAXIMO_BYTES) return error('El mensaje es demasiado largo.', 413);

  let datos: unknown;
  try {
    datos = JSON.parse(cuerpo);
  } catch {
    return error('Petición no válida.', 400);
  }
  const validacion = esquemaPeticionAsistente.safeParse(datos);
  if (!validacion.success) {
    return error(validacion.error.issues[0]?.message ?? 'Petición no válida.', 400);
  }

  try {
    const respuesta = await responderAsistente(proveedor, validacion.data.mensajes);
    return NextResponse.json({ respuesta });
  } catch (e) {
    // El detalle queda en el registro del servidor; al usuario no se le muestra
    console.error(`[asistente] Error al llamar a ${proveedor}:`, e instanceof Error ? e.message : e);
    if (e instanceof ErrorLimiteProveedor) {
      return error('Kadsup IA ha respondido muchas preguntas hoy y vuelve mañana. Mientras tanto, escríbenos por WhatsApp o llámanos.', 503);
    }
    return error('No he podido responder ahora mismo. Inténtalo de nuevo o llámanos.', 502);
  }
}
