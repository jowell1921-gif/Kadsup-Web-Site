import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { esSlugServicio } from '@/content/slugs';
import { panelConfigurado, supabaseClavePublica, supabaseUrl } from '@/lib/supabase/configuracion';

export async function proxy(request: NextRequest) {
  const ruta = request.nextUrl.pathname;
  if (ruta === '/admin' || ruta.startsWith('/admin/')) return proxyPanel(request);

  /*
   * Con Cache Components, la página empieza a enviarse con estado 200 antes de que se ejecute
   * notFound(). Comprobamos aquí la ruta para que un servicio inexistente devuelva un 404 real
   * (importante para SEO). La ruta reescrita no existe, así que Next muestra not-found.tsx.
   */
  const slug = ruta.split('/')[2] ?? '';
  if (!esSlugServicio(slug)) {
    return NextResponse.rewrite(new URL('/pagina-no-encontrada', request.url), { status: 404 });
  }
  return NextResponse.next();
}

/**
 * Panel /admin: renueva la sesión de Supabase (cookies) y manda a "Entrar" a quien no la ha iniciado.
 * Los permisos reales los comprueban cada página y la base de datos (RLS).
 */
async function proxyPanel(request: NextRequest) {
  const esEntrar = request.nextUrl.pathname === '/admin/entrar';
  if (!panelConfigurado()) {
    return esEntrar ? NextResponse.next() : NextResponse.redirect(new URL('/admin/entrar', request.url));
  }

  let respuesta = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, supabaseClavePublica, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (lista, cabeceras) => {
        for (const { name, value } of lista) request.cookies.set(name, value);
        respuesta = NextResponse.next({ request });
        for (const { name, value, options } of lista) respuesta.cookies.set(name, value, options);
        // Las respuestas que renuevan la sesión no deben guardarse en ninguna caché
        for (const [clave, valor] of Object.entries(cabeceras ?? {})) respuesta.headers.set(clave, valor);
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  if (!data.user && !esEntrar) {
    const destino = NextResponse.redirect(new URL('/admin/entrar', request.url));
    for (const cookie of respuesta.cookies.getAll()) destino.cookies.set(cookie);
    return destino;
  }
  respuesta.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return respuesta;
}

export const config = {
  matcher: ['/servicios/:slug', '/admin', '/admin/:path*'],
};
