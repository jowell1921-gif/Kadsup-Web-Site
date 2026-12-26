/**
 * Preguntas frecuentes. Las respuestas respetan las condiciones reales de cada servicio.
 * La de garantía remite a /condiciones-garantia (plazos pendientes de confirmar por el cliente).
 */
import { negocio } from '@/config/negocio';

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const preguntasFrecuentes: Pregunta[] = [
  {
    pregunta: '¿En qué zonas trabajáis?',
    respuesta: `En ${negocio.zona}. Indícanos tu código postal y te confirmamos si llegamos.`,
  },
  {
    pregunta: '¿Cómo puedo solicitar presupuesto?',
    respuesta: 'Escríbenos por WhatsApp, llámanos o explícanos el trabajo en el formulario. El presupuesto es gratuito y sin compromiso.',
  },
  {
    pregunta: '¿Puedo aportar mis propios materiales?',
    respuesta: 'Sí. También podemos proporcionarte determinados soportes, materiales y accesorios.',
  },
  {
    pregunta: '¿Realizáis instalaciones en paredes de pladur?',
    respuesta: 'Sí, siempre que la pared y su estructura sean aptas para soportar el peso. Lo comprobamos antes de instalar.',
  },
  {
    pregunta: '¿Qué incluye la instalación de un televisor?',
    respuesta: 'Evaluamos la pared, comprobamos que el soporte es compatible con el tamaño y el peso del televisor, lo fijamos, colocamos y nivelamos el televisor y comprobamos su estabilidad.',
  },
  {
    pregunta: '¿Instaláis lavadoras sin modificar las tomas existentes?',
    respuesta: 'Sí. Conectamos a las tomas de agua y desagüe que ya existan y sean adecuadas. No creamos ni desplazamos tomas, ni hacemos obras.',
  },
  {
    pregunta: '¿Qué trabajos eléctricos no están incluidos?',
    respuesta: 'No creamos puntos eléctricos nuevos, no desplazamos tomas, no modificamos el cableado ni instalamos enchufes nuevos.',
  },
  {
    pregunta: '¿Ofrecéis garantía?',
    respuesta: 'Sí. Los trabajos tienen garantía de mano de obra: si aparece un defecto por la instalación, lo revisamos y lo corregimos sin coste. Puedes consultar qué cubre y cuánto dura en las condiciones de garantía, enlazadas al pie de la web.',
  },
  {
    pregunta: '¿Cómo puedo enviar fotografías del trabajo?',
    respuesta: `Por WhatsApp al ${negocio.telefono.visible}, o adjuntándolas en el formulario de presupuesto.`,
  },
];
