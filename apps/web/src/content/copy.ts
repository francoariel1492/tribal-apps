export type Lang = 'en' | 'es';

export const LANGS: readonly Lang[] = ['en', 'es'];

export function isLang(value: string | undefined): value is Lang {
  return value === 'en' || value === 'es';
}

export const SECTION_IDS = ['services', 'work', 'reviews', 'process', 'team', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export type ServiceValue = 'website' | 'app' | 'automation' | 'unsure';

export interface SiteCopy {
  documentTitle: string;
  metaDescription: string;
  nav: Record<SectionId, string> & { skip: string; menu: string; home: string };
  switchLanguage: string;
  theme: { toLight: string; toDark: string };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    problem: string;
    built: string;
    outcome: string;
    visit: string;
    screenshots: string;
    previous: string;
    next: string;
    goTo: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    intro: string;
    screenshotAlt: string;
    enlarge: string;
    previous: string;
    next: string;
    position: string;
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    steps: { title: string; description: string }[];
    progress: string;
  };
  team: {
    eyebrow: string;
    title: string;
    remote: string;
    linkLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    name: string;
    email: string;
    service: string;
    servicePlaceholder: string;
    serviceOptions: { value: ServiceValue; label: string }[];
    message: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    errors: {
      nameLength: string;
      emailInvalid: string;
      messageLength: string;
      server: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const copy: Record<Lang, SiteCopy> = {
  en: {
    documentTitle: 'Tribal Apps | Remote-first digital studio',
    metaDescription:
      'Tribal Apps is a remote-first digital studio helping small businesses and founders with clear websites, custom apps, and automations that simplify day-to-day work.',
    nav: {
      services: 'Services',
      work: 'Work',
      reviews: 'Reviews',
      process: 'How we work',
      team: 'Team',
      contact: 'Contact',
      skip: 'Skip to content',
      menu: 'Menu',
      home: 'Tribal Apps home',
    },
    switchLanguage: 'Español',
    theme: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    hero: {
      eyebrow: 'Remote-first digital studio',
      headline: 'Bring your business idea to life.',
      description:
        'We help small businesses and founders grow with websites, custom apps, and automations that reduce repetitive work.',
      primaryCta: 'Tell us about your idea',
      secondaryCta: 'See our work',
      imageAlt: 'Tribal Apps logo: three connected rings in teal and coral above the wordmark.',
    },
    services: {
      eyebrow: 'Services',
      title: 'What we build',
      items: [
        {
          title: 'Websites',
          description:
            'A clear website that explains what you offer, builds trust, and makes it easy for customers to get in touch.',
        },
        {
          title: 'Custom apps',
          description:
            'Booking platforms, client portals, dashboards, and internal tools designed around your workflow and the way your business operates.',
        },
        {
          title: 'Automations',
          description:
            'Connect the tools you already use and automate repetitive steps like moving data or sending routine follow-ups.',
        },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Digital products for real business needs',
      problem: 'The problem',
      built: 'What we built',
      outcome: 'Verified outcome',
      visit: 'Visit project',
      screenshots: 'Project screenshots',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
      goTo: 'Show screenshot',
    },
    reviews: {
      eyebrow: 'Client reviews',
      title: 'The people behind the projects',
      intro: 'Recommendations shared by our clients on LinkedIn.',
      screenshotAlt: 'LinkedIn recommendation from',
      enlarge: 'View full-size screenshot (opens in a new tab)',
      previous: 'Previous review',
      next: 'Next review',
      position: 'Review',
    },
    process: {
      eyebrow: 'How we work',
      title: 'From first call to launch, in three steps',
      intro:
        'Start with an early idea, a manual process, or an existing tool that no longer fits. We first understand your goals and constraints, then shape a practical next step.',
      steps: [
        {
          title: 'Understand the idea',
          description: 'We start with a call to learn what you need and where it hurts today.',
        },
        {
          title: 'Define a first version',
          description:
            'We agree on scope and priorities, then plan a first version you can actually use.',
        },
        {
          title: 'Build and launch',
          description:
            'We build in short cycles with regular demos and written updates, then launch.',
        },
      ],
      progress:
        'Review progress from wherever you are: calls when you need them, written updates along the way, and regular demos of what we have built.',
    },
    team: {
      eyebrow: 'Team',
      title: 'The people you will work with',
      remote:
        'Tribal Apps is remote-first, bringing together people with complementary skills across locations. We work closely with clients through open conversations, clear written updates, and regular demos, keeping everyone aligned from the first idea through launch.',
      linkLabel: 'Profile',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'What would you like to build?',
      intro:
        'Tell us what you want to build or improve, what is getting in the way, and what you hope to achieve. We will reply by email to discuss a practical next step.',
      name: 'Name',
      email: 'Email',
      service: 'Service (optional)',
      servicePlaceholder: 'Choose a service',
      serviceOptions: [
        { value: 'website', label: 'Website' },
        { value: 'app', label: 'Custom app' },
        { value: 'automation', label: 'Automation' },
        { value: 'unsure', label: 'Not sure yet' },
      ],
      message: 'Message',
      submit: 'Send inquiry',
      sending: 'Sending…',
      successTitle: 'Thanks! Your message is on its way.',
      successBody: 'We received your inquiry and will reply by email soon.',
      errorTitle: 'We could not send your message.',
      errorBody: 'Please try again in a moment or write to us directly.',
      errors: {
        nameLength: 'Please enter your name (2 to 100 characters).',
        emailInvalid: 'Please enter a valid email address.',
        messageLength: 'Please tell us a bit more (10 to 2000 characters).',
        server: 'Please check the highlighted fields and try again.',
      },
    },
    footer: {
      tagline: 'Remote-first digital studio.',
      rights: 'All rights reserved.',
    },
  },
  es: {
    documentTitle: 'Tribal Apps | Estudio digital que trabaja en remoto',
    metaDescription:
      'Tribal Apps es un estudio digital remoto que ayuda a pymes y emprendedores con sitios web, aplicaciones a medida y automatizaciones para simplificar el trabajo diario.',
    nav: {
      services: 'Servicios',
      work: 'Trabajos',
      reviews: 'Reseñas',
      process: 'Cómo trabajamos',
      team: 'Equipo',
      contact: 'Contacto',
      skip: 'Saltar al contenido',
      menu: 'Menú',
      home: 'Inicio de Tribal Apps',
    },
    switchLanguage: 'English',
    theme: { toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro' },
    hero: {
      eyebrow: 'Estudio digital que trabaja en remoto',
      headline: 'Dale vida a tu idea de negocio.',
      description:
        'Ayudamos a pymes y emprendedores a crecer con sitios web, aplicaciones a medida y automatizaciones que reducen tareas repetitivas.',
      primaryCta: 'Contanos tu idea',
      secondaryCta: 'Ver nuestro trabajo',
      imageAlt:
        'Logo de Tribal Apps: tres anillos conectados en verde azulado y coral sobre el nombre.',
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Qué construimos',
      items: [
        {
          title: 'Sitios web',
          description:
            'Un sitio claro que explica qué ofrecés, genera confianza y facilita que tus clientes se pongan en contacto.',
        },
        {
          title: 'Apps a medida',
          description:
            'Plataformas de reservas, portales de clientes, dashboards y herramientas internas diseñadas para tu forma de trabajar y las necesidades de tu negocio.',
        },
        {
          title: 'Automatizaciones',
          description:
            'Conectamos las herramientas que ya usás y automatizamos tareas repetitivas, como pasar datos de un sistema a otro o enviar seguimientos.',
        },
      ],
    },
    work: {
      eyebrow: 'Trabajos seleccionados',
      title: 'Productos digitales para necesidades reales',
      problem: 'El problema',
      built: 'Lo que construimos',
      outcome: 'Resultado verificado',
      visit: 'Ver proyecto',
      screenshots: 'Capturas del proyecto',
      previous: 'Captura anterior',
      next: 'Captura siguiente',
      goTo: 'Ver captura',
    },
    reviews: {
      eyebrow: 'Opiniones de clientes',
      title: 'Las personas detrás de los proyectos',
      intro: 'Recomendaciones que nuestros clientes compartieron en LinkedIn.',
      screenshotAlt: 'Recomendación en LinkedIn de',
      enlarge: 'Ver captura completa (se abre en otra pestaña)',
      previous: 'Reseña anterior',
      next: 'Reseña siguiente',
      position: 'Reseña',
    },
    process: {
      eyebrow: 'Cómo trabajamos',
      title: 'De la primera llamada al lanzamiento, en tres pasos',
      intro:
        'Podés empezar con una idea inicial, un proceso manual o una herramienta que ya no te alcanza. Primero entendemos tus objetivos y limitaciones para definir un próximo paso concreto.',
      steps: [
        {
          title: 'Entendemos la idea',
          description: 'Empezamos con una llamada para conocer lo que necesitás y qué te frena hoy.',
        },
        {
          title: 'Definimos una primera versión',
          description:
            'Acordamos el alcance y las prioridades, y planificamos una primera versión que puedas usar de verdad.',
        },
        {
          title: 'Construimos y lanzamos',
          description:
            'Trabajamos en ciclos cortos con demos periódicas y actualizaciones por escrito, y después lo publicamos.',
        },
      ],
      progress:
        'Seguí el avance desde donde estés: llamadas cuando las necesites, actualizaciones por escrito en el camino y demos periódicas de lo que vamos construyendo.',
    },
    team: {
      eyebrow: 'Equipo',
      title: 'Las personas con las que vas a trabajar',
      remote:
        'Tribal Apps trabaja en remoto y reúne personas con habilidades complementarias desde distintos lugares. Colaboramos de cerca con cada cliente mediante conversaciones abiertas, actualizaciones claras y demostraciones periódicas, para que todos avancemos en sintonía desde la primera idea hasta el lanzamiento.',
      linkLabel: 'Perfil',
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Qué te gustaría crear?',
      intro:
        'Contanos qué querés crear o mejorar, qué problema querés resolver y qué te gustaría lograr. Te respondemos por correo para conversar un próximo paso concreto.',
      name: 'Nombre',
      email: 'Correo electrónico',
      service: 'Servicio (opcional)',
      servicePlaceholder: 'Elegí un servicio',
      serviceOptions: [
        { value: 'website', label: 'Sitio web' },
        { value: 'app', label: 'App a medida' },
        { value: 'automation', label: 'Automatización' },
        { value: 'unsure', label: 'Todavía no sé' },
      ],
      message: 'Mensaje',
      submit: 'Enviar consulta',
      sending: 'Enviando…',
      successTitle: '¡Gracias! Tu mensaje ya está en camino.',
      successBody: 'Recibimos tu consulta y te respondemos por correo pronto.',
      errorTitle: 'No pudimos enviar tu mensaje.',
      errorBody: 'Probá de nuevo en un momento o escribinos directamente.',
      errors: {
        nameLength: 'Ingresá tu nombre (entre 2 y 100 caracteres).',
        emailInvalid: 'Ingresá un correo electrónico válido.',
        messageLength: 'Contanos un poco más (entre 10 y 2000 caracteres).',
        server: 'Revisá los campos marcados e intentá de nuevo.',
      },
    },
    footer: {
      tagline: 'Estudio digital que trabaja en remoto.',
      rights: 'Todos los derechos reservados.',
    },
  },
};
