'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import type { Herramienta } from '@/types/servicio';
import { Boton } from '@/components/ui/Boton';
import { BotonWhatsApp } from '@/components/ui/BotonWhatsApp';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';
import { categorias, rutaPresupuesto, servicios } from '@/content/servicios';
import { SelectorServicio, type GrupoSelector } from '@/components/ui/SelectorServicio';
import { mensajeServicio } from '@/lib/whatsapp';

/**
 * CTA final: el visitante completa la frase "Necesito…", se iluminan las herramientas
 * del servicio en el tablero y el botón de WhatsApp sale con el mensaje ya escrito.
 * Las herramientas son ilustrativas: no describen el material real de cada trabajo.
 */
// Opciones de la frase agrupadas como el menú de servicios
const gruposSelector: GrupoSelector[] = categorias.map((c) => ({
  nombre: c.nombre,
  opciones: servicios.filter((s) => s.categoria === c.id).map((s) => ({ valor: s.slug, etiqueta: s.frase, detalle: s.nombre })),
}));

export function TableroHerramientas() {
  const [slug, setSlug] = useState<string>(servicios[0].slug);
  const servicio = servicios.find((s) => s.slug === slug) ?? servicios[0];
  const activas = new Set<Herramienta>(servicio.herramientas);

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-24">
      <Contenedor>
        <div data-revelar className="azulejo azulejo-vivo sin-recorte rounded-[22px] p-3.5">
          <div className="grid items-center gap-10 rounded-xl bg-cal px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.05fr_.95fr]">
            <div className="min-w-0 caret-transparent">
              {/* Textos informativos: sin cursor de texto ni selección al hacer clic, para que no parezcan un campo para escribir */}
              <h2 id="contacto-titulo" className="pointer-events-none select-none font-serif text-[clamp(34px,3.8vw,50px)] leading-[1.08] text-kadsup">
                ¿Qué necesitas instalar o reparar?
              </h2>
              <p className="pointer-events-none mt-4 max-w-[27em] select-none text-[19px] text-suave">
                Cuéntanos qué trabajo necesitas y te ofreceremos un presupuesto sin compromiso.
              </p>

              <div className="relative mt-9 border-t-2 border-noche pt-6">
                <p id="frase-servicio-etiqueta" className="pointer-events-none mb-1.5 block select-none text-[15px] text-suave">
                  Elige tu trabajo y te preparamos el mensaje
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-[clamp(24px,2.6vw,34px)] leading-tight font-semibold tracking-[-0.02em]">
                  <span className="pointer-events-none select-none">Necesito</span>
                  <SelectorServicio grupos={gruposSelector} valor={slug} onCambio={setSlug} etiquetadoPor="frase-servicio-etiqueta" />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Boton href={rutaPresupuesto(servicio.slug)}>Solicitar presupuesto</Boton>
                <BotonWhatsApp mensaje={mensajeServicio(servicio.nombre)} variante="secundario">Pedir por WhatsApp</BotonWhatsApp>
                <Boton href={negocio.telefono.enlace} variante="secundario">
                  Llamar al {negocio.telefono.visible}
                </Boton>
              </div>
            </div>

            <figure data-revelar className="tablero-escena min-w-0">
              <svg viewBox="0 0 560 540" className="tablero block h-auto w-full" role="img" aria-labelledby="tablero-titulo">
                <title id="tablero-titulo">Tablero de taller con nivel, taladro, llave, destornillador, cinta métrica y pistola de silicona</title>
                <defs>
                  <pattern id="agujeros" width="28" height="28" patternUnits="userSpaceOnUse">
                    <circle cx="14" cy="14" r="2.6" fill="#C3D0DD" />
                  </pattern>
                </defs>
                <rect width="560" height="540" rx="18" fill="var(--color-niebla)" />
                <rect width="560" height="540" rx="18" fill="url(#agujeros)" />
                <Colgada herramienta="nivel" orden={0} activas={activas} slug={slug}>
                  <rect className="pieza" x="60" y="52" width="440" height="50" rx="8" />
                  <rect className="fija" x="236" y="63" width="88" height="28" rx="14" />
                  {/* La burbuja del nivel "mira" de un lado a otro */}
                  <circle className="ojo ojo-nivel" cx="282" cy="77" r="8" fill="var(--color-noche)" />
                  <path className="trazo" d="M100 62v30M460 62v30M226 70v14M334 70v14" />
                </Colgada>
                <Colgada herramienta="taladro" orden={1} activas={activas} slug={slug}>
                  <rect className="pieza" x="118" y="232" width="62" height="124" rx="12" />
                  <rect className="pieza" x="96" y="352" width="112" height="40" rx="8" />
                  <rect className="pieza" x="70" y="160" width="182" height="76" rx="20" />
                  <rect className="pieza" x="250" y="178" width="34" height="40" rx="6" />
                  <rect className="pieza" x="184" y="244" width="14" height="32" rx="5" />
                  <path className="trazo" d="M284 198h46M96 186h40M96 204h40" />
                </Colgada>
                <Colgada herramienta="llave" orden={2} activas={activas} slug={slug}>
                  <rect className="pieza" x="366" y="224" width="30" height="176" rx="15" />
                  <path className="pieza" d="M363 154 L363 184 L399 184 L399 154 A40 40 0 1 1 363 154 Z" />
                  <circle className="trazo" cx="381" cy="380" r="6" />
                </Colgada>
                <Colgada herramienta="destornillador" orden={3} activas={activas} slug={slug}>
                  <rect className="pieza" x="446" y="150" width="44" height="120" rx="20" />
                  <path className="trazo" d="M459 170v80M468 170v80M477 170v80" />
                  <rect className="pieza" x="456" y="270" width="24" height="14" rx="3" />
                  <rect className="pieza" x="463" y="284" width="10" height="98" rx="2" />
                  <path className="pieza" d="M463 382h10l-2 14h-6z" />
                </Colgada>
                <Colgada herramienta="cinta" orden={4} activas={activas} slug={slug}>
                  <rect className="pieza" x="164" y="476" width="166" height="24" rx="3" />
                  <path className="trazo" d="M184 476v8M204 476v13M224 476v8M244 476v13M264 476v8M284 476v13M304 476v8" />
                  <rect className="pieza" x="326" y="470" width="9" height="36" rx="2" />
                  <rect className="pieza" x="60" y="416" width="108" height="104" rx="26" />
                  <circle className="fija" cx="114" cy="468" r="26" />
                  {/* El centro del rollo de la cinta también "mira" de un lado a otro */}
                  <circle className="ojo ojo-cinta" cx="114" cy="468" r="6" fill="var(--color-noche)" />
                </Colgada>
                <Colgada herramienta="silicona" orden={5} activas={activas} slug={slug}>
                  <path className="trazo" d="M354 426v20M354 436h14" />
                  <rect className="pieza" x="368" y="416" width="132" height="40" rx="8" />
                  <path className="pieza" d="M500 424 L540 436 L500 448 Z" />
                  <path className="pieza" d="M386 456h30l-6 58h-24z" />
                  <path className="pieza" d="M424 456h13l-4 40h-11z" />
                </Colgada>
              </svg>
              <figcaption className="mt-4 text-[15px] text-suave" aria-live="polite">
                Servicio: <strong className="font-semibold text-noche">{servicio.nombre}</strong>
              </figcaption>
            </figure>
          </div>
        </div>
      </Contenedor>
    </section>
  );
}

/**
 * Herramienta colgada del tablero. El grupo exterior anima la entrada (cuelga del gancho);
 * el interior se ilumina si el servicio la usa y, al cambiar de servicio, se balancea:
 * la clave cambia con el servicio para reiniciar la animación.
 */
function Colgada({ herramienta, orden, activas, slug, children }: { herramienta: Herramienta; orden: number; activas: Set<Herramienta>; slug: string; children: ReactNode }) {
  const activa = activas.has(herramienta);
  return (
    <g className="colgada" style={{ '--orden': orden } as CSSProperties}>
      <g key={activa ? slug : 'reposo'} className={`herramienta ${activa ? 'activa' : ''}`}>
        {children}
      </g>
    </g>
  );
}