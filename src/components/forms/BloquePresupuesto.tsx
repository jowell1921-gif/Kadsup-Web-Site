import { FormularioPresupuesto, type OpcionServicio } from '@/components/forms/FormularioPresupuesto';
import { negocio } from '@/config/negocio';
import { categorias, servicios } from '@/content/servicios';
import { envioConfigurado } from '@/lib/presupuesto/correo';

const opciones: OpcionServicio[] = servicios.map((s) => ({
  slug: s.slug,
  nombre: s.nombre,
  grupo: categorias.find((c) => c.id === s.categoria)?.nombre ?? '',
}));

/** Formulario de presupuesto con los datos del servidor (si el envío está configurado). */
export function BloquePresupuesto() {
  return <FormularioPresupuesto activo={envioConfigurado()} servicios={opciones} telefono={negocio.telefono} />;
}
