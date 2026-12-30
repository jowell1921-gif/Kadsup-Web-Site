/**
 * Tarea programada de Netlify: una vez al día llama a /api/mantenimiento/limpieza para borrar las
 * solicitudes caducadas (lo que dice la política de privacidad). De paso mantiene activo el proyecto
 * de Supabase, que en el plan gratuito se pausa tras una semana sin actividad.
 * Usa las variables de entorno CRON_SECRET y SITIO_URL (o URL, que pone Netlify).
 */
export default async function limpiezaDiaria(): Promise<Response> {
  const base = (process.env.SITIO_URL || process.env.URL || '').replace(/\/+$/, '');
  const secreto = process.env.CRON_SECRET?.trim();
  if (!base || !secreto) {
    console.error('[limpieza-diaria] Faltan SITIO_URL/URL o CRON_SECRET.');
    return new Response(null, { status: 500 });
  }
  const respuesta = await fetch(`${base}/api/mantenimiento/limpieza`, {
    headers: { Authorization: `Bearer ${secreto}` },
  });
  console.log('[limpieza-diaria]', respuesta.status, await respuesta.text());
  return new Response(null, { status: respuesta.ok ? 200 : 500 });
}

// Todos los días a las 3:00 UTC (4:00 o 5:00 en Madrid, según la época del año)
export const config = { schedule: '0 3 * * *' };
