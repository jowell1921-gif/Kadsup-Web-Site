# Kadsup: web corporativa

Web de Kadsup, servicios de instalación, montaje y pequeñas reparaciones del hogar en Madrid.
Desarrollada por Lowbit Kode. Las reglas del proyecto están en `CLAUDE.md`.

## Puesta en marcha

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # compilación de producción
npm start        # sirve la compilación
npm run lint
```

## Tecnologías

- Next.js 16 (App Router, Cache Components activados por defecto), React 19 y TypeScript estricto.
- Tailwind CSS 4: los colores y tipografías están en `src/app/globals.css` (`@theme`).
- Lucide para los iconos y `next/font` para las fuentes (Young Serif e Instrument Sans).

## Organización

```
src/
├── app/            Rutas: inicio, /servicios, /servicios/[slug] y not-found
├── components/
│   ├── ui/         Piezas base: Boton, Seccion, IconoWhatsApp
│   ├── layout/     Header, Footer y WhatsAppWidget
│   └── sections/   Secciones de página: Hero, ServiciosPrincipales, PlanoTecnico, TableroHerramientas…
├── content/        servicios.ts (catálogo, fuente única), slugs.ts y faq.ts
├── config/         negocio.ts (datos del negocio; lo marcado PENDIENTE debe confirmarlo el cliente)
├── lib/            whatsapp.ts (enlaces con mensaje inicial)
├── types/          Tipos compartidos
├── assets/images/  Fotos y logo optimizados con next/image
└── proxy.ts        Devuelve 404 real a los servicios inexistentes
```

Para añadir un servicio: su ruta en `content/slugs.ts` y sus datos en `content/servicios.ts`. La página, el menú y el catálogo se generan solos.

## Otras carpetas

- `propuestas-diseno/`: las 5 propuestas de diseño iniciales y el logo original.
- `capturas/`: capturas de las propuestas.
- `image/`: fotos originales aportadas por el cliente.

## Decisiones

- Diseño aprobado el 21/12/2026: base "Azulejo de Madrid", con la foto en arco, el plano técnico y el tablero de herramientas (ver `CLAUDE.md`, sección 5).
- Con Cache Components, `notFound()` dentro de una página responde con estado 200. Por eso las rutas de servicio se validan en `src/proxy.ts`.
