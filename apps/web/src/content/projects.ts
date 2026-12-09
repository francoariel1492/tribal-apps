import type { Lang } from './copy';
import clubMorowaPortal from '../assets/projects/club-morowa-portal.png';
import clubMorowaReports from '../assets/projects/club-morowa-reportes.png';
import mcPetLoversDashboard from '../assets/projects/mc-pet-lovers-dashboard.png';
import mcPetLoversReports from '../assets/projects/mc-pet-lovers-reportes.png';

export interface Project {
  slug: string;
  name: string;
  /** Screenshots shown in the project carousel. The first one is the cover. */
  screenshots: string[];
  url?: string;
  summary: Record<Lang, string>;
  problem: Record<Lang, string>;
  built: Record<Lang, string>;
  /** Only include an outcome that has been verified with the client. */
  outcome?: Record<Lang, string>;
}

/**
 * Selected work. Add real entries here, with screenshots in src/assets/projects/.
 * The work section and its navigation links stay hidden while this list is empty.
 */
export const projects: Project[] = [
  {
    slug: 'club-morowa',
    name: 'Club Morowa',
    screenshots: [clubMorowaPortal, clubMorowaReports],

    summary: {
      en: 'A loyalty experience for a clothing brand. Customers can follow their points and redeem benefits, while the team manages purchases, campaigns, vouchers, and reports from an admin panel.',
      es: 'Una experiencia de fidelización para una marca de indumentaria. Las clientas consultan sus puntos y canjean beneficios, mientras el equipo gestiona compras, campañas, vouchers y reportes desde un panel administrativo.',
    },
    problem: {
      en: 'Keep customers coming back with a simple points program they can understand and use in store.',
      es: 'Que las clientas vuelvan con un programa de puntos simple, fácil de entender y de usar en el local.',
    },
    built: {
      en: 'An admin panel to load purchases, manage customers, vouchers, campaigns, messages and users, plus Excel import and reports exportable to Excel or PDF. A responsive customer portal shows points, expiries, benefits and vouchers.',
      es: 'Un panel administrativo para cargar compras, gestionar clientas, vouchers, campañas, mensajes y usuarios, con importación desde Excel y reportes exportables a Excel o PDF. Un portal para clientas, responsive, muestra puntos, vencimientos, beneficios y vouchers.',
    },
  },
  {
    slug: 'mc-pet-lovers-malta',
    name: 'MC Pet Lovers Malta',
    screenshots: [mcPetLoversDashboard, mcPetLoversReports],
    summary: {
      en: 'An operations app for a pet-care business, bringing client and pet records, quotes, bookings, payments, calendar, reports, and email reminders into one system.',
      es: 'Una aplicación operativa para un negocio de cuidado de mascotas que reúne fichas de clientes y mascotas, cotizaciones, reservas, pagos, calendario, reportes y recordatorios por email.',
    },
    problem: {
      en: 'Quotes, bookings, payments and calendars were spread across messages and spreadsheets, making it hard to see the business at a glance.',
      es: 'Cotizaciones, reservas, pagos y calendarios estaban repartidos entre mensajes y planillas, y era difícil ver el negocio de un vistazo.',
    },
    built: {
      en: 'Client and dog profiles with role-based access, PDF quotes with automatic pricing, branch availability, a calendar with Google Calendar sync and an iCal feed for phones, a dashboard with seven KPIs, financial reports exportable to CSV and PDF, and scheduled email reminders and reports.',
      es: 'Fichas de clientes y perros con acceso por roles, cotizaciones en PDF con precios calculados automáticamente, disponibilidad por sucursal, un calendario con sincronización a Google Calendar y un feed iCal para el teléfono, un dashboard con 7 KPIs, reportes financieros exportables a CSV y PDF, y recordatorios y reportes por email programados.',
    },
  },
];
