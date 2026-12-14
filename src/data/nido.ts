// Datos del Nido Voces y Colores, tomados del folleto "Nido 2027".
// Edita aquí precios, horarios o textos sin tocar la página.

import { NIDO_WHATSAPP } from './site';

export const nido = {
  name: 'Voces y Colores',
  fullName: 'Nido Voces y Colores',
  title: 'Nido Voces y Colores 2027 | Nido de 1 a 4 años en Los Olivos',
  description:
    'Nido en Los Olivos para niñas y niños de 1 a 4 años, inspirado en Montessori, Reggio Emilia y Pikler. Nido 2027: inicio en marzo. Agenda tu visita.',
  year: '2027',
  slogan: 'Voces que crean y construyen el mundo',
  tagline: 'El primer espacio donde se sienten seguros para explorar',
  intro:
    'Experiencias vivenciales que impulsan la socialización, la imaginación y la creatividad de tu peque, en aulas pensadas para explorar con libertad.',
  chips: ['1 a 4 años', 'Inicio: marzo 2027', 'Sedes Los Olivos y Surco (próximamente)'],
  whatsapp: NIDO_WHATSAPP,
  whatsappMsg: 'Hola, quiero agendar una visita al Nido Voces y Colores.',
  infoMsg: 'Hola, quisiera información sobre la inscripción al Nido Voces y Colores 2027.',
  contacto: { name: 'Sandy Rojas', role: 'Admisión', phoneDisplay: '918 559 763', phone: '+51918559763' },
};

export const objetivo =
  'Fomentar un desarrollo integral de alta calidad para los niños y niñas peruanos, mediante experiencias de aprendizaje vivenciales que impulsen la socialización, la imaginación y la creatividad. Estas experiencias buscan fortalecer su inteligencia emocional, promoviendo habilidades que favorezcan su independencia, autoestima y confianza.';

export const info: { icon: string; label: string; value: string[]; note?: boolean }[] = [
  { icon: '🧒', label: 'Dirigido a', value: ['Niñas y niños de 1 a 4 años'] },
  { icon: '📅', label: 'Fecha de inicio', value: ['Marzo 2027'] },
  { icon: '🗓️', label: 'Frecuencia', value: ['3 o 5 veces por semana'], note: true },
  { icon: '⏳', label: 'Duración', value: ['10 meses'] },
  { icon: '🕘', label: 'Horarios', value: ['8:45 a.m. a 12:30 p.m.', '8:30 a.m. a 12:45 p.m.', '8:00 a.m. a 1:00 p.m.'], note: true },
];

export const metodologia = [
  'Creemos que el contacto con el entorno es una puerta abierta al descubrimiento, donde cada experiencia despierta la curiosidad, la creatividad y la inteligencia emocional de los niños. A través del juego libre, la exploración y la interacción con su mundo, los pequeños aprenden a reconocer sus emociones, expresar sus ideas y construir conocimiento de manera natural.',
  'Nuestra propuesta pedagógica se inspira en las corrientes más significativas de la escuela activa, creando experiencias vivenciales y lúdicas que promueven la autonomía, la independencia y la capacidad de imaginar, sentir y crear.',
];
export const corrientes = ['Montessori', 'Reggio Emilia', 'Pikler'];

export const aula = {
  title: 'El aula como tercer maestro',
  text: [
    'En el enfoque Reggio Emilia, el aula se convierte en un aliado activo del aprendizaje, donde cada elemento está pensado para potenciar el desarrollo infantil. El diseño del espacio, la distribución por sectores y la elección de colores no son decisiones decorativas, sino pedagógicas: la luz natural invita a la calma y la curiosidad, los materiales accesibles fomentan la autonomía, y los colores suaves y naturales ayudan a la concentración y al bienestar emocional.',
    'Así, el aula enseña, acoge y motiva, convirtiéndose verdaderamente en el tercer maestro de los niños.',
  ],
  sectores: [
    { icon: '🎨', name: 'Arte' },
    { icon: '🧱', name: 'Construcción' },
    { icon: '📚', name: 'Lectura' },
    { icon: '🎭', name: 'Juego simbólico' },
  ],
};

export const beneficios: { icon: string; text: string }[] = [
  { icon: '🌱', text: 'Experiencias de la vida real que desarrollan habilidades para su independencia, autoestima y seguridad.' },
  { icon: '🤗', text: 'Proceso de adaptación progresivo y respetuoso con la familia.' },
  { icon: '🧠', text: 'Acompañamiento pedagógico y psicológico para la familia.' },
  { icon: '👩‍🏫', text: 'Maestras y psicólogas con formación en metodologías socioconstructivistas.' },
  { icon: '🍲', text: 'Vivencia culinaria: preparar alimentos, disponer la mesa y compartir la comida en grupo.' },
  { icon: '👫', text: 'Grupos pequeños para distintos momentos de aprendizaje.' },
  { icon: '📝', text: 'Reportes semanales y semestrales del aprendizaje de tu hijo.' },
  { icon: '🔍', text: 'Reuniones semestrales de investigación para compartir los procesos de aprendizaje grupal.' },
  { icon: '💬', text: 'Comunicación personalizada con las familias.' },
];

// Inversión 2027 (10 cuotas). "L, M y V" = 3 veces por semana; "L a V" = 5 veces.
export const inversion = {
  sedes: [
    { sede: 'Los Olivos', matricula: 'S/ 299', tres: 'S/ 449', cinco: 'S/ 590' },
    { sede: 'Surco', matricula: 'S/ 499', tres: 'S/ 759', cinco: 'S/ 949' },
  ],
  // Promoción con fecha límite: se muestra sólo hasta esa fecha (ver la página).
  promo: { text: '30% de descuento en la matrícula', until: '2026-12-30', untilLabel: '30 de diciembre del 2026' },
  condiciones: [
    'La inscripción al programa está sujeta a una evaluación.',
    'Para reservar una vacante es necesario realizar el pago de matrícula y primera cuota.',
    'Pago de matrícula y materiales no reembolsable.',
    'No hay acceso a recuperaciones.',
    'Descuento del 10% por el pago anual anticipado.',
  ],
};

// ---------------------------------------------------------------------------
// Programas 2027 (de los folletos "Nido 2027", "Atelier Creativo" y "Verano 2027").
// Las promociones con fecha se muestran sólo hasta esa fecha.

export type Programa = {
  id: string;
  name: string;
  short: string;
  age: string;
  color: 'o' | 't' | 'y';
  desc: string;
  info: { icon: string; label: string; value: string[] }[];
  precios?: { title: string; cols: string[]; rows: { label: string; sub?: string; values: string[] }[] };
  promo?: { text: string; until?: string };
  talleres?: { icon: string; name: string }[];
  condiciones?: string[];
  waMsg: string;
};

export const programas: Programa[] = [
  {
    id: 'atelier',
    name: 'Atelier Creativo 2027',
    short: 'Sesiones de exploración y arte para los más pequeños, desde el 4 de enero.',
    age: '1 a 3 años',
    color: 't',
    desc: 'Un espacio lleno de aprendizaje y diversión donde los niños exploran, crean y comparten con otros pequeños, desarrollando habilidades fundamentales para su crecimiento.',
    info: [
      { icon: '🧒', label: 'Dirigido a', value: ['Niñas y niños de 1 a 3 años'] },
      { icon: '📅', label: 'Fecha de inicio', value: ['4 de enero de 2027'] },
      { icon: '⏱️', label: 'Duración de la sesión', value: ['60 o 90 minutos'] },
      { icon: '🕘', label: 'Horarios', value: ['9:00 a.m. · 11:00 a.m.', '3:30 p.m. · 5:30 p.m.'] },
    ],
    precios: {
      title: 'Inversión mensual',
      cols: ['60 min', '90 min'],
      rows: [
        { label: '1 día por semana', sub: 'S/D', values: ['S/ 149', 'S/ 169'] },
        { label: '2 días por semana', sub: 'M-V / M-J', values: ['S/ 229', 'S/ 289'] },
        { label: '3 días por semana', sub: 'L-M-V / M-J-S', values: ['S/ 299', 'S/ 379'] },
      ],
    },
    promo: { text: 'Preventa: inscribe a tu peque hoy y obtén un 10% de descuento exclusivo' },
    condiciones: [
      'La inscripción al programa está sujeta a una evaluación.',
      'Las sesiones no son recuperables.',
      'Una vez hecho el abono, no hay reembolso.',
    ],
    waMsg: 'Hola, quisiera información sobre el Atelier Creativo 2027 del Nido Voces y Colores.',
  },
  {
    id: 'verano',
    name: 'Verano Colorido 2027',
    short: 'Taller de verano con ocho ateliers para explorar, crear y jugar.',
    age: '2 a 4 años',
    color: 'y',
    desc: 'Concebimos el verano como un laboratorio de asombro y libertad. Nuestros talleres son ateliers vivos donde la materia —la tierra, los pigmentos, la luz, el volumen y las texturas— invita a los niños y niñas a investigar, habitar el juego y dar forma a sus ideas. Respetamos los ritmos, preguntas y formas únicas de mirar el mundo que emergen en cada etapa del desarrollo, ofreciendo provocaciones abiertas para que cada infancia despliegue su propio lenguaje creador.',
    info: [
      { icon: '🧒', label: 'Dirigido a', value: ['Niñas y niños de 2 a 4 años'] },
      { icon: '📅', label: 'Fechas', value: ['Del lunes 4 de enero', 'al viernes 19 de febrero de 2027'] },
      { icon: '⏳', label: 'Duración', value: ['7 semanas'] },
      { icon: '🗓️', label: 'Frecuencia', value: ['2 o 3 veces por semana'] },
      { icon: '🕘', label: 'Horario', value: ['8:30 a.m. a 12:30 p.m.'] },
    ],
    talleres: [
      { icon: '🍳', name: 'Cocina' },
      { icon: '🧱', name: 'Construcción' },
      { icon: '🏺', name: 'Arcilla' },
      { icon: '🔦', name: 'Laboratorio de luz y sombra' },
      { icon: '🌿', name: 'Naturaleza' },
      { icon: '🎨', name: 'Pintura y diseño' },
      { icon: '🤸', name: 'Motricidad' },
      { icon: '💧', name: 'Laboratorio de agua' },
    ],
    precios: {
      title: 'Inversión mensual por sede',
      cols: ['3 veces por semana', '2 veces por semana'],
      rows: [
        { label: 'Los Olivos', values: ['S/ 590', 'S/ 449'] },
        { label: 'Surco', values: ['S/ 989', 'S/ 689'] },
      ],
    },
    promo: { text: '10% de descuento hasta el 20 de diciembre del 2026', until: '2026-12-20' },
    condiciones: [
      'El pago de la mensualidad incluye materiales durante todo el programa.',
      'La inscripción al programa está sujeta a una evaluación.',
      'Las vacantes son limitadas y están sujetas a la disponibilidad de cada clase.',
      'Para reservar una vacante es necesario realizar el pago de preinscripción.',
    ],
    waMsg: 'Hola, quisiera información sobre el taller Verano Colorido 2027 del Nido Voces y Colores.',
  },
];
