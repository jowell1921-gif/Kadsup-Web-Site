import { obtenerServicio } from '@/content/servicios';

const fechaCorta = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
const fechaLarga = new Intl.DateTimeFormat('es-ES', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Madrid' });

export const formatearFechaCorta = (iso: string) => fechaCorta.format(new Date(iso));
export const formatearFechaLarga = (iso: string) => fechaLarga.format(new Date(iso));

/** Nombre del servicio a partir de su ruta ("otro" si el cliente eligió otro trabajo). */
export function nombreServicioSolicitud(slug: string): string {
  return obtenerServicio(slug)?.nombre ?? 'Otro trabajo';
}

/** Número en formato internacional para tel: y WhatsApp. Los móviles y fijos españoles de 9 cifras llevan el prefijo 34. */
export function telefonoInternacional(telefono: string): string {
  const digitos = telefono.replace(/\D/g, '').replace(/^00/, '');
  return /^[6789]\d{8}$/.test(digitos) ? `34${digitos}` : digitos;
}
