import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import Link from 'next/link';
import { DatoTitular, PaginaLegal, Pendiente, Revisar } from '@/components/legal/PaginaLegal';
import { negocio } from '@/config/negocio';
import { proveedorAsistente } from '@/lib/asistente/configuracion';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Política de privacidad',
  descripcion: 'Cómo trata Kadsup los datos personales de quienes solicitan presupuesto o contactan a través de la web.',
  ruta: '/politica-privacidad',
});

const { legal } = negocio;

// El texto del asistente nombra al proveedor que esté configurado (se lee al compilar)
const textosProveedor = {
  cloudflare: {
    completo: 'Cloudflare Workers AI (Cloudflare, Inc., Estados Unidos), que ejecuta el modelo de lenguaje Gemma de Google',
    corto: 'Cloudflare, Inc. (Workers AI)',
  },
  mistral: { completo: 'la API de Mistral AI (Mistral AI SAS, Francia)', corto: 'Mistral AI (Francia)' },
  gemini: { completo: 'la API de Google Gemini (Google LLC / Google Ireland Limited)', corto: 'Google (API de Gemini)' },
} as const;
const proveedorConfigurado = proveedorAsistente();
const proveedorIA = proveedorConfigurado
  ? textosProveedor[proveedorConfigurado]
  : { completo: 'el proveedor de inteligencia artificial que se indica en el propio chat', corto: 'el proveedor que se indica en el propio chat' };

export default function PoliticaPrivacidad() {
  const correo = <DatoTitular valor={legal.correo} descripcion="correo para ejercer los derechos" />;
  return (
    <PaginaLegal titulo="Política de privacidad" ruta="/politica-privacidad">
      <p>
        Esta política explica qué datos personales tratamos cuando usas la web de {negocio.nombre}, para qué y qué derechos tienes, conforme al
        Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: <DatoTitular valor={legal.titular} descripcion="nombre y apellidos o razón social" /> ({negocio.nombre})</li>
        <li>NIF: <DatoTitular valor={legal.nif} descripcion="NIF o CIF" /></li>
        <li>Domicilio: <DatoTitular valor={legal.domicilio} descripcion="domicilio a efectos de notificaciones" /></li>
        <li>Correo electrónico: {correo}</li>
        <li>Teléfono: <a href={negocio.telefono.enlace}>{negocio.telefono.visible}</a></li>
      </ul>

      <h2>2. Qué datos tratamos y para qué</h2>

      <h3>Solicitudes de presupuesto (formulario)</h3>
      <ul>
        <li>Datos: nombre, teléfono, correo electrónico (opcional), código postal, servicio que necesitas, descripción del trabajo y, si las envías, fotografías.</li>
        <li>Finalidad: estudiar tu solicitud, contactarte y prepararte el presupuesto y, si lo aceptas, organizar el trabajo.</li>
        <li>
          La solicitud se guarda en un panel privado de gestión, al que solo accede el personal autorizado del negocio con usuario y contraseña, y
          se nos notifica por correo electrónico.
        </li>
        <li>Base jurídica: la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD) y tu consentimiento al enviar el formulario (art. 6.1.a RGPD).</li>
        <li>
          Te pedimos que las fotos muestren solo la zona del trabajo, sin personas ni documentos. Si aparecen datos de terceros, debes contar con su
          permiso.
        </li>
      </ul>

      <h3>Contacto por teléfono o WhatsApp</h3>
      <ul>
        <li>Datos: los que nos facilites en la conversación (por ejemplo, tu nombre, tu número y la descripción o fotos del trabajo).</li>
        <li>Finalidad y base jurídica: las mismas que en las solicitudes de presupuesto.</li>
        <li>
          WhatsApp es un servicio de WhatsApp Ireland Limited (grupo Meta), que trata los datos de la conversación según su propia política de
          privacidad.
        </li>
      </ul>

      <h3>Asistente de inteligencia artificial</h3>
      <ul>
        <li>
          Si el asistente está disponible, tus preguntas se envían a {proveedorIA.completo} para generar la respuesta. El propio chat te avisa de
          que es una inteligencia artificial y de qué proveedor la presta.
        </li>
        <li>No escribas datos personales en el chat: no los necesitamos para responderte. La web no guarda las conversaciones.</li>
        <li>Base jurídica: tu consentimiento al usar el asistente (art. 6.1.a RGPD). Su uso está dirigido a mayores de 18 años.</li>
      </ul>
      <Revisar>
        condiciones de tratamiento de datos del proveedor de IA contratado antes de activar el asistente (con Cloudflare, su acuerdo de
        tratamiento de datos y las garantías de la transferencia a EE. UU.). Con el plan gratuito de Mistral hay que
        desactivar en su panel el uso de las conversaciones para entrenar sus modelos; con Gemini, solo se permite el plan de pago en el EEE.
      </Revisar>

      <h3>Navegación por la web</h3>
      <ul>
        <li>
          Al visitar la web, el proveedor de alojamiento registra datos técnicos (como la dirección IP y el navegador) para servir las páginas y
          protegerlas frente a abusos. También se usa la IP, de forma temporal, para limitar los envíos repetidos del formulario y del asistente.
        </li>
        <li>Base jurídica: el interés legítimo en mantener la web segura y en funcionamiento (art. 6.1.f RGPD).</li>
        <li>
          Estadísticas de visitas: usamos Cloudflare Web Analytics para saber, de forma agregada, cuántas visitas recibe la web, qué páginas se
          consultan y desde dónde se llega. No usa cookies ni guarda nada en tu navegador y no crea perfiles de los visitantes. Base jurídica: el
          interés legítimo en conocer el uso de la web para mejorarla (art. 6.1.f RGPD).
        </li>
        <li>
          Sobre cookies y almacenamiento en tu navegador, consulta la <Link href="/politica-cookies">política de cookies</Link>.
        </li>
      </ul>

      <h2>3. Cuánto tiempo conservamos los datos</h2>
      <p>
        Las solicitudes de presupuesto que no se contratan se conservan durante <strong>6 meses</strong> desde el último contacto, por si quieres
        retomar el presupuesto, y después se eliminan junto con las fotos adjuntas. Si contratas el trabajo, los datos se conservan mientras dure la
        relación y su garantía y, después, se bloquean durante los plazos que exige la ley (hasta 6 años por las obligaciones fiscales y
        contables). Los datos técnicos de navegación se conservan el tiempo que fija el proveedor de alojamiento.
      </p>
      <Revisar>plazos de conservación propuestos (6 meses para solicitudes no contratadas; hasta 6 años de bloqueo por obligaciones legales).</Revisar>

      <h2>4. Quién recibe los datos</h2>
      <p>No vendemos ni cedemos tus datos a terceros, salvo obligación legal. Para que la web funcione intervienen estos proveedores, que tratan los datos por cuenta del responsable:</p>
      <ul>
        <li>Alojamiento de la web: <Pendiente>proveedor definitivo (previsto: Vercel Inc.)</Pendiente>.</li>
        <li>Envío de las solicitudes por correo al negocio: <Pendiente>proveedor definitivo (previsto: Resend)</Pendiente>.</li>
        <li>
          Almacenamiento de las solicitudes y del panel de gestión: <Pendiente>proveedor definitivo (previsto: Supabase, con los datos alojados en
          la Unión Europea)</Pendiente>.
        </li>
        <li>Estadísticas de visitas: Cloudflare, Inc. (Cloudflare Web Analytics).</li>
        <li>Asistente de inteligencia artificial, si está activo: {proveedorIA.corto}.</li>
        <li>Correo electrónico del negocio: <Pendiente>proveedor del buzón que se cree con el dominio</Pendiente>.</li>
      </ul>
      <p>
        Algunos de estos proveedores están en Estados Unidos o pueden acceder a los datos desde allí. Las transferencias internacionales se
        realizan con las garantías del RGPD, como el Marco de Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo de la Comisión
        Europea.
      </p>
      <Revisar>contratos de encargo del tratamiento con cada proveedor y la garantía concreta que aplica cada uno a las transferencias.</Revisar>

      <h2>5. Tus derechos</h2>
      <p>Puedes ejercer en cualquier momento estos derechos:</p>
      <ul>
        <li>Acceder a tus datos, rectificarlos o pedir que los suprimamos.</li>
        <li>Oponerte al tratamiento o pedir que lo limitemos.</li>
        <li>Pedir la portabilidad de tus datos.</li>
        <li>Retirar tu consentimiento, sin que afecte a lo tratado antes.</li>
      </ul>
      <p>
        Escríbenos a {correo} indicando qué derecho quieres ejercer. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la
        Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>).
      </p>

      <h2>6. Menores de edad</h2>
      <p>
        La web no está dirigida a menores de 14 años y el asistente de inteligencia artificial está dirigido a mayores de 18. Si eres menor, no
        nos envíes tus datos.
      </p>

      <h2>7. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas para proteger los datos: conexión cifrada (HTTPS), validación de los formularios, límites de
        envíos, comprobación de los archivos adjuntos y acceso restringido a las solicitudes. No se toman decisiones automatizadas que te afecten.
      </p>

      <h2>8. Cambios en esta política</h2>
      <p>Si cambia la forma en que tratamos los datos, actualizaremos esta página y su fecha.</p>
    </PaginaLegal>
  );
}
