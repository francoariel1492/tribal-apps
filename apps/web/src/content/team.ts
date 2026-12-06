import francoPhoto from '../assets/team/franco.jpg';
import percyPhoto from '../assets/team/percy.jpg';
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
    name: 'Franco "Poncho" Parente',
    initials: 'FP',
    photo: francoPhoto,
    photoAlt: {
      en: 'Franco "Poncho" Parente',
      es: 'Franco "Poncho" Parente',
    },
    role: {
      en: 'Full-Stack Developer',
      es: 'Desarrollador full stack',
    },
    bio: {
      en: 'Leads development and turns business ideas into usable software.',
      es: 'Lidera el desarrollo y convierte ideas de negocio en software que se puede usar.',
    },
    links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/francoariel1492/' }],
  },
  {
    name: 'Percy',
    initials: 'P',
    photo: percyPhoto,
    photoAlt: {
      en: 'Percy',
      es: 'Percy',
    },
    role: {
      en: 'Business Development Representative',
      es: 'Representante de desarrollo de negocios',
    },
    bio: {
      en: 'Handles the first conversation, learns what you need, and helps define the next step.',
      es: 'Lleva la primera conversación, entiende lo que necesitás y ayuda a definir el siguiente paso.',
    },
    links: [{ label: 'Instagram', url: 'https://www.instagram.com/percyrichter/' }],
  },
];
