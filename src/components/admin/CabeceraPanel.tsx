import Link from 'next/link';
import { ChartNoAxesColumn, ExternalLink, Inbox, LogOut, UserCog } from 'lucide-react';
import { cerrarSesion } from '@/app/admin/acciones';
import { Contenedor } from '@/components/ui/Seccion';

// Panel de Cloudflare Web Analytics de la cuenta con la que se haya iniciado sesión
const PANEL_VISITAS = 'https://dash.cloudflare.com/?to=/:account/web-analytics';

const enlace = 'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] font-semibold text-noche hover:bg-niebla';

export function CabeceraPanel({ correo }: { correo: string }) {
  return (
    <header className="border-b border-linea bg-white">
      <Contenedor className="flex flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/admin" className="font-serif text-[22px] text-kadsup">
          Panel Kadsup
        </Link>
        <nav aria-label="Panel" className="flex flex-wrap items-center gap-1">
          <Link href="/admin" className={enlace}>
            <Inbox className="size-4" aria-hidden="true" /> Solicitudes
          </Link>
          <a href={PANEL_VISITAS} target="_blank" rel="noopener noreferrer" className={enlace}>
            <ChartNoAxesColumn className="size-4" aria-hidden="true" /> Visitas
            <ExternalLink className="size-3.5 text-suave" aria-hidden="true" />
            <span className="sr-only">(se abre Cloudflare en otra pestaña)</span>
          </a>
          <Link href="/admin/cuenta" className={enlace}>
            <UserCog className="size-4" aria-hidden="true" /> Cuenta
          </Link>
          <Link href="/" className={enlace}>
            Ver la web
          </Link>
          <form action={cerrarSesion}>
            <button type="submit" className={`${enlace} cursor-pointer`} title={correo ? `Sesión de ${correo}` : undefined}>
              <LogOut className="size-4" aria-hidden="true" /> Salir
            </button>
          </form>
        </nav>
      </Contenedor>
    </header>
  );
}
