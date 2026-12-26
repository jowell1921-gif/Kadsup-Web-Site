import type { Metadata } from 'next';
import Link from 'next/link';
import { metadatosPagina } from '@/lib/seo/metadatos';
import { PaginaLegal, Pendiente, Revisar } from '@/components/legal/PaginaLegal';
import { negocio } from '@/config/negocio';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Condiciones de garantía',
  descripcion: 'Qué cubre la garantía de los trabajos de Kadsup, cuánto dura y cómo solicitarla.',
  ruta: '/condiciones-garantia',
});

/**
 * Borrador de condiciones de garantía, redactado como es habitual en servicios de instalación y montaje.
 * Los plazos marcados como pendientes son una propuesta: los decide el titular.
 */
export default function CondicionesGarantia() {
  const n = negocio.nombre;
  return (
    <PaginaLegal titulo="Condiciones de garantía" ruta="/condiciones-garantia">
      <h2>1. Objeto</h2>
      <p>
        {n} garantiza los trabajos de instalación, montaje, sellado y pequeñas reparaciones que realiza en el domicilio del cliente, en los términos que se
        describen a continuación. Estas condiciones se aplican a cada trabajo realizado y aceptado mediante presupuesto.
      </p>

      <h2>2. Qué cubre la garantía</h2>
      <p>
        La garantía cubre la <strong>mano de obra</strong>, es decir, la correcta ejecución del trabajo realizado por {n}: fijaciones, montajes,
        nivelaciones, conexiones a tomas existentes y sellados. Si durante el plazo de garantía aparece un defecto debido a la ejecución del trabajo,{' '}
        {n} lo revisará y lo corregirá <strong>sin coste de mano de obra ni de desplazamiento</strong> para el cliente.
      </p>
      <p>En el caso del sellado de baños con silicona, la garantía cubre la estanqueidad de las juntas selladas: que no se produzcan filtraciones de agua a través de ellas.</p>

      <h2>3. Duración</h2>
      <ul>
        <li>
          Instalaciones, montajes y reparaciones en general: <Pendiente>plazo, propuesta: 6 meses</Pendiente> desde la fecha de finalización del trabajo.
        </li>
        <li>
          Sellado de baños con silicona (estanqueidad): <Pendiente>plazo, propuesta: 12 meses</Pendiente> desde la fecha de aplicación.
        </li>
      </ul>
      <p>La reparación de un defecto cubierto por la garantía no amplía el plazo inicial, salvo que la ley establezca otra cosa.</p>
      <Revisar>plazos definitivos y si la normativa de consumo fija un mínimo para algún tipo de trabajo (por ejemplo, reparaciones de aparatos de uso doméstico).</Revisar>

      <h2>4. Aparatos y materiales</h2>
      <p>
        Los aparatos que se instalan (televisores, termos, campanas, electrodomésticos, lámparas, ventiladores, etc.) tienen la garantía de su fabricante o
        de la tienda donde se compraron, que es independiente de esta garantía de mano de obra.
      </p>
      <p>
        Los materiales y accesorios que proporcione {n} (por ejemplo, soportes, tendederos, anclajes o selladores) tienen la garantía legal que les
        corresponda como productos. Si alguno resulta defectuoso, {n} gestionará su sustitución. Los materiales aportados por el cliente quedan fuera de
        esta garantía.
      </p>
      <Revisar>responsabilidad de {n} sobre los productos que vende al instalarlos (garantía legal de conformidad de los bienes).</Revisar>

      <h2>5. Qué no cubre la garantía</h2>
      <ul>
        <li>Daños causados por mal uso, golpes, sobrecargas (por ejemplo, colgar más peso del previsto en un soporte) o falta de mantenimiento.</li>
        <li>Manipulaciones, desmontajes o reparaciones realizadas por el cliente o por terceros después del trabajo.</li>
        <li>
          Defectos de la pared, el techo, las tomas de agua, el desagüe o la instalación eléctrica existentes, o de cualquier elemento que no haya instalado{' '}
          {n}.
        </li>
        <li>Trabajos realizados a petición del cliente después de haberle advertido de que la superficie o la instalación no eran adecuadas.</li>
        <li>Averías de los aparatos instalados, que corresponden a la garantía de su fabricante.</li>
        <li>El desgaste normal por el uso y, en los sellados, el moho o la suciedad debidos a la falta de limpieza y ventilación.</li>
        <li>El uso del baño antes de que termine el tiempo de curado del sellador indicado en el trabajo.</li>
        <li>Daños causados por humedades, filtraciones o inundaciones de origen distinto al trabajo realizado, o por causas de fuerza mayor.</li>
      </ul>

      <h2>6. Cómo solicitar la garantía</h2>
      <ol>
        <li>
          Contacta con {n} por WhatsApp o en el teléfono <a href={negocio.telefono.enlace}>{negocio.telefono.visible}</a> en cuanto detectes el problema y
          dentro del plazo de garantía.
        </li>
        <li>Indica la fecha del trabajo y, si puedes, envía fotos del defecto.</li>
        <li>
          {n} valorará el caso y, si es necesario, concertará una visita en un plazo de <Pendiente>plazo de respuesta, propuesta: 7 días laborables</Pendiente>.
        </li>
        <li>
          Si el defecto está cubierto, se corregirá sin coste. Si no lo está, se te explicará el motivo y, si lo deseas, se te preparará un presupuesto sin
          compromiso.
        </li>
      </ol>
      <p>Para acreditar la fecha y el alcance del trabajo, conserva el presupuesto aceptado o la factura.</p>

      <h2>7. Condiciones para que se aplique</h2>
      <ul>
        <li>Que el trabajo esté pagado en su totalidad según lo acordado en el presupuesto.</li>
        <li>Que no se haya reparado ni manipulado el trabajo sin avisar antes a {n}.</li>
        <li>Que se haya comunicado el defecto dentro del plazo de garantía.</li>
      </ul>
      <Revisar>si condicionar la garantía al pago completo es compatible con la normativa de consumo en todos los casos.</Revisar>

      <h2>8. Tus derechos como consumidor</h2>
      <p>
        Esta garantía comercial no limita ni sustituye los derechos que te reconoce la normativa de consumo, en especial el Real Decreto Legislativo
        1/2007, por el que se aprueba el texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios. Si tienes cualquier duda o
        reclamación, puedes contactar con nosotros en los datos indicados en el <Link href="/aviso-legal">aviso legal</Link>.
      </p>
      <Revisar>texto completo por un profesional antes de publicarlo.</Revisar>
    </PaginaLegal>
  );
}
