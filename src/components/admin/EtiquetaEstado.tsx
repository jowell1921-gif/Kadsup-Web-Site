import { estilosEstado, etiquetasEstado, type EstadoSolicitud } from '@/lib/solicitudes/tipos';

export function EtiquetaEstado({ estado }: { estado: EstadoSolicitud }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${estilosEstado[estado]}`}>{etiquetasEstado[estado]}</span>;
}
