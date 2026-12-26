import { NextResponse, type NextRequest } from 'next/server';
import { esSlugServicio } from '@/content/slugs';

/**
 * Con Cache Components, la página empieza a enviarse con estado 200 antes de que se ejecute
 * notFound(). Comprobamos aquí la ruta para que un servicio inexistente devuelva un 404 real
 * (importante para SEO). La ruta reescrita no existe, así que Next muestra not-found.tsx.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split('/')[2] ?? '';
  if (!esSlugServicio(slug)) {
    return NextResponse.rewrite(new URL('/pagina-no-encontrada', request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/servicios/:slug',
};
