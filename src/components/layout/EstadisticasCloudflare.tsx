import Script from 'next/script';

/**
 * Cloudflare Web Analytics: cuenta visitas sin cookies ni almacenamiento en el navegador,
 * por eso no necesita el consentimiento del banner. Solo se carga si hay token.
 * Variable de entorno: CLOUDFLARE_WEB_ANALYTICS_TOKEN (panel de Cloudflare → Web Analytics → Add a site).
 */
const token = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN?.trim();

export function EstadisticasCloudflare() {
  if (!token) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}
