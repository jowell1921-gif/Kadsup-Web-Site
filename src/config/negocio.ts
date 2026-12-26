/**
 * Datos del negocio. Todo lo marcado como PENDIENTE debe confirmarlo el cliente
 * antes de publicar (ver CLAUDE.md, sección 2).
 */
export const PENDIENTE = 'PENDIENTE' as const;

export const negocio = {
  nombre: 'Kadsup',
  actividad: 'Instalaciones, montajes y reparaciones del hogar',
  zona: 'Madrid capital y alrededores',
  telefono: {
    visible: '640 83 78 06',
    enlace: 'tel:+34640837806',
  },
  whatsapp: {
    // PENDIENTE de confirmar por el cliente. Formato internacional sin "+", p. ej. '34600000000'.
    // Mientras sea null, los botones de WhatsApp se muestran desactivados.
    numero: null as string | null,
  },
  instagram: {
    usuario: 'KADSUP',
    // El enlace definitivo del perfil debe verificarse antes de publicar
    url: null as string | null,
  },
  // Datos legales del titular (aviso legal, privacidad y cookies). Mientras valgan PENDIENTE,
  // las páginas legales los muestran resaltados como pendientes.
  legal: {
    /** Nombre y apellidos (autónomo) o razón social (sociedad). */
    titular: PENDIENTE as string,
    /** NIF o CIF. */
    nif: PENDIENTE as string,
    /** Domicilio a efectos de notificaciones. */
    domicilio: PENDIENTE as string,
    /** Correo de contacto y para ejercer los derechos de protección de datos. */
    correo: PENDIENTE as string,
    /** Solo sociedades: datos de inscripción en el Registro Mercantil. Dejar en null si es autónomo. */
    registro: PENDIENTE as string | null,
    /** Dominio de la web, cuando esté contratado. */
    dominio: PENDIENTE as string,
  },
} as const;
