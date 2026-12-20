export const PROFILE = {
  name: 'Tarun PVS',
  shortName: 'Tarun',
  role: 'Full-Stack JavaScript Engineer',
  headline:
    'I engineer reliable, real-time, database-backed web applications from the ground up.',
  subheadline:
    'B.Tech student & The Odin Project builder crafting Express APIs, PostgreSQL schemas, Socket.io real-time systems, and crisp React 19 interfaces.',
  email: 'tarunpekala3@gmail.com',
  githubHandle: 'Tarunpvs03-hub',
  githubUrl: 'https://github.com/Tarunpvs03-hub',
  resumeStudioUrl: 'https://react-resume-studio.onrender.com',
  location: 'India',
  availability: 'Open to Software Engineering Internships & Junior Full-Stack Roles',
};

export const HIGHLIGHTS = [
  {
    label: 'Core Stack',
    value: 'Node.js · Express · PostgreSQL · React 19',
  },
  {
    label: 'Curriculum',
    value: 'The Odin Project (Full-Stack JS)',
  },
  {
    label: 'Engineering Focus',
    value: 'Auth, Real-Time WebSockets & Clean Docs',
  },
];

export const PROJECTS = [
  {
    id: 'odin-book',
    title: 'OdinBook',
    subtitle: 'Full-Stack Social Networking Platform',
    category: 'Full-Stack',
    tags: ['Real-Time', 'Full-Stack'],
    featured: true,
    year: '2026',
    summary:
      'Production-grade social network with rotating JWT auth, GitHub OAuth 2.0, bidirectional friend graphs, nested comment threads, quote reposts, and live Socket.io notifications.',
    stack: ['React 19', 'Express 5', 'PostgreSQL', 'Prisma 6', 'Socket.io 4', 'Tailwind v4'],
    repoUrl: 'https://github.com/Tarunpvs03-hub',
    liveUrl: null,
    statusLabel: 'Capstone · Local & Docker Ready',
    accent: 'from-teal-500/20 via-cyan-500/10 to-transparent',
    deepDive: {
      why: 'Built as the capstone for The Odin Project Node.js path to unite relational social graphs, secure token rotation, and real-time WebSocket updates in a cohesive app.',
      architecture: [
        'Short-lived JWT access tokens (15m) + rotating refresh tokens (7d) with Axios retry interceptor and optional Passport GitHub OAuth 2.0.',
        'One-click recruiter demo personas (Alex Rivera, Sarah Chen, Marcus Vance) directly on the landing screen.',
        'Live Socket.io presence tracking, instant push notifications, and real-time feed banners.',
        'Command Palette (⌘K) for searching users, posts, and #hashtags, plus drag-and-drop / clipboard paste media uploads with Cloudinary and local fallback.',
      ],
      quality: 'Protected with Helmet CSP, rate limiting, bcrypt (12 rounds), express-validator, and automated node --test integration tests.',
    },
  },
  {
    id: 'vibe-messaging',
    title: 'Vibe',
    subtitle: 'Real-Time Messaging Platform',
    category: 'Real-Time',
    tags: ['Real-Time', 'Full-Stack'],
    featured: true,
    year: '2026',
    summary:
      'Low-latency chat platform supporting 1-on-1 DMs and public/private channels, live typing indicators, read receipts, and multi-tab online user presence.',
    stack: ['Node.js', 'Express 5', 'Socket.io', 'Prisma 6', 'PostgreSQL', 'React 19'],
    repoUrl: 'https://github.com/Tarunpvs03-hub',
    liveUrl: null,
    statusLabel: 'Full-Stack · WebSockets',
    accent: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    deepDive: {
      why: 'Engineered to master WebSocket room architecture, multi-tab connection state, and optimistic UI updates alongside strict JWT authentication.',
      architecture: [
        'Bi-directional Socket.io rooms separating direct messages and group channel broadcasts.',
        'Multi-tab online/offline presence tracking and live typing indicators.',
        'Read receipts and date dividers for clean conversational UX.',
        'Friends request lifecycle with instant WebSocket notifications.',
      ],
      quality: 'Includes automated integration testing via Node Test Runner and Prisma database seeding for instant local verification.',
    },
  },
  {
    id: 'novadrive',
    title: 'NovaDrive',
    subtitle: 'Cloud Storage & File Management Suite',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2026',
    summary:
      'Cloud drive featuring recursive nested folder hierarchies, inline previews for PDFs/media/code, storage quota analytics, and time-expiring public share links.',
    stack: ['Node.js', 'Express 5', 'PostgreSQL', 'Prisma', 'Passport.js', 'Multer'],
    repoUrl: 'https://github.com/Tarunpvs03-hub',
    liveUrl: null,
    statusLabel: '26 Automated Tests',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    deepDive: {
      why: 'Explores hierarchical data modeling in PostgreSQL, multipart file streaming, and secure unauthenticated sharing flows.',
      architecture: [
        'Self-referencing Folder model in Prisma enabling arbitrary directory nesting and dynamic breadcrumbs.',
        'Cryptographic share tokens with configurable expiration windows (1h, 24h, 7d, 30d, or permanent).',
        'Embedded inline viewers for images, PDFs, audio, video, and formatted code files.',
        'Recursive deletion cascading database records while safely unlinking physical files from disk.',
      ],
      quality: 'Verified by a zero-dependency 26-assertion integration test harness exercising real HTTP requests, session cookies, and DB transactions.',
    },
  },
  {
    id: 'waldoverse',
    title: 'Waldoverse',
    subtitle: 'Server-Authoritative Photo-Tagging Engine',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: true,
    year: '2026',
    summary:
      'Tactical "Where’s Waldo" engine with zero client-side coordinates, server-verified elapsed timers, single-use completion tokens, and Web Audio API sound synthesis.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Web Audio API', 'CSS'],
    repoUrl: 'https://github.com/Tarunpvs03-hub',
    liveUrl: null,
    statusLabel: '18 Anti-Cheat Tests',
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    deepDive: {
      why: 'Designed to solve client trust issues in browser games by moving coordinate verification, timing, and leaderboard authorization strictly to the server.',
      architecture: [
        'Character bounding boxes reside exclusively in PostgreSQL—never sent to the browser.',
        'Resolution-independent click verification using normalized percentage coordinates across zoom levels (1x–2.5x).',
        'Single-use crypto.randomBytes(24) completion tokens prevent leaderboard replay attacks.',
        'Zero-dependency Web Audio API synthesizer generating tactical sound effects on the fly.',
      ],
      quality: 'Backed by an 18-assertion integration suite testing boundary tolerances, anti-cheat 403 blocks, and leaderboard integrity.',
    },
  },
  {
    id: 'members-only',
    title: 'Members Only Clubhouse',
    subtitle: 'Role-Based Anonymous Dispatch Board',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    featured: false,
    year: '2026',
    summary:
      'Exclusive community board where guests read anonymous dispatches while verified club members and admins unlock author identities, timestamps, and moderation powers.',
    stack: ['Express', 'PostgreSQL', 'Passport.js', 'connect-pg-simple', 'EJS', 'bcryptjs'],
    repoUrl: 'https://github.com/Tarunpvs03-hub',
    liveUrl: 'https://members-only-clubhouse.onrender.com',
    statusLabel: 'Live on Render',
    accent: 'from-violet-500/20 via-purple-500/10 to-transparent',
    deepDive: {
      why: 'Demonstrates session-based authentication, persistent PostgreSQL session stores, and strict server-side role authorization.',
      architecture: [
        'Four-tier authorization matrix: Guest, Standard User, Club Member (via secret passcode), and Admin.',
        'Author identities and timestamps stripped server-side for unauthenticated or non-member requests.',
        'Input sanitization and validation via express-validator and bcryptjs password hashing.',
      ],
      quality: 'Automated end-to-end integration tests verifying guest anonymity guards, passcode upgrades, and admin moderation.',
    },
  },
  {
    id: 'resume-studio',
    title: 'Resume Studio',
    subtitle: 'Live-Preview CV Builder & PDF Exporter',
    category: 'Frontend',
    tags: ['Frontend'],
    featured: true,
    year: '2025',
    summary:
      'Interactive React resume builder featuring real-time preview, switchable templates, LocalStorage persistence, sample data seeding, and instant PDF export.',
    stack: ['React 19', 'Vite', 'JavaScript', 'CSS3', 'react-to-print'],
    repoUrl: 'https://github.com/Tarunpvs03-hub/cv-application',
    liveUrl: 'https://react-resume-studio.onrender.com',
    statusLabel: 'Live on Render',
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    deepDive: {
      why: 'Started as The Odin Project CV Application and expanded into a genuinely usable resume generator with template switching and clean print output.',
      architecture: [
        'Lifted state management with instant live preview synchronization across dynamic Education, Experience, Skills, and Projects sections.',
        'Automatic LocalStorage persistence so users never lose progress on refresh.',
        'Print-ready PDF export powered by react-to-print.',
      ],
      quality: 'Responsive across desktop and mobile viewports with zero backend overhead.',
    },
  },
  {
    id: 'memory-card',
    title: 'Pokémon Memory Game',
    subtitle: 'Dynamic API-Driven Card Game',
    category: 'Frontend',
    tags: ['Frontend'],
    featured: false,
    year: '2025',
    summary:
      'Fast-paced React memory game fetching live Pokémon sprites from PokéAPI, shuffling cards on every turn while tracking current and best scores.',
    stack: ['React', 'Vite', 'PokéAPI', 'CSS3'],
    repoUrl: 'https://github.com/Tarunpvs03-hub/memory-card-game',
    liveUrl: 'https://memory-game-ckax.onrender.com',
    statusLabel: 'Live on Render',
    accent: 'from-yellow-500/20 via-amber-500/10 to-transparent',
    deepDive: {
      why: 'Built to practice asynchronous API data fetching, loading/error boundaries, and clean React state transitions.',
      architecture: [
        'Fetches dynamic card sets from PokéAPI with graceful loading and error states.',
        'Shuffles the deck after every selection and tracks high scores across rounds.',
      ],
      quality: 'Clean, zero-clutter UI focused on snappy responsiveness.',
    },
  },
];

export const STACK_PILLARS = [
  {
    title: 'Backend & Data',
    summary: 'Designing normalized relational schemas and resilient REST APIs.',
    items: ['Node.js (ESM)', 'Express 5', 'PostgreSQL', 'Prisma ORM', 'REST APIs', 'Multer'],
  },
  {
    title: 'Auth & Real-Time',
    summary: 'Securing sessions and building low-latency bidirectional systems.',
    items: ['Socket.io', 'JWT Rotation', 'Passport.js', 'GitHub OAuth 2.0', 'bcryptjs', 'Helmet'],
  },
  {
    title: 'Frontend & UI',
    summary: 'Crafting accessible, responsive, dual-theme user interfaces.',
    items: ['React 19', 'Tailwind CSS v4', 'Vite', 'TanStack Query', 'Zustand', 'React Router'],
  },
  {
    title: 'Quality & Tooling',
    summary: 'Testing critical flows and documenting projects clearly.',
    items: ['Node Test Runner', 'express-validator', 'Git & GitHub', 'Docker', 'Render / Vercel', 'Technical Docs'],
  },
];

export const PHILOSOPHY = [
  {
    title: 'Keep It Simple, Ship What Matters',
    detail:
      'Following The Odin Project philosophy: clean navigation, readable typography, and zero decorative bloat so the engineering work speaks for itself.',
  },
  {
    title: 'Never Trust the Client',
    detail:
      'From Waldoverse’s server-side hitboxes and cryptographic completion tokens to OdinBook’s rotating refresh tokens and Helmet CSP, security lives on the backend.',
  },
  {
    title: 'Documentation & Tests Are Features',
    detail:
      'Every full-stack project includes automated integration tests (node --test), one-command database seeding, and approachable READMEs for both technical and non-technical reviewers.',
  },
];

export const TIMELINE = [
  {
    period: '2026',
    title: 'Full-Stack Node.js & Real-Time Systems',
    org: 'The Odin Project — Node.js Path',
    description:
      'Built OdinBook, Vibe, NovaDrive, Waldoverse, and Members Only using Express 5, PostgreSQL, Prisma ORM, Socket.io, Passport.js, and React 19.',
  },
  {
    period: '2025 — 2026',
    title: 'Frontend Engineering & React Ecosystem',
    org: 'The Odin Project — React Path',
    description:
      'Shipped Resume Studio and Pokémon Memory Game to Render, mastering component architecture, LocalStorage state, API integration, and PDF printing.',
  },
  {
    period: 'May 2025',
    title: 'Responsive Web Design Certification',
    org: 'freeCodeCamp',
    description:
      'Completed foundational HTML5, semantic CSS3, Flexbox, Grid, and responsive accessibility principles.',
  },
  {
    period: 'Ongoing',
    title: 'B.Tech in Computer Science',
    org: 'Undergraduate Studies',
    description:
      'Combining academic CS fundamentals with hands-on production web engineering.',
  },
];

export const TERMINAL_COMMANDS = {
  help: [
    'Available commands:',
    '  whoami      — short intro & current focus',
    '  stack       — primary technologies',
    '  projects    — highlighted builds',
    '  certs       — certifications & education',
    '  contact     — email & GitHub links',
    '  clear       — clear terminal output',
  ],
  whoami: [
    'Tarun PVS — Full-Stack JavaScript Engineer & B.Tech student.',
    'Focused on Express 5, PostgreSQL, Prisma, Socket.io, and React 19.',
    'Philosophy: clean architecture, strong auth, and clear documentation.',
  ],
  stack: [
    'Backend:  Node.js, Express 5, PostgreSQL, Prisma ORM, Socket.io',
    'Auth:     JWT rotation, Passport.js, OAuth 2.0, bcryptjs, Helmet',
    'Frontend: React 19, Tailwind CSS v4, Vite, Zustand, TanStack Query',
    'Testing:  Node built-in test runner (node --test), integration suites',
  ],
  projects: [
    '• OdinBook      — Social network (JWT rotation, Socket.io, Prisma, React 19)',
    '• Vibe          — Real-time chat (DMs, channels, typing, read receipts)',
    '• NovaDrive     — Cloud drive (nested folders, expiring share links, 26 tests)',
    '• Waldoverse    — Anti-cheat photo tagging (server timers, crypto tokens, 18 tests)',
    '• Resume Studio — Live CV builder & PDF exporter (live on Render)',
  ],
  certs: [
    '• The Odin Project — Full-Stack JavaScript (Node.js & React Paths)',
    '• freeCodeCamp     — Responsive Web Design Certification (May 2025)',
    '• B.Tech Student   — Computer Science',
  ],
  contact: [
    'Email:  tarunpekala3@gmail.com',
    'GitHub: https://github.com/Tarunpvs03-hub',
    'CV App: https://react-resume-studio.onrender.com',
  ],
};
