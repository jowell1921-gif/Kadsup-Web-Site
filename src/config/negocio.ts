/**
 * Datos del negocio. Todo lo marcado como PENDIENTE debe confirmarlo el cliente
 * antes de publicar.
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
    // Confirmado el 26/12/2026: 640 83 78 06. Formato internacional sin "+".
    // Con null, los botones de WhatsApp se muestran desactivados.
    numero: '34640837806' as string | null,
  },
  instagram: {
    usuario: '@kadsup',
    // Perfil confirmado por el responsable del proyecto el 2026-12-28
    url: 'https://www.instagram.com/kadsup/' as string | null,
  },
  // Otras redes, facilitadas por el responsable del proyecto el 2026-12-30.
  // Con url en null, el icono no se muestra (no hay botones que no lleven a ningún sitio).
  facebook: { url: 'https://www.facebook.com/tony.galgo' as string | null },
  tiktok: { usuario: '@dakunp', url: 'https://www.tiktok.com/@dakunp' as string | null },
  wallapop: { url: 'https://es.wallapop.com/user/tonyg-30434491' as string | null },
  // Perfil de Empresa en Google (Google Maps). Es donde las reseñas ayudan al posicionamiento local.
  // Mientras valgan null, la sección de reseñas no muestra los botones que llevan a Google.
  google: {
    /** Enlace público al perfil (botón "Ver todas en Google"). */
    perfil: null as string | null,
    /** Enlace directo para escribir una reseña, el que facilita Google en el perfil ("Pedir reseñas"). */
    escribirResena: null as string | null,
    /** Valoración media y número de reseñas tal como aparecen en el perfil. Actualizar a mano. */
    valoracion: null as { media: number; total: number } | null,
  },
  // Datos legales del titular (aviso legal, privacidad y cookies). Mientras valgan PENDIENTE,
  // las páginas legales los muestran resaltados como pendientes.
  legal: {
    /** Nombre y apellidos (autónomo) o razón social (sociedad). */
    titular: 'Eugenio Antonio Munez Merlo' as string,
    /** NIF o CIF. */
    nif: '53717342Z' as string,
    /** Domicilio a efectos de notificaciones. */
    domicilio: 'C. de la Duquesa de Parcent, 6, Latina, 28047 Madrid' as string,
    /** Correo de contacto y para ejercer los derechos de protección de datos. */
    correo: 'informacion@kadsup.es' as string,
    /** Solo sociedades: datos de inscripción en el Registro Mercantil. Dejar en null si es autónomo. */
    registro: null as string | null,
    /** Dominio de la web, cuando esté contratado. */
    dominio: 'www.kadsup.es' as string,
  },
} as const;
