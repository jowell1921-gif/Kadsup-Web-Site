// Solo se importa desde el Route Handler del asistente: envía la conversación al proveedor configurado.
import { responderConCloudflare } from '@/lib/asistente/cloudflare';
import { responderConGemini } from '@/lib/asistente/gemini';
import { responderConMistral } from '@/lib/asistente/mistral';
import type { ProveedorAsistente } from '@/lib/asistente/configuracion';
import type { MensajeAsistente } from '@/validations/asistente';

export { proveedorAsistente } from '@/lib/asistente/configuracion';
export { ErrorLimiteProveedor } from '@/lib/asistente/errores';

const responder: Record<ProveedorAsistente, (mensajes: MensajeAsistente[]) => Promise<string>> = {
  cloudflare: responderConCloudflare,
  mistral: responderConMistral,
  gemini: responderConGemini,
};

export function responderAsistente(proveedor: ProveedorAsistente, mensajes: MensajeAsistente[]): Promise<string> {
  return responder[proveedor](mensajes);
}
