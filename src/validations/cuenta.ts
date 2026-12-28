/**
 * Validación de los cambios de la cuenta del panel (correo y contraseña).
 * Se usa en el servidor; el formulario solo hace las comprobaciones básicas del navegador.
 */
import { z } from 'zod';

export const LONGITUD_MINIMA_CONTRASENA = 12;

export const esquemaCambioCorreo = z
  .object({
    correo: z.string().trim().toLowerCase().max(254, 'El correo es demasiado largo.').pipe(z.email('Escribe un correo válido.')),
    repetirCorreo: z.string().trim().toLowerCase(),
    contrasena: z.string().min(1, 'Escribe tu contraseña actual.').max(200),
  })
  .refine((d) => d.correo === d.repetirCorreo, { message: 'Los dos correos no coinciden.', path: ['repetirCorreo'] });

export const esquemaCambioContrasena = z
  .object({
    actual: z.string().min(1, 'Escribe tu contraseña actual.').max(200),
    nueva: z
      .string()
      .min(LONGITUD_MINIMA_CONTRASENA, `La contraseña nueva debe tener al menos ${LONGITUD_MINIMA_CONTRASENA} caracteres.`)
      .max(72, 'La contraseña nueva puede tener como máximo 72 caracteres.'),
    repetir: z.string(),
  })
  .refine((d) => d.nueva === d.repetir, { message: 'Las dos contraseñas nuevas no coinciden.', path: ['repetir'] })
  .refine((d) => d.nueva !== d.actual, { message: 'La contraseña nueva debe ser distinta de la actual.', path: ['nueva'] });
