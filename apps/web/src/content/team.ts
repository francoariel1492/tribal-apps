import francoPhoto from '../assets/team/franco.png';
import percyPhoto from '../assets/team/percy.png';
import type { Lang } from './copy';

export interface TeamMember {
  name: string;
  initials: string;
  photo?: string;
  photoAlt: Record<Lang, string>;
  role: Record<Lang, string>;
  bio: Record<Lang, string>;
  links: { label: string; url: string }[];
}

// Replace the initials-only fallback by setting `photo` to an imported image.
// Add or edit social links here; leave `links` empty to hide them.
export const team: TeamMember[] = [
  {
    name: 'Percy Richter',
    initials: 'P',
    photo: percyPhoto,
    photoAlt: {
      en: 'Percy Richter',
      es: 'Percy Richter',
    },
    role: {
      en: 'Recruitment & Operations Specialist',
      es: 'Especialista en Selección y Operaciones',
    },
    bio: {
      en: 'Leads talent selection and evaluation, coordinates the day-to-day operations of digital projects, and brings clients and development teams together. Percy helps clarify priorities, keep communication flowing, and move each project forward with focus from kickoff to delivery.',
      es: 'Se ocupa de la selección y evaluación de talento, la coordinación operativa de proyectos digitales y la colaboración entre clientes y equipos de desarrollo. También ayuda a ordenar prioridades, mantener una comunicación cercana y hacer que cada proyecto avance con claridad desde el inicio hasta la entrega.',
    },
    links: [],
  },
  {
    name: 'Franco Parente',
    initials: 'FP',
    photo: francoPhoto,
    photoAlt: {
      en: 'Franco Parente',
      es: 'Franco Parente',
    },
    role: {
      en: 'IT Department',
      es: 'Departamento de IT',
    },
    bio: {
      en: 'Leads development and turns business ideas into useful, clear software that fits into everyday work. Franco guides each project from technical planning through delivery, focusing on reliable solutions built to grow.',
      es: 'Lidera el desarrollo y transforma ideas de negocio en software útil, claro y fácil de incorporar al trabajo diario. Acompaña cada proyecto desde la definición técnica hasta la entrega, con foco en soluciones confiables y preparadas para crecer.',
    },
    links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/francoariel1492/' }],
  },
];
