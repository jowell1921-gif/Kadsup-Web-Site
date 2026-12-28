import type { Metadata } from 'next';
import { Instrument_Sans, Young_Serif } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppWidget } from '@/components/layout/WhatsAppWidget';
import { RevelarAlScroll } from '@/components/layout/RevelarAlScroll';
import { AsistenteIA } from '@/components/layout/AsistenteIA';
import { BannerCookies } from '@/components/legal/BannerCookies';
import { SoloSitioPublico } from '@/components/layout/SoloSitioPublico';
import { EstadisticasCloudflare } from '@/components/layout/EstadisticasCloudflare';
import { JsonLd } from '@/components/seo/JsonLd';
import { sitio } from '@/config/sitio';
import { grafo, nodoNegocio, nodoWeb } from '@/lib/seo/datos-estructurados';
import { nombresProveedor, proveedorAsistente } from '@/lib/asistente/configuracion';
import './globals.css';

// Proveedor de IA del asistente según la clave configurada (null = sin asistente)
const proveedor = proveedorAsistente();

/*
 * Activa el revelado antes del primer pintado para que no haya parpadeo.
 * Si el script del revelado no arranca en 3 s, se desactiva y todo queda visible.
 */
const scriptRevelado = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('revelar-activo');setTimeout(function(){if(!d.dataset.revelarListo)d.classList.remove('revelar-activo')},3000)})();`;

const youngSerif = Young_Serif({ weight: '400', subsets: ['latin'], variable: '--font-young-serif', display: 'swap' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', display: 'swap' });

const descripcion =
  'Instalación de televisores, termos eléctricos, campanas extractoras y pequeñas reparaciones en Madrid y alrededores. Presupuesto sin compromiso.';

/*
 * Metadatos comunes. Cada página define su título, su descripción y su canonical.
 * Sin dominio definitivo (SITIO_URL), la web se marca como "no indexar" (ver src/config/sitio.ts).
 */
export const metadata: Metadata = {
  metadataBase: new URL(sitio.url),
  title: {
    default: 'Kadsup | Instalaciones y manitas a domicilio en Madrid',
    template: '%s | Kadsup',
  },
  description: descripcion,
  applicationName: 'Kadsup',
  // Sin canonical aquí: la pondría a todas las páginas. Cada página usa metadatosPagina()
  openGraph: { type: 'website', locale: 'es_ES', siteName: 'Kadsup' },
  twitter: { card: 'summary_large_image' },
  robots: sitio.indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }
    : { index: false, follow: false },
  verification: sitio.verificacionGoogle ? { google: sitio.verificacionGoogle } : undefined,
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${youngSerif.variable} ${instrumentSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptRevelado }} />
        {/* Quién es el negocio y cuál es la web: va en todas las páginas */}
        <JsonLd datos={grafo(nodoNegocio(), nodoWeb())} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        {/* En el panel /admin no se muestran la cabecera ni los elementos de la web pública */}
        <SoloSitioPublico>
          <Header />
        </SoloSitioPublico>
        {/* tabIndex -1: el enlace "Saltar al contenido" lleva el foco del teclado aquí */}
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <SoloSitioPublico>
          <Footer />
          <WhatsAppWidget />
          {/* El asistente solo aparece si hay un proveedor de IA configurado (se lee al compilar) */}
          {proveedor ? <AsistenteIA proveedor={nombresProveedor[proveedor]} /> : null}
          <BannerCookies />
          <EstadisticasCloudflare />
          <RevelarAlScroll />
        </SoloSitioPublico>
      </body>
    </html>
  );
}
