import { CarruselFotos } from '@/components/ui/CarruselFotos';
import { trabajos } from '@/content/trabajos';
import { fotosCarrusel } from '@/lib/carrusel';
import { Boton } from '@/components/ui/Boton';
import { BotonWhatsApp } from '@/components/ui/BotonWhatsApp';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';
import { Mail, Phone } from 'lucide-react';
import { RedesSociales } from '@/components/ui/RedesSociales';
import { NivelCompromiso } from '@/components/ui/NivelCompromiso';

/** Placa de calle madrileña con el titular + foto en arco. */
export function Hero() {
  const fotos = fotosCarrusel([trabajos.campanas[0], trabajos.televisores[0], trabajos.termos[0]], 'portada');
  return (
    <section aria-labelledby="hero-titulo" className="pt-6 pb-20 md:pt-12 md:pb-24">
      {/* En ordenador la placa se estira hasta la altura del arco de la foto */}
      <Contenedor className="grid items-center gap-10 md:grid-cols-[1.1fr_.9fr] md:items-stretch md:gap-14">
        <div className="flex rounded-[18px] bg-kadsup p-3.5 text-white">
          <div className="entrada flex w-full flex-col justify-center rounded-[10px] border-2 border-white/85 px-6 py-8 outline outline-white/35 -outline-offset-[10px] sm:px-10 sm:py-8">
            <p className="mb-3.5 text-[15px] font-semibold text-niebla">{negocio.zona}</p>
            <h1 id="hero-titulo" className="font-serif text-[clamp(40px,4.3vw,60px)] leading-[1.02] tracking-[-0.015em]">
              Tu hogar en buenas manos.
            </h1>
            <p className="mt-4 max-w-[28em] text-[17px] text-white/85">
              Instalaciones, montajes y reparaciones profesionales. Soluciones para tu hogar en Madrid, con presupuesto sin compromiso.
            </p>
            {/* Lema sobre un nivel de burbuja: llega torcido, se endereza y la burbuja se centra; con el cursor encima lo repite */}
            <div className="mt-6">
              <NivelCompromiso texto="Tu necesidad es nuestro compromiso" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Boton href="/solicitar-presupuesto" variante="claro">Solicitar presupuesto</Boton>
              <BotonWhatsApp variante="contorno-claro">Contactar por WhatsApp</BotonWhatsApp>
            </div>
            <div className="mt-6 border-t border-white/25 pt-4">
              <p className="text-[15px] font-semibold text-niebla">Búscanos en nuestras redes sociales</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ul className="flex gap-2.5" aria-label="Redes sociales">
                  <RedesSociales
                    colorMarca
                    claseEnlace="grid size-11 place-items-center rounded-full text-white ring-2 ring-white/80 transition-transform hover:-translate-y-0.5 hover:ring-white"
                    claseIcono="size-5"
                  />
                </ul>
                <div className="flex flex-col gap-1">
                <a
                  href={negocio.telefono.enlace}
                  aria-label={`Llamar al ${negocio.telefono.visible}`}
                  className="inline-flex items-center gap-2.5 text-[22px] font-semibold tracking-wide hover:underline hover:underline-offset-4"
                >
                  <Phone className="size-5" aria-hidden="true" />
                  {negocio.telefono.visible}
                </a>
                <a
                  // Abre directamente un correo nuevo en Gmail con la dirección ya puesta
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(negocio.legal.correo)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Escribir a ${negocio.legal.correo} con Gmail (se abre en otra pestaña)`}
                  className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-white/90 hover:underline hover:underline-offset-4"
                >
                  <Mail className="size-5" aria-hidden="true" />
                  {negocio.legal.correo}
                </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marco en arco (de la propuesta 1) con todas las fotos de trabajos */}
        <CarruselFotos
          fotos={fotos}
          prioridad
          sizes="(min-width: 768px) 45vw, 100vw"
          className="arco aspect-square rounded-[320px_320px_14px_14px] md:aspect-auto md:min-h-[520px]"
        />
      </Contenedor>
    </section>
  );
}
