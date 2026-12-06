export type Lang = 'en' | 'es';

export const LANGS: readonly Lang[] = ['en', 'es'];

export function isLang(value: string | undefined): value is Lang {
  return value === 'en' || value === 'es';
}

export const SECTION_IDS = ['services', 'work', 'process', 'team', 'contact'] as const;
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
      'Tribal Apps is a remote-first digital studio building websites, custom apps, and automations for small businesses and founders.',
    nav: {
      services: 'Services',
      work: 'Work',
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
        'We build websites, custom apps, and automations that help your business grow and give you time back.',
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
          description: 'A clear online presence and an easy way for customers to get in touch.',
        },
        {
          title: 'Custom apps',
          description:
            'Booking platforms, client portals, dashboards, and internal tools built around how you work.',
        },
        {
          title: 'Automations',
          description:
            'Integrations that connect your tools and cut repetitive work like copying data or sending routine follow-ups.',
        },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Projects we are proud of',
      problem: 'The problem',
      built: 'What we built',
      outcome: 'Verified outcome',
      visit: 'Visit project',
      screenshots: 'Project screenshots',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
      goTo: 'Show screenshot',
    },
    process: {
      eyebrow: 'How we work',
      title: 'From first call to launch, in three steps',
      intro:
        'You can start with an early idea, an existing website, or a manual process you want to improve.',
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
        'Tribal Apps is remote-first. Our team works from different locations and collaborates online with clients through calls, written updates, and regular demos.',
      linkLabel: 'Profile',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'What would you like to build?',
      intro: 'Tell us a bit about your project and we will get back to you by email.',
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
      'Tribal Apps es un estudio digital que trabaja en remoto y crea sitios web, aplicaciones a medida y automatizaciones para pymes y emprendedores.',
    nav: {
      services: 'Servicios',
      work: 'Trabajos',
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
        'Creamos sitios web, aplicaciones a medida y automatizaciones para que tu negocio crezca y vos ganes tiempo.',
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
          description: 'Una presencia online clara y una forma fácil para que tus clientes te contacten.',
        },
        {
          title: 'Apps a medida',
          description:
            'Plataformas de reservas, portales de clientes, dashboards y herramientas internas pensadas para cómo trabajás.',
        },
        {
          title: 'Automatizaciones',
          description:
            'Integraciones que conectan tus herramientas y eliminan tareas repetitivas, como copiar datos o enviar seguimientos.',
        },
      ],
    },
    work: {
      eyebrow: 'Trabajos seleccionados',
      title: 'Proyectos de los que estamos orgullosos',
      problem: 'El problema',
      built: 'Lo que construimos',
      outcome: 'Resultado verificado',
      visit: 'Ver proyecto',
      screenshots: 'Capturas del proyecto',
      previous: 'Captura anterior',
      next: 'Captura siguiente',
      goTo: 'Ver captura',
    },
    process: {
      eyebrow: 'Cómo trabajamos',
      title: 'De la primera llamada al lanzamiento, en tres pasos',
      intro:
        'Podés empezar con una idea inicial, un sitio web que ya tenés o un proceso manual que querés mejorar.',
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
        'Tribal Apps es remote-first. Nuestro equipo trabaja desde distintas ubicaciones y colabora en línea con los clientes, con llamadas, actualizaciones por escrito y demos periódicas.',
      linkLabel: 'Perfil',
    },
    contact: {
      eyebrow: 'Contacto',
      title: '¿Qué te gustaría crear?',
      intro: 'Contanos un poco sobre tu proyecto y te respondemos por correo.',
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
