// Solo se usa en el servidor. Archivo ligero (sin SDK) para saber qué proveedor de IA está configurado.

export type ProveedorAsistente = 'cloudflare' | 'mistral' | 'gemini';

/** Nombre que se muestra al usuario en el aviso de IA del chat. */
export const nombresProveedor: Record<ProveedorAsistente, string> = {
  cloudflare: 'Cloudflare Workers AI',
  mistral: 'Mistral AI',
  gemini: 'Google Gemini',
};

const disponible: Record<ProveedorAsistente, () => boolean> = {
  cloudflare: () => Boolean(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN),
  mistral: () => Boolean(process.env.MISTRAL_API_KEY),
  gemini: () => Boolean(process.env.GEMINI_API_KEY),
};

/**
 * Proveedor activo. ASISTENTE_PROVEEDOR permite elegirlo; si no se indica, se usa el primero configurado
 * en este orden: Cloudflare, Mistral, Gemini. Sin ninguna clave, el asistente no se muestra.
 */
export function proveedorAsistente(): ProveedorAsistente | null {
  const elegido = process.env.ASISTENTE_PROVEEDOR?.trim().toLowerCase();
  if (elegido && elegido in disponible) {
    const p = elegido as ProveedorAsistente;
    return disponible[p]() ? p : null;
  }
  return (['cloudflare', 'mistral', 'gemini'] as const).find((p) => disponible[p]()) ?? null;
}
