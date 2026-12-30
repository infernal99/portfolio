/**
 * Fuente única de verdad del portfolio.
 *
 * Todo dato sale del CV, del `package.json` de cada proyecto o de la web
 * desplegada. Nada de métricas de negocio: si no se puede verificar, no entra.
 */

export type Lang = "es" | "en";

export const PROFILE = {
  name: "Ian Monfil",
  email: "ianmonfil2006@gmail.com",
  github: "https://github.com/infernal99",
  linkedin: "https://www.linkedin.com/in/ian-monfil-odena-806850406/",
} as const;

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

export type ProjectId = "velhoura" | "gym-tracker" | "roady";

export interface Shot {
  src: string;
  alt: Record<Lang, string>;
}

export interface Project {
  id: ProjectId;
  name: string;
  url: string;
  domain: string;
  year: string;
  /** Color de cartel: el mismo en la portada y en su sección. */
  color: string;
  /** Texto sobre ese color. */
  ink: string;
  stack: string[];
  /** "web" es una captura apaisada; "phone", pantallas de móvil. */
  format: "web" | "phone";
  shots: Shot[];
}

export const PROJECTS: Project[] = [
  {
    id: "velhoura",
    name: "Velhoura",
    url: "https://www.velhoura.com/",
    domain: "velhoura.com",
    year: "2025",
    color: "#2b5bff",
    ink: "#ffffff",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Stripe", "Resend"],
    format: "web",
    shots: [
      {
        src: "/projects/velhoura.webp",
        alt: { es: "Portada de velhoura.com", en: "velhoura.com home page" },
      },
    ],
  },
  {
    id: "gym-tracker",
    name: "Gym Tracker",
    url: "https://gym-tracker-teal-xi.vercel.app/",
    domain: "gym-tracker-teal-xi.vercel.app",
    year: "2026",
    color: "#dcff3d",
    ink: "#111111",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Recharts", "MediaPipe", "Zod"],
    format: "phone",
    shots: [
      {
        src: "/projects/gym-exercise.webp",
        alt: {
          es: "Ficha del press banca con récord, volumen y evolución",
          en: "Bench press page with record, volume and progress",
        },
      },
      {
        src: "/projects/gym-stats.webp",
        alt: {
          es: "Estadísticas por grupo muscular sobre un modelo anatómico",
          en: "Muscle group statistics on an anatomical model",
        },
      },
      {
        src: "/projects/gym-library.webp",
        alt: { es: "Biblioteca de ejercicios", en: "Exercise library" },
      },
    ],
  },
  {
    id: "roady",
    name: "Roady",
    url: "https://drivy-rho.vercel.app/",
    domain: "drivy-rho.vercel.app",
    year: "2026",
    color: "#ff7bd0",
    ink: "#111111",
    stack: ["React", "Vite", "TypeScript", "Supabase", "Zustand", "Stripe", "Web Push", "PWA"],
    format: "phone",
    shots: [
      {
        src: "/projects/roady-home.webp",
        alt: {
          es: "Camino de aprendizaje con el progreso hacia el examen",
          en: "Learning path with progress towards the exam",
        },
      },
      {
        src: "/projects/roady-feedback.webp",
        alt: {
          es: "Respuesta correcta con su explicación",
          en: "Correct answer with its explanation",
        },
      },
      {
        src: "/projects/roady-path.webp",
        alt: { es: "Lecciones de señales", en: "Road sign lessons" },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Trayectoria                                                         */
/* ------------------------------------------------------------------ */

export type MilestoneId =
  | "smx"
  | "vimtech"
  | "daw"
  | "velhoura"
  | "worldline"
  | "tecnocampus";

export interface Milestone {
  id: MilestoneId;
  kind: "education" | "work" | "studio";
  /** Año con decimales, para situar la barra en el eje. */
  from: number;
  /** null = sigue en marcha: la barra llega al final del eje. */
  to: number | null;
}

export const AXIS = { start: 2022, end: 2027 };

export const MILESTONES: Milestone[] = [
  { id: "smx", kind: "education", from: 2022.7, to: 2024.45 },
  { id: "vimtech", kind: "work", from: 2023.5, to: 2024.08 },
  { id: "daw", kind: "education", from: 2024.7, to: 2026.45 },
  { id: "velhoura", kind: "studio", from: 2025, to: null },
  { id: "worldline", kind: "work", from: 2025.75, to: 2026.5 },
  { id: "tecnocampus", kind: "education", from: 2026.7, to: null },
];

/* ------------------------------------------------------------------ */
/* Stack                                                               */
/* ------------------------------------------------------------------ */

export type StackId = "frontend" | "backend" | "tools";

export const STACK: { id: StackId; items: string[] }[] = [
  {
    id: "frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Motion", "Three.js"],
  },
  {
    id: "backend",
    items: ["Supabase", "PHP", "Python", "MySQL", "REST", "Stripe"],
  },
  { id: "tools", items: ["Git", "GitHub", "Vercel", "Vite", "PWA", "Scrum"] },
];

/* ------------------------------------------------------------------ */
/* Textos                                                              */
/* ------------------------------------------------------------------ */

export interface Dictionary {
  meta: { title: string; description: string };
  skip: string;
  nav: { work: string; path: string; contact: string; label: string; toggle: string };
  hero: { role: string; lead: string };
  work: {
    title: string;
    visit: string;
    role: string;
    status: string;
    madeWith: string;
    projects: Record<
      ProjectId,
      { short: string; tagline: string; body: string; role: string; status: string }
    >;
  };
  path: {
    lines: string[];
    items: Record<MilestoneId, { title: string; place: string; period: string; detail: string }>;
  };
  stack: { title: string; groups: Record<StackId, string>; languages: string };
  contact: {
    title: string;
    intro: string;
    write: string;
    footer: string;
    top: string;
    close: string;
    form: {
      intro: string;
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      ok: string;
      /** Mensajes por código de error devuelto por la server action. */
      errors: Record<string, string>;
    };
  };
}

const es: Dictionary = {
  meta: {
    title: "Ian Monfil, desarrollador fullstack",
    description:
      "Desarrollador fullstack de Premià de Mar. Prácticas en Worldline y cofundador de Velhoura, donde construyo productos digitales de principio a fin.",
  },
  skip: "Saltar al contenido",
  nav: {
    work: "Proyectos",
    path: "Trayectoria",
    contact: "Contacto",
    label: "Principal",
    toggle: "Cambiar a inglés",
  },
  hero: {
    role: "Desarrollador fullstack en Barcelona",
    lead: "Construyo productos digitales de principio a fin.",
  },
  work: {
    title: "Proyectos",
    visit: "Visitar",
    role: "Rol",
    status: "Estado",
    madeWith: "Hecho con",
    projects: {
      velhoura: {
        short: "Mi estudio digital",
        tagline: "El estudio desde el que construyo todo lo demás.",
        body: "Lo fundamos dos socios. Diseñamos y construimos webs, tiendas y aplicaciones para otros, y lanzamos productos propios. Gym Tracker y Roady salieron de aquí.",
        role: "Cofundador y desarrollador",
        status: "En producción",
      },
      "gym-tracker": {
        short: "Entrenos, progreso y retos",
        tagline: "Tus entrenos, convertidos en progreso que se ve.",
        body: "Registra cada sesión, calcula tus récords y enseña qué músculos has trabajado sobre un modelo anatómico. Los logros y los retos entre amigos ponen la motivación.",
        role: "Desarrollo fullstack",
        status: "En desarrollo activo",
      },
      roady: {
        short: "El teórico del permiso B",
        tagline: "Aprobar el teórico entendiendo lo que estudias.",
        body: "Las preguntas se redactan a partir de normativa y fuentes oficiales, y cada una enlaza a la suya. La repetición espaciada decide qué toca repasar hoy.",
        role: "Desarrollo fullstack y contenido",
        status: "En desarrollo activo",
      },
    },
  },
  path: {
    lines: [
      "Empecé abriendo ordenadores.",
      "Aprendí a escribir el software que corre dentro.",
      "Ahora construyo los productos que la gente usa.",
    ],
    items: {
      smx: {
        title: "Grado Medio en Sistemas Microinformáticos y Redes",
        place: "Escola Pia Santa Anna, Mataró",
        period: "2022 a 2024",
        detail: "Hardware, sistemas y redes: cómo funciona una máquina antes de programarla.",
      },
      vimtech: {
        title: "Técnico informático en prácticas",
        place: "Vimtech, El Masnou",
        period: "Julio de 2023 a enero de 2024",
        detail: "Reparación de equipos, diagnóstico de hardware y atención al cliente.",
      },
      daw: {
        title: "Grado Superior en Desarrollo de Aplicaciones Web",
        place: "Escola Pia Santa Anna, Mataró",
        period: "2024 a 2026",
        detail: "El salto al software: desarrollo web fullstack y bases de datos.",
      },
      velhoura: {
        title: "Cofundador y desarrollador",
        place: "Velhoura",
        period: "Desde 2025",
        detail: "Un estudio de dos socios, con clientes y con productos propios.",
      },
      worldline: {
        title: "Desarrollador fullstack en prácticas",
        place: "Worldline, Barcelona",
        period: "Octubre de 2025 a junio de 2026",
        detail: "Ocho meses con React, Next.js y APIs REST en producción, con Scrum y revisión de código.",
      },
      tecnocampus: {
        title: "Ingeniería Informática",
        place: "Tecnocampus, Mataró",
        period: "Desde 2026",
        detail: "Los fundamentos que sostienen todo lo anterior, mientras sigo construyendo.",
      },
    },
  },
  stack: {
    title: "Con qué trabajo",
    groups: {
      frontend: "Lo que se ve",
      backend: "Lo que hay detrás",
      tools: "Con lo que llega a producción",
    },
    languages: "Hablo catalán y castellano como lenguas maternas, e inglés con nivel B1.",
  },
  contact: {
    title: "Construyamos algo.",
    intro:
      "Busco equipos donde el código se revisa, se discute y se lanza. Si tienes un proyecto o una oportunidad, cuéntamelo.",
    write: "Escríbeme",
    footer: "Diseñado y desarrollado por Ian Monfil, 2026",
    top: "Volver arriba",
    close: "Cerrar",
    form: {
      intro: "Te respondo al correo desde el que escribas.",
      name: "Nombre",
      email: "Tu email",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando…",
      ok: "Mensaje enviado. Te respondo en cuanto lo lea.",
      errors: {
        invalid_name: "Escribe tu nombre.",
        invalid_email: "Revisa el correo: no parece válido.",
        invalid_message: "Escribe un mensaje de al menos 10 caracteres.",
        not_configured: "El formulario aún no puede enviar. Escríbeme a",
        send_failed: "No se ha podido enviar. Escríbeme a",
      },
    },
  },
};

const en: Dictionary = {
  meta: {
    title: "Ian Monfil, fullstack developer",
    description:
      "Fullstack developer from Premià de Mar, Spain. Interned at Worldline and co-founded Velhoura, where I build digital products end to end.",
  },
  skip: "Skip to content",
  nav: {
    work: "Work",
    path: "Path",
    contact: "Contact",
    label: "Main",
    toggle: "Switch to Spanish",
  },
  hero: {
    role: "Fullstack developer in Barcelona",
    lead: "I build digital products end to end.",
  },
  work: {
    title: "Work",
    visit: "Visit",
    role: "Role",
    status: "Status",
    madeWith: "Made with",
    projects: {
      velhoura: {
        short: "My digital studio",
        tagline: "The studio everything else is built from.",
        body: "Two of us founded it. We design and build websites, shops and apps for others, and launch products of our own. Gym Tracker and Roady both started here.",
        role: "Co-founder and developer",
        status: "Live",
      },
      "gym-tracker": {
        short: "Workouts, progress, challenges",
        tagline: "Your workouts, turned into progress you can see.",
        body: "It logs every session, works out your records and shows which muscles you trained on an anatomical model. Achievements and challenges between friends keep you going.",
        role: "Fullstack development",
        status: "In active development",
      },
      roady: {
        short: "The Spanish driving theory test",
        tagline: "Pass the theory test by understanding it.",
        body: "Questions are written from regulations and official sources, and each one links to its own. Spaced repetition decides what you should review today.",
        role: "Fullstack development and content",
        status: "In active development",
      },
    },
  },
  path: {
    lines: [
      "I started by opening up computers.",
      "Then I learned to write the software running inside.",
      "Now I build the products people use.",
    ],
    items: {
      smx: {
        title: "Vocational degree in Computer Systems and Networks",
        place: "Escola Pia Santa Anna, Mataró",
        period: "2022 to 2024",
        detail: "Hardware, systems and networks: how a machine works before programming it.",
      },
      vimtech: {
        title: "IT technician, internship",
        place: "Vimtech, El Masnou",
        period: "July 2023 to January 2024",
        detail: "Computer repair, hardware diagnostics and customer support.",
      },
      daw: {
        title: "Higher vocational degree in Web Application Development",
        place: "Escola Pia Santa Anna, Mataró",
        period: "2024 to 2026",
        detail: "The jump into software: fullstack web development and databases.",
      },
      velhoura: {
        title: "Co-founder and developer",
        place: "Velhoura",
        period: "Since 2025",
        detail: "A two-person studio with clients and products of its own.",
      },
      worldline: {
        title: "Fullstack developer, internship",
        place: "Worldline, Barcelona",
        period: "October 2025 to June 2026",
        detail: "Eight months with React, Next.js and REST APIs in production, with Scrum and code review.",
      },
      tecnocampus: {
        title: "Computer Engineering degree",
        place: "Tecnocampus, Mataró",
        period: "Since 2026",
        detail: "The fundamentals under all of the above, while I keep building.",
      },
    },
  },
  stack: {
    title: "What I work with",
    groups: {
      frontend: "What you see",
      backend: "What sits behind it",
      tools: "What gets it to production",
    },
    languages: "I speak Catalan and Spanish natively, and English at B1 level.",
  },
  contact: {
    title: "Let’s build something.",
    intro:
      "I’m looking for teams where code gets reviewed, discussed and shipped. If you have a project or an opening, tell me about it.",
    write: "Write to me",
    footer: "Designed and developed by Ian Monfil, 2026",
    top: "Back to top",
    close: "Close",
    form: {
      intro: "I’ll reply to the address you write from.",
      name: "Name",
      email: "Your email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      ok: "Message sent. I’ll reply as soon as I read it.",
      errors: {
        invalid_name: "Enter your name.",
        invalid_email: "Check the email address: it doesn’t look valid.",
        invalid_message: "Write a message of at least 10 characters.",
        not_configured: "The form can’t send yet. Email me at",
        send_failed: "It couldn’t be sent. Email me at",
      },
    },
  },
};

export const DICTIONARIES: Record<Lang, Dictionary> = { es, en };
