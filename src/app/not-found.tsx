import { Boton } from '@/components/ui/Boton';
import { Contenedor } from '@/components/ui/Seccion';

export default function NoEncontrada() {
  return (
    <section className="py-24">
      <Contenedor className="max-w-[720px]">
        <h1 className="font-serif text-[clamp(38px,4.6vw,60px)] leading-[1.05] text-kadsup">Esta página no existe</h1>
        <p className="mt-4 text-[19px] text-suave">Puede que el enlace esté mal escrito o que la página se haya movido. Desde el catálogo encontrarás todos los servicios.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Boton href="/servicios">Ver todos los servicios</Boton>
          <Boton href="/" variante="secundario">Ir al inicio</Boton>
        </div>
      </Contenedor>
    </section>
  );
}
