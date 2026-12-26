import Image from 'next/image';
import logoKadsup from '@/assets/images/logo-kadsup.png';

/**
 * Logo de Kadsup: la ilustración original del cliente (recortada de
 * src/assets/images/logo-kadsup-original.jpg, que se conserva sin tocar).
 * Sobre fondo claro se funde con multiply para que el blanco del dibujo no forme un recuadro;
 * sobre fondo oscuro va en una placa blanca.
 * Animación de "respiro" (clase logo-respira, en globals.css), petición del cliente.
 */
export function Logo({ claro = false, className = 'h-[88px] md:h-[120px]' }: { claro?: boolean; className?: string }) {
  const imagen = (
    <Image
      src={logoKadsup}
      alt="Kadsup"
      loading={claro ? 'lazy' : 'eager'}
      sizes="(min-width: 768px) 122px, 90px"
      className={`logo-respira ${className} w-auto ${claro ? '' : 'mix-blend-multiply'}`}
    />
  );
  return claro ? <span className="inline-block rounded-[14px] bg-white p-1.5">{imagen}</span> : imagen;
}
