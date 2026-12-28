import { NextResponse, type NextRequest } from 'next/server';
import { esquemaPresupuesto, FOTOS, SEGUNDOS_MINIMOS, type RespuestaPresupuesto } from '@/validations/presupuesto';
import { enviarSolicitud, envioConfigurado, type FotoAdjunta } from '@/lib/presupuesto/correo';
import { crearLimitador } from '@/lib/limite-peticiones';
import { ipDe, origenPermitido } from '@/lib/peticion';
import { almacenConfigurado } from '@/lib/supabase/configuracion';
import { guardarSolicitud } from '@/lib/solicitudes/guardar';
import { urlAbsoluta } from '@/config/sitio';

// Por IP: 3 solicitudes cada 10 minutos y 10 al día
const comprobarLimite = crearLimitador([
  { maximo: 3, ventanaMs: 10 * 60_000 },
  { maximo: 10, ventanaMs: 24 * 60 * 60_000 },
]);

const TAMANO_MAXIMO_PETICION = FOTOS.bytesTotales + 64_000;

function responder(cuerpo: RespuestaPresupuesto, estado = 200) {
  return NextResponse.json(cuerpo, { status: estado });
}

/** Comprueba la firma real del archivo, no solo el tipo que declara el navegador. */
function tipoReal(bytes: Uint8Array): (typeof FOTOS.tipos)[number] | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  if (String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') return 'image/webp';
  return null;
}

const EXTENSION = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as const;

export async function POST(request: NextRequest) {
  // Hace falta al menos un destino real: el panel (Supabase) o el aviso por correo (Resend)
  const guardar = almacenConfigurado();
  const avisar = envioConfigurado();
  if (!guardar && !avisar) {
    return responder({ ok: false, error: 'El formulario todavía no está activo. Llámanos para pedir tu presupuesto.' }, 503);
  }
  if (!origenPermitido(request)) return responder({ ok: false, error: 'Petición no permitida.' }, 403);

  const longitud = Number(request.headers.get('content-length') ?? 0);
  if (longitud > TAMANO_MAXIMO_PETICION) {
    return responder({ ok: false, error: 'Las fotos pesan demasiado. Envía menos fotos.', campos: { fotos: 'Las fotos pesan demasiado.' } }, 413);
  }

  let formulario: FormData;
  try {
    formulario = await request.formData();
  } catch {
    return responder({ ok: false, error: 'No hemos podido leer el formulario. Inténtalo de nuevo.' }, 400);
  }

  // Antispam: campo trampa invisible y tiempo mínimo de rellenado. A un robot se le responde como si nada,
  // pero no se envía nada; a una persona nunca le ocurre porque no ve el campo.
  const trampa = formulario.get('web');
  const inicio = Number(formulario.get('inicio'));
  if ((typeof trampa === 'string' && trampa.length > 0) || !Number.isFinite(inicio) || Date.now() - inicio < SEGUNDOS_MINIMOS * 1000) {
    return responder({ ok: false, error: 'No hemos podido enviar la solicitud. Revisa los datos e inténtalo de nuevo.' }, 400);
  }

  if (!comprobarLimite(ipDe(request))) {
    return responder({ ok: false, error: 'Has enviado varias solicitudes seguidas. Espera unos minutos o llámanos.' }, 429);
  }

  const validacion = esquemaPresupuesto.safeParse({
    nombre: formulario.get('nombre'),
    telefono: formulario.get('telefono'),
    correo: formulario.get('correo') ?? '',
    servicio: formulario.get('servicio'),
    codigoPostal: formulario.get('codigoPostal'),
    descripcion: formulario.get('descripcion'),
    privacidad: formulario.get('privacidad') === 'true',
  });
  if (!validacion.success) {
    const campos: Record<string, string> = {};
    for (const issue of validacion.error.issues) {
      const campo = String(issue.path[0]);
      campos[campo] ??= issue.message;
    }
    return responder({ ok: false, error: 'Revisa los campos marcados.', campos }, 400);
  }

  const archivos = formulario.getAll('fotos').filter((f): f is File => f instanceof File && f.size > 0);
  if (archivos.length > FOTOS.maximo) {
    return responder({ ok: false, error: `Puedes adjuntar hasta ${FOTOS.maximo} fotos.`, campos: { fotos: `Máximo ${FOTOS.maximo} fotos.` } }, 400);
  }
  const fotos: FotoAdjunta[] = [];
  let total = 0;
  for (const [i, archivo] of archivos.entries()) {
    total += archivo.size;
    if (archivo.size > FOTOS.bytesPorFoto || total > FOTOS.bytesTotales) {
      return responder({ ok: false, error: 'Alguna foto pesa demasiado.', campos: { fotos: 'Alguna foto pesa demasiado.' } }, 413);
    }
    const contenido = Buffer.from(await archivo.arrayBuffer());
    const tipo = tipoReal(contenido);
    if (!tipo) {
      return responder({ ok: false, error: 'Solo se admiten fotos JPG, PNG o WebP.', campos: { fotos: 'Formato no admitido.' } }, 415);
    }
    // El nombre lo pone el servidor: no se reutiliza el del visitante
    fotos.push({ nombre: `foto-${i + 1}.${EXTENSION[tipo]}`, contenido });
  }

  // 1) Guardar en el panel. 2) Avisar por correo (con enlace al panel si se ha guardado).
  // Solo se responde "enviada" si al menos uno de los dos ha funcionado de verdad.
  let id: string | null = null;
  if (guardar) {
    try {
      id = await guardarSolicitud(validacion.data, fotos);
    } catch (e) {
      console.error('[presupuesto] Error al guardar en Supabase:', e instanceof Error ? e.message : e);
    }
  }

  let avisada = false;
  if (avisar) {
    try {
      await enviarSolicitud(validacion.data, fotos, id ? urlAbsoluta(`/admin/solicitudes/${id}`) : undefined);
      avisada = true;
    } catch (e) {
      console.error('[presupuesto] Error al enviar el correo:', e instanceof Error ? e.message : e);
    }
  }

  if (id || avisada) return responder({ ok: true });
  return responder({ ok: false, error: 'No hemos podido enviar la solicitud ahora mismo. Inténtalo más tarde o llámanos.' }, 502);
}
