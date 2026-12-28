# Panel de solicitudes y estadísticas de visitas

## 1. Panel de solicitudes (`/admin`) con Supabase

### Crear el proyecto
1. Entra en https://supabase.com y crea una cuenta (plan gratuito).
2. **New project**:
   - **Region**: una de la Unión Europea (por ejemplo, *Central EU (Frankfurt)*). Así los datos no salen de la UE.
   - Guarda la contraseña de la base de datos en un sitio seguro (no hace falta para la web).

### Crear las tablas
3. En el proyecto: **SQL Editor → New query**, pega todo el contenido de `supabase/migraciones/0001_panel_solicitudes.sql` y pulsa **Run**.
   Crea la tabla de solicitudes, los permisos (solo los administradores ven los datos) y el almacén privado de fotos.

### Cerrar el registro público
4. **Authentication → Sign In / Providers → Email**: desactiva **Allow new users to sign up**.
   Nadie puede crearse una cuenta desde fuera; los usuarios del panel los creas tú.

### Crear el usuario del cliente
5. **Authentication → Users → Add user → Create new user**: correo y contraseña del cliente (mínimo 12 caracteres), con **Auto Confirm User** marcado.
6. Dale permiso de administrador en **SQL Editor**:
   ```sql
   insert into public.administradores (user_id)
   select id from auth.users where email = 'correo-del-cliente@ejemplo.com';
   ```
   Repite los pasos 5 y 6 para cada persona que deba entrar (por ejemplo, también Lowbit Kode para soporte).

### Conectar la web
7. **Project Settings → API Keys** y copia en `.env.local` (y después en las variables del alojamiento):
   - `NEXT_PUBLIC_SUPABASE_URL`: la URL del proyecto (`https://xxxx.supabase.co`).
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: la clave **publishable** (`sb_publishable_…`).
   - `SUPABASE_SECRET_KEY`: la clave **secret** (`sb_secret_…`). **Nunca** la compartas ni la pongas con prefijo `NEXT_PUBLIC_`.
8. Vuelve a compilar la web. El panel queda en `https://dominio/admin`.

### Borrado automático (política de privacidad)
- Las solicitudes no contratadas se borran 6 meses después del último cambio; las aceptadas, a los 6 años. Las fotos se borran con ellas.
- Se hace solo al abrir el panel (como mucho cada 6 horas). Para que ocurra aunque nadie abra el panel, programa en el alojamiento una
  tarea diaria que llame a `GET /api/mantenimiento/limpieza` con la cabecera `Authorization: Bearer <CRON_SECRET>`.

### A tener en cuenta
- El plan gratuito de Supabase **pausa el proyecto tras una semana sin actividad**. Si pasa, se reactiva desde su panel (los datos no se pierden).
  Con solicitudes llegando de forma habitual no debería ocurrir.
- Si Supabase falla, la solicitud sigue llegando por correo (si Resend está configurado). La web solo dice "enviada" si se ha guardado o enviado de verdad.

## 2. Estadísticas de visitas con Cloudflare Web Analytics

1. Entra en https://dash.cloudflare.com → **Analytics & Logs → Web Analytics → Add a site**.
2. Escribe el dominio de la web (por ejemplo, `kadsup.es`).
3. Cloudflare muestra un fragmento de código con `"token": "…"`. Copia **solo el token** en `CLOUDFLARE_WEB_ANALYTICS_TOKEN`.
4. Vuelve a compilar la web. Las visitas aparecen en ese mismo apartado de Cloudflare (el botón **Visitas** del panel lleva allí).

- No usa cookies ni guarda nada en el navegador: no hace falta pedir consentimiento en el banner.
- Para dar acceso al cliente: **Manage Account → Members → Invite** con un rol de solo lectura de analítica, o crea la cuenta de Cloudflare a su nombre.
- Complementar con **Google Search Console** para ver las búsquedas de Google por las que llegan las visitas.

## Pasar la cuenta del panel al cliente

En el panel, **Cuenta** (`/admin/cuenta`) permite cambiar el correo y la contraseña de acceso:

1. Entra con tu correo y abre **Cuenta**.
2. En **Cambiar el correo**, escribe dos veces el correo del cliente y tu contraseña actual. El cambio es inmediato (no se envía correo de confirmación), así que revisa bien el correo antes de guardarlo.
3. En **Cambiar la contraseña**, pon una contraseña nueva (mínimo 12 caracteres) y dásela al cliente por un canal seguro, o deja que la cambie él la primera vez que entre.

El permiso de administrador va unido al usuario, no al correo, así que se conserva tras el cambio. Necesita `SUPABASE_SECRET_KEY` en el servidor.
Si alguna vez nadie puede entrar (por ejemplo, por un correo mal escrito), se corrige desde Supabase → Authentication → Users.
