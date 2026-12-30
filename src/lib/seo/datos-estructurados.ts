/**
 * Datos estructurados (JSON-LD, vocabulario schema.org) para que los buscadores entiendan
 * quién es el negocio, qué servicios ofrece y dónde está cada página.
 *
 * Regla del proyecto: solo información verificada. Por eso NO se incluyen dirección,
 * horario, precios, valoraciones ni años de experiencia: se añadirán cuando el cliente los confirme.
 */
import { negocio, PENDIENTE } from '@/config/negocio';
import { sitio, urlAbsoluta } from '@/config/sitio';
import type { Pregunta } from '@/content/faq';
import { rutaServicio } from '@/content/servicios';
import type { Servicio } from '@/types/servicio';
import logo from '@/assets/images/logo-kadsup.png';

type Nodo = Record<string, unknown>;

export const ID_NEGOCIO = `${sitio.url}/#negocio`;
export const ID_WEB = `${sitio.url}/#web`;

/** Zona de trabajo declarada por el cliente: Madrid capital y alrededores. */
const zonaServicio = [
  { '@type': 'City', name: 'Madrid' },
  { '@type': 'AdministrativeArea', name: 'Comunidad de Madrid' },
];

/** El negocio: empresa de servicios del hogar que acude al domicilio (sin local abierto al público). */
export function nodoNegocio(): Nodo {
  const nodo: Nodo = {
    '@type': 'HomeAndConstructionBusiness',
    '@id': ID_NEGOCIO,
    name: negocio.nombre,
    description: `${negocio.actividad} en ${negocio.zona}. Presupuesto gratuito y sin compromiso.`,
    url: urlAbsoluta('/'),
    logo: urlAbsoluta(logo.src),
    image: urlAbsoluta('/opengraph-image.jpg'),
    telephone: '+34640837806',
    areaServed: zonaServicio,
    knowsLanguage: 'es',
  };
  if (negocio.legal.titular !== PENDIENTE) nodo.legalName = negocio.legal.titular;
  const perfiles = [negocio.instagram.url, negocio.facebook.url, negocio.tiktok.url, negocio.wallapop.url].filter((u): u is string => Boolean(u));
  if (perfiles.length) nodo.sameAs = perfiles;
  return nodo;
}

export function nodoWeb(): Nodo {
  return {
    '@type': 'WebSite',
    '@id': ID_WEB,
    url: urlAbsoluta('/'),
    name: negocio.nombre,
    inLanguage: sitio.idioma,
    publisher: { '@id': ID_NEGOCIO },
  };
}

/** Un servicio concreto, ofrecido por el negocio en su zona. Sin precio: se da en el presupuesto. */
export function nodoServicio(servicio: Servicio): Nodo {
  return {
    '@type': 'Service',
    '@id': `${urlAbsoluta(rutaServicio(servicio.slug))}#servicio`,
    name: servicio.nombre,
    serviceType: servicio.nombre,
    description: servicio.resumen,
    url: urlAbsoluta(rutaServicio(servicio.slug)),
    image: urlAbsoluta(servicio.imagen.src.src),
    provider: { '@id': ID_NEGOCIO },
    areaServed: zonaServicio,
  };
}

/** Migas de pan: deben coincidir con las que se ven en la página. */
export function nodoMigas(elementos: { nombre: string; ruta: string }[]): Nodo {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: elementos.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: e.nombre,
      item: urlAbsoluta(e.ruta),
    })),
  };
}

/**
 * Preguntas frecuentes visibles en la página. Google ya casi no las muestra como resultado
 * enriquecido para este tipo de webs, pero ayudan a entender el contenido.
 */
export function nodoPreguntas(preguntas: Pregunta[]): Nodo {
  return {
    '@type': 'FAQPage',
    mainEntity: preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  };
}

/** Agrupa varios nodos en un único bloque JSON-LD. */
export function grafo(...nodos: Nodo[]) {
  return { '@context': 'https://schema.org', '@graph': nodos };
}
