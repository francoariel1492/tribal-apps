import type { Lang } from './copy';

export interface Project {
  slug: string;
  name: string;
  screenshot?: string;
  url?: string;
  summary: Record<Lang, string>;
  problem: Record<Lang, string>;
  built: Record<Lang, string>;
  /** Only include an outcome that has been verified with the client. */
  outcome?: Record<Lang, string>;
  devOnly?: boolean;
}

/**
 * Published projects. Add real entries here, with screenshots in src/assets/projects/.
 * The work section and its navigation links stay hidden while this list is empty
 * (development sample entries are shown only in `npm run dev`).
 */
export const publishedProjects: Project[] = [];

const sampleProjects: Project[] = [
  {
    slug: 'sample-booking',
    name: 'Sample booking platform',
    devOnly: true,
    summary: {
      en: 'Placeholder entry used to preview the portfolio layout during development.',
      es: 'Entrada de ejemplo para revisar el diseño del portfolio durante el desarrollo.',
    },
    problem: {
      en: 'Placeholder: appointments were tracked in spreadsheets and messages.',
      es: 'Ejemplo: los turnos se llevaban en planillas y mensajes.',
    },
    built: {
      en: 'Placeholder: an online booking page with reminders.',
      es: 'Ejemplo: una página de reservas online con recordatorios.',
    },
  },
];

export const projects: Project[] = import.meta.env.DEV
  ? [...publishedProjects, ...sampleProjects]
  : publishedProjects;
