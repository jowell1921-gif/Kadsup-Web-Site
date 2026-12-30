import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import Link from 'next/link';
// Los datos del titular se rellenan en src/config/negocio.ts (negocio.legal)
import { DatoTitular, PaginaLegal, Revisar } from '@/components/legal/PaginaLegal';
import { negocio } from '@/config/negocio';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Aviso legal',
  descripcion: 'Datos del titular de la web de Kadsup y condiciones de uso.',
  ruta: '/aviso-legal',
});

const { legal } = negocio;

export default function AvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal" ruta="/aviso-legal">
      <h2>1. Datos del titular</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se
        informa de los datos del titular de esta web:
      </p>
      <ul>
        <li>Titular: <DatoTitular valor={legal.titular} descripcion="nombre y apellidos o razón social" /></li>
        <li>Nombre comercial: {negocio.nombre}</li>
        <li>NIF: <DatoTitular valor={legal.nif} descripcion="NIF o CIF" /></li>
        <li>Domicilio: <DatoTitular valor={legal.domicilio} descripcion="domicilio a efectos de notificaciones" /></li>
        <li>Correo electrónico: <DatoTitular valor={legal.correo} descripcion="correo de contacto" /></li>
        <li>Teléfono: <a href={negocio.telefono.enlace}>+34 {negocio.telefono.visible}</a></li>
        <li>Actividad: {negocio.actividad.toLowerCase()} en {negocio.zona}.</li>
        {legal.registro !== null && (
          <li>Datos registrales: <DatoTitular valor={legal.registro} descripcion="inscripción en el Registro Mercantil (solo si es una sociedad)" /></li>
        )}
      </ul>
      <p>
        Sitio web: <DatoTitular valor={legal.dominio} descripcion="dominio de la web" />
      </p>

      <h2>2. Objeto y aceptación</h2>
      <p>
        Esta web informa de los servicios de {negocio.nombre} y permite solicitar presupuestos. Usarla supone aceptar este aviso legal, la{' '}
        <Link href="/politica-privacidad">política de privacidad</Link> y la <Link href="/politica-cookies">política de cookies</Link>.
      </p>

      <h2>3. Uso de la web</h2>
      <p>
        Te comprometes a usar la web de forma lícita, sin introducir datos falsos o de terceros sin su autorización, sin enviar contenidos ilícitos y sin
        intentar dañar o sobrecargar sus sistemas (por ejemplo, con envíos automáticos del formulario).
      </p>

      <h2>4. Información sobre los servicios</h2>
      <p>
        Las descripciones de los servicios son orientativas. Lo que incluye cada trabajo, sus condiciones y su precio se concretan en el presupuesto, que
        es gratuito y sin compromiso. Las instalaciones quedan condicionadas a que la pared, los soportes, las tomas o los puntos de luz existentes sean
        adecuados, como se explica en cada servicio.
      </p>
      <p>
        Las fotografías de la web son de trabajos reales realizados por {negocio.nombre}. En las fichas de los servicios que todavía no tienen fotos
        propias se muestran fotos de otros trabajos relacionados. Las marcas de los aparatos que aparecen en las fotos pertenecen a sus fabricantes.
      </p>
      <Revisar>condiciones de garantía de los trabajos, que debe facilitar el titular si se quieren publicar.</Revisar>

      <h2>5. Asistente de inteligencia artificial</h2>
      <p>
        Si está disponible, el asistente de la web responde de forma automática con inteligencia artificial a partir de la información publicada. Sus
        respuestas son orientativas, pueden contener errores y no son vinculantes: el presupuesto y las condiciones las confirma siempre el
        profesional. Su uso está dirigido a mayores de 18 años.
      </p>

      <h2>6. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el diseño, el logotipo y el resto de contenidos propios de la web pertenecen a su titular o se usan con autorización. No se permite
        reproducirlos con fines comerciales sin permiso.
      </p>
      <p>
        Las marcas de terceros que se mencionan (por ejemplo, fabricantes de selladores como Pattex, Quilosa, Fischer, Ceys o Soudal) pertenecen a sus
        titulares y se citan solo para describir los materiales que se usan, sin que exista relación comercial con ellos.
      </p>
      <Revisar>
        confirmar que las personas propietarias de las viviendas fotografiadas han autorizado publicar las fotos, y la autoría o licencia del
        logotipo.
      </Revisar>

      <h2>7. Responsabilidad y enlaces</h2>
      <p>
        El titular procura que la información sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad continua de
        la web. La web enlaza a servicios de terceros (como WhatsApp o Instagram) que tienen sus propias condiciones y políticas; el titular no se hace
        responsable de su contenido.
      </p>

      <h2>8. Legislación aplicable</h2>
      <p>
        Este aviso legal se rige por la legislación española. Si eres consumidor, para cualquier controversia serán competentes los juzgados y
        tribunales de tu domicilio.
      </p>
      <Revisar>cláusula de jurisdicción y, en su caso, adhesión a sistemas de resolución de conflictos de consumo.</Revisar>

      <p className="mt-10 text-sm text-suave">
        ¿Alguna duda sobre este aviso? Escríbenos a <DatoTitular valor={legal.correo} descripcion="correo de contacto" /> o llama al{' '}
        <a href={negocio.telefono.enlace}>{negocio.telefono.visible}</a>.
      </p>
    </PaginaLegal>
  );
}
