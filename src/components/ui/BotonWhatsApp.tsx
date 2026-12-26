import type { ReactNode } from 'react';
import { Boton, BotonDesactivado } from '@/components/ui/Boton';
import { IconoWhatsApp } from '@/components/ui/IconoWhatsApp';
import { enlaceWhatsApp } from '@/lib/whatsapp';

export const MOTIVO_WHATSAPP_PENDIENTE = 'Número pendiente de configurar';

interface BotonWhatsAppProps {
  mensaje?: string;
  variante?: 'principal' | 'secundario' | 'claro' | 'contorno-claro';
  className?: string;
  children: ReactNode;
}

/** Botón de WhatsApp: abre la conversación con el mensaje, o se muestra desactivado si falta el número. */
export function BotonWhatsApp({ mensaje, variante, className, children }: BotonWhatsAppProps) {
  const enlace = enlaceWhatsApp(mensaje);
  if (!enlace) {
    return (
      <BotonDesactivado variante={variante} className={className} icono={<IconoWhatsApp />} motivo={MOTIVO_WHATSAPP_PENDIENTE}>
        {children}
      </BotonDesactivado>
    );
  }
  return (
    <Boton href={enlace} target="_blank" rel="noopener noreferrer" variante={variante} className={className} icono={<IconoWhatsApp />}>
      {children}
    </Boton>
  );
}
