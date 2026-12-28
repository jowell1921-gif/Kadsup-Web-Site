'use client';

/**
 * Formularios de la página "Cuenta" del panel: cambiar el correo de acceso y la contraseña.
 * Los datos se validan de nuevo en el servidor (src/validations/cuenta.ts).
 */
import { useActionState } from 'react';
import { cambiarContrasena, cambiarCorreo, type EstadoCuenta } from '@/app/admin/cuenta/acciones';
import { LONGITUD_MINIMA_CONTRASENA } from '@/validations/cuenta';

const campo = 'mt-1.5 block w-full rounded-[10px] border border-linea bg-white px-4 py-3 text-[16px] focus:border-kadsup';
const etiqueta = 'block text-[15px] font-semibold';
const boton =
  'cursor-pointer justify-self-start rounded-[10px] bg-kadsup px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-noche disabled:cursor-wait disabled:opacity-70';

function Resultado({ estado }: { estado: EstadoCuenta }) {
  if (!estado) return null;
  return (
    <p
      role={estado.ok ? 'status' : 'alert'}
      className={`rounded-lg px-4 py-3 text-[15px] ${estado.ok ? 'bg-[#ECFDF3] text-[#05603A]' : 'bg-[#FEF3F2] text-[#B42318]'}`}
    >
      {estado.mensaje}
    </p>
  );
}

export function FormularioCorreo({ correoActual }: { correoActual: string }) {
  const [estado, accion, enviando] = useActionState(cambiarCorreo, null);
  return (
    <form action={accion} className="grid gap-5">
      <p className="text-[15px] text-suave">
        Ahora entras con <strong className="text-noche">{correoActual}</strong>. Escribe el correo nuevo dos veces para evitar erratas: el cambio se
        aplica al momento, sin correo de confirmación.
      </p>
      <label className={etiqueta}>
        Correo nuevo
        <input name="correo" type="email" autoComplete="email" required maxLength={254} className={campo} />
      </label>
      <label className={etiqueta}>
        Repite el correo nuevo
        <input name="repetirCorreo" type="email" autoComplete="off" required maxLength={254} className={campo} />
      </label>
      <label className={etiqueta}>
        Contraseña actual
        <input name="contrasena" type="password" autoComplete="current-password" required className={campo} />
      </label>
      <Resultado estado={estado} />
      <button type="submit" disabled={enviando} className={boton}>
        {enviando ? 'Cambiando…' : 'Cambiar correo'}
      </button>
    </form>
  );
}

export function FormularioContrasena() {
  const [estado, accion, enviando] = useActionState(cambiarContrasena, null);
  return (
    <form action={accion} className="grid gap-5">
      <label className={etiqueta}>
        Contraseña actual
        <input name="actual" type="password" autoComplete="current-password" required className={campo} />
      </label>
      <label className={etiqueta}>
        Contraseña nueva
        <input name="nueva" type="password" autoComplete="new-password" required minLength={LONGITUD_MINIMA_CONTRASENA} maxLength={72} className={campo} aria-describedby="ayuda-contrasena" />
        <span id="ayuda-contrasena" className="mt-1.5 block text-[14px] font-normal text-suave">
          Al menos {LONGITUD_MINIMA_CONTRASENA} caracteres. Mejor una frase que solo tú conozcas.
        </span>
      </label>
      <label className={etiqueta}>
        Repite la contraseña nueva
        <input name="repetir" type="password" autoComplete="new-password" required minLength={LONGITUD_MINIMA_CONTRASENA} maxLength={72} className={campo} />
      </label>
      <Resultado estado={estado} />
      <button type="submit" disabled={enviando} className={boton}>
        {enviando ? 'Cambiando…' : 'Cambiar contraseña'}
      </button>
    </form>
  );
}
