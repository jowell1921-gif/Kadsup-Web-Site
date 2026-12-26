/**
 * Límites del asistente. Están aparte del esquema de Zod para que el chat pueda usarlos
 * sin descargar Zod en todas las páginas (el esquema se carga solo al enviar un mensaje).
 */
export const LIMITE_CARACTERES = 500;
export const LIMITE_MENSAJES = 12;
