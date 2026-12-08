export type Lang = 'es' | 'en';

export interface ContactConfig {
  fullName: string;
  unixCommand: string;
  manualSection: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  githubHandle: string;
  pypiUrl: string;
  linkedinUrl: string;
  linkedinLabel: string;
  websiteUrl: string;
  websiteLabel: string;
  osRelease: string;
}

export interface LanguagePill {
  id: string;
  code: string;
  label: string;
  tier: 'production' | 'experimental';
  freq: number;
  context: Record<Lang, string>;
}

export interface HeroHighlight {
  metric: Record<Lang, string>;
  label: Record<Lang, string>;
  /** Etiqueta corta opcional (p. ej. "demo en vivo"). No altera la cifra. */
  badge?: Record<Lang, string>;
}

export interface ExperienceItem {
  id: string;
  period: Record<Lang, string>;
  role: Record<Lang, string>;
  organization: Record<Lang, string>;
  location: string;
  langs: string[];
  flags: string[];
  summary: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
}

export interface ImplementationItem {
  id: string;
  manRef: string;
  title: Record<Lang, string>;
  repoLabel: string;
  repoUrl?: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  year: string;
  langs: string[];
  stack: string[];
  privateRepo?: boolean;
  synopsis: Record<Lang, string>;
  architecture: Record<Lang, string[]>;
  verificationProof: string;
}

// [TODO] Sección de HABILIDADES TÉCNICAS / CAPABILITIES eliminada a petición de revisión:
// se consolidó lo único que aportaba (Fernet/JWT, Astro, MySQL, GitHub Actions) dentro de la
// matriz políglota de lenguajes/tecnologías (LANGUAGES_MATRIX) y en las etiquetas por proyecto.

export interface EducationItem {
  period: Record<Lang, string>;
  degree: Record<Lang, string>;
  institution: Record<Lang, string>;
  notes?: Record<Lang, string>;
}

export interface OtherProject {
  id: string;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
}

/**
 * ============================================================================
 * ARCHIVO CENTRAL DE DATOS — EDITA AQUÍ TUS DATOS PERSONALES REALES
 * ============================================================================
 * Todos los logros técnicos, sistemas hospitalarios en producción, modelos IA
 * (MLP y YOLOv8), paquetes de PyPI y pruebas de código están verificados.
 *
 * PENDIENTES que NO se inventan (deben pedirse a Zaid):
 *   - Certificaciones/cursos ... aún no proporcionados
 */
export const CONTACT: ContactConfig = {
  fullName: 'Zaid Yoharam González Báez',
  unixCommand: 'zaid',
  manualSection: 'ZAID(1)',
  location: 'Jalisco, México',
  email: 'zaidgonzalezbaez@gmail.com',
  phone: '33 3033 3699',
  phoneHref: 'tel:+523330333699',
  githubUrl: 'https://github.com/yoharam',
  githubHandle: 'github.com/yoharam',
  pypiUrl: 'https://pypi.org/project/aether-linux/',
  linkedinUrl: 'https://www.linkedin.com/in/zaid-gonzalez-3a85012b4/',
  linkedinLabel: 'linkedin.com/in/zaid-gonzalez-3a85012b4',
  websiteUrl: 'https://yoharam.github.io/zaid-cv/',
  websiteLabel: 'yoharam.github.io/zaid-cv',
  osRelease: 'Debian GNU/Linux · Manual 2026.12',
};

/**
 * Matriz completa de lenguajes y tecnologías usadas en tus repositorios,
 * separando honestamente los de producción/proyectos reales de los que están
 * en exploración/aprendizaje (Rust y Java). Aquí se consolidó lo que antes
 * vivía en CAPABILITIES (Fernet/JWT, Astro, MySQL, GitHub Actions).
 */
export const LANGUAGES_MATRIX: LanguagePill[] = [
  {
    id: 'go',
    code: '01',
    label: 'Go (Golang)',
    tier: 'production',
    freq: 261.63,
    context: {
      es: 'Servicios backend en operación hospitalaria (Clasificador_Tickets)',
      en: 'Hospital production backend services (Clasificador_Tickets)',
    },
  },
  {
    id: 'python',
    code: '02',
    label: 'Python',
    tier: 'production',
    freq: 293.66,
    context: {
      es: 'Red neuronal MLP, Aether CLI (PyPI), API_EPP (YOLOv8), Gestelum y Gestor',
      en: 'MLP neural net, Aether CLI (PyPI), API_EPP (YOLOv8), Gastelum & Gestor',
    },
  },
  {
    id: 'typescript',
    code: '03',
    label: 'TypeScript',
    tier: 'production',
    freq: 329.63,
    context: {
      es: 'Correspondencia Administrativa, skill_link, TriaCare, ReceiptIA, SICAT y ALSA POS',
      en: 'Administrative Correspondence, skill_link, TriaCare, ReceiptIA, SICAT & ALSA POS',
    },
  },
  {
    id: 'javascript',
    code: '04',
    label: 'JavaScript (ESM)',
    tier: 'production',
    freq: 392.0,
    context: {
      es: 'CIASISSSTE 2026 (~200 asistentes), bitacoras_radioterapia y AegisPazz',
      en: 'CIASISSSTE 2026 (~200 attendees), bitacoras_radioterapia & AegisPazz',
    },
  },
  {
    id: 'php',
    code: '05',
    label: 'PHP 8.2 / Blade',
    tier: 'production',
    freq: 440.0,
    context: {
      es: 'Plataforma clínica de Eventos Adversos y Centinela (Laravel 12 + Livewire 4)',
      en: 'Adverse & Sentinel Clinical Event platform (Laravel 12 + Livewire 4)',
    },
  },
  {
    id: 'sql',
    code: '06',
    label: 'SQL / PLpgSQL',
    tier: 'production',
    freq: 493.88,
    context: {
      es: 'PostgreSQL / PLpgSQL (Clasificador_Tickets), SQLite nativo (Radioterapia) y MySQL',
      en: 'PostgreSQL / PLpgSQL (Clasificador_Tickets), native SQLite (Radiotherapy) & MySQL',
    },
  },
  {
    id: 'shell',
    code: '07',
    label: 'Bash / PowerShell',
    tier: 'production',
    freq: 523.25,
    context: {
      es: 'Automatización Linux (sysctl/journald en Aether) e instaladores WinGet en Radioterapia',
      en: 'Linux automation (sysctl/journald in Aether) & WinGet installers in Radiotherapy',
    },
  },
  {
    id: 'glsl',
    code: '08',
    label: 'GLSL (Shaders)',
    tier: 'production',
    freq: 587.33,
    context: {
      es: 'Fragment/Vertex shaders sobre OGL en bitacoras_radioterapia y grano óptico 12fps',
      en: 'OGL Fragment/Vertex shaders in bitacoras_radioterapia & 12fps optical grain',
    },
  },
  {
    id: 'html-css',
    code: '09',
    label: 'HTML5 / CSS3',
    tier: 'production',
    freq: 659.25,
    context: {
      es: 'Maquetación semántica, Tailwind CSS 4, animaciones steps() y hojas @media print ATS',
      en: 'Semantic markup, Tailwind CSS 4, frame-stepped animations & ATS @media print',
    },
  },
  {
    id: 'rust',
    code: 'EXP',
    label: 'Rust [learning]',
    tier: 'experimental',
    freq: 739.99,
    context: {
      es: 'En aprendizaje activo: exploración de sistemas Linux, CLI y compilación a WebAssembly',
      en: 'Actively learning: exploring Linux systems tooling and WebAssembly compilation',
    },
  },
  {
    id: 'java',
    code: 'LAB',
    label: 'Java [fundamentos]',
    tier: 'experimental',
    freq: 783.99,
    context: {
      es: 'Prácticas académicas y fundamentos POO (repo Aprendiendo_Java)',
      en: 'OOP foundations and academic practice (Aprendiendo_Java repo)',
    },
  },
  {
    id: 'fernet-jwt',
    code: '10',
    label: 'Fernet / JWT',
    tier: 'production',
    freq: 698.46,
    context: {
      es: 'Cifrado simétrico Fernet y JWT en Gestor / AegisPazz (Python, cryptography, PyJWT)',
      en: 'Fernet symmetric encryption & JWT in Gestor / AegisPazz (Python, cryptography, PyJWT)',
    },
  },
  {
    id: 'astro',
    code: '11',
    label: 'Astro 5',
    tier: 'production',
    freq: 880.0,
    context: {
      es: 'Sitio estático de este CV (Astro 5, 0 cold-starts) y compilación de la animación 1-bit',
      en: 'Static site of this CV (Astro 5, zero cold-starts) and 1-bit animation build',
    },
  },
  {
    id: 'mysql',
    code: '12',
    label: 'MySQL',
    tier: 'production',
    freq: 987.77,
    context: {
      es: 'MySQL en despliegues e inventarios de hemodiálisis (CENSO / SIGH)',
      en: 'MySQL in hemodialysis inventory deployments (CENSO / SIGH)',
    },
  },
  {
    id: 'github-actions',
    code: '13',
    label: 'GitHub Actions',
    tier: 'production',
    freq: 1046.5,
    context: {
      es: 'Pipelines CI/CD de instaladores y releases (PyPI / WinGet)',
      en: 'CI/CD pipelines for installers and releases (PyPI / WinGet)',
    },
  },
];

export const UI_LABELS = {
  es: {
    manualCenterTitle: 'Manual Experimental de Ingeniería de Sistemas // 12 FPS',
    toolbarJump: {
      name: 'NAME',
      langs: 'LANGS',
      exp: 'EXP',
      impl: 'IMPL',
      stack: 'STACK',
    },
    ttyButton: '~ tty',
    audioOff: '♪ 0dB',
    audioOn: '♪ SYNTH',
    langSwitchTitle: 'Cambiar idioma a Inglés (--lang=en)',
    themeSwitchTitle: 'Alternar papel técnico / fósforo oscuro',
    pdfButton: '↓ PDF',
    pdfButtonTitle: 'Descargar hoja técnica PDF optimizada para ATS',
    figureCaption: 'FIG.01 // BAYER 1-BIT · 12 FPS [steps(8)]',
    pauseAnim: 'PAUSA',
    playAnim: '12 FPS',
    filterHint: 'Pulsa un lenguaje para aislar la señal en proyectos · [ESC / TODOS] limpia el filtro',
    filterReset: 'TODOS',
    tierProdLabel: 'PRODUCCIÓN & PROYECTOS VERIFICADOS',
    tierExpLabel: 'EXPLORACIÓN / APRENDIZAJE HONESTO',
    sections: {
      name: 'NAME',
      synopsis: 'SYNOPSIS',
      description: 'DESCRIPTION',
      languages: 'POLYGLOT SIGNAL MATRIX / LENGUAJES UTILIZADOS',
      highlights: 'PRODUCTION TELEMETRY / IMPACTO EN PRODUCCIÓN',
      experience: 'EXPERIENCE / EXPERIENCIA PROFESIONAL',
      implementations: 'IMPLEMENTATIONS / PROYECTOS VERIFICADOS',
      otherProjects: 'OTROS PROYECTOS / OTHER PROJECTS',
      education: 'EDUCATION / EDUCACIÓN',
      colophon: 'COLOPHON / ARQUITECTURA DE ESTE MANUAL',
      seeAlso: 'SEE ALSO & CONTACTO',
    },
    evidencePrefix: 'Evidencia:',
    proofPrefix: 'Verificación:',
    printQrCaption: 'Versión interactiva + consola:',
  },
  en: {
    manualCenterTitle: 'Experimental Systems Engineering Manual // 12 FPS',
    toolbarJump: {
      name: 'NAME',
      langs: 'LANGS',
      exp: 'EXP',
      impl: 'IMPL',
      stack: 'STACK',
    },
    ttyButton: '~ tty',
    audioOff: '♪ 0dB',
    audioOn: '♪ SYNTH',
    langSwitchTitle: 'Switch language to Spanish (--lang=es)',
    themeSwitchTitle: 'Toggle technical paper / dark phosphor',
    pdfButton: '↓ PDF',
    pdfButtonTitle: 'Download clean ATS-optimized PDF datasheet',
    figureCaption: 'FIG.01 // 1-BIT BAYER · 12 FPS [steps(8)]',
    pauseAnim: 'PAUSE',
    playAnim: '12 FPS',
    filterHint: 'Click a language pill to isolate signal across projects · [ESC / ALL] resets',
    filterReset: 'ALL',
    tierProdLabel: 'PRODUCTION & VERIFIED REPOSITORIES',
    tierExpLabel: 'EXPERIMENTAL / CURRENTLY LEARNING',
    sections: {
      name: 'NAME',
      synopsis: 'SYNOPSIS',
      description: 'DESCRIPTION',
      languages: 'POLYGLOT SIGNAL MATRIX / LANGUAGES USED',
      highlights: 'PRODUCTION TELEMETRY / KEY IMPACT',
      experience: 'EXPERIENCE',
      implementations: 'IMPLEMENTATIONS / VERIFIED PROJECTS',
      otherProjects: 'OTHER PROJECTS',
      education: 'EDUCATION',
      colophon: 'COLOPHON / MANUAL ARCHITECTURE',
      seeAlso: 'SEE ALSO & CONTACT',
    },
    evidencePrefix: 'Evidence:',
    proofPrefix: 'Verification:',
    printQrCaption: 'Interactive manual + shell:',
  },
} as const;

export const HERO_CONTENT = {
  es: {
    nameLine:
      'zaid-yoharam — Desarrollador Full-Stack & de Sistemas · Estudiante de Ingeniería en Sistemas Computacionales (ITN) · Software Hospitalario Crítico (ISSSTE), IA Aplicada (MLP / YOLOv8), Go, Python, TypeScript y Linux',
    synopsisCommand: 'zaid',
    synopsisArgs: [
      '[--role fullstack|backend|systems]',
      '[--stack go,python,ts,js,php,sql,glsl]',
      '[--ai mlp-classifier|yolov8-cv]',
      '[--target hospital-lan|live-production]',
      '[--status estudiante-en-curso]',
    ],
    descriptionParagraphs: [
      'Estudiante de Ingeniería en Sistemas Computacionales (ITN, 2021–presente) con experiencia real llevando software crítico a operación hospitalaria (ISSSTE / HR-HAE Tlajomulco): desde un sistema de tickets con Inteligencia Artificial usado en el hospital —construido en Go, Python y React con una red neuronal Perceptrón Multicapa (MLP) para clasificación automática, con precisión de 92.7 % sobre 4,700 tickets reales de soporte— y la plataforma del Congreso Médico CIASISSSTE 2026 (~200 asistentes con certificados en tiempo real), hasta bitácoras clínicas autónomas en LAN para Radioterapia y vigilancia de eventos adversos/centinela.',
      'Combina arquitectura políglota y seguridad aplicada: servicios concurrentes en Go, inferencia neuronal en Python, interfaces reactivas modernas, autenticación endurecida (scrypt + timingSafeEqual, PBKDF2/Fernet), auditoría inmutable con IP firmada por HMAC detrás de proxy, control granular RBAC y desarrollo actual de arquitecturas de microservicios en TypeScript (SICAT).',
      'Autor open-source en el ecosistema GNU/Linux con el paquete aether-linux publicado en PyPI, creador de motores de visión artificial multi-cámara con YOLOv8 + WebSockets, y apasionado de cruzar precisión de sistemas Unix con shaders GLSL (ogl), síntesis óptica de sonido y animación experimental.',
    ],
  },
  en: {
    nameLine:
      'zaid-yoharam — Full-Stack & Systems Developer · Computer Systems Engineering Student (ITN) · Critical Hospital Software (ISSSTE), Applied AI (MLP / YOLOv8), Go, Python, TypeScript & Linux',
    synopsisCommand: 'zaid',
    synopsisArgs: [
      '[--role fullstack|backend|systems]',
      '[--stack go,python,ts,js,php,sql,glsl]',
      '[--ai mlp-classifier|yolov8-cv]',
      '[--target hospital-lan|live-production]',
      '[--status student-in-progress]',
    ],
    descriptionParagraphs: [
      'Computer Systems Engineering student (ITN, 2021–present) with proven production experience shipping critical hospital software (ISSSTE / HR-HAE Tlajomulco): from an AI-powered hospital ticketing platform built in Go, Python, and React using a feedforward Multilayer Perceptron (MLP) neural network for automatic ticket classification — achieving 92.7 % accuracy over 4,700 real hospital support tickets — and the live CIASISSSTE 2026 Medical Congress system (~200 attendees with real-time certificate issuance), to offline-capable LAN Radiotherapy logbooks and sentinel patient-safety platforms.',
      'Pairs polyglot backend engineering with defense-in-depth security: Go services, Python neural inference, hardened authentication (scrypt + timingSafeEqual, PBKDF2/Fernet), immutable audit trails with HMAC-signed proxy client-IP verification, module-scoped RBAC, and ongoing TypeScript microservice architecture development (SICAT).',
      'Published open-source GNU/Linux author (aether-linux on PyPI), developer of live multi-camera YOLOv8 + WebSocket computer-vision services, and practitioner of Unix minimalism, GLSL shaders (ogl), optical Web Audio synthesis, and frame-by-frame experimental animation.',
    ],
  },
};

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    metric: {
      es: '~200 asistentes en vivo',
      en: '~200 live attendees',
    },
    label: {
      es: 'Congreso Médico CIASISSSTE 2026 operado en tiempo real con validación de asistencia y emisión instantánea de constancias.',
      en: 'CIASISSSTE 2026 Medical Congress operated live with attendance check-in and real-time digital certificate issuance.',
    },
  },
  {
    metric: {
      es: '4,700 tickets · 92.7 % accuracy (hold-out)',
      en: '4,700 tickets · 92.7 % accuracy (hold-out)',
    },
    label: {
      es: 'Clasificador MLP (Go + Python) entrenado y evaluado con 4,700 tickets reales de soporte hospitalario; 92.7 % accuracy sobre test set hold-out separado.',
      en: 'MLP classifier (Go + Python) trained and evaluated on 4,700 real hospital support tickets; 92.7 % accuracy on held-out test set.',
    },
    badge: {
      es: 'demo en vivo',
      en: 'live demo',
    },
  },
  {
    metric: {
      es: '~30 usuarios diarios',
      en: '~30 daily users',
    },
    label: {
      es: 'SICAT (sicat-web + sicat-api en TypeScript) es alimentado por ~30 personas a diario en operación hospitalaria.',
      en: 'SICAT (sicat-web + sicat-api in TypeScript) is used by ~30 people every day in live hospital operation.',
    },
  },
  {
    metric: {
      es: '6 capturan · 10 consultan',
      en: '6 log · 10 view',
    },
    label: {
      es: 'Bitácora de Radioterapia: 6 personas capturan pacientes y 10 más la consultan en LAN hospitalaria sin internet.',
      en: 'Radiotherapy logbook: 6 staff capture patient data and 10 more consult it over offline hospital LAN.',
    },
  },
  {
    metric: {
      es: 'PyPI v1.0.3',
      en: 'PyPI v1.0.3',
    },
    label: {
      es: 'Autor de aether-linux en PyPI: `pip install aether-linux` para telemetría y mantenimiento en GNU/Linux.',
      en: 'Author of aether-linux on PyPI: `pip install aether-linux` for Linux telemetry & maintenance.',
    },
  },
  {
    metric: {
      es: 'YOLOv8 + WebSockets',
      en: 'YOLOv8 + WebSockets',
    },
    label: {
      es: 'WorkCare (API_EPP): detección multi-cámara en vivo de Equipo de Protección Personal con FastAPI y YOLOv8.',
      en: 'WorkCare (API_EPP): live multi-camera PPE detection via FastAPI & YOLOv8 WebSockets.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'issste-systems',
    period: {
      es: '2025 — Presente',
      en: '2025 — Present',
    },
    role: {
      es: 'Desarrollador Full-Stack de Sistemas Institucionales',
      en: 'Full-Stack Institutional Systems Developer',
    },
    organization: {
      es: 'Sistemas Hospitalarios e Institucionales · ISSSTE (HR / HAE Tlajomulco)',
      en: 'Healthcare & Institutional Systems · ISSSTE (Regional / High-Specialty Hospital Tlajomulco)',
    },
    location: 'Jalisco, MX',
    langs: ['go', 'python', 'typescript', 'javascript', 'php', 'sql', 'shell', 'glsl', 'html-css'],
    flags: [
      'Go (Golang)',
      'Python (MLP)',
      'TypeScript',
      'React 19 / Next.js 16',
      'Express 5',
      'Laravel 12',
      'PostgreSQL / SQLite',
      'GLSL (OGL)',
    ],
    summary: {
      es: 'Diseño, desarrollo y operación en producción de sistemas clínicos, mesas de ayuda con IA y plataformas de eventos médicos en entorno hospitalario real, además del diseño en curso de arquitecturas de microservicios.',
      en: 'End-to-end engineering and live operation of clinical systems, AI-driven hospital ticketing, and medical-congress platforms, alongside ongoing microservice architecture development.',
    },
    bullets: {
      es: [
        'Desarrollé e implementé en el hospital el Sistema Clasificador de Tickets con IA (Go, Python, React y PostgreSQL/PLpgSQL), integrando un Perceptrón Multicapa (MLP, red neuronal feedforward) para clasificar y canalizar incidencias automáticamente.',
        'El clasificador MLP fue entrenado y evaluado con 4,700 tickets reales de soporte hospitalario, alcanzando 92.7 % accuracy sobre test set hold-out separado.',
        'Construí y operé en producción CIASISSSTE 2026 para el Congreso Médico 2026 (~200 participantes), automatizando registro, validación de asistencia y emisión de certificados digitales en tiempo real.',
        'Arquitecté la Bitácora Clínica de Radioterapia (Next.js 16, React 19, Express 5, node:sqlite) para operación autónoma en LAN sin internet, con hashing scrypt + timingSafeEqual, auditoría inmutable con IP firmada por HMAC e integración API personal.v1 (SIPAC). La usan 6 personas que capturan y 10 que la consultan a diario.',
        'Desarrollé la plataforma de Notificación de Eventos Adversos y Centinela (Laravel 12, Livewire 4, Spatie Permission) junto con su tablero directivo de analítica clínica (Python, Streamlit, Plotly) para caídas, IAAS y medicación.',
        'Desarrollé sistemas internos de Gestión de Correspondencia Administrativa y Asistencia, y participo en la construcción de SICAT (sicat-web y sicat-api en TypeScript para comunicación entre microservicios), plataforma alimentada por ~30 personas a diario en operación hospitalaria.',
      ],
      en: [
        'Built and deployed an AI-powered Hospital Ticket Classification platform (Go, Python, React, PostgreSQL/PLpgSQL) used in hospital operations, integrating a feedforward Multilayer Perceptron (MLP) neural network to classify incoming support tickets.',
        'The MLP classifier was trained and evaluated on 4,700 real hospital support tickets, reaching 92.7 % accuracy on a held-out test set.',
        'Developed and operated CIASISSSTE 2026 in live production for the 2026 Medical Congress (~200 attendees), automating check-in verification and real-time digital certificate issuance.',
        'Engineered the Radiotherapy Patient Logbook (Next.js 16, React 19, Express 5, node:sqlite) for offline-capable hospital LAN operation with scrypt + timingSafeEqual auth, HMAC-signed IP audit trails, and SIPAC personal.v1 integration. Used by 6 staff who capture and 10 who consult it daily.',
        'Delivered the Adverse & Sentinel Clinical Event Reporting platform (Laravel 12, Livewire 4, Spatie Permission) paired with an executive analytics dashboard (Python, Streamlit, Plotly) tracking falls, HAIs (IAAS), and medication safety.',
        'Built Administrative Correspondence and Staff Attendance systems, and currently developing SICAT (sicat-web & sicat-api in TypeScript for inter-microservice communication), a platform used by ~30 people every day in live hospital operation.',
      ],
    },
  },
  {
    id: 'independent-oss',
    period: {
      es: '2024 — Presente',
      en: '2024 — Present',
    },
    role: {
      es: 'Desarrollador de Software Independiente & Autor Open Source',
      en: 'Independent Software Developer & Open-Source Author',
    },
    organization: {
      es: 'Visión Artificial, Ciberseguridad y Ecosistema GNU/Linux',
      en: 'Computer Vision, Cybersecurity & GNU/Linux Ecosystem',
    },
    location: 'Jalisco, MX',
    langs: ['python', 'typescript', 'javascript', 'sql', 'shell', 'html-css', 'rust', 'fernet-jwt'],
    flags: ['Python 3.12', 'FastAPI', 'YOLOv8', 'WebSockets', 'TypeScript', 'Linux Shell', 'PyPI', 'Cryptography'],
    summary: {
      es: 'Desarrollo de herramientas CLI para Linux publicadas en PyPI, motores de visión artificial en tiempo real y utilidades criptográficas.',
      en: 'Development of PyPI-published Linux CLI tools, real-time computer-vision inference APIs, and cryptographic credential utilities.',
    },
    bullets: {
      es: [
        'Empaqueté y publiqué en PyPI aether-linux (v1.0.3), herramienta CLI en Python para telemetría de CPU/RAM/sensores térmicos y mantenimiento automatizado en Linux (sysctl, systemd, journald).',
        'Construí WorkCare (API_EPP) con FastAPI, YOLOv8 y WebSockets para detección multi-cámara en vivo de Equipo de Protección Personal y evaluación dinámica de cumplimiento.',
        'Desarrollé bóvedas criptográficas de credenciales con derivación PBKDF2HMAC, cifrado simétrico Fernet, JWT y extensión de navegador Manifest V3.',
      ],
      en: [
        'Packaged and published aether-linux (v1.0.3) on PyPI: a Python CLI for CPU/RAM/thermal telemetry and automated Linux maintenance across sysctl, systemd, and journald.',
        'Built WorkCare (API_EPP) with FastAPI, YOLOv8, and WebSockets for live multi-camera PPE detection and dynamic compliance scoring.',
        'Engineered encrypted password vaults combining PBKDF2HMAC key derivation, Fernet symmetric encryption, JWT auth, and a Chrome Manifest V3 extension.',
      ],
    },
  },
  {
    id: 'alsa-pos-freelance',
    period: {
      es: 'Sep 2025',
      en: 'Sep 2025',
    },
    role: {
      es: 'Desarrollador Freelance',
      en: 'Freelance Developer',
    },
    organization: {
      es: 'Detallado Automotriz (Guadalajara, México) · Cliente real',
      en: 'Auto-Detailing Business (Guadalajara, Mexico) · Real client',
    },
    location: 'Guadalajara, Jalisco, MX',
    langs: ['typescript', 'javascript', 'html-css', 'sql'],
    flags: ['Next.js', 'NestJS', 'PWA offline-first', 'Cliente real (comercio)'],
    summary: {
      es: 'Desarrollo freelance de un punto de venta (POS) PWA offline-first para un negocio de detallado automotriz en Guadalajara: operación diaria de ventas y cortes sin conexión, sincronización automática al recuperar internet.',
      en: 'Freelance offline-first PWA POS for an auto-detailing business in Guadalajara: daily sales and end-of-day closing working offline, auto-sync when connectivity returns.',
    },
    bullets: {
      es: [
        'Construí un POS PWA offline-first (Next.js + NestJS) para un negocio de detallado automotriz en Guadalajara: ventas, inventario y cortes diarios funcionando 100% sin conexión, con sincronización automática al recuperar internet.',
        'Stack: Next.js (frontend), NestJS (API), IndexedDB/SQLite local, Service Workers para cacheo offline, despliegue en VPS propio.',
      ],
      en: [
        'Built an offline-first PWA POS (Next.js + NestJS) for an auto-detailing business in Guadalajara: sales, inventory, and daily closing working 100% offline, with auto-sync on reconnection.',
        'Stack: Next.js (frontend), NestJS (API), local IndexedDB/SQLite, Service Workers for offline caching, self-hosted VPS deployment.',
      ],
    },
  },
];

export const IMPLEMENTATIONS: ImplementationItem[] = [
  {
    id: 'aether-linux',
    manRef: 'aether(1)',
    title: {
      es: 'Aether CLI — Telemetría de Hardware y Optimización para Sistemas Linux',
      en: 'Aether CLI — Hardware Telemetry & System Optimization Tool for Linux',
    },
    repoLabel: 'github.com/yoharam/Aether-Herramienta-Linux',
    repoUrl: 'https://github.com/yoharam/Aether-Herramienta-Linux',
    secondaryLabel: 'pypi.org/project/aether-linux (v1.0.3)',
    secondaryUrl: 'https://pypi.org/project/aether-linux/',
    year: '2025',
    langs: ['python', 'shell', 'github-actions'],
    stack: ['Python 3.12', 'Linux / Bash', 'psutil', 'Rich TUI', 'systemd / journald', 'PyPI', 'GitHub Actions'],
    synopsis: {
      es: 'Herramienta de terminal publicada en PyPI (`pip install aether-linux`) para inspección del sistema, monitoreo en tiempo real y mantenimiento automatizado en Linux.',
      en: 'PyPI-published CLI utility (`pip install aether-linux`) for OS diagnostics, live resource monitoring, and automated Linux maintenance.',
    },
    architecture: {
      es: [
        'Inspección de distribución, núcleos físicos/lógicos, frecuencias CPU, sensores térmicos, uso de disco, interfaces de red y demonios activos.',
        'Rutinas de limpieza sobre caché de kernel (`sysctl vm.drop_caches`), rotación de `journalctl`, volcados `systemd-coredump` y cachés de paquetes.',
      ],
      en: [
        'Queries distro release, physical/logical cores, CPU frequencies, thermal sensors, disk usage, network interfaces, and active services.',
        'Automates maintenance across kernel pagecache (`sysctl vm.drop_caches`), `journalctl` vacuuming, `systemd` coredumps, and package caches.',
      ],
    },
    verificationProof:
      'Publicado en PyPI como aether-linux v1.0.3 · src/aether/cli/commands.py & pyproject.toml',
  },
  {
    id: 'clasificador-tickets-mlp',
    manRef: 'clasificador_tickets(1)',
    title: {
      es: 'Sistema Hospitalario de Tickets con Red Neuronal MLP (Go + Python + React)',
      en: 'Hospital AI Ticketing System Powered by an MLP Neural Network (Go + Python + React)',
    },
    repoLabel: 'repo hospitalario privado: yoharam/Clasificador_Tickets',
    secondaryLabel: 'En operación hospitalaria · IA Feedforward (MLP)',
    year: '2026',
    langs: ['go', 'python', 'javascript', 'sql', 'html-css'],
    stack: ['Go (Golang)', 'Python', 'MLP Neural Network', 'React', 'PostgreSQL / PLpgSQL'],
    privateRepo: true,
    synopsis: {
      es: 'Plataforma de mesa de ayuda utilizada en el hospital que automatiza el triaje y clasificación de tickets técnicos mediante un Perceptrón Multicapa (MLP).',
      en: 'Hospital helpdesk platform in active operational use that automates support ticket triage and routing using a feedforward Multilayer Perceptron (MLP) neural network.',
    },
    architecture: {
      es: [
        'Arquitectura políglota que combina servicios backend de alto rendimiento en Go, interfaz operativa en React y persistencia avanzada en PostgreSQL / PLpgSQL.',
        'Servicio de inferencia en Python basado en una red neuronal artificial feedforward (Perceptrón Multicapa / MLP) entrenada para categorizar incidencias hospitalarias sin intervención manual.',
        'Clasificador MLP entrenado y evaluado con 4,700 tickets reales de soporte hospitalario; 92.7 % accuracy sobre test set hold-out separado.',
      ],
      en: [
        'Polyglot system pairing high-concurrency Go backend services with an interactive React frontend and PostgreSQL / PLpgSQL persistence.',
        'Python neural inference pipeline running a feedforward Multilayer Perceptron (MLP) model to classify and route incoming hospital tickets automatically.',
        'MLP classifier trained and evaluated on 4,700 real hospital support tickets; 92.7 % accuracy on held-out test set.',
      ],
    },
    verificationProof:
      'En operación hospitalaria: clasificador MLP entrenado y evaluado con 4,700 tickets reales, 92.7 % accuracy en hold-out test set (Go + Python MLP + React + PostgreSQL).',
  },
  {
    id: 'ciasissste-2026',
    manRef: 'ciasissste2026(1)',
    title: {
      es: 'Plataforma del Congreso Médico CIASISSSTE 2026 — Acreditación y Certificados en Tiempo Real',
      en: 'CIASISSSTE 2026 Medical Congress Platform — Live Check-In & Real-Time Certificates',
    },
    repoLabel: 'repo institucional privado: yoharam/CIASISSSTE2026',
    secondaryLabel: 'Evento en vivo · ~200 asistentes',
    year: '2026',
    langs: ['javascript', 'html-css'],
    stack: ['JavaScript', 'React', 'Real-Time PDF / QR Certificates', 'Live Attendance Validation'],
    privateRepo: true,
    synopsis: {
      es: 'Sistema institucional operado en vivo durante el Congreso Médico CIASISSSTE 2026 para gestionar el registro de casi 200 participantes y emitir sus constancias al instante.',
      en: 'Production platform operated live during the CIASISSSTE 2026 Medical Congress, handling check-in, attendance validation, and instant certificate issuance for nearly 200 attendees.',
    },
    architecture: {
      es: [
        'Flujo ágil de registro y acreditación en sede diseñado para absorber picos de entrada sin filas ni reprocesos manuales.',
        'Generación dinámica y entrega en tiempo real de certificados/constancias personalizadas al validar asistencia.',
      ],
      en: [
        'High-throughput on-site check-in workflow engineered to eliminate registration queues during peak congress sessions.',
        'Dynamic real-time generation and delivery of personalized digital certificates immediately upon attendance validation.',
      ],
    },
    verificationProof:
      'Operado en vivo en CIASISSSTE 2026: ~200 asistentes con registro, validación y constancias emitidas en tiempo real.',
  },
  {
    id: 'bitacoras-radioterapia',
    manRef: 'bitacoras_radioterapia(1)',
    title: {
      es: 'Sistema Clínico de Registro, Permisos y Auditoría para Radioterapia',
      en: 'Clinical Patient Logbook, RBAC & Security Audit Platform for Radiotherapy',
    },
    repoLabel: 'github.com/yoharam/bitacoras_radioterapia',
    repoUrl: 'https://github.com/yoharam/bitacoras_radioterapia',
    year: '2026',
    langs: ['javascript', 'sql', 'shell', 'glsl', 'html-css'],
    stack: [
      'Next.js 16',
      'React 19',
      'Tailwind 4',
      'OGL (GLSL Shaders)',
      'Express 5',
      'node:sqlite',
      'node:crypto',
      'PowerShell',
    ],
    synopsis: {
      es: 'Aplicación full-stack autónoma para registrar llegada y atención de pacientes en radioterapia, gestionar solicitudes a Redes y auditar operaciones críticas en red local.',
      en: 'Self-contained full-stack application for tracking radiotherapy patient arrivals/schedules, managing IT network requests, and auditing critical operations over hospital LAN.',
    },
    architecture: {
      es: [
        'Backend sobre DatabaseSync (node:sqlite), permisos granulares por módulo (radiotherapy.*, networks.*, users.*), hashing scrypt + timingSafeEqual e IP tras proxy firmada con HMAC.',
        'Suite de pruebas en memoria (:memory:) verificando preservación de identidad en auditoría tras renombrar o eliminar cuentas, más instalador automatizado Windows 11 (WinGet).',
        'Operación en LAN sin internet usada por 6 personas que capturan pacientes y 10 más que la consultan diariamente.',
      ],
      en: [
        'Native DatabaseSync (node:sqlite) backend, module-scoped RBAC (radiotherapy.*, networks.*, users.*), scrypt + timingSafeEqual auth, and HMAC-signed proxy client-IP headers.',
        'In-memory (:memory:) security test suite verifying immutable audit attribution across account renames/deletions, plus automated Windows 11 WinGet installer.',
        'Offline LAN operation used by 6 staff who capture patients and 10 more who consult it daily.',
      ],
    },
    verificationProof:
      'backend/src/app.js (scrypt), backend/test/audit-security.test.js (HMAC IP + immutable audit), frontend/components/SoftAurora.jsx (OGL)',
  },
  {
    id: 'seguridad-paciente',
    manRef: 'sistema_notificaciones(1)',
    title: {
      es: 'Plataforma de Eventos Adversos/Centinela + Analítica Ejecutiva Hospitalaria',
      en: 'Clinical Adverse/Sentinel Event Platform + Executive Hospital Analytics',
    },
    repoLabel: 'github.com/yoharam/Proyecto_Final_Gastelum',
    repoUrl: 'https://github.com/yoharam/Proyecto_Final_Gastelum',
    secondaryLabel: 'repo privado: Sistema_Notificaciones (Laravel 12)',
    year: '2026',
    langs: ['php', 'python', 'sql', 'javascript', 'html-css'],
    stack: ['Laravel 12', 'PHP 8.2', 'Livewire 4.1', 'Spatie Permission', 'Pest 4', 'Python', 'Streamlit', 'Plotly'],
    privateRepo: true,
    synopsis: {
      es: 'Sistema dual para captura rápida de incidentes de seguridad del paciente (flujo normal y express centinela) y visualización directiva para el HR/HAE Tlajomulco.',
      en: 'Dual clinical safety system pairing low-friction adverse/sentinel event capture with an executive KPI & trend analytics suite for HR/HAE Tlajomulco.',
    },
    architecture: {
      es: [
        'Modelado relacional para caídas, infecciones asociadas a la atención (IAAS), errores de medicación, ruta express centinela y control de acceso por roles (`can:ver-reportes`).',
        'Tablero analítico interactivo con sistema de diseño institucional propio (oscuro/claro) e indicadores dinámicos con Plotly.',
      ],
      en: [
        'Relational schema covering falls, healthcare-associated infections (IAAS), medication incidents, express sentinel routing, and role-gated reporting (`can:ver-reportes`).',
        'Executive dashboard featuring a custom dark/light institutional design system and interactive Plotly visualizations.',
      ],
    },
    verificationProof:
      'En operación hospitalaria (HR/HAE Tlajomulco): captura de caídas, IAAS y errores de medicación con tablero directivo en tiempo real (Laravel 12 + Livewire 4 + Streamlit/Plotly).',
  },
  {
    id: 'api-epp-workcare',
    manRef: 'api_epp(8)',
    title: {
      es: 'WorkCare — Motor de Visión Artificial con YOLOv8 para Cumplimiento de EPP',
      en: 'WorkCare — Real-Time YOLOv8 Computer Vision API for Industrial PPE Compliance',
    },
    repoLabel: 'github.com/yoharam/API_EPP',
    repoUrl: 'https://github.com/yoharam/API_EPP',
    year: '2025',
    langs: ['python', 'javascript', 'html-css'],
    stack: ['Python', 'FastAPI', 'YOLOv8', 'WebSockets', 'Computer Vision', 'REST API'],
    synopsis: {
      es: 'API asíncrona de inferencia visual para detectar equipo de protección personal en imágenes, frames Base64 y cámaras en vivo por WebSockets.',
      en: 'Asynchronous computer-vision API detecting Personal Protective Equipment across images, Base64 frames, and live WebSocket camera streams.',
    },
    architecture: {
      es: [
        'Detección multiclase (Casco, Chaleco, Botas, Lentes, Guantes, Mascarilla, Persona) con umbrales ajustables en caliente (`/epp/config`) y cálculo de `compliance_rate`.',
      ],
      en: [
        'Multi-class detection (Helmet, Vest, Boots, Glasses, Gloves, Mask, Person) with hot-reloadable confidence thresholds (`/epp/config`) and scene `compliance_rate`.',
      ],
    },
    verificationProof: 'API_EPP/main.py & README.md (FastAPI + YOLO + WebSocket /camera/{id}/stream)',
  },
  {
    id: 'alsa-pos',
    manRef: 'alsa_pos(1)',
    title: {
      es: 'ALSA POS — Punto de Venta PWA Offline-First para Detallado Automotriz',
      en: 'ALSA POS — Offline-First PWA Point-of-Sale for an Auto-Detailing Business',
    },
    repoLabel: 'repo privado: cliente real (comercio, no hospital)',
    secondaryLabel: 'PWA offline-first · Next.js + NestJS · Sep 2025',
    year: '2025',
    langs: ['typescript', 'javascript', 'html-css', 'sql'],
    stack: ['Next.js', 'NestJS', 'IndexedDB / SQLite', 'Service Workers', 'PWA offline-first', 'VPS self-hosted'],
    privateRepo: true,
    synopsis: {
      es: 'Punto de venta progresivo (PWA) para un negocio de detallado automotriz en Guadalajara: ventas, inventario y cortes diarios funcionando 100% sin conexión, sincronización automática al recuperar internet.',
      en: 'Progressive point-of-sale (PWA) for an auto-detailing business in Guadalajara: sales, inventory, and daily closing working 100% offline, auto-sync on reconnection.',
    },
    architecture: {
      es: [
        'Cliente real y comercial (no hospitalario): operación diaria de un comercio de detallado automotriz en Guadalajara con ventas y cortes de caja.',
        'PWA offline-first: la operación diaria funciona sin internet (IndexedDB/SQLite local + Service Workers) y sincroniza los datos al recuperar la conexión.',
        'Frontend en Next.js (React), API en NestJS (TypeScript), despliegue en VPS propio con HTTPS y certificados automáticos.',
      ],
      en: [
        'Real commercial client (non-healthcare): daily operations of an auto-detailing shop in Guadalajara with sales and end-of-day closing.',
        'Offline-first PWA: daily operation works offline (local IndexedDB/SQLite + Service Workers) and syncs once connectivity returns.',
        'Next.js frontend, NestJS API (TypeScript), self-hosted VPS deployment with HTTPS and automatic certificates.',
      ],
    },
    verificationProof: 'Repo privado, demo disponible bajo solicitud · Next.js + NestJS + PWA offline-first en producción real Sep 2025',
  },
  {
    id: 'sicat',
    manRef: 'sicat(1)',
    title: {
      es: 'SICAT — Plataforma de Microservicios Hospitalaria (TypeScript)',
      en: 'SICAT — Hospital Microservice Platform (TypeScript)',
    },
    repoLabel: 'repo institucional privado: yoharam/sicat-web + yoharam/sicat-api',
    secondaryLabel: '~30 usuarios diarios · En operación hospitalaria',
    year: '2025',
    langs: ['typescript', 'javascript', 'sql'],
    stack: ['TypeScript', 'Node.js', 'Microservices Architecture', 'Inter-service Communication', 'PostgreSQL'],
    privateRepo: true,
    synopsis: {
      es: 'Plataforma hospitalaria basada en arquitectura de microservicios (sicat-web + sicat-api) para comunicación inter-servicios, usada por ~30 personas diarias en operación real en ISSSTE.',
      en: 'Hospital platform built on microservice architecture (sicat-web + sicat-api) for inter-service communication, used by ~30 people daily in live ISSSTE operation.',
    },
    architecture: {
      es: [
        'Arquitectura de microservicios en TypeScript: sicat-web (frontend) + sicat-api (gateway/servicios) con comunicación gRPC/REST entre servicios.',
        'Diseño de contratos de API versionados, observabilidad distribuida (logs, métricas, tracing) y despliegue en infraestructura hospitalaria on-prem.',
        'En operación activa: alimentado por ~30 usuarios diarios (personal médico, administrativo, TI) en el HR/HAE Tlajomulco.',
      ],
      en: [
        'TypeScript microservice architecture: sicat-web (frontend) + sicat-api (gateway/services) with gRPC/REST inter-service communication.',
        'Versioned API contracts, distributed observability (logs, metrics, tracing), and deployment on hospital on-prem infrastructure.',
        'Active in production: serving ~30 daily users (medical, administrative, IT staff) at HR/HAE Tlajomulco.',
      ],
    },
    verificationProof: 'En operación hospitalaria ISSSTE: sicat-web + sicat-api en TypeScript, ~30 usuarios diarios, arquitectura de microservicios on-prem',
  },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    id: 'censo',
    title: {
      es: 'CENSO',
      en: 'CENSO',
    },
    detail: {
      es: 'Inventario de insumos de hemodiálisis (Laravel + Livewire).',
      en: 'Hemodialysis supplies inventory (Laravel + Livewire).',
    },
  },
  {
    id: 'sigh',
    title: {
      es: 'SIGH',
      en: 'SIGH',
    },
    detail: {
      es: 'Inventario y pedidos de hemodiálisis (Laravel + Livewire).',
      en: 'Hemodialysis inventory & ordering (Laravel + Livewire).',
    },
  },
  // [TODO] SINEAS: confirmar si debe aparecer completo y con qué datos; pedir a Zaid.
];

export const EDUCATION: EducationItem[] = [
  {
    period: {
      es: '2021 — En curso',
      en: '2021 — Present',
    },
    degree: {
      es: 'Ingeniería en Sistemas Computacionales',
      en: 'Computer Systems Engineering (in progress)',
    },
    institution: {
      es: 'Instituto Tecnológico Nacional de México · Jalisco, México',
      en: 'Tecnológico Nacional de México (National Technological Institute of Mexico) · Jalisco, Mexico',
    },
    notes: {
      es: 'Enfoque en desarrollo de software full-stack, sistemas operativos Linux, inteligencia artificial aplicada y arquitectura de servicios.',
      en: 'Focus on full-stack software engineering, Linux operating systems, applied artificial intelligence, and service architecture.',
    },
  },
];

// Línea de idiomas para el encabezado/sección de educación.
export const LANGS_LINE = {
  es: 'ES (nativo) · EN (B1 — lectura técnica)',
  en: 'ES (native) · EN (B1 — technical reading)',
};

export const COLOPHON = {
  es: 'Renderizado estático con Astro 5 (0 cold-starts) · Osciloscopio precompilado a 1-bit Bayer 4×4 corriendo a 12 FPS exactos vía CSS steps(8) · Grano óptico de 16mm cuantizado en GLSL (ogl) · Micro-síntesis acústica Web Audio API inspirada en Norman McLaren & Ryoji Ikeda · Endpoint ANSI para terminal: curl -sL <dominio>/man',
  en: 'Statically compiled with Astro 5 (zero cold-starts) · 1-bit Bayer 4×4 oscilloscope precompiled at build time running at 12 FPS via CSS steps(8) · 16mm optical grain quantized in GLSL (ogl) · Optional Web Audio micro-synth inspired by Norman McLaren & Ryoji Ikeda · Terminal ANSI endpoint: curl -sL <domain>/man',
};
