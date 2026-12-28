import type { Metadata } from 'next';
import { metadatosPagina } from '@/lib/seo/metadatos';
import Link from 'next/link';
import { BotonPreferenciasCookies } from '@/components/legal/BotonPreferenciasCookies';
import { DatoTitular, PaginaLegal, Revisar } from '@/components/legal/PaginaLegal';
import { MESES_VALIDEZ, categoriasCookies } from '@/config/cookies';
import { negocio } from '@/config/negocio';

export const metadata: Metadata = metadatosPagina({
  titulo: 'Política de cookies',
  descripcion: 'Qué cookies y almacenamiento usa la web de Kadsup y cómo cambiar tus preferencias.',
  ruta: '/politica-cookies',
});

export default function PoliticaCookies() {
  const elementos = categoriasCookies.flatMap((c) => c.elementos.map((e) => ({ ...e, categoria: c.nombre })));
  return (
    <PaginaLegal titulo="Política de cookies" ruta="/politica-cookies">
      <h2>1. Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información entre visitas. El almacenamiento local del
        navegador (localStorage) cumple una función parecida y, a efectos de esta política, lo tratamos igual.
      </p>

      <h2>2. Qué usa esta web</h2>
      <p>
        Ahora mismo, la web de {negocio.nombre} solo usa el almacenamiento <strong>necesario</strong> para recordar tu elección sobre las cookies. No
        usa cookies de analítica, de publicidad ni de redes sociales. Las fuentes tipográficas se sirven desde la propia web, sin conexiones a
        terceros.
      </p>
      <p>
        Para contar las visitas usamos Cloudflare Web Analytics, que <strong>no usa cookies</strong> ni guarda nada en tu navegador: por eso no
        necesita tu consentimiento. Más detalles en la <Link href="/politica-privacidad">política de privacidad</Link>.
      </p>

      <div className="mt-5 overflow-x-auto rounded-xl ring-1 ring-linea">
        <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
          <caption className="sr-only">Cookies y almacenamiento que usa la web</caption>
          <thead className="bg-niebla">
            <tr>
              {['Nombre', 'Tipo', 'Titular', 'Finalidad', 'Duración', 'Categoría'].map((t) => (
                <th key={t} scope="col" className="px-4 py-3 font-semibold">{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {elementos.map((e) => (
              <tr key={e.nombre} className="border-t border-linea align-top">
                <td className="px-4 py-3 font-mono text-[13.5px]">{e.nombre}</td>
                <td className="px-4 py-3">{e.tipo}</td>
                <td className="px-4 py-3">{e.titular}</td>
                <td className="px-4 py-3">{e.finalidad}</td>
                <td className="px-4 py-3">{e.duracion}</td>
                <td className="px-4 py-3">{e.categoria}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Categorías</h3>
      <ul>
        {categoriasCookies.map((c) => (
          <li key={c.id}>
            <strong>{c.nombre}.</strong> {c.descripcion}
          </li>
        ))}
      </ul>
      <p>
        Si en el futuro se incorporan cookies que no sean necesarias, se añadirán a esta tabla y te pediremos de nuevo tu permiso antes de usarlas.
      </p>

      <h2>3. Servicios de terceros enlazados</h2>
      <p>
        Al pulsar los botones de WhatsApp o el enlace de Instagram sales de esta web: esos servicios pueden usar sus propias cookies según sus
        políticas. Si el asistente de inteligencia artificial está disponible, funciona desde nuestro servidor y no instala cookies en tu navegador.
      </p>

      <h2>4. Cómo cambiar tu elección</h2>
      <p>
        Puedes aceptar, rechazar o configurar las cookies opcionales en el aviso que aparece en tu primera visita, y cambiar o retirar tu elección
        cuando quieras:
      </p>
      <p>
        <BotonPreferenciasCookies className="inline-flex items-center rounded-[10px] bg-kadsup px-5 py-3 text-[15px] font-semibold text-white hover:bg-noche">
          Configurar cookies
        </BotonPreferenciasCookies>
      </p>
      <p>
        Tu elección se guarda durante {MESES_VALIDEZ} meses; pasado ese tiempo te volveremos a preguntar. También puedes borrar o bloquear las cookies
        y el almacenamiento desde la configuración de privacidad de tu navegador (Chrome, Firefox, Safari, Edge…). Si los bloqueas todos, la web
        seguirá funcionando, pero te preguntará en cada visita.
      </p>

      <h2>5. Más información</h2>
      <p>
        Para saber cómo tratamos tus datos personales, consulta la <Link href="/politica-privacidad">política de privacidad</Link>. Si tienes dudas,
        escríbenos a <DatoTitular valor={negocio.legal.correo} descripcion="correo de contacto" />.
      </p>
      {/* Si se añade analítica: declararla en src/config/cookies.ts (sale sola en esta tabla) y subir VERSION_CONSENTIMIENTO */}
      <Revisar>que la medición de visitas sin cookies (Cloudflare Web Analytics) no requiere consentimiento según el criterio vigente de la AEPD.</Revisar>
    </PaginaLegal>
  );
}
