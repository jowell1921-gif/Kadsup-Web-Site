'use server';

/*
 * Cambios de la cuenta del panel. Siempre piden la contraseña actual: si alguien deja la sesión abierta,
 * otra persona no puede quedarse con la cuenta.
 * El cambio se hace con la clave secreta (API de administración de Supabase), así no depende de que
 * Supabase pueda enviar correos de confirmación. El permiso de administrador va unido al usuario,
 * no al correo, así que se mantiene.
 */
import { revalidatePath } from 'next/cache';
import { exigirAdministrador } from '@/lib/solicitudes/acceso';
import { almacenConfigurado } from '@/lib/supabase/configuracion';
import { clienteServicio, contrasenaCorrecta } from '@/lib/supabase/servidor';
import { esquemaCambioContrasena, esquemaCambioCorreo } from '@/validations/cuenta';

export type EstadoCuenta = { ok: boolean; mensaje: string } | null;

const SIN_CLAVE = 'Falta la clave secreta de Supabase en el servidor (SUPABASE_SECRET_KEY).';
const CONTRASENA_MAL = 'La contraseña actual no es correcta.';

function texto(datos: FormData, campo: string) {
  const valor = datos.get(campo);
  return typeof valor === 'string' ? valor : '';
}

export async function cambiarCorreo(_previo: EstadoCuenta, datos: FormData): Promise<EstadoCuenta> {
  const { usuarioId, correo } = await exigirAdministrador();
  const validado = esquemaCambioCorreo.safeParse({
    correo: texto(datos, 'correo'),
    repetirCorreo: texto(datos, 'repetirCorreo'),
    contrasena: texto(datos, 'contrasena'),
  });
  if (!validado.success) return { ok: false, mensaje: validado.error.issues[0]?.message ?? 'Revisa los datos.' };
  const { correo: nuevo, contrasena } = validado.data;
  if (nuevo === correo.toLowerCase()) return { ok: false, mensaje: 'Ese ya es el correo de la cuenta.' };
  if (!almacenConfigurado()) return { ok: false, mensaje: SIN_CLAVE };
  if (!(await contrasenaCorrecta(correo, contrasena))) return { ok: false, mensaje: CONTRASENA_MAL };

  const { error } = await clienteServicio().auth.admin.updateUserById(usuarioId, { email: nuevo, email_confirm: true });
  if (error) {
    const yaExiste = error.code === 'email_exists' || /already/i.test(error.message);
    return { ok: false, mensaje: yaExiste ? 'Ya hay otra cuenta con ese correo.' : 'No se ha podido cambiar el correo. Inténtalo de nuevo.' };
  }
  revalidatePath('/admin', 'layout');
  return { ok: true, mensaje: `Correo cambiado. A partir de ahora entra con ${nuevo}.` };
}

export async function cambiarContrasena(_previo: EstadoCuenta, datos: FormData): Promise<EstadoCuenta> {
  const { usuarioId, correo } = await exigirAdministrador();
  const validado = esquemaCambioContrasena.safeParse({
    actual: texto(datos, 'actual'),
    nueva: texto(datos, 'nueva'),
    repetir: texto(datos, 'repetir'),
  });
  if (!validado.success) return { ok: false, mensaje: validado.error.issues[0]?.message ?? 'Revisa los datos.' };
  if (!almacenConfigurado()) return { ok: false, mensaje: SIN_CLAVE };
  if (!(await contrasenaCorrecta(correo, validado.data.actual))) return { ok: false, mensaje: CONTRASENA_MAL };

  const { error } = await clienteServicio().auth.admin.updateUserById(usuarioId, { password: validado.data.nueva });
  if (error) {
    const debil = error.code === 'weak_password';
    return { ok: false, mensaje: debil ? 'Esa contraseña es demasiado fácil. Usa una más larga o con más variedad.' : 'No se ha podido cambiar la contraseña. Inténtalo de nuevo.' };
  }
  return { ok: true, mensaje: 'Contraseña cambiada. Úsala la próxima vez que entres.' };
}
