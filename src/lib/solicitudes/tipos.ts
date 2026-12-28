/** Solicitud de presupuesto tal como se guarda en Supabase (tabla public.solicitudes). */
export interface Solicitud {
  id: string;
  creada_en: string;
  actualizada_en: string;
  estado: EstadoSolicitud;
  nombre: string;
  telefono: string;
  correo: string | null;
  servicio: string;
  codigo_postal: string;
  descripcion: string;
  fotos: string[];
  notas: string;
}

export const ESTADOS = ['nueva', 'contactado', 'presupuesto', 'aceptada', 'descartada'] as const;
export type EstadoSolicitud = (typeof ESTADOS)[number];

export function esEstado(valor: unknown): valor is EstadoSolicitud {
  return typeof valor === 'string' && (ESTADOS as readonly string[]).includes(valor);
}

export const etiquetasEstado: Record<EstadoSolicitud, string> = {
  nueva: 'Nueva',
  contactado: 'Contactado',
  presupuesto: 'Presupuesto enviado',
  aceptada: 'Aceptada',
  descartada: 'Descartada',
};

/** Colores de cada estado: texto oscuro sobre fondo claro, con contraste AA. */
export const estilosEstado: Record<EstadoSolicitud, string> = {
  nueva: 'bg-kadsup text-white',
  contactado: 'bg-[#FEF0C7] text-[#7A2E0E]',
  presupuesto: 'bg-niebla text-noche ring-1 ring-inset ring-linea',
  aceptada: 'bg-[#D1FADF] text-[#05603A]',
  descartada: 'bg-[#F2F4F7] text-[#475467]',
};

/** Plazos de conservación de la política de privacidad. */
export const MESES_CONSERVACION_NO_CONTRATADAS = 6;
export const ANOS_CONSERVACION_CONTRATADAS = 6;
