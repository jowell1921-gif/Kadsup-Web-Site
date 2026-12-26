// Solo se usa en el servidor. Archivo ligero (sin SDK) para saber qué proveedor de IA está configurado.

export type ProveedorAsistente = 'mistral' | 'gemini';

/** Nombre que se muestra al usuario en el aviso de IA del chat. */
export const nombresProveedor: Record<ProveedorAsistente, string> = {
  mistral: 'Mistral AI',
  gemini: 'Google Gemini',
};

/** Mistral tiene prioridad si hay clave de los dos. Sin ninguna clave, el asistente no se muestra. */
export function proveedorAsistente(): ProveedorAsistente | null {
  if (process.env.MISTRAL_API_KEY) return 'mistral';
  if (process.env.GEMINI_API_KEY) return 'gemini';
  return null;
}
