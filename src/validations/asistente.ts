import { z } from 'zod';
import { LIMITE_CARACTERES, LIMITE_MENSAJES } from '@/config/asistente';

export { LIMITE_CARACTERES, LIMITE_MENSAJES };

/** Petición al asistente: historial corto de la conversación, validado en cliente y servidor. */
export const esquemaPeticionAsistente = z.object({
  mensajes: z
    .array(
      z.object({
        rol: z.enum(['usuario', 'asistente']),
        texto: z.string().trim().min(1, 'Escribe tu pregunta.').max(LIMITE_CARACTERES, `Máximo ${LIMITE_CARACTERES} caracteres.`),
      }),
    )
    .min(1)
    .max(LIMITE_MENSAJES)
    .refine((m) => m.at(-1)?.rol === 'usuario', 'El último mensaje debe ser del usuario.'),
});

export type PeticionAsistente = z.infer<typeof esquemaPeticionAsistente>;
export type MensajeAsistente = PeticionAsistente['mensajes'][number];
