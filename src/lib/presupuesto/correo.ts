/**
 * Aviso por correo de cada solicitud de presupuesto, con la API de Resend.
 * Solo se importa desde el Route Handler: la clave nunca llega al navegador.
 *
 * Variables de entorno (ver .env.example):
 * - RESEND_API_KEY: clave de Resend.
 * - PRESUPUESTO_CORREO_DESTINO: buzón del negocio que recibe las solicitudes.
 * - PRESUPUESTO_CORREO_REMITENTE: remitente de un dominio verificado en Resend, p. ej. "Web Kadsup <web@dominio.es>".
 */
import { obtenerServicio } from '@/content/servicios';
import type { DatosPresupuesto } from '@/validations/presupuesto';

export function envioConfigurado(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.PRESUPUESTO_CORREO_DESTINO && process.env.PRESUPUESTO_CORREO_REMITENTE);
}

export interface FotoAdjunta {
  nombre: string;
  contenido: Buffer;
}

const escapar = (texto: string) =>
  texto.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

function nombreServicio(slug: DatosPresupuesto['servicio']): string {
  return obtenerServicio(slug)?.nombre ?? 'Otro trabajo';
}

/** Envía la solicitud al buzón del negocio. Lanza un error si Resend no la acepta. */
export async function enviarSolicitud(datos: DatosPresupuesto, fotos: FotoAdjunta[], enlacePanel?: string): Promise<void> {
  const servicio = nombreServicio(datos.servicio);
  const filas: [string, string][] = [
    ['Nombre', datos.nombre],
    ['Teléfono', datos.telefono],
    ['Correo', datos.correo || 'No indicado'],
    ['Servicio', servicio],
    ['Código postal', datos.codigoPostal],
  ];

  const texto = [
    ...filas.map(([k, v]) => `${k}: ${v}`),
    '',
    'Descripción:',
    datos.descripcion,
    '',
    `Fotos adjuntas: ${fotos.length}`,
    ...(enlacePanel ? ['', `Ver en el panel: ${enlacePanel}`] : []),
  ].join('\n');
  const html = `
    <h2 style="font-family:sans-serif;color:#072747">Nueva solicitud de presupuesto</h2>
    <table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
      ${filas.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#4A5A6E">${k}</td><td style="padding:4px 0"><strong>${escapar(v)}</strong></td></tr>`).join('')}
    </table>
    <p style="font-family:sans-serif;font-size:15px;color:#4A5A6E;margin-top:16px">Descripción</p>
    <p style="font-family:sans-serif;font-size:15px;white-space:pre-wrap">${escapar(datos.descripcion)}</p>
    <p style="font-family:sans-serif;font-size:13px;color:#4A5A6E">Fotos adjuntas: ${fotos.length}</p>
    ${enlacePanel ? `<p style="font-family:sans-serif;font-size:15px"><a href="${escapar(enlacePanel)}" style="color:#275A86">Ver la solicitud en el panel</a></p>` : ''}`;

  const respuesta = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.PRESUPUESTO_CORREO_REMITENTE,
      to: [process.env.PRESUPUESTO_CORREO_DESTINO],
      ...(datos.correo ? { reply_to: datos.correo } : {}),
      subject: `Presupuesto: ${servicio} (${datos.codigoPostal})`,
      text: texto,
      html,
      attachments: fotos.map((f) => ({ filename: f.nombre, content: f.contenido.toString('base64') })),
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!respuesta.ok) {
    // El detalle queda en los registros del servidor; al visitante solo se le da un mensaje genérico
    throw new Error(`Resend respondió ${respuesta.status}: ${(await respuesta.text()).slice(0, 300)}`);
  }
}
