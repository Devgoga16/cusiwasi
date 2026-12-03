// Datos del Nido Voces y Colores, tomados del folleto "Nido 2027".
// Edita aquí precios, horarios o textos sin tocar la página.

import { NIDO_WHATSAPP } from './site';

export const nido = {
  name: 'Voces y Colores',
  fullName: 'Nido Voces y Colores',
  title: 'Nido Voces y Colores 2027 | Nido para niños de 1 a 4 años en Los Olivos y Surco',
  description:
    'Nido Voces y Colores: programa 2027 para niñas y niños de 1 a 4 años, inspirado en Montessori, Reggio Emilia y Pikler. Inicio en marzo 2027, sedes Los Olivos y Surco (próximamente). Agenda tu visita.',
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
  { icon: '🕘', label: 'Horarios', value: ['8:45 a.m. a 12:30 p.m.', '8:30 a.m. a 12:45 p.m.'], note: true },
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
    { sede: 'Los Olivos', matricula: 'S/ 299', tres: 'S/ 459', cinco: 'S/ 609' },
    { sede: 'Surco', matricula: 'S/ 499', tres: 'S/ 759', cinco: 'S/ 949' },
  ],
  // Promoción con fecha límite: se muestra sólo hasta esa fecha (ver la página).
  promo: { text: '30% de descuento en la matrícula', until: '2026-11-30', untilLabel: '30 de noviembre del 2026' },
  condiciones: [
    'La inscripción al programa está sujeta a una evaluación.',
    'Para reservar una vacante es necesario realizar el pago de matrícula y primera cuota.',
    'Pago de matrícula y materiales no reembolsable.',
    'No hay acceso a recuperaciones.',
    'Descuento del 10% por el pago anual anticipado.',
  ],
};
