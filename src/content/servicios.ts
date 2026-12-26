/**
 * Catálogo de servicios. Es la única fuente de datos: de aquí salen la portada,
 * el catálogo, el menú, las páginas de cada servicio, el tablero, el asistente y (más adelante) el sitemap.
 * Contenido basado exclusivamente en la información del cliente (CLAUDE.md, sección 3):
 * sin precios, plazos ni condiciones que no haya confirmado.
 *
 * El orden del array es el del menú y el catálogo: principales, cocina y baño, montaje y decoración.
 */
import type { CategoriaServicio, Servicio } from '@/types/servicio';
import imgTelevisores from '@/assets/images/servicio-televisores.jpeg';
import imgTermos from '@/assets/images/servicio-termos.jpeg';
import imgCampanas from '@/assets/images/servicio-campanas.jpeg';
import imgManitas from '@/assets/images/servicio-manitas.jpeg';
import imgTendederos from '@/assets/images/servicio-tendederos.jpeg';
import imgSellado from '@/assets/images/servicio-sellado.jpeg';
import imgVitroceramicas from '@/assets/images/servicio-vitroceramicas.jpeg';
import imgLavabos from '@/assets/images/servicio-lavabos.jpeg';
import imgLamparas from '@/assets/images/servicio-lamparas.jpeg';
import imgMuebles from '@/assets/images/servicio-muebles.jpeg';
import fTvSalon from '@/assets/images/fotos/tv-pared-salon.jpeg';
import fTvGiratorio from '@/assets/images/fotos/tv-soporte-giratorio.jpeg';
import fTvGrande from '@/assets/images/fotos/tv-gran-formato.jpeg';
import fTermoBano from '@/assets/images/fotos/termo-bano.jpeg';
import fCampanaLuz from '@/assets/images/fotos/campana-luz.jpeg';
import fCampanaMuebles from '@/assets/images/fotos/campana-muebles.jpeg';
import fCampanaIsla from '@/assets/images/fotos/campana-isla.jpeg';
import fCocinaTomas from '@/assets/images/fotos/cocina-tomas.jpeg';
import fManitasMontaje from '@/assets/images/fotos/manitas-montaje.jpeg';
import fBanoEspejo from '@/assets/images/fotos/bano-espejo.jpeg';
import fLavaboMadera from '@/assets/images/fotos/lavabo-madera.jpeg';
import fCocina from '@/assets/images/fotos/cocina-completa.jpeg';
import fPlacaInduccion from '@/assets/images/fotos/placa-induccion.jpeg';
import fLamparaAro from '@/assets/images/fotos/lampara-aro.jpeg';
import fLamparaPanel from '@/assets/images/fotos/lampara-panel.jpeg';
import fSalonPanelado from '@/assets/images/fotos/salon-panelado.jpeg';
import fSalonCuadro from '@/assets/images/fotos/salon-cuadro.jpeg';

/** Pasos comunes al principio y al final de cualquier trabajo (sección "Cómo funciona"). */
const pasoContar = { titulo: 'Nos cuentas el trabajo', texto: 'Por teléfono, WhatsApp o el formulario. Si puedes, envía fotos del sitio y del equipo.' };
const pasoPresupuesto = { titulo: 'Presupuesto sin compromiso', texto: 'Valoramos lo que necesitas y te decimos qué incluye y qué no antes de empezar.' };

export const categorias: { id: CategoriaServicio; nombre: string }[] = [
  { id: 'principales', nombre: 'Servicios principales' },
  { id: 'cocina-bano', nombre: 'Cocina y baño' },
  { id: 'montaje-decoracion', nombre: 'Montaje y decoración' },
];

export const servicios: Servicio[] = [
  // ——— Servicios principales ———
  {
    slug: 'instalacion-televisores',
    nombre: 'Instalación de televisores',
    nombreCorto: 'Televisores en pared',
    frase: 'instalar un televisor',
    resumen: 'En pared de ladrillo o pladur apta, con soporte compatible, nivelado y prueba de estabilidad.',
    principal: true,
    categoria: 'principales',
    diseno: 'arco',
    rotulo: 'Pared y soporte',
    imagen: { src: imgTelevisores, alt: 'Televisor grande fijado a la pared de un salón' },
    galeria: [
      { src: fTvSalon, alt: 'Televisor colgado en pared con la pantalla encendida' },
      { src: fTvGiratorio, alt: 'Televisor en soporte de pared inclinado sobre una pared lisa' },
      { src: fTvGrande, alt: 'Televisor de gran formato fijado a la pared de una sala amplia' },
    ],
    introduccion: [
      'Colgar el televisor libera el mueble, despeja el salón y deja la pantalla a la altura correcta. Pero no todas las paredes ni todos los soportes valen para cualquier televisor: por eso empezamos comprobando la pared y el soporte antes de taladrar.',
      'Trabajamos en paredes de ladrillo y de pladur, siempre que la superficie y su estructura sean aptas para soportar el peso. Si aún no tienes soporte, te asesoramos para elegir uno compatible con el tamaño y el peso de tu televisor, y también podemos proporcionártelo.',
    ],
    situaciones: [
      'Acabas de comprar un televisor y quieres colgarlo en lugar de usar mueble.',
      'Tienes el soporte pero no las herramientas o no sabes si tu pared lo aguanta.',
      'Tu pared es de pladur y quieres saber si es apta antes de instalar.',
      'Quieres cambiar un televisor ya colgado por uno más grande.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Revisamos pared y soporte', texto: 'Evaluamos la superficie y comprobamos que el soporte es compatible con el tamaño y el peso del televisor.' },
      { titulo: 'Fijación y montaje', texto: 'Fijamos el soporte, colocamos el televisor y lo dejamos nivelado.' },
      { titulo: 'Prueba de estabilidad', texto: 'Comprobamos que el conjunto queda firme antes de dar el trabajo por terminado.' },
    ],
    herramientas: ['nivel', 'taladro'],
    incluye: [
      'Evaluación de la superficie de instalación',
      'Comprobación de compatibilidad del soporte con el tamaño y peso del televisor',
      'Asesoramiento sobre el soporte adecuado',
      'Fijación y montaje del soporte',
      'Colocación y nivelación del televisor',
      'Comprobación de estabilidad',
    ],
    noIncluye: [],
    condiciones: [
      'Puedes aportar tu propio soporte o adquirir uno que te ofrecemos.',
      'La instalación queda condicionada a que la pared, el soporte y los elementos de fijación sean adecuados.',
    ],
    preguntas: [
      { pregunta: '¿Podéis colgar el televisor en una pared de pladur?', respuesta: 'Sí, siempre que la pared y su estructura sean aptas para soportar el peso. Lo comprobamos antes de instalar.' },
      { pregunta: '¿Tengo que comprar yo el soporte?', respuesta: 'No es obligatorio. Puedes aportar el tuyo o adquirir uno que te ofrecemos, y te asesoramos para que sea compatible con tu televisor.' },
      { pregunta: '¿Qué necesitáis saber para el presupuesto?', respuesta: 'El tamaño y el modelo del televisor, el tipo de pared si lo conoces y, si lo tienes, el soporte. Una foto de la pared ayuda mucho.' },
    ],
  },
  {
    slug: 'instalacion-termos-electricos',
    nombre: 'Instalación de termos eléctricos',
    nombreCorto: 'Termos eléctricos',
    frase: 'un termo eléctrico',
    resumen: 'Instalación de un termo nuevo o sustitución del que tienes, con las conexiones valoradas antes.',
    principal: true,
    categoria: 'principales',
    diseno: 'lamina',
    rotulo: 'Nuevo o sustitución',
    imagen: { src: imgTermos, alt: 'Termo eléctrico instalado en una pared alicatada' },
    galeria: [
      { src: fTermoBano, alt: 'Termo eléctrico blanco colgado en la pared de un baño' },
      { src: imgTermos, alt: 'Conexiones de agua en la parte inferior de un termo eléctrico', encuadre: '50% 92%' },
    ],
    introduccion: [
      'El termo es de esos equipos en los que solo pensamos cuando falla. Si necesitas instalar uno nuevo o sustituir el que tienes, nos encargamos de la instalación para que vuelvas a tener agua caliente.',
      'Cada vivienda es distinta: la ubicación, las conexiones existentes y el estado de la instalación cambian de una casa a otra. Por eso valoramos todo antes y te decimos con claridad si hace falta algún trabajo adicional. No damos por incluidas modificaciones de fontanería, electricidad o albañilería que no estén confirmadas.',
    ],
    situaciones: [
      'Tu termo ha dejado de calentar o pierde agua y quieres cambiarlo.',
      'Has comprado un termo nuevo y necesitas que alguien lo instale.',
      'Quieres sustituir un termo antiguo por otro más adecuado para tu casa.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Valoración previa', texto: 'Revisamos las condiciones de instalación y las conexiones, y te indicamos si se necesita algún trabajo adicional.' },
      { titulo: 'Instalación o sustitución', texto: 'Instalamos el termo nuevo o sustituimos el existente según lo acordado en el presupuesto.' },
      { titulo: 'Comprobación final', texto: 'Revisamos la instalación antes de terminar.' },
    ],
    herramientas: ['llave'],
    incluye: ['Instalación de un termo eléctrico nuevo', 'Sustitución de un termo existente'],
    noIncluye: ['Modificaciones de fontanería, electricidad o albañilería no confirmadas en el presupuesto'],
    condiciones: [
      'Las condiciones de instalación, las conexiones y los posibles trabajos adicionales se valoran previamente.',
    ],
    preguntas: [
      { pregunta: '¿Retiráis el termo antiguo?', respuesta: 'La sustitución de un termo existente forma parte del servicio. Coméntanos tu caso y te lo detallamos en el presupuesto.' },
      { pregunta: '¿Y si hay que cambiar tuberías o el enchufe?', respuesta: 'Lo valoramos antes. Los trabajos de fontanería, electricidad o albañilería solo se incluyen si se confirman en el presupuesto.' },
      { pregunta: '¿Qué fotos os envío?', respuesta: 'Una del termo actual o del sitio donde irá, y otra de las conexiones de agua y del enchufe.' },
    ],
  },
  {
    slug: 'instalacion-campanas-extractoras',
    nombre: 'Instalación de campanas extractoras',
    nombreCorto: 'Campanas extractoras',
    frase: 'montar una campana',
    resumen: 'Montaje, fijación e integración de la campana en el espacio de tu cocina.',
    principal: true,
    categoria: 'principales',
    diseno: 'azulejo',
    rotulo: 'Cocina',
    imagen: { src: imgCampanas, alt: 'Campana extractora de acero en una cocina con azulejo blanco' },
    galeria: [
      { src: fCampanaLuz, alt: 'Campana de acero con la iluminación encendida sobre la placa' },
      { src: fCampanaMuebles, alt: 'Campana extractora integrada entre muebles de cocina' },
      { src: fCampanaIsla, alt: 'Campana de cristal y acero colgada en una cocina' },
    ],
    introduccion: [
      'Una campana bien montada se nota cada día: queda recta, firme y encajada en tu cocina. Nos ocupamos del montaje del equipo, de su fijación en la ubicación correspondiente y de integrarla en el espacio disponible.',
      'Trabajamos con lo que ya existe en tu cocina. No hacemos modificaciones de conductos, obras ni instalaciones eléctricas nuevas, así que si tu caso lo necesita te lo diremos antes de empezar.',
    ],
    situaciones: [
      'Has comprado una campana nueva y quieres que quede bien instalada.',
      'Vas a sustituir una campana vieja por otra del mismo hueco.',
      'Estás renovando la cocina y te falta montar la campana.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Ubicación y medidas', texto: 'Comprobamos el espacio disponible y la ubicación donde irá la campana.' },
      { titulo: 'Montaje y fijación', texto: 'Montamos el equipo, lo fijamos y lo integramos en el espacio.' },
      { titulo: 'Comprobación', texto: 'Revisamos la instalación antes de terminar.' },
    ],
    herramientas: ['taladro', 'nivel'],
    incluye: [
      'Montaje del equipo',
      'Fijación en la ubicación correspondiente',
      'Integración en el espacio disponible',
      'Comprobación de la instalación',
    ],
    noIncluye: ['Modificaciones de conductos', 'Obras', 'Instalaciones eléctricas nuevas'],
    condiciones: ['Lo que incluye depende de las condiciones de cada trabajo.'],
    preguntas: [
      { pregunta: '¿Podéis cambiar la salida de humos?', respuesta: 'No. El servicio no incluye modificaciones de conductos ni obras.' },
      { pregunta: '¿Instaláis campanas de isla o de pared?', respuesta: 'Cuéntanos el modelo y la ubicación y te confirmamos si podemos hacerlo con las condiciones de tu cocina.' },
      { pregunta: '¿Qué necesitáis para el presupuesto?', respuesta: 'El modelo de la campana y una foto del sitio donde irá, con la salida de humos y el enchufe a la vista.' },
    ],
  },
  {
    slug: 'manitas-hogar',
    nombre: 'Manitas del hogar',
    nombreCorto: 'Manitas del hogar',
    frase: 'un manitas en casa',
    resumen: 'Grifos, cuadros, cortinas, muebles y pequeñas reparaciones. Cuéntanos el trabajo.',
    principal: true,
    categoria: 'principales',
    diseno: 'arco',
    rotulo: 'Pequeños trabajos',
    imagen: { src: imgManitas, alt: 'Profesional trabajando en un baño con su cinturón de herramientas' },
    galeria: [
      { src: fManitasMontaje, alt: 'Profesional montando un mueble blanco con un taladro atornillador' },
      { src: fTvGiratorio, alt: 'Soporte de televisión fijado a la pared' },
      { src: fLavaboMadera, alt: 'Lavabo con grifo negro sobre un mueble de madera' },
    ],
    introduccion: [
      'Esa lista de pequeños arreglos que se va quedando para otro día: el grifo que gotea, el cuadro que sigue en el suelo, la cortina sin colgar o el mueble a medio montar. Un manitas con las herramientas adecuadas lo resuelve en una visita.',
      'Si tu trabajo no aparece en la lista, cuéntanoslo igualmente. Valoramos otros trabajos de bricolaje antes de darte el presupuesto.',
    ],
    situaciones: [
      'Tienes varios arreglos pequeños y quieres resolverlos de una vez.',
      'Te acabas de mudar y hay que colgar, montar y ajustar cosas.',
      'No tienes tiempo, herramientas o experiencia para hacerlo tú.',
    ],
    proceso: [
      pasoContar,
      pasoPresupuesto,
      { titulo: 'Visita con herramientas', texto: 'Acudimos a tu domicilio con las herramientas necesarias para los trabajos acordados.' },
      { titulo: 'Trabajo limpio', texto: 'Terminamos y dejamos la zona recogida.' },
    ],
    herramientas: ['nivel', 'taladro', 'llave', 'destornillador', 'cinta', 'silicona'],
    incluye: [
      'Reparación y cambio de grifos',
      'Instalación de cuadros y espejos',
      'Colocación de cortinas y estores',
      'Instalación de ventiladores',
      'Montaje de muebles',
      'Instalación de canaletas para cableado',
      'Pequeños trabajos de pintura',
      'Instalación de soportes de televisión',
      'Reparaciones domésticas',
      'Instalación de elementos decorativos',
      'Otros trabajos de bricolaje que puedan valorarse previamente',
    ],
    noIncluye: [],
    condiciones: ['Explícanos el trabajo y te preparamos un presupuesto.'],
    preguntas: [
      { pregunta: '¿Puedo juntar varios trabajos en la misma visita?', respuesta: 'Sí. Explícanos todo lo que necesitas y lo valoramos en un mismo presupuesto.' },
      { pregunta: '¿Y si mi trabajo no está en la lista?', respuesta: 'Cuéntanoslo. Valoramos otros trabajos de bricolaje antes de confirmarte si podemos hacerlo.' },
      { pregunta: '¿Tengo que tener yo los materiales?', respuesta: 'Puedes aportarlos tú o podemos proporcionarte determinados materiales y accesorios.' },
    ],
  },

  // ——— Cocina y baño ———
  {
    slug: 'instalacion-vitroceramicas-hornos',
    nombre: 'Vitrocerámicas, placas de inducción y hornos',
    nombreCorto: 'Vitrocerámicas y hornos',
    frase: 'instalar placa u horno',
    resumen: 'Encastre, fijación y conexión a una instalación existente.',
    principal: false,
    categoria: 'cocina-bano',
    diseno: 'lamina',
    imagen: { src: imgVitroceramicas, alt: 'Placa vitrocerámica encastrada en una encimera' },
    galeria: [
      { src: fPlacaInduccion, alt: 'Placa de inducción en una encimera con una cacerola' },
      { src: fCocina, alt: 'Cocina con placa encastrada en la encimera' },
    ],
    introduccion: [
      'Cambiar la vitrocerámica, pasar a una placa de inducción o sustituir el horno es una forma rápida de renovar la cocina. Retiramos el equipo anterior, colocamos el nuevo en su hueco y lo dejamos fijado e integrado.',
      'La conexión se hace a una instalación eléctrica existente y adecuada, conforme a la normativa y por personal con la habilitación que corresponda. No incluimos modificaciones de la instalación eléctrica ni trabajos de obra no confirmados.',
    ],
    situaciones: [
      'Vas a pasar de vitrocerámica a inducción.',
      'Tu horno o tu placa se han estropeado y ya tienes el recambio.',
      'Has comprado un equipo que encaja en el hueco que ya tienes.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Retirada del equipo anterior', texto: 'Desmontamos la placa o el horno que vas a sustituir.' },
      { titulo: 'Encastre y conexión', texto: 'Colocamos y fijamos el nuevo equipo y lo conectamos a la instalación existente.' },
      { titulo: 'Prueba de funcionamiento', texto: 'Comprobamos que funciona antes de terminar.' },
    ],
    herramientas: ['destornillador'],
    incluye: [
      'Retirada del equipo anterior',
      'Colocación y encastre',
      'Fijación e integración en el espacio disponible',
      'Conexión a una instalación eléctrica existente y adecuada',
      'Comprobación del funcionamiento',
    ],
    noIncluye: ['Modificaciones de la instalación eléctrica', 'Trabajos de obra'],
    condiciones: ['Cuando las condiciones de la instalación lo permitan y conforme a la normativa.'],
    preguntas: [
      { pregunta: '¿Y si la placa nueva no cabe en el hueco?', respuesta: 'Envíanos las medidas del hueco y del equipo antes. No incluimos trabajos de obra que no estén confirmados.' },
      { pregunta: '¿Puedo pasar de vitrocerámica a inducción?', respuesta: 'Sí, si la instalación eléctrica existente es adecuada para el nuevo equipo. Lo valoramos antes.' },
    ],
  },
  {
    slug: 'montaje-fregaderos-lavabos-grifos',
    nombre: 'Fregaderos, lavabos y grifos',
    nombreCorto: 'Fregaderos, lavabos y grifos',
    frase: 'cambiar grifo o lavabo',
    resumen: 'Renueva tu cocina o tu baño sin hacer una reforma.',
    principal: false,
    categoria: 'cocina-bano',
    diseno: 'arco',
    imagen: { src: imgLavabos, alt: 'Lavabo de sobre encimera con grifo alto y espejo iluminado' },
    galeria: [
      { src: fLavaboMadera, alt: 'Lavabo blanco con grifo negro sobre mueble de madera' },
      { src: fBanoEspejo, alt: 'Lavabo de sobre encimera bajo un espejo con luz' },
      { src: fCocina, alt: 'Fregadero de acero en una cocina con encimera roja', encuadre: '45% 70%' },
    ],
    introduccion: [
      'No hace falta una reforma para que la cocina o el baño cambien de aspecto. Sustituir el grifo, el fregadero o el lavabo mejora la estética y la funcionalidad del espacio con un trabajo pequeño.',
      'Instalamos y sustituimos grifos de cocina y de baño, fregaderos y lavabos. No ofrecemos reformas integrales ni modificaciones de instalaciones que no estén confirmadas.',
    ],
    situaciones: [
      'Tu grifo gotea o se ha quedado viejo.',
      'Quieres cambiar el lavabo por uno de sobre encimera.',
      'Vas a renovar el fregadero sin cambiar la encimera de sitio.',
    ],
    proceso: [
      pasoContar,
      pasoPresupuesto,
      { titulo: 'Sustitución', texto: 'Retiramos la pieza antigua e instalamos la nueva.' },
      { titulo: 'Comprobación', texto: 'Revisamos que todo funciona antes de terminar.' },
    ],
    herramientas: ['llave', 'silicona'],
    incluye: ['Grifos de cocina', 'Grifos de baño', 'Fregaderos', 'Lavabos'],
    noIncluye: ['Reformas integrales', 'Modificaciones de instalaciones'],
    condiciones: ['Pequeños cambios que mejoran la estética y la funcionalidad del espacio.'],
    preguntas: [
      { pregunta: '¿Puedo comprar yo el grifo?', respuesta: 'Sí. Puedes aportar tu propio material o podemos proporcionarte determinados modelos.' },
      { pregunta: '¿Movéis las tomas de agua?', respuesta: 'No. Las modificaciones de instalaciones no están incluidas si no se confirman.' },
    ],
  },
  {
    slug: 'instalacion-lavadoras-lavavajillas',
    nombre: 'Instalación de lavadoras y lavavajillas',
    nombreCorto: 'Lavadoras y lavavajillas',
    frase: 'conectar la lavadora',
    resumen: 'Conexión a tomas existentes, nivelado y prueba de fugas.',
    principal: false,
    categoria: 'cocina-bano',
    diseno: 'lamina',
    // No hay fotos de lavadoras: se usan fotos de cocina descritas tal cual, sin presentarlas como el servicio
    imagen: { src: fCocinaTomas, alt: 'Cocina con tuberías de agua a la vista bajo la encimera' },
    galeria: [
      { src: fCocina, alt: 'Cocina con muebles blancos y encimera roja' },
      { src: fCocinaTomas, alt: 'Detalle de una tubería y una toma junto a la pared de la cocina', encuadre: '50% 85%' },
    ],
    introduccion: [
      'Una lavadora o un lavavajillas mal conectados pueden perder agua o moverse al centrifugar. Conectamos la entrada de agua y el desagüe, nivelamos el equipo, lo probamos y comprobamos que no hay fugas.',
      'La condición fundamental es que las tomas de agua, el desagüe y las conexiones necesarias ya existan y sean adecuadas. No hacemos obras ni creamos o desplazamos tomas.',
    ],
    situaciones: [
      'Te han traído la lavadora o el lavavajillas y nadie lo ha conectado.',
      'Cambias un electrodoméstico por otro en el mismo sitio.',
      'Te mudas y necesitas conectar los electrodomésticos en la casa nueva.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Conexiones', texto: 'Conectamos la entrada de agua y el desagüe a las tomas existentes.' },
      { titulo: 'Colocación y nivelación', texto: 'Colocamos el equipo, lo nivelamos y retiramos plásticos y embalajes.' },
      { titulo: 'Prueba sin fugas', texto: 'Hacemos una prueba de funcionamiento y comprobamos que no hay fugas.' },
    ],
    herramientas: ['llave', 'nivel'],
    incluye: [
      'Conexión de entrada de agua',
      'Conexión del desagüe',
      'Colocación y nivelación',
      'Prueba de funcionamiento',
      'Comprobación de posibles fugas',
      'Retirada de plásticos y embalajes',
    ],
    noIncluye: ['Obras', 'Creación o desplazamiento de tomas'],
    condiciones: ['Las tomas de agua, desagüe y conexiones necesarias deben estar disponibles y ser adecuadas.'],
    preguntas: [
      { pregunta: '¿Instaláis lavadoras sin modificar las tomas existentes?', respuesta: 'Sí. Conectamos a las tomas de agua y desagüe que ya existan y sean adecuadas. No creamos ni desplazamos tomas, ni hacemos obras.' },
      { pregunta: '¿Retiráis los embalajes?', respuesta: 'Sí, la retirada de plásticos y embalajes del equipo está incluida.' },
    ],
  },
  {
    slug: 'sellado-silicona',
    nombre: 'Sellado de baños con silicona',
    nombreCorto: 'Sellado con silicona',
    frase: 'sellar el baño',
    resumen: 'Retiramos la silicona antigua y aplicamos un sellado nuevo.',
    principal: false,
    categoria: 'cocina-bano',
    diseno: 'azulejo',
    imagen: { src: imgSellado, alt: 'Profesional aplicando silicona en el borde de una bañera' },
    galeria: [
      { src: imgManitas, alt: 'Profesional sellando una bañera con pistola de silicona y varios selladores' },
      { src: fBanoEspejo, alt: 'Lavabo sobre encimera, una de las superficies que se pueden sellar' },
    ],
    introduccion: [
      'Las juntas de silicona ennegrecidas o despegadas afean el baño y dejan pasar el agua. No basta con poner silicona encima: retiramos por completo la antigua, limpiamos, desinfectamos y preparamos la superficie, y aplicamos un sellado nuevo con acabado profesional.',
      'Usamos materiales profesionales de marcas como Pattex, Quilosa, Fischer, Ceys o Soudal, con propiedades antimoho y resistentes al amarilleamiento cuando corresponde al producto elegido. Se ofrece garantía de estanqueidad conforme a las condiciones del trabajo.',
    ],
    situaciones: [
      'La silicona de la ducha o la bañera tiene moho o está negra.',
      'La junta se ha despegado y entra agua.',
      'Has cambiado la mampara o el lavabo y hay que sellarlo.',
    ],
    proceso: [
      { titulo: 'Retirada completa', texto: 'Quitamos toda la silicona antigua.' },
      { titulo: 'Limpieza y desinfección', texto: 'Limpiamos, desinfectamos y preparamos la superficie.' },
      { titulo: 'Silicona nueva', texto: 'Aplicamos el sellador adecuado para cada superficie.' },
      { titulo: 'Acabado', texto: 'Rematamos la junta con un acabado profesional.' },
    ],
    herramientas: ['silicona'],
    incluye: [
      'Retirada completa de la silicona antigua',
      'Limpieza de la superficie',
      'Desinfección y preparación',
      'Aplicación de silicona nueva',
      'Acabado y remate profesional',
    ],
    noIncluye: [],
    condiciones: [
      'Platos de ducha, bañeras, mamparas, lavabos y encimeras.',
      'Garantía de estanqueidad conforme a las condiciones del trabajo.',
      'El baño puede volver a usarse en unas 24 horas, según el tiempo de curado que indique el fabricante del sellador.',
    ],
    preguntas: [
      { pregunta: '¿Cuándo puedo volver a usar la ducha?', respuesta: 'De forma orientativa, en unas 24 horas. Depende del tiempo de curado que indique el fabricante del sellador.' },
      { pregunta: '¿Qué superficies selláis?', respuesta: 'Platos de ducha, bañeras, mamparas, lavabos y encimeras.' },
    ],
  },

  // ——— Montaje y decoración ———
  {
    slug: 'montaje-muebles',
    nombre: 'Montaje de muebles',
    nombreCorto: 'Montaje de muebles',
    frase: 'montar muebles',
    resumen: 'Muebles, módulos, cabeceros, molduras y zócalos.',
    principal: false,
    categoria: 'montaje-decoracion',
    diseno: 'azulejo',
    imagen: { src: imgMuebles, alt: 'Cabecero de listones de madera con mesitas suspendidas' },
    galeria: [
      { src: fManitasMontaje, alt: 'Profesional montando un mueble con un taladro atornillador' },
      { src: fSalonPanelado, alt: 'Salón con pared panelada en listones oscuros' },
      { src: fSalonCuadro, alt: 'Salón con panel de listones y un cuadro sobre el sofá' },
    ],
    introduccion: [
      'Montar un mueble lleva tiempo, herramientas y paciencia con las instrucciones. Nos encargamos del montaje de muebles y módulos, cabeceros de cama, molduras, marcos decorativos y zócalos.',
      'Es una solución cómoda si no tienes tiempo, herramientas o experiencia para montar tus muebles, o si quieres que queden bien alineados y firmes desde el primer día.',
    ],
    situaciones: [
      'Te han entregado muebles en caja y no quieres pasarte el fin de semana montándolos.',
      'Quieres instalar un cabecero, molduras o zócalos.',
      'Necesitas montar varios módulos que deben quedar alineados.',
    ],
    proceso: [
      pasoContar,
      pasoPresupuesto,
      { titulo: 'Montaje', texto: 'Montamos e instalamos los muebles y elementos acordados.' },
      { titulo: 'Ajuste final', texto: 'Comprobamos que todo queda firme y alineado.' },
    ],
    herramientas: ['destornillador', 'nivel'],
    incluye: [
      'Montaje de muebles',
      'Montaje de módulos',
      'Montaje de cabeceros de cama',
      'Instalación de elementos decorativos',
      'Colocación de molduras',
      'Instalación de marcos decorativos',
      'Colocación de zócalos',
    ],
    noIncluye: [],
    condiciones: ['Para quien no tiene tiempo, herramientas o experiencia para montar sus muebles.'],
    preguntas: [
      { pregunta: '¿Montáis muebles de cualquier tienda?', respuesta: 'Cuéntanos qué muebles son, mejor con el modelo o una foto de las instrucciones, y te preparamos el presupuesto.' },
      { pregunta: '¿Fijáis los muebles a la pared?', respuesta: 'Dinos qué necesitas. Las fijaciones se eligen según el peso y el tipo de pared, siempre que sea apta.' },
    ],
  },
  {
    slug: 'cortinas-estores-cuadros',
    nombre: 'Cortinas, estores y cuadros',
    nombreCorto: 'Cortinas, estores y cuadros',
    frase: 'colgar cortinas o cuadros',
    resumen: 'Fijaciones elegidas según el peso del objeto y el tipo de pared.',
    principal: false,
    categoria: 'montaje-decoracion',
    diseno: 'arco',
    imagen: { src: fSalonCuadro, alt: 'Cuadro colgado en la pared sobre un sofá' },
    galeria: [
      { src: fLamparaAro, alt: 'Salón con cortinas claras en la ventana', encuadre: '80% 50%' },
      { src: fBanoEspejo, alt: 'Espejo con luz fijado en la pared sobre un lavabo' },
      { src: fSalonPanelado, alt: 'Salón amplio con ventanales y pared decorada' },
    ],
    introduccion: [
      'Un cuadro torcido, una barra de cortina que cede o un espejo que no está bien sujeto suelen tener la misma causa: un anclaje que no era el adecuado. Elegimos la fijación según el peso del objeto y la composición de la pared.',
      'Instalamos cortinas, estores, cuadros, espejos, elementos decorativos, alcayatas, cáncamos y soportes de pared, en paredes de ladrillo y de pladur siempre que sean aptas.',
    ],
    situaciones: [
      'Tienes cuadros o espejos pesados y no te fías de colgarlos tú.',
      'Quieres poner estores o barras de cortina en varias ventanas.',
      'Tu pared es de pladur y no sabes qué taco usar.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Pared y peso', texto: 'Comprobamos el tipo de pared y el peso de cada elemento.' },
      { titulo: 'Anclaje adecuado', texto: 'Elegimos la fijación correcta para cada caso.' },
      { titulo: 'Instalación nivelada', texto: 'Colgamos y nivelamos cada pieza.' },
    ],
    herramientas: ['cinta', 'taladro'],
    incluye: [
      'Cortinas y estores',
      'Cuadros y espejos',
      'Elementos decorativos',
      'Alcayatas y cáncamos',
      'Soportes y fijaciones de pared',
    ],
    noIncluye: [],
    condiciones: ['En paredes de ladrillo y pladur, siempre que sean aptas.'],
    preguntas: [
      { pregunta: '¿Por qué importa tanto el anclaje?', respuesta: 'Porque cada pared y cada peso necesitan una fijación distinta. Un anclaje mal elegido acaba cediendo con el tiempo.' },
      { pregunta: '¿Colgáis en pladur?', respuesta: 'Sí, siempre que la pared sea apta para el peso del objeto.' },
    ],
  },
  {
    slug: 'instalacion-lamparas-ventiladores',
    nombre: 'Lámparas y ventiladores de techo',
    nombreCorto: 'Lámparas y ventiladores',
    frase: 'colgar una lámpara',
    resumen: 'Sobre un punto de luz que ya tengas.',
    principal: false,
    categoria: 'montaje-decoracion',
    diseno: 'lamina',
    imagen: { src: imgLamparas, alt: 'Lámpara colgante circular en un salón luminoso' },
    galeria: [
      { src: fLamparaAro, alt: 'Plafón circular de techo en un salón' },
      { src: fLamparaPanel, alt: 'Panel de luz cuadrado en el techo de un despacho' },
    ],
    introduccion: [
      'Cambiar una lámpara o poner un ventilador de techo transforma una habitación. Desmontamos la luminaria anterior cuando corresponde, montamos el nuevo equipo, lo fijamos a una superficie apta, lo conectamos al punto existente y comprobamos que funciona.',
      'La condición es que ya exista un punto de luz adecuado con alimentación eléctrica disponible de 220 V. No creamos puntos nuevos ni modificamos el cableado.',
    ],
    situaciones: [
      'Quieres cambiar la lámpara del salón por una nueva.',
      'Vas a poner un ventilador de techo donde ahora hay una lámpara.',
      'Te has mudado y los puntos de luz están sin lámpara.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Desmontaje', texto: 'Retiramos la luminaria anterior cuando corresponde.' },
      { titulo: 'Montaje y conexión', texto: 'Montamos el equipo, lo fijamos sobre una superficie apta y lo conectamos al punto existente.' },
      { titulo: 'Comprobación', texto: 'Probamos que funciona antes de terminar.' },
    ],
    herramientas: ['destornillador'],
    incluye: [
      'Desmontaje de la luminaria anterior cuando corresponda',
      'Montaje del nuevo equipo',
      'Fijación sobre una superficie apta',
      'Conexión al punto existente',
      'Comprobación de funcionamiento',
    ],
    noIncluye: [
      'Creación de puntos eléctricos',
      'Desplazamiento de tomas',
      'Modificaciones del cableado',
      'Instalación de nuevos enchufes',
      'Trabajos de albañilería',
      'Remates de obra y pintura',
    ],
    condiciones: ['Debe existir un punto de luz adecuado con alimentación eléctrica disponible de 220 V.'],
    preguntas: [
      { pregunta: '¿Podéis poner un punto de luz nuevo?', respuesta: 'No. Instalamos sobre un punto de luz que ya exista y sea adecuado.' },
      { pregunta: '¿Instaláis ventiladores de techo?', respuesta: 'Sí, sobre un punto de luz existente y una superficie apta para fijarlo.' },
    ],
  },
  {
    slug: 'instalacion-tendederos',
    nombre: 'Instalación de tendederos exteriores',
    nombreCorto: 'Tendederos exteriores',
    frase: 'un tendedero exterior',
    resumen: 'En ventanas, terrazas, balcones y jardines.',
    principal: false,
    categoria: 'montaje-decoracion',
    diseno: 'azulejo',
    imagen: { src: imgTendederos, alt: 'Tendedero extensible fijado a una pared exterior' },
    galeria: [
      { src: imgTendederos, alt: 'Brazos plegables de un tendedero de pared', encuadre: '30% 50%' },
      { src: imgTendederos, alt: 'Detalle de las varillas de un tendedero extensible', encuadre: '75% 50%' },
    ],
    introduccion: [
      'Un tendedero exterior aprovecha la ventana, la terraza, el balcón o el jardín para secar la ropa al aire, sin ocupar espacio dentro de casa.',
      'Lo instalamos en ventanas, terrazas, balcones y jardines. Puedes contratar un pack de tendedero más instalación, y también podemos proporcionarte determinados modelos.',
    ],
    situaciones: [
      'No tienes dónde tender dentro de casa.',
      'Quieres un tendedero plegable en la ventana o el balcón.',
      'Prefieres que te traigamos el tendedero y lo instalemos.',
    ],
    proceso: [
      pasoContar,
      { titulo: 'Modelo y ubicación', texto: 'Elegimos contigo el sitio y, si lo necesitas, el modelo.' },
      { titulo: 'Fijación', texto: 'Instalamos el tendedero en la pared o el soporte adecuado.' },
      { titulo: 'Comprobación', texto: 'Revisamos que queda firme antes de terminar.' },
    ],
    herramientas: ['taladro', 'cinta'],
    incluye: ['Instalación en ventanas', 'Instalación en terrazas', 'Instalación en balcones', 'Instalación en jardines'],
    noIncluye: [],
    condiciones: ['Puedes contratar packs de tendedero más instalación. También podemos proporcionarte determinados modelos.'],
    preguntas: [
      { pregunta: '¿Vendéis el tendedero?', respuesta: 'Podemos proporcionarte determinados modelos, y hay packs de tendedero más instalación.' },
      { pregunta: '¿Dónde lo podéis instalar?', respuesta: 'En ventanas, terrazas, balcones y jardines.' },
    ],
  },
];

export const serviciosPrincipales = servicios.filter((s) => s.principal);
export const serviciosComplementarios = servicios.filter((s) => !s.principal);

export function serviciosDeCategoria(categoria: CategoriaServicio): Servicio[] {
  return servicios.filter((s) => s.categoria === categoria);
}

export function rutaServicio(slug: string): string {
  return `/servicios/${slug}`;
}

/** Enlace al formulario con el servicio ya seleccionado. */
export function rutaPresupuesto(slug?: string): string {
  return slug ? `/solicitar-presupuesto?servicio=${slug}` : '/solicitar-presupuesto';
}

export function obtenerServicio(slug: string): Servicio | undefined {
  return servicios.find((s) => s.slug === slug);
}

/** Servicios relacionados: los de la misma categoría, sin el actual. */
export function serviciosRelacionados(servicio: Servicio, cantidad = 3): Servicio[] {
  return servicios.filter((s) => s.slug !== servicio.slug && s.categoria === servicio.categoria).slice(0, cantidad);
}
