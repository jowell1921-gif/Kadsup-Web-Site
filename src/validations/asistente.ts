import { z } from 'zod';
import { LIMITE_CARACTERES, LIMITE_CARACTERES_RESPUESTA, LIMITE_MENSAJES } from '@/config/asistente';

export { LIMITE_CARACTERES, LIMITE_CARACTERES_RESPUESTA, LIMITE_MENSAJES };

/**
 * Petición al asistente: historial corto de la conversación, validado en cliente y servidor.
 * El límite de 500 caracteres es para lo que escribe el usuario; las respuestas del asistente son más largas.
 */
const mensajeUsuario = z.object({
  rol: z.literal('usuario'),
  texto: z.string().trim().min(1, 'Escribe tu pregunta.').max(LIMITE_CARACTERES, `Máximo ${LIMITE_CARACTERES} caracteres.`),
});
const mensajeAsistente = z.object({
  rol: z.literal('asistente'),
  texto: z.string().trim().min(1).max(LIMITE_CARACTERES_RESPUESTA),
});

export const esquemaPeticionAsistente = z.object({
  mensajes: z
    .array(z.discriminatedUnion('rol', [mensajeUsuario, mensajeAsistente]))
    .min(1)
    .max(LIMITE_MENSAJES)
    .refine((m) => m.at(-1)?.rol === 'usuario', 'El último mensaje debe ser del usuario.'),
});

export type PeticionAsistente = z.infer<typeof esquemaPeticionAsistente>;
export type MensajeAsistente = PeticionAsistente['mensajes'][number];
