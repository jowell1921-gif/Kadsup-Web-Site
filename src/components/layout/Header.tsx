import Link from 'next/link';
import { ChevronDown, House, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Boton } from '@/components/ui/Boton';
import { BotonWhatsApp } from '@/components/ui/BotonWhatsApp';
import { Contenedor } from '@/components/ui/Seccion';
import { MenuServicios, type GrupoMenu } from '@/components/layout/MenuServicios';
import { CerrarMenuMovil } from '@/components/layout/CerrarMenuMovil';
import { categorias, rutaServicio, serviciosDeCategoria } from '@/content/servicios';

// Orden pedido por el cliente: Servicios, Cómo funciona, Contacto y después Preguntas
const enlaces = [
  { href: '/#como', texto: 'Cómo funciona' },
  { href: '/contacto', texto: 'Contacto' },
  { href: '/#faq', texto: 'Preguntas' },
];

const grupos: GrupoMenu[] = categorias.map((c) => ({
  id: c.id,
  nombre: c.nombre,
  servicios: serviciosDeCategoria(c.id).map((s) => ({ slug: s.slug, nombre: s.nombreCorto, href: rutaServicio(s.slug) })),
}));

export function Header() {
  return (
    <header className="relative z-30 bg-cal">
      <Contenedor className="flex h-[104px] items-center justify-between gap-6 md:h-[144px]">
        <Link href="/" className="flex items-center" aria-label="Kadsup, ir al inicio">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            <li>
              <Link href="/" className="flex items-center gap-1.5 underline-offset-[6px] hover:text-kadsup hover:underline">
                <House className="size-4" aria-hidden="true" />
                Inicio
              </Link>
            </li>
            <li>
              <MenuServicios grupos={grupos} />
            </li>
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href} className="underline-offset-[6px] hover:text-kadsup hover:underline">
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* En móvil se usa el botón flotante; el envoltorio evita el conflicto hidden/inline-flex */}
        <div className="hidden items-center gap-3 lg:flex">
          <Boton href="/solicitar-presupuesto" variante="secundario">Presupuesto</Boton>
          <BotonWhatsApp>WhatsApp</BotonWhatsApp>
        </div>

        {/* Menú móvil sin JavaScript: <details> nativo, con los servicios en un segundo desplegable */}
        <details data-menu-movil className="group lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-[10px] text-noche ring-[1.5px] ring-inset ring-noche/20 [&::-webkit-details-marker]:hidden">
            <Menu className="size-5 group-open:hidden" aria-hidden="true" />
            <X className="hidden size-5 group-open:block" aria-hidden="true" />
            <span className="sr-only">Menú</span>
          </summary>
          <nav
            aria-label="Principal móvil"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-104px)] md:max-h-[calc(100dvh-144px)] overflow-y-auto border-t border-niebla bg-cal px-5 pb-6 shadow-[0_12px_24px_-12px_rgba(7,39,71,.25)]"
          >
            <ul className="flex flex-col text-lg font-medium">
              <li>
                <Link href="/" className="flex items-center gap-2.5 border-b border-niebla py-4">
                  <House className="size-5" aria-hidden="true" />
                  Inicio
                </Link>
              </li>
              <li>
                <details className="group/servicios border-b border-niebla">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
                    Servicios
                    <ChevronDown className="size-5 transition-transform group-open/servicios:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="grid gap-5 pb-5">
                    {grupos.map((g) => (
                      <div key={g.id}>
                        <p className="mb-1.5 text-[13px] font-semibold text-suave">{g.nombre}</p>
                        <ul className="grid text-base font-normal">
                          {g.servicios.map((s) => (
                            <li key={s.slug}>
                              <Link href={s.href} className="block py-2">{s.nombre}</Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/servicios" className="text-base font-semibold text-kadsup">Ver todos los servicios</Link>
                  </div>
                </details>
              </li>
              {enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="block border-b border-niebla py-4">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-3">
              <Boton href="/solicitar-presupuesto" className="w-full">Solicitar presupuesto</Boton>
              <BotonWhatsApp variante="secundario" className="w-full">Escribir por WhatsApp</BotonWhatsApp>
            </div>
          </nav>
        </details>
        <CerrarMenuMovil />
      </Contenedor>
    </header>
  );
}
