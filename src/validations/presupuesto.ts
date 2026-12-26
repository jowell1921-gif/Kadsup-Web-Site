/**
 * Validación de la solicitud de presupuesto. El mismo esquema se usa en el navegador
 * (React Hook Form) y en el servidor (Route Handler), como pide CLAUDE.md (sección 7).
 */
import { z } from 'zod';
import { SLUGS_SERVICIOS } from '@/content/slugs';

export const SERVICIO_OTRO = 'otro' as const;

/** Límites de las fotos. Vercel admite como máximo 4,5 MB por petición: las fotos se reducen en el navegador. */
export const FOTOS = {
  maximo: 4,
  bytesPorFoto: 1_500_000,
  bytesTotales: 4_000_000,
  tipos: ['image/jpeg', 'image/png', 'image/webp'] as const,
  /** Lado mayor al que se reducen en el navegador antes de enviarlas. */
  ladoMaximo: 1600,
};

/** Tiempo mínimo para rellenar el formulario: los envíos más rápidos suelen ser automáticos. */
export const SEGUNDOS_MINIMOS = 4;

const telefonoValido = (valor: string) => {
  const digitos = valor.replace(/[\s().-]/g, '').replace(/^\+/, '');
  return /^\d{9,15}$/.test(digitos);
};

export const esquemaPresupuesto = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre.').max(80, 'El nombre es demasiado largo.'),
  telefono: z.string().trim().min(1, 'Escribe un teléfono de contacto.').refine(telefonoValido, 'Revisa el teléfono: debe tener al menos 9 cifras.'),
  correo: z.union([z.literal(''), z.email('Revisa el correo electrónico.').max(120)]),
  servicio: z.enum([...SLUGS_SERVICIOS, SERVICIO_OTRO], { error: 'Elige el servicio que necesitas.' }),
  codigoPostal: z.string().trim().regex(/^\d{5}$/, 'El código postal tiene 5 cifras.'),
  descripcion: z
    .string()
    .trim()
    .min(15, 'Cuéntanos un poco más del trabajo (al menos 15 caracteres).')
    .max(1500, 'La descripción es demasiado larga (máximo 1500 caracteres).'),
  privacidad: z.literal(true, { error: 'Necesitamos que aceptes la información de privacidad para responderte.' }),
});

export type DatosPresupuesto = z.infer<typeof esquemaPresupuesto>;

/** Respuesta del endpoint: o se ha enviado de verdad, o un error explicado. */
export type RespuestaPresupuesto =
  | { ok: true }
  | { ok: false; error: string; campos?: Partial<Record<keyof DatosPresupuesto | 'fotos', string>> };
