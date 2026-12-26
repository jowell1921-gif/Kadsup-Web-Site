/**
 * Límite de peticiones por clave (IP) con ventana deslizante, en memoria.
 * Suficiente para un único servidor. En Vercel cada instancia tiene su propia memoria,
 * así que en producción conviene un almacén compartido (p. ej. Upstash Redis).
 */
interface Regla {
  maximo: number;
  ventanaMs: number;
}

export function crearLimitador(reglas: Regla[]) {
  const registros = new Map<string, number[]>();
  const ventanaMayor = Math.max(...reglas.map((r) => r.ventanaMs));

  return function comprobar(clave: string): boolean {
    const ahora = Date.now();
    const marcas = (registros.get(clave) ?? []).filter((t) => ahora - t < ventanaMayor);
    const permitido = reglas.every((r) => marcas.filter((t) => ahora - t < r.ventanaMs).length < r.maximo);
    if (permitido) marcas.push(ahora);
    registros.set(clave, marcas);

    // Limpieza ocasional para que el mapa no crezca sin límite
    if (registros.size > 5000) {
      for (const [k, v] of registros) if (!v.some((t) => ahora - t < ventanaMayor)) registros.delete(k);
    }
    return permitido;
  };
}
