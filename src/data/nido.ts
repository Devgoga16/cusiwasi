// ⚠️ DATOS SIMULADOS del Nido Voces y Colores.
// Todo lo de este archivo es contenido de ejemplo para armar la página:
// reemplaza salas, horarios, rutina, preguntas, etc. con la información real.

import { site } from './site';

export const nido = {
  name: 'Voces y Colores',
  fullName: 'Nido Voces y Colores',
  title: 'Nido Voces y Colores | Nido para niños de 1 a 4 años en Los Olivos',
  description:
    'Voces y Colores es el nido de Cusiwasi en Los Olivos para niños de 1 a 4 años: aprendizaje a través del juego, materiales naturales, grupos reducidos y el respaldo de nuestro equipo de terapeutas. Agenda tu visita.',
  tagline: 'El primer espacio donde se sienten seguros para explorar',
  intro:
    'Un nido cálido, con grupos pequeños y materiales naturales, donde tu peque aprende jugando, hace sus primeros amigos y gana confianza a su propio ritmo.',
  whatsappMsg: 'Hola, quiero agendar una visita al Nido Voces y Colores.',
  infoMsg: 'Hola, quisiera información sobre el Nido Voces y Colores (precios, horarios y vacantes).',
  address: site.local.address,
  chips: ['1 a 4 años', 'Grupos de máx. 8 niños', 'Los Olivos'],
};

type Color = 'o' | 't' | 'y' | 'r';

export const pilares: { icon: string; title: string; text: string; color: Color }[] = [
  { icon: '🧸', color: 'o', title: 'Aprender jugando', text: 'El juego es su forma natural de aprender: exploran, crean y descubren el mundo a su ritmo.' },
  { icon: '🌿', color: 't', title: 'Materiales naturales', text: 'Madera, telas, piedras y elementos de la naturaleza que despiertan sus sentidos y su curiosidad.' },
  { icon: '👩‍👧', color: 'y', title: 'Grupos reducidos', text: 'Pocas niñas y niños por sala para que cada uno reciba atención cercana y personalizada.' },
  { icon: '💛', color: 'r', title: 'Respaldo Cusiwasi', text: 'Nuestro equipo de terapeutas acompaña su desarrollo de lenguaje, conducta y emociones.' },
];

export const salas: { name: string; age: string; text: string; color: Color; icon: string; focus: string[] }[] = [
  {
    name: 'Sala Semillitas', age: '1 a 2 años', color: 'y', icon: '🌱',
    text: 'Primeros pasos fuera de casa, con mucho cariño y un periodo de adaptación tranquilo.',
    focus: ['Adaptación y vínculo', 'Exploración sensorial', 'Primeras palabras'],
  },
  {
    name: 'Sala Exploradores', age: '2 a 3 años', color: 't', icon: '🔍',
    text: 'Curiosidad a mil: descubren, preguntan y empiezan a jugar con otros niños.',
    focus: ['Lenguaje y comunicación', 'Autonomía (control de esfínteres)', 'Juego compartido'],
  },
  {
    name: 'Sala Descubridores', age: '3 a 4 años', color: 'o', icon: '🎨',
    text: 'Se preparan para el inicial con proyectos, arte y retos que los hacen sentir capaces.',
    focus: ['Pre-escritura y pre-matemática', 'Habilidades sociales', 'Arte y expresión'],
  },
];

export const rutina: { time: string; title: string; icon: string }[] = [
  { time: '8:30', icon: '👋', title: 'Bienvenida y juego libre' },
  { time: '9:00', icon: '🎶', title: 'Círculo: canciones y saludo' },
  { time: '9:30', icon: '🧩', title: 'Exploración y actividades por áreas' },
  { time: '10:30', icon: '🍎', title: 'Lonchera saludable' },
  { time: '11:00', icon: '🌳', title: 'Juego al aire libre' },
  { time: '11:45', icon: '📚', title: 'Cuentos y relajación' },
  { time: '12:30', icon: '🏠', title: 'Despedida' },
];

export const horarios = [
  { label: 'Horario regular', value: 'Lunes a viernes · 8:30 a.m. – 12:30 p.m.' },
  { label: 'Horario extendido', value: 'Hasta la 1:30 p.m. (opcional)' },
  { label: 'Frecuencia', value: '3 o 5 días por semana' },
  { label: 'Matrícula', value: 'Vacantes abiertas todo el año (según disponibilidad)' },
];

export const incluye = [
  'Periodo de adaptación acompañado',
  'Evaluación inicial de desarrollo',
  'Reporte de avances cada trimestre',
  'Comunicación diaria con la familia',
  'Talleres para mamá y papá',
  'Apoyo del equipo de terapeutas Cusiwasi',
];

export const galeriaNido = [
  { label: 'Rincón de lectura', cls: 'photo--b' },
  { label: 'Sala de exploración', cls: 'photo--c' },
  { label: 'Patio de juegos', cls: 'photo--e' },
  { label: 'Arte y pintura', cls: 'photo--d' },
];

export const faqs = [
  { q: '¿Desde qué edad pueden ingresar?', a: 'Recibimos niñas y niños desde 1 año hasta los 4 años. Los agrupamos por edad en tres salas.' },
  { q: '¿Cómo es el periodo de adaptación?', a: 'Es gradual: los primeros días mamá o papá pueden acompañar y el tiempo de permanencia aumenta poco a poco, según cómo se sienta tu peque.' },
  { q: '¿Cuántos niños hay por sala?', a: 'Trabajamos con grupos reducidos de máximo 8 niños por sala, con una maestra y una auxiliar.' },
  { q: '¿Tienen que controlar esfínteres para entrar?', a: 'No. Acompañamos ese proceso junto con la familia, respetando el ritmo de cada niño.' },
  { q: '¿Puedo visitar el nido antes de matricular?', a: '¡Claro! Agenda una visita por WhatsApp y te mostramos las salas y te contamos cómo trabajamos.' },
];
