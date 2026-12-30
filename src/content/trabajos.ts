/**
 * Fotos reales de trabajos de Kadsup, enviadas por el cliente (diciembre de 2026).
 * Están ordenadas por servicio en src/assets/images/trabajos/<carpeta>/.
 * El texto alternativo describe lo que se ve en cada foto.
 *
 * Para añadir una foto: guardarla en su carpeta, importarla aquí y añadirla a su grupo.
 * Aparecerá sola en el carrusel de cabecera de todas las páginas.
 */
import type { Foto } from '@/types/servicio';
import type { SlugServicio } from '@/content/slugs';

// Televisores
import tvHuecoPared from '@/assets/images/trabajos/televisores/tv-hueco-pared.jpeg';
import tvParedBlanca from '@/assets/images/trabajos/televisores/tv-pared-blanca.jpeg';
import tvGranFormato from '@/assets/images/trabajos/televisores/tv-gran-formato.jpeg';
import tvSalonEncendida from '@/assets/images/trabajos/televisores/tv-salon-encendida.jpeg';
import tvParedComedor from '@/assets/images/trabajos/televisores/tv-pared-comedor.jpeg';
import tvSoporteTechoLadrillo from '@/assets/images/trabajos/televisores/tv-soporte-techo-ladrillo.jpeg';
import tvSalonEspejos from '@/assets/images/trabajos/televisores/tv-salon-espejos.jpeg';
import tvParedLateral from '@/assets/images/trabajos/televisores/tv-pared-lateral.jpeg';
import tvHabitacionVentana from '@/assets/images/trabajos/televisores/tv-habitacion-ventana.jpeg';
import tvSalonMadera from '@/assets/images/trabajos/televisores/tv-salon-madera.jpeg';
import tvParedRevestida from '@/assets/images/trabajos/televisores/tv-pared-revestida.jpeg';
import tvSoporteTecho from '@/assets/images/trabajos/televisores/tv-soporte-techo.jpeg';
import tvParedListones from '@/assets/images/trabajos/televisores/tv-pared-listones.jpeg';
import tvRecienInstalada from '@/assets/images/trabajos/televisores/tv-recien-instalada.jpeg';
import tvSalonEncimera from '@/assets/images/trabajos/televisores/tv-salon-encimera.jpeg';
import tvParedGotele from '@/assets/images/trabajos/televisores/tv-pared-gotele.jpeg';
// Termos
import termoParedLadrillo from '@/assets/images/trabajos/termos/termo-pared-ladrillo.jpeg';
import termoJuntoVentana from '@/assets/images/trabajos/termos/termo-junto-ventana.jpeg';
import termoEsquinaAlicatada from '@/assets/images/trabajos/termos/termo-esquina-alicatada.jpeg';
import termoConexionesCocina from '@/assets/images/trabajos/termos/termo-conexiones-cocina.jpeg';
import termoHorizontal from '@/assets/images/trabajos/termos/termo-horizontal.jpeg';
import termoVerticalLatiguillos from '@/assets/images/trabajos/termos/termo-vertical-latiguillos.jpeg';
import termoBano from '@/assets/images/trabajos/termos/termo-bano.jpeg';
import termoNuevoAccesorios from '@/assets/images/trabajos/termos/termo-nuevo-accesorios.jpeg';
import termoLavadero from '@/assets/images/trabajos/termos/termo-lavadero.jpeg';
// Campanas
import campanaAceroMarmol from '@/assets/images/trabajos/campanas/campana-acero-marmol.jpeg';
import campanaLucesEncendidas from '@/assets/images/trabajos/campanas/campana-luces-encendidas.jpeg';
import campanaAceroAzulejoBlanco from '@/assets/images/trabajos/campanas/campana-acero-azulejo-blanco.jpeg';
import campanaInclinadaInduccion from '@/assets/images/trabajos/campanas/campana-inclinada-induccion.jpeg';
import campanaAzulejoDecorado from '@/assets/images/trabajos/campanas/campana-azulejo-decorado.jpeg';
import campanaAceroCristal from '@/assets/images/trabajos/campanas/campana-acero-cristal.jpeg';
import campanaAceroAzulejoNegro from '@/assets/images/trabajos/campanas/campana-acero-azulejo-negro.jpeg';
import campanaNegraPlacaGas from '@/assets/images/trabajos/campanas/campana-negra-placa-gas.jpeg';
import campanaExtraible from '@/assets/images/trabajos/campanas/campana-extraible.jpeg';
import campanaNegraCocinaBlanca from '@/assets/images/trabajos/campanas/campana-negra-cocina-blanca.jpeg';
import campanaNegraEncimera from '@/assets/images/trabajos/campanas/campana-negra-encimera.jpeg';
import campanaCristalBlanco from '@/assets/images/trabajos/campanas/campana-cristal-blanco.jpeg';
import campanaPiramidal from '@/assets/images/trabajos/campanas/campana-piramidal.jpeg';
import campanaNegraMueblesMadera from '@/assets/images/trabajos/campanas/campana-negra-muebles-madera.jpeg';
import campanaBlancaInduccion from '@/assets/images/trabajos/campanas/campana-blanca-induccion.jpeg';
import campanaConicaNegra from '@/assets/images/trabajos/campanas/campana-conica-negra.jpeg';
import campanaBlancaParedPiedra from '@/assets/images/trabajos/campanas/campana-blanca-pared-piedra.jpeg';
// Placas
import placaRecienEncastrada from '@/assets/images/trabajos/placas/placa-recien-encastrada.jpeg';
import vitroceramicaEncendida from '@/assets/images/trabajos/placas/vitroceramica-encendida.jpeg';
import placaInduccionMadera from '@/assets/images/trabajos/placas/placa-induccion-madera.jpeg';
import vitroceramicaHorno from '@/assets/images/trabajos/placas/vitroceramica-horno-encastrados.jpeg';
// Fregaderos y lavabos
import fregaderoNegroGrifo from '@/assets/images/trabajos/fregaderos-lavabos/fregadero-negro-grifo.jpeg';
import lavaboMuebleMadera from '@/assets/images/trabajos/fregaderos-lavabos/lavabo-mueble-madera.jpeg';
import lavaboPiedraGrifoAlto from '@/assets/images/trabajos/fregaderos-lavabos/lavabo-piedra-grifo-alto.jpeg';
import lavaboEncimeraOscura from '@/assets/images/trabajos/fregaderos-lavabos/lavabo-encimera-oscura.jpeg';
// Tendederos
import tendederoFachada from '@/assets/images/trabajos/tendederos/tendedero-fachada.jpeg';
import tendederoBajoVentana from '@/assets/images/trabajos/tendederos/tendedero-bajo-ventana.jpeg';
// Iluminación
import iluminacionLedTecho from '@/assets/images/trabajos/iluminacion/iluminacion-led-techo.jpeg';

export const trabajos = {
  televisores: [
    { src: tvParedListones, alt: 'Televisor instalado en una pared de listones de madera' },
    { src: tvRecienInstalada, alt: 'Televisor recién instalado en la pared, con la pantalla de configuración encendida' },
    { src: tvHuecoPared, alt: 'Televisor encendido dentro de un hueco de la pared, bajo un aire acondicionado' },
    { src: tvSalonEspejos, alt: 'Televisor colgado en la pared de un salón, junto a espejos decorativos' },
    { src: tvSalonEncimera, alt: 'Televisor fijado a la pared sobre una encimera de madera' },
    { src: tvSoporteTecho, alt: 'Televisor colgado de un soporte de techo en una habitación' },
    { src: tvSoporteTechoLadrillo, alt: 'Televisor en soporte de techo junto a una pared de ladrillo visto' },
    { src: tvParedBlanca, alt: 'Televisor fijado a una pared blanca junto a un termostato' },
    { src: tvParedLateral, alt: 'Televisor plano fijado a una pared blanca, visto de lado' },
    { src: tvHabitacionVentana, alt: 'Televisor grande en la pared de una habitación con balcón' },
    { src: tvSalonMadera, alt: 'Televisor colgado sobre un mueble de madera en un salón' },
    { src: tvParedRevestida, alt: 'Televisor encendido en una pared revestida de madera' },
    { src: tvParedGotele, alt: 'Televisor fijado a una pared de gotelé' },
    { src: tvGranFormato, alt: 'Televisor de gran formato instalado en la pared de un local' },
    { src: tvParedComedor, alt: 'Televisor de gran tamaño colgado en la pared de un comedor' },
    { src: tvSalonEncendida, alt: 'Televisor encendido colgado en la pared de un salón' },
  ],
  termos: [
    { src: termoParedLadrillo, alt: 'Termo eléctrico instalado en una pared de ladrillo visto, con sus conexiones' },
    { src: termoLavadero, alt: 'Termo eléctrico plano instalado en un lavadero' },
    { src: termoVerticalLatiguillos, alt: 'Termo eléctrico vertical con sus latiguillos de conexión' },
    { src: termoConexionesCocina, alt: 'Termo eléctrico con sus conexiones de agua en una pared alicatada' },
    { src: termoEsquinaAlicatada, alt: 'Termo eléctrico instalado en la esquina de una pared alicatada' },
    { src: termoBano, alt: 'Termo eléctrico instalado en la pared de un baño' },
    { src: termoJuntoVentana, alt: 'Termo eléctrico vertical instalado junto a una ventana' },
    { src: termoHorizontal, alt: 'Termo eléctrico horizontal instalado bajo un techo de madera' },
    { src: termoNuevoAccesorios, alt: 'Termo eléctrico nuevo con sus accesorios, antes de instalarlo' },
  ],
  campanas: [
    { src: campanaAceroMarmol, alt: 'Campana de acero sobre una pared de mármol blanco' },
    { src: campanaNegraMueblesMadera, alt: 'Campana de cristal negro junto a muebles de cocina de madera' },
    { src: campanaLucesEncendidas, alt: 'Campana extractora con las luces encendidas entre muebles de cocina' },
    { src: campanaBlancaParedPiedra, alt: 'Campana blanca inclinada sobre una pared de piedra' },
    { src: campanaConicaNegra, alt: 'Campana negra en forma de cono en una cocina de azulejo verde' },
    { src: campanaPiramidal, alt: 'Campana piramidal de acero en una cocina' },
    { src: campanaInclinadaInduccion, alt: 'Campana inclinada de cristal negro sobre una placa de inducción' },
    { src: campanaAceroCristal, alt: 'Campana de acero y cristal con su tubo de salida' },
    { src: campanaAceroAzulejoNegro, alt: 'Campana de acero sobre un frente de azulejo negro' },
    { src: campanaAceroAzulejoBlanco, alt: 'Campana de acero en una pared de azulejo blanco' },
    { src: campanaAzulejoDecorado, alt: 'Campana de acero sobre un frente de azulejo decorado' },
    { src: campanaBlancaInduccion, alt: 'Campana de cristal blanco sobre una placa de inducción' },
    { src: campanaCristalBlanco, alt: 'Campana de cristal blanco entre muebles de cocina' },
    { src: campanaNegraCocinaBlanca, alt: 'Campana de cristal negro inclinada en una cocina blanca' },
    { src: campanaNegraEncimera, alt: 'Campana negra inclinada sobre una placa de gas' },
    { src: campanaNegraPlacaGas, alt: 'Campana negra inclinada sobre una placa de gas, en una cocina alicatada' },
    { src: campanaExtraible, alt: 'Campana extraíble integrada bajo los muebles altos de la cocina' },
  ],
  placas: [
    { src: vitroceramicaEncendida, alt: 'Placa vitrocerámica encendida, encastrada en una encimera de madera' },
    { src: placaInduccionMadera, alt: 'Placa de inducción encastrada en una encimera de madera' },
    { src: placaRecienEncastrada, alt: 'Placa recién encastrada en la encimera, todavía con sus etiquetas' },
    { src: vitroceramicaHorno, alt: 'Vitrocerámica y horno encastrados en una cocina con encimera de granito' },
  ],
  fregaderosLavabos: [
    { src: lavaboPiedraGrifoAlto, alt: 'Lavabo de piedra con grifo alto sobre un mueble de baño' },
    { src: fregaderoNegroGrifo, alt: 'Fregadero negro con grifo negro en una encimera de madera' },
    { src: lavaboEncimeraOscura, alt: 'Lavabo encastrado en una encimera oscura bajo un espejo' },
    { src: lavaboMuebleMadera, alt: 'Lavabo de sobre encimera en un mueble de madera, junto a un espejo iluminado' },
  ],
  tendederos: [
    { src: tendederoFachada, alt: 'Tendedero exterior de cuerdas instalado en la fachada de un edificio' },
    { src: tendederoBajoVentana, alt: 'Tendedero de cuerdas instalado bajo una ventana' },
  ],
  iluminacion: [{ src: iluminacionLedTecho, alt: 'Habitación con tiras de luz LED instaladas en el techo' }],
} satisfies Record<string, Foto[]>;

/** Todas las fotos, sin repetir: las recorre el carrusel de cabecera. */
export const todasLasFotos: Foto[] = Object.values(trabajos).flat();

/** Fotos propias de cada servicio (los que aún no tienen usan fotos de trabajos relacionados en su ficha). */
export const fotosPorServicio: Partial<Record<SlugServicio, Foto[]>> = {
  'instalacion-televisores': trabajos.televisores,
  'instalacion-termos-electricos': trabajos.termos,
  'instalacion-campanas-extractoras': trabajos.campanas,
  'instalacion-vitroceramicas-hornos': trabajos.placas,
  'montaje-fregaderos-lavabos-grifos': trabajos.fregaderosLavabos,
  'instalacion-tendederos': trabajos.tendederos,
  'instalacion-lamparas-ventiladores': trabajos.iluminacion,
};
