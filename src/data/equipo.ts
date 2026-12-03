import type { ImageMetadata } from 'astro';

// Las fotos se toman solas de src/assets/equipo/cusiwasi y src/assets/equipo/nido.
//   grupal.jpg                              → foto grupal de ese equipo
//   ana-torres.jpg                          → "Ana Torres"
//   Ana Torres - Terapeuta de lenguaje.jpg  → nombre y cargo
//   01 Ana Torres.jpg                       → el número inicial define el orden

// Fotos individuales ocultas: solo se publica la foto grupal.
// Para volver a mostrarlas: cambia a true y en el glob de abajo usa '*' en vez de 'grupal'.
const SHOW_MEMBERS = false;

export type TeamId = 'cusiwasi' | 'nido';

export interface Member {
  name: string;
  role?: string;
  photo: ImageMetadata;
}

// Correcciones por archivo (sin extensión): tildes, cargo u orden.
// Ejemplo: 'cusiwasi/ana-torres': { name: 'Ana Torres', role: 'Terapeuta de lenguaje', order: 1 },
const overrides: Record<string, { name?: string; role?: string; order?: number }> = {};

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/equipo/*/grupal.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const toName = (text: string) =>
  text
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map((w) => w.charAt(0).toLocaleUpperCase('es') + w.slice(1).toLocaleLowerCase('es'))
    .join(' ');

export function getTeam(team: TeamId): { group?: ImageMetadata; members: Member[] } {
  let group: ImageMetadata | undefined;
  const list: (Member & { order: number })[] = [];

  for (const [path, mod] of Object.entries(files)) {
    const [, folder, rawFile] = path.match(/equipo\/([^/]+)\/(.+)\.\w+$/) ?? [];
    if (folder !== team || !rawFile) continue;
    // Windows/Mac pueden guardar las tildes por separado.
    const file = rawFile.normalize('NFC');
    if (/^grupal$/i.test(file.trim())) {
      group = mod.default;
      continue;
    }
    if (!SHOW_MEMBERS) continue;
    const [, num, rest] = file.match(/^(?:(\d+)[\s._-]+)?(.+)$/) ?? [];
    const [name, ...role] = (rest ?? file).split(/\s+[-–]\s+/);
    const fix = overrides[`${team}/${file}`] ?? {};
    list.push({
      name: fix.name ?? toName(name),
      role: fix.role ?? (role.join(' - ').trim() || undefined),
      order: fix.order ?? (num ? Number(num) : 999),
      photo: mod.default,
    });
  }

  list.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'es'));
  return { group, members: list };
}

export const hasTeam = (team: TeamId) => {
  const { group, members } = getTeam(team);
  return Boolean(group) || members.length > 0;
};
