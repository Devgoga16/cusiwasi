// Datos de Cusiwasi tomados de sus redes (Facebook, Instagram y Linktree).
// Edita aquí teléfonos, servicios o textos sin tocar los componentes.

import cusiwasiDesktop from '../assets/banners/cusiwasi-desktop.jpg';
import cusiwasiMovil from '../assets/banners/cusiwasi-movil.jpg';
import vocesDesktop from '../assets/banners/voces-colores-desktop.jpg';
import vocesMovil from '../assets/banners/voces-colores-movil.jpg';

export const site = {
  name: 'Cusiwasi',
  // SEO: el título (~60 car.) y la descripción (~155 car.) son lo que Google muestra en los resultados.
  title: 'Cusiwasi | Terapia de lenguaje y desarrollo infantil en Los Olivos',
  description:
    'Centro de desarrollo infantil en Los Olivos, Lima Norte: terapia de lenguaje, conductual, ocupacional y de atención, acompañamiento temprano y nido.',
  tagline: 'Centro Integral de Desarrollo Infantil',
  // Un solo número para WhatsApp y llamadas.
  whatsapp: '51926622410',
  phone: '+51926622410',
  phoneDisplay: '926 622 410',
  social: {
    facebook: 'https://www.facebook.com/cusiwasi.peru',
    instagram: 'https://www.instagram.com/CUSIWASI.PERU/',
    tiktok: 'https://www.tiktok.com/@cusiwasi',
  },
  local: {
    name: 'Centro Cusiwasi - Los Olivos',
    address: 'Av. Próceres de Huandoy Mz D Lt 2, Los Olivos, Lima',
    link: 'https://goo.gl/maps/VcPTG7HpNBuK2YQs9',
    linkLabel: 'Cómo llegar →',
  },
  mapEmbed:
    // Ficha de Google del centro, para que el mapa muestre su nombre.
    'https://www.google.com/maps?q=CENTRO+INTEGRAL+CUSIWASI,+Los+Olivos,+Lima&z=17&output=embed',
} as const;

/** Se agrega a todos los mensajes para saber que la persona escribe desde la web. */
const WA_ORIGEN = 'vengo de su página web.';

/** "Hola Cusiwasi, quiero…" → "Hola Cusiwasi, vengo de su página web. Quiero…" */
const conOrigen = (message: string) => {
  const [, saludo = 'Hola', resto] = message.match(/^(?:(Hola[^,]*),\s*)?(.*)$/s)!;
  return `${saludo}, ${WA_ORIGEN} ${resto.replace(/\p{L}/u, (l) => l.toLocaleUpperCase('es'))}`;
};

/** Enlace de WhatsApp con mensaje pre-escrito (siempre indica que viene de la web). */
export const wa = (message = 'Hola Cusiwasi, quisiera más información.', number: string = site.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(conOrigen(message))}`;

/** WhatsApp de Admisión del Nido Voces y Colores (del folleto Nido 2027). */
export const NIDO_WHATSAPP = '51918559763';

export const MSG_EVALUACION = 'Hola Cusiwasi, quiero agendar una evaluación para mi pequeño/a.';

// Banners del carrusel de portada. Cada uno tiene una imagen para escritorio
// (1920×900) y otra para celular (1080×1350). Se muestran en este orden.
export const banners = [
  {
    title: 'Acompañamos su desarrollo, devolvemos la calma a tu hogar',
    // Título grande en blanco con párrafo (en lugar de la frase curva).
    heading: 'Acompañamos su desarrollo, devolvemos la calma a tu hogar.',
    text: 'Especialistas en terapia conductual y emocional para niños y adolescentes. Brindamos herramientas prácticas y personalizadas para que tus hijos crezcan seguros y tú tengas la tranquilidad de estar en buenas manos.',
    cta: 'Agenda una cita',
    waMessage: 'Hola Cusiwasi, quiero agendar una cita para mi peque.',
    desktop: cusiwasiDesktop,
    mobile: cusiwasiMovil,
    alt: 'Terapeuta de Cusiwasi trabajando con un niño en una sesión',
  },
  {
    title: 'Donde su curiosidad guía cada descubrimiento',
    heading: 'Donde su curiosidad guía cada descubrimiento.',
    text: 'Acompañamos la primera infancia de 1 a 4 años respetando el ritmo único de cada niño. Nuestras maestras guían su desarrollo emocional, motor y social a través del juego libre y la exploración.',
    cta: 'Agenda una visita guiada',
    waMessage: 'Hola, quiero agendar una visita guiada al Nido Voces y Colores.',
    waNumber: NIDO_WHATSAPP,
    desktop: vocesDesktop,
    mobile: vocesMovil,
    alt: 'Maestra del Nido Voces y Colores acompañando a dos niños mientras exploran',
  },
];

// Los enlaces empiezan con "/" para que funcionen también desde la página del nido.
export const nav = [
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#galeria', label: 'Galería' },
  { href: '/#promociones', label: 'Promociones' },
  { href: '/#contacto', label: 'Contacto' },
];

/** Página especial del nido (aparece destacada en el menú). */
export const NIDO_URL = '/nido-voces-y-colores/';

type Color = 'c' | 'y' | 't';

export interface Service {
  icon: string;
  title: string;
  text: string;
  color: Color;
  age?: string;
  waName: string;
}

export const terapias: Service[] = [
  { icon: '💬', title: 'Terapia de lenguaje', text: 'Apoyo para que tu peque se comunique y se exprese mejor.', color: 't', waName: 'la Terapia de Lenguaje' },
  { icon: '🧩', title: 'Terapia conductual', text: 'Le enseñamos a respetar límites, seguir instrucciones y regular sus emociones, para mejorar la convivencia familiar.', color: 'c', waName: 'la Terapia Conductual' },
  { icon: '🎯', title: 'Terapia de atención y concentración', text: 'Para peques a quienes les cuesta enfocarse y mantener la atención.', color: 'y', waName: 'la Terapia de Atención y Concentración' },
  { icon: '✋', title: 'Terapia ocupacional', text: 'Acompañamiento para fortalecer su autonomía en las actividades del día a día.', color: 't', waName: 'la Terapia Ocupacional' },
];

export const primeraInfancia: Service[] = [
  { icon: '🍼', title: 'Acompañamiento temprano', age: '3 a 11 meses', text: 'Para bebés en sus primeros meses de vida, junto a mamá o papá.', color: 'y', waName: 'Acompañamiento Temprano (3 a 11 meses)' },
  { icon: '🧸', title: 'Acompañamiento temprano', age: '1 a 2 años', text: 'Para peques que empiezan a caminar, explorar y descubrir el mundo.', color: 'c', waName: 'Acompañamiento Temprano (1 a 2 años)' },
  { icon: '🏡', title: 'Nido sin acompañamiento', age: '1 a 4 años', text: 'Un espacio para aprender y compartir con otros niños.', color: 't', waName: 'el Nido sin acompañamiento (1 a 4 años)' },
  { icon: '🌳', title: 'Talleres al aire libre', age: '6 meses a 3 años', text: 'Experiencias para jugar, explorar y aprender al aire libre.', color: 'y', waName: 'los Talleres al aire libre' },
];

export const highlights = [
  { img: 'terapias', title: 'Terapias infantiles', text: 'Lenguaje, conductual, ocupacional y de atención y concentración.', tab: 'terapias' },
  { img: 'evaluaciones', title: 'Evaluaciones neuropsicológicas', text: 'Conocemos cómo aprende, se comunica y se relaciona tu peque para definir su plan.', wa: true },
  { img: 'nido', title: 'Nido Voces y Colores', text: 'Nido para niños de 1 a 4 años en Los Olivos.', href: '/nido-voces-y-colores/' },
] as const;

// Testimonios en video (TikTok de Cusiwasi). Basta con el número del video.
export const testimonios = [
  { id: '7571940029149236481', title: 'Testimonio de una mamá sobre Cusiwasi' },
  { id: '7412817329265904901', title: '¿Cómo ha ayudado la terapia de conducta a tu niño?' },
  { id: '7263739758872956165', title: '¿Cómo ayuda la terapia conductual? El caso de Alessandro' },
];

export const signs = [
  { icon: '😤', text: 'Se frustra cuando algo no le sale y prefiere rendirse.' },
  { icon: '🏫', text: 'En el cole te comentan que tiene dificultades de conducta.' },
  { icon: '🗣️', text: 'Notas que necesita apoyo con su lenguaje o comunicación.' },
  { icon: '🎯', text: 'Le cuesta mantener la atención y concentrarse.' },
  { icon: '🚦', text: 'Le cuesta respetar límites, seguir normas e instrucciones.' },
  { icon: '🤝', text: 'Quieres fortalecer sus habilidades sociales y emocionales.' },
];

export const steps = [
  { color: 'y', title: 'Contáctanos', text: 'Cuéntanos por WhatsApp lo que observas en tu peque.' },
  { color: 't', title: 'Evaluamos', text: 'Conocemos su nivel de desarrollo con una mirada integral.' },
  { color: 'c', title: 'Plan personalizado', text: 'Terapias y programas a su medida, acompañando también a la familia.' },
] as const;

