import { Star } from 'lucide-react';
import { Boton } from '@/components/ui/Boton';
import { Contenedor } from '@/components/ui/Seccion';
import { negocio } from '@/config/negocio';
import { ordenarPorFecha, resenas as todas, type Resena } from '@/content/resenas';
import { servicios } from '@/content/servicios';

const formatoFecha = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const formatoMedia = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

interface ResenasProps {
  /** Reseñas que se muestran. Por defecto, todas. */
  lista?: Resena[];
  titulo?: string;
  /** Máximo de tarjetas. */
  maximo?: number;
}

/**
 * Reseñas reales de clientes (contenido en src/content/resenas.ts).
 * Si no hay ninguna, la sección no se muestra: nunca se rellena con ejemplos.
 * Lleva a los visitantes al Perfil de Empresa en Google, que es donde las reseñas cuentan para el posicionamiento.
 */
export function Resenas({ lista = todas, titulo = 'Lo que dicen nuestros clientes', maximo = 6 }: ResenasProps) {
  const visibles = ordenarPorFecha(lista).slice(0, maximo);
  if (visibles.length === 0) return null;
  const { perfil, escribirResena, valoracion } = negocio.google;

  return (
    <section aria-labelledby="resenas-titulo" className="py-24">
      <Contenedor>
        <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <h2 data-revelar id="resenas-titulo" className="max-w-[16em] font-serif text-[clamp(34px,3.8vw,50px)] leading-[1.08] text-kadsup">
            {titulo}
          </h2>
          {valoracion && (
            <div data-revelar className="flex items-center gap-4 rounded-xl bg-niebla px-5 py-3.5">
              <span className="font-serif text-[34px] leading-none text-noche">{formatoMedia.format(valoracion.media)}</span>
              <span>
                <Estrellas puntuacion={Math.round(valoracion.media)} />
                <span className="mt-1 block text-sm text-suave">
                  {valoracion.total} {valoracion.total === 1 ? 'reseña' : 'reseñas'} en Google
                </span>
              </span>
            </div>
          )}
        </div>

        {/* En móvil, carrusel que se desliza con el dedo; en escritorio, cuadrícula */}
        <ul
          data-revelar-grupo
          className="carrusel -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 pt-1 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
        >
          {visibles.map((r) => (
            <li key={`${r.autor}-${r.fecha}`} className="w-[85%] flex-none snap-start sm:w-auto">
              <TarjetaResena resena={r} />
            </li>
          ))}
        </ul>

        {(perfil || escribirResena) && (
          <div className="mt-10 flex flex-wrap gap-3">
            {escribirResena && (
              <Boton href={escribirResena} target="_blank" rel="noopener noreferrer">
                Déjanos tu reseña en Google
              </Boton>
            )}
            {perfil && (
              <Boton href={perfil} target="_blank" rel="noopener noreferrer" variante="secundario">
                Ver todas en Google
              </Boton>
            )}
          </div>
        )}
      </Contenedor>
    </section>
  );
}

function TarjetaResena({ resena }: { resena: Resena }) {
  const servicio = servicios.find((s) => s.slug === resena.servicio);
  return (
    <figure className="azulejo flex h-full rounded-[18px] p-2.5">
      <div className="flex w-full flex-col rounded-xl bg-white p-6">
        <Estrellas puntuacion={resena.puntuacion} />
        <blockquote className="mt-4 flex-1 text-[16.5px] leading-relaxed text-noche">
          <p>“{resena.texto}”</p>
        </blockquote>
        <figcaption className="mt-5 border-t border-linea pt-4 text-[15px]">
          <span className="block font-semibold">{resena.autor}</span>
          <span className="block text-sm text-suave">
            {servicio ? `${servicio.nombre} · ` : ''}
            <time dateTime={resena.fecha}>{formatoFecha.format(new Date(resena.fecha))}</time>
            {' · '}
            {resena.enlace ? (
              <a href={resena.enlace} target="_blank" rel="noopener noreferrer" className="underline hover:text-kadsup">
                Ver en {resena.fuente}
              </a>
            ) : (
              `Reseña en ${resena.fuente}`
            )}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

function Estrellas({ puntuacion }: { puntuacion: number }) {
  return (
    <span role="img" aria-label={`${puntuacion} de 5 estrellas`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`size-[18px] ${n <= puntuacion ? 'fill-kadsup text-kadsup' : 'fill-none text-linea'}`} strokeWidth={1.6} />
      ))}
    </span>
  );
}
