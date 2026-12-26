// Solo se importa desde el servidor (a través de proveedor.ts): nunca desde el cliente.
import { instruccionesAsistente } from '@/lib/asistente/contexto';
import type { MensajeAsistente } from '@/validations/asistente';

// API de chat de Mistral AI (La Plateforme). La clave solo existe en el servidor.
const URL_API = 'https://api.mistral.ai/v1/chat/completions';
const MODELO_POR_DEFECTO = 'mistral-small-latest';
const TIEMPO_MAXIMO_MS = 15_000;

interface RespuestaMistral {
  choices?: { message?: { content?: unknown } }[];
}

/** Envía la conversación a Mistral y devuelve el texto de la respuesta. */
export async function responderConMistral(mensajes: MensajeAsistente[]): Promise<string> {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) throw new Error('MISTRAL_API_KEY no configurada');

  const r = await fetch(URL_API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      model: process.env.MISTRAL_MODELO || MODELO_POR_DEFECTO,
      messages: [
        { role: 'system', content: instruccionesAsistente },
        ...mensajes.map((m) => ({ role: m.rol === 'usuario' ? 'user' : 'assistant', content: m.texto })),
      ],
      max_tokens: 400,
      temperature: 0.3,
    }),
    signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
    cache: 'no-store',
  });

  // El detalle del error queda en el registro del servidor, nunca llega al usuario
  if (!r.ok) throw new Error(`Mistral respondió ${r.status}: ${(await r.text()).slice(0, 300)}`);

  const datos = (await r.json()) as RespuestaMistral;
  const contenido = datos.choices?.[0]?.message?.content;
  const texto = typeof contenido === 'string' ? contenido.trim() : '';
  if (!texto) throw new Error('Respuesta vacía de Mistral');
  return texto;
}
