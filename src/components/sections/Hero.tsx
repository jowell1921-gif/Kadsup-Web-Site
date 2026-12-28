import { CarruselFotos } from '@/components/ui/CarruselFotos';
import { trabajos } from '@/content/trabajos';
import { fotosCarrusel } from '@/lib/carrusel';
import { Boton } from '@/components/ui/Boton';
import { BotonWhatsApp } from '@/components/ui/BotonWhatsApp';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';

/** Placa de calle madrileña con el titular + foto en arco. */
export function Hero() {
  const fotos = fotosCarrusel([trabajos.campanas[0], trabajos.televisores[0], trabajos.termos[0]], 'portada');
  return (
    <section aria-labelledby="hero-titulo" className="pt-6 pb-20 md:pt-12 md:pb-24">
      <Contenedor className="grid items-center gap-10 md:grid-cols-[1.1fr_.9fr] md:gap-14">
        <div className="rounded-[18px] bg-kadsup p-3.5 text-white">
          <div className="entrada rounded-[10px] border-2 border-white/85 px-6 py-10 outline outline-white/35 -outline-offset-[10px] sm:px-12 sm:pt-13 sm:pb-12">
            <p className="mb-5 text-[15px] font-semibold text-niebla">{negocio.zona}</p>
            <h1 id="hero-titulo" className="font-serif text-[clamp(44px,5.6vw,80px)] leading-[1.02] tracking-[-0.015em]">
              Tu hogar en buenas manos.
            </h1>
            <p className="mt-6 mb-9 max-w-[26em] text-[19px] text-white/85">
              Instalaciones, montajes y reparaciones profesionales. Soluciones para tu hogar en Madrid, con presupuesto sin compromiso.
            </p>
            <div className="flex flex-wrap gap-3">
              <Boton href="/solicitar-presupuesto" variante="claro">Solicitar presupuesto</Boton>
              <BotonWhatsApp variante="contorno-claro">Contactar por WhatsApp</BotonWhatsApp>
            </div>
          </div>
        </div>

        {/* Marco en arco (de la propuesta 1) con todas las fotos de trabajos */}
        <CarruselFotos
          fotos={fotos}
          prioridad
          sizes="(min-width: 768px) 45vw, 100vw"
          className="arco aspect-square rounded-[320px_320px_14px_14px] md:aspect-[4/5]"
        />
      </Contenedor>
    </section>
  );
}
