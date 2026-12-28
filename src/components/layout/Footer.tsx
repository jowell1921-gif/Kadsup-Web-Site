import Link from 'next/link';
import { negocio } from '@/config/negocio';
import { Contenedor } from '@/components/ui/Seccion';
import { servicios, rutaServicio } from '@/content/servicios';
import { enlaceWhatsApp } from '@/lib/whatsapp';
import { MOTIVO_WHATSAPP_PENDIENTE } from '@/components/ui/BotonWhatsApp';
import { Logo } from '@/components/ui/Logo';
import { BotonPreferenciasCookies } from '@/components/legal/BotonPreferenciasCookies';

export function Footer() {
  const whatsapp = enlaceWhatsApp();
  return (
    <footer className="bg-noche text-white/80">
      <Contenedor className="grid gap-10 py-14 text-[15px] md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo claro className="h-28" />
          <p className="mt-3 max-w-[22em]">{negocio.actividad} en {negocio.zona}.</p>
          <p className="mt-5 flex flex-col gap-1">
            {whatsapp ? (
              <Link href={whatsapp} className="hover:text-white hover:underline">Escribir por WhatsApp</Link>
            ) : (
              <span>WhatsApp: {MOTIVO_WHATSAPP_PENDIENTE.toLowerCase()}</span>
            )}
            <Link href={negocio.telefono.enlace} className="hover:text-white hover:underline">Llamar al {negocio.telefono.visible}</Link>
            <Link href="/solicitar-presupuesto" className="hover:text-white hover:underline">Solicitar presupuesto</Link>
            <Link href="/contacto" className="hover:text-white hover:underline">Contacto</Link>
            {negocio.instagram.url ? (
              <a href={negocio.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                Instagram: {negocio.instagram.usuario}
                <span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            ) : (
              <span>Instagram: {negocio.instagram.usuario}</span>
            )}
          </p>
        </div>
        <nav aria-label="Servicios">
          <p className="mb-3 font-semibold text-white">Servicios</p>
          <ul className="grid gap-1.5">
            {servicios.slice(0, 6).map((s) => (
              <li key={s.slug}><Link href={rutaServicio(s.slug)} className="hover:text-white hover:underline">{s.nombre}</Link></li>
            ))}
            <li><Link href="/servicios" className="hover:text-white hover:underline">Ver todos</Link></li>
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-semibold text-white">Información legal</p>
          <ul className="grid gap-1.5">
            <li><Link href="/aviso-legal" className="hover:text-white hover:underline">Aviso legal</Link></li>
            <li><Link href="/politica-privacidad" className="hover:text-white hover:underline">Política de privacidad</Link></li>
            <li><Link href="/politica-cookies" className="hover:text-white hover:underline">Política de cookies</Link></li>
            <li><Link href="/condiciones-garantia" className="hover:text-white hover:underline">Condiciones de garantía</Link></li>
            <li><BotonPreferenciasCookies className="hover:text-white hover:underline" /></li>
          </ul>
        </div>
      </Contenedor>
      <div className="border-t border-white/10">
        <Contenedor className="py-5 text-sm text-white/60">{negocio.nombre}. {negocio.zona}.</Contenedor>
      </div>
    </footer>
  );
}
