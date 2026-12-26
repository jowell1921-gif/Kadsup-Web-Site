'use client';

import { abrirPreferenciasCookies } from '@/lib/consentimiento';

/** Abre el panel de preferencias de cookies (para cambiar o retirar el consentimiento). */
export function BotonPreferenciasCookies({ className = '', children = 'Configurar cookies' }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={abrirPreferenciasCookies} className={`cursor-pointer text-left ${className}`}>
      {children}
    </button>
  );
}
