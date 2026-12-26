/** Utilidades comunes de los Route Handlers. */
import type { NextRequest } from 'next/server';

/** Solo se aceptan peticiones del navegador desde la propia web. */
export function origenPermitido(request: NextRequest): boolean {
  const origen = request.headers.get('origin');
  if (!origen) return true;
  try {
    return new URL(origen).host === request.headers.get('host');
  } catch {
    return false;
  }
}

/** IP del visitante para el límite de peticiones. */
export function ipDe(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'desconocida';
}
