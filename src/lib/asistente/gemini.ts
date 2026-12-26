// Solo se importa desde el Route Handler (src/app/api/asistente/route.ts): nunca desde el cliente.
import { GoogleGenAI } from '@google/genai';
import { instruccionesAsistente } from '@/lib/asistente/contexto';
import type { MensajeAsistente } from '@/validations/asistente';

// La clave solo existe en el servidor. El modelo se puede cambiar sin tocar código.
const MODELO_POR_DEFECTO = 'gemini-3.5-flash-lite';

let cliente: GoogleGenAI | null = null;

export function asistenteConfigurado(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

function obtenerCliente(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY no configurada');
  cliente ??= new GoogleGenAI({ apiKey });
  return cliente;
}

/** Envía la conversación a Gemini y devuelve el texto de la respuesta. */
export async function responderConGemini(mensajes: MensajeAsistente[]): Promise<string> {
  const respuesta = await obtenerCliente().models.generateContent({
    model: process.env.GEMINI_MODELO || MODELO_POR_DEFECTO,
    contents: mensajes.map((m) => ({
      role: m.rol === 'usuario' ? 'user' : 'model',
      parts: [{ text: m.texto }],
    })),
    config: {
      systemInstruction: instruccionesAsistente,
      maxOutputTokens: 400,
      temperature: 0.3,
    },
  });
  const texto = respuesta.text?.trim();
  if (!texto) throw new Error('Respuesta vacía de Gemini');
  return texto;
}
