/**
 * Inserta datos estructurados en la página. Se escapa "<" para que ningún texto
 * pueda cerrar la etiqueta <script> (los datos salen de nuestro propio contenido, pero por seguridad).
 */
export function JsonLd({ datos }: { datos: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }}
    />
  );
}
