// Solo se importa desde el servidor (a través de proveedor.ts): nunca desde el cliente.
import { instruccionesAsistente } from '@/lib/asistente/contexto';
import { ErrorLimiteProveedor } from '@/lib/asistente/errores';
import type { MensajeAsistente } from '@/validations/asistente';

/*
 * Cloudflare Workers AI, endpoint compatible con OpenAI. Plan gratuito: 10.000 neuronas al día
 * (se reinician a las 00:00 UTC). Gemma 4 sigue disponible en el plan gratuito y entiende bien el español.
 */
const MODELO_POR_DEFECTO = '@cf/google/gemma-4-26b-a4b-it';
const TIEMPO_MAXIMO_MS = 20_000;
// Código de Cloudflare cuando se agota el cupo gratuito del día
const CODIGO_CUPO_AGOTADO = 3036;

interface RespuestaCloudflare {
  choices?: { message?: { content?: unknown } }[];
  errors?: { code?: number; message?: string }[];
}

/** Envía la conversación a Cloudflare Workers AI y devuelve el texto de la respuesta. */
export async function responderConCloudflare(mensajes: MensajeAsistente[]): Promise<string> {
  const cuenta = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!cuenta || !token) throw new Error('CLOUDFLARE_ACCOUNT_ID o CLOUDFLARE_API_TOKEN no configurados');

  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(cuenta)}/ai/v1/chat/completions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.CLOUDFLARE_MODELO || MODELO_POR_DEFECTO,
      messages: [
        { role: 'system', content: instruccionesAsistente },
        ...mensajes.map((m) => ({ role: m.rol === 'usuario' ? 'user' : 'assistant', content: m.texto })),
      ],
      max_tokens: 400,
      temperature: 0.3,
      // Gemma 4 "razona" antes de responder y gastaría los tokens en eso: se desactiva para que conteste directo
      chat_template_kwargs: { enable_thinking: false },
    }),
    signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    cache: 'no-store',
  });

  const cuerpo = await r.text();
  if (!r.ok) {
    // El detalle queda en el registro del servidor, nunca llega al usuario
    if (r.status === 429 && cuerpo.includes(String(CODIGO_CUPO_AGOTADO))) {
      throw new ErrorLimiteProveedor('Cloudflare: cupo gratuito diario agotado');
    }
    throw new Error(`Cloudflare respondió ${r.status}: ${cuerpo.slice(0, 300)}`);
  }

  let datos: RespuestaCloudflare;
  try {
    datos = JSON.parse(cuerpo) as RespuestaCloudflare;
  } catch {
    throw new Error('Cloudflare devolvió una respuesta que no es JSON');
  }
  const contenido = datos.choices?.[0]?.message?.content;
  const texto = typeof contenido === 'string' ? contenido.trim() : '';
  if (!texto) throw new Error('Respuesta vacía de Cloudflare');
  return texto;
}
