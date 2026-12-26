import { negocio } from '@/config/negocio';

const MENSAJE_GENERAL = 'Hola, quiero pedir presupuesto.';

/** Indica si el número de WhatsApp ya está configurado. */
export const whatsappDisponible = negocio.whatsapp.numero !== null;

/**
 * Construye el enlace de WhatsApp con un mensaje inicial opcional.
 * Devuelve null mientras el número esté pendiente de configurar.
 */
export function enlaceWhatsApp(mensaje: string = MENSAJE_GENERAL): string | null {
  if (!negocio.whatsapp.numero) return null;
  return `https://wa.me/${negocio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Mensaje inicial para pedir presupuesto de un servicio concreto. */
export function mensajeServicio(nombreServicio: string): string {
  return `Hola, quiero pedir presupuesto para: ${nombreServicio}.`;
}
