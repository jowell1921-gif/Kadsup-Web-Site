/**
 * Límites del asistente. Están aparte del esquema de Zod para que el chat pueda usarlos
 * sin descargar Zod en todas las páginas (el esquema se carga solo al enviar un mensaje).
 */
/** Máximo que puede escribir el usuario en cada mensaje. */
export const LIMITE_CARACTERES = 500;
/** Las respuestas del asistente que se reenvían como historial se recortan a este tamaño. */
export const LIMITE_CARACTERES_RESPUESTA = 1500;
export const LIMITE_MENSAJES = 12;
