// Solo se importa desde el Route Handler del asistente: envía la conversación al proveedor configurado.
import { responderConGemini } from '@/lib/asistente/gemini';
import { responderConMistral } from '@/lib/asistente/mistral';
import type { ProveedorAsistente } from '@/lib/asistente/configuracion';
import type { MensajeAsistente } from '@/validations/asistente';

export { proveedorAsistente } from '@/lib/asistente/configuracion';

export function responderAsistente(proveedor: ProveedorAsistente, mensajes: MensajeAsistente[]): Promise<string> {
  return proveedor === 'mistral' ? responderConMistral(mensajes) : responderConGemini(mensajes);
}
