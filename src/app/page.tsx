import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { ServiciosPrincipales } from '@/components/sections/ServiciosPrincipales';
import { PlanoTecnico } from '@/components/sections/PlanoTecnico';
import { ServiciosComplementarios } from '@/components/sections/ServiciosComplementarios';
import { ComoFunciona, PorQue } from '@/components/sections/PorQueYComoFunciona';
import { FAQ } from '@/components/sections/FAQ';
import { Resenas } from '@/components/sections/Resenas';
import { TableroHerramientas } from '@/components/sections/TableroHerramientas';
import { JsonLd } from '@/components/seo/JsonLd';
import { preguntasFrecuentes } from '@/content/faq';
import { grafo, nodoPreguntas } from '@/lib/seo/datos-estructurados';
import { metadatosPagina } from '@/lib/seo/metadatos';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Kadsup | Instalaciones y manitas a domicilio en Madrid',
  descripcion:
    'Instalación de televisores, termos eléctricos, campanas extractoras y pequeñas reparaciones en Madrid y alrededores. Presupuesto sin compromiso.',
  ruta: '/',
  tituloCompleto: true,
});

export default function Inicio() {
  return (
    <>
      {/* Las preguntas frecuentes que se ven en la portada, también como datos estructurados */}
      <JsonLd datos={grafo(nodoPreguntas(preguntasFrecuentes))} />
      <Hero />
      <ServiciosPrincipales />
      <PlanoTecnico />
      <ServiciosComplementarios />
      {/* "¿Qué necesitas instalar o reparar?" justo después de "Más trabajos para tu casa" (petición del cliente) */}
      <TableroHerramientas />
      <PorQue />
      <ComoFunciona />
      {/* Solo aparece cuando haya reseñas reales en src/content/resenas.ts */}
      <Resenas />
      <FAQ />
    </>
  );
}
