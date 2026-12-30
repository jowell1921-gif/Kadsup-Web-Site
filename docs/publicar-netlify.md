# Publicar la web en Netlify

La configuración está en `netlify.toml`. La limpieza diaria de solicitudes está en `netlify/functions/limpieza-diaria.mts`.

## 1. Crear el sitio
1. En https://app.netlify.com: **Add new project → Import an existing project → GitHub**.
2. Autoriza a Netlify **solo** el repositorio `Kadsup-Web-Site` y elígelo.
3. Netlify detecta Next.js y lee `netlify.toml`: comando `npm run build` y carpeta `.next`. No hace falta cambiar nada.
4. **Antes del primer despliegue**, añade las variables de entorno (paso 2). Si ya se ha desplegado, vuelve a desplegar después de añadirlas.

## 2. Variables de entorno
**Site configuration → Environment variables → Add a variable → Import from a .env file**: pega estas líneas con los valores de `.env.local`.

```
SITIO_URL=https://www.kadsup.es
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
RESEND_API_KEY=
PRESUPUESTO_CORREO_DESTINO=informacion@kadsup.es
PRESUPUESTO_CORREO_REMITENTE=Kadsup <avisos@kadsup.es>
CRON_SECRET=
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_API_TOKEN=
```

Opcionales:
- `CLOUDFLARE_WEB_ANALYTICS_TOKEN`: estadísticas de visitas (ver `docs/panel-y-estadisticas.md`).
- `GOOGLE_SITE_VERIFICATION`: solo si Search Console se verifica con la etiqueta HTML.

No hacen falta: `MISTRAL_API_KEY` y `GEMINI_API_KEY` (el asistente usa Cloudflare).

Las variables con `NEXT_PUBLIC_` y `SITIO_URL` se leen al compilar: si cambian, hay que volver a desplegar.

## 3. Dominio
1. **Domain management → Add a domain**: `www.kadsup.es`. Netlify añade también `kadsup.es` y lo redirige a `www`.
2. Marca `www.kadsup.es` como **dominio principal**.
3. En DonDominio, crea los dos registros que indica Netlify:
   - `www` → **CNAME** al nombre del sitio (`xxxx.netlify.app`).
   - `kadsup.es` → el registro que indique Netlify para el dominio raíz (registro A o ALIAS).
4. Netlify emite el certificado HTTPS solo (Let's Encrypt) cuando los registros apuntan bien. Activa **Force HTTPS**.
5. No toques los registros de correo: MX y SPF de ImprovMX, DKIM y `send` de Resend, y `_dmarc`.

## 4. Comprobaciones después de publicar
- Portada, servicios, contacto y páginas legales cargan con `https://www.kadsup.es`.
- `https://www.kadsup.es/robots.txt` permite indexar y enlaza al sitemap.
- Formulario: una solicitud de prueba llega al correo y aparece en `/admin`. Borrarla después.
- `/admin` pide usuario y contraseña.
- Chat Kadsup IA responde.
- **Logs → Functions → limpieza-diaria**: al día siguiente debe aparecer la ejecución con estado 200. También se puede lanzar a mano con **Run now**.
- Google Search Console: dar de alta `https://www.kadsup.es` y enviar `sitemap.xml`.

## A tener en cuenta
- Plan gratuito: 300 créditos al mes. Cada despliegue de producción gasta 15. Si se acaban, la web se pausa hasta el mes siguiente o hasta pasar a un plan de pago. Revisa el consumo en **Billing** a mitad de mes.
- El límite de solicitudes por persona del formulario y del chat se guarda en la memoria de cada servidor. En Netlify hay varios servidores, así que el límite es menos estricto que en local.
