import { PortfolioData } from '../models/portfolio.model';

export const STORAGE_KEYS = {
  theme: 'portfolio-theme',
} as const;

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  meta: {
    brandName: 'sreeram',
    brandTld: 'dev',
    fullName: 'Sreeram S',
    displayName: 'Sreeram SampathKumar',
    role: 'Software Developer I',
    company: 'GEODIS',
    location: 'Chennai, India',
    email: 'sreeram2k03@gmail.com',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    resumeUrl: 'Sreeram_S_Resume.pdf',
    resumeFileName: 'Sreeram_S_Resume.pdf',
    geodisStartYear: 2024,
    geodisStartMonthIndex: 10, // Month is 0-indexed: 10 = November 2024
    internMonths: 0, // Set to 0 if counting full-time GEODIS only
    roleLabels: ['Angular & .NET Developer', 'Micro Frontend Architect', 'Open to Opportunities'],
    tagline: 'Turning complex problems into practical solutions.',
  },

  navItems: [
    { id: 'stack', label: '/stack' },
    { id: 'experience', label: '/experience' },
    { id: 'education', label: '/education' },
    { id: 'contact', label: '/contact' },
  ],

  heroHighlights: [
    { value: 'dynamic', label: 'Years experience' },
    { value: '5+', label: 'Angular migrations' },
    { value: '95%', label: 'Code coverage' },
  ],

  stackCategories: [
    {
      title: 'frontend',
      svgPaths:
        '<rect x="3" y="4" width="18" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/><polyline points="9 9 6 11 9 13"/><polyline points="15 9 18 11 15 13"/>',
      items: [
        'Angular 13–21',
        'Micro Frontends (Single-SPA / Module Federation)',
        'Standalone Components',
        'TypeScript',
        'Signals & RxJS',
        'PrimeNG',
        'JavaScript',
        'HTML5 & SCSS',
        'Lazy Loading & Bundle Optimization',
      ],
    },
    {
      title: 'backend',
      svgPaths:
        '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>',
      items: [
        'C#',
        '.NET 6–10',
        '.NET Core',
        'ASP.NET Core Web API',
        'Microservices',
        'Dapper',
        'RabbitMQ',
        'RESTful APIs & Webhooks',
        'Entity Framework',
        'Keycloak (SSO / OAuth / JWT)',
      ],
    },
    {
      title: 'databases',
      svgPaths:
        '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
      items: [
        'Oracle SQL',
        'SQL Server',
        'PL/SQL Stored procedures',
        'Query optimization',
        'Performance tuning',
      ],
    },
    {
      title: 'testing-quality',
      svgPaths:
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
      items: [
        'Unit testing (85%–95% coverage)',
        'Vitest / Jasmine / xUnit',
        'SonarQube',
        'Code review',
        'Refactoring',
        'Design patterns',
      ],
    },
    {
      title: 'automation-devops',
      svgPaths:
        '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
      items: [
        'n8n (Workflow Automation)',
        'Node.js',
        'Puppeteer',
        'Git & Husky',
        'GoCD CI/CD pipelines',
        'i18n automation',
      ],
    },
    {
      title: 'ai-assisted',
      svgPaths:
        '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="M5 3v4"/><path d="M3 5h4"/>',
      items: [
        'GitHub Copilot',
        'Claude',
        'ChatGPT',
        'MCP (Model Context Protocol)',
        'CI/CD Auto-Remediation',
      ],
    },
    {
      title: 'tools',
      svgPaths:
        '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
      items: [
        'VS Code',
        'Visual Studio',
        'Postman',
        'JMeter',
        'MiniProfiler',
        'Oracle SQL Developer',
        'Yellowfin BI',
      ],
    },
  ],

  workRoles: [
    {
      title: 'Software Developer I',
      company: 'GEODIS',
      location: 'Chennai, India',
      period: 'Nov 2024 – present',
      entries: [
        {
          metric: '13→21',
          type: 'feat(migration)',
          scope: 'angular 13 → 21 · 11-app mfe',
          title: 'Legacy-to-Modern Angular 21 & Micro Frontend Modernization',
          description:
            'Single-handedly rewrote a 10-year-old legacy application from Angular 13 to Angular 21 with PrimeNG in 6 months, and led upgrades across 5+ apps within an 11-application Micro Frontend ecosystem using Standalone Components and Signals.',
        },
        {
          metric: 'lazy',
          type: 'perf(ui)',
          scope: 'lazy loading · main.js',
          title: 'Drastic main.js Bundle Reduction & UI Speedup',
          description:
            'Implemented route-level lazy loading, dynamic imports, and code splitting across micro frontend modules, drastically reducing main.js bundle sizes and accelerating initial page load times.',
        },
        {
          metric: '6→10',
          type: 'feat(backend)',
          scope: '.net 6 → .net 10 · xunit · jmeter',
          title: '.NET 10 Microservices Migration & Webhook Load Testing',
          description:
            'Migrated Control Tower microservices from .NET 6 to .NET 10 and modernized legacy test suites to SDK-style xUnit, updating NuGet dependencies, integrating RabbitMQ and webhooks, load-testing webhook throughput with JMeter, and achieving 95% unit test coverage.',
        },
        {
          metric: '30–40%',
          type: 'perf(api)',
          scope: 'dapper · oracle pl/sql · control tower',
          title: '30%–40% Faster API Latency & Control Tower Search',
          description:
            'Reduced critical search and tracking API response times by 30%–40% via MiniProfiler profiling, Dapper data access optimization, Oracle stored procedure tuning, and RxJS caching—powering high-speed Control Tower shipment filtering across Truckload, LTL, Intermodal, and Parcel.',
        },
        {
          metric: '85–95%',
          type: 'ci(quality)',
          scope: '85%–95% ut · sonarqube · gocd · copilot',
          title: 'Quality Gates & AI-Assisted CI/CD Auto-Remediation',
          description:
            'Enforced Husky pre-commit checks, SonarQube quality gates, and 85%–95% unit test coverage (Vitest, Jasmine, xUnit) across GoCD pipelines, leveraging GitHub Copilot workflows to rapidly diagnose and patch build, lint, and test failures prior to re-deployment.',
        },
        {
          metric: '5+ langs',
          type: 'feat(i18n)',
          scope: 'node.js · puppeteer · 5+ languages',
          title: 'Automated ngx-translate Localization CLI Pipeline',
          description:
            'Built a custom Node.js and Puppeteer CLI tool that scans Angular templates and TypeScript files for ngx-translate keys, auto-translating and cross-syncing JSON locale files across 5+ languages with retry validation to eliminate manual effort.',
        },
        {
          metric: '400+ SLA',
          type: 'ship(release)',
          scope: '15+ releases · 400+ snow · 3-star award',
          title: 'Production Delivery, SLA Support & Recognition',
          description:
            'Delivered 15+ zero-downtime production releases, resolved 400+ ServiceNow incidents and RITMs within strict SLAs, earned the 3-Star Award, and received "Exceeds Expectations" ratings in two consecutive annual appraisals (2025 & 2026).',
        },
      ],
    },
    {
      title: 'Software Developer Intern',
      company: 'CEWIT, IIT Madras',
      location: 'Chennai, India',
      period: 'Feb 2024 – Aug 2024',
      entries: [
        {
          metric: 'SIP A/V',
          type: 'feat(comms)',
          scope: 'sip · react · node.js · linux',
          title: 'Real-Time Audio/Video Communication & SIP Integration',
          description:
            'Integrated a SIP client with the RANEMU GUI to enable one-way and bi-directional real-time audio/video flows, implementing registration, call handling, and subscription mechanisms using React.js, Node.js, Linux, and Wireshark.',
        },
      ],
    },
  ],


  educationColumns: [
    {
      heading: 'Degree & Foundations',
      icon: 'degree',
      items: [
        {
          title: 'Bachelor of Engineering (B.E.), Computer Science',
          detail: 'Sri Venkateswara College of Engineering (Anna University), Chennai',
          meta: '2020 – May 2024 · CGPA 8.98 / 10.0 (First Class with Distinction)',
        },
        {
          title: 'Core Academic Foundations',
          detail:
            'DBMS, SQL, Computer Networks, Operating Systems, Software Engineering, Web Development & Data Analytics',
        },
      ],
    },
    {
      heading: 'Research & Internship',
      icon: 'internship',
      items: [
        {
          title: 'Software Developer Intern — CEWIT, IIT Madras',
          detail:
            'Integrated a SIP client with the RANEMU GUI to enable real-time one-way and bi-directional audio/video communication using Sofia-SIP and GStreamer.',
          meta: 'Feb 2024 – Aug 2024 · C++, Linux, Wireshark',
        },
        {
          title: 'Full-Stack Web & C++ SDK Integration',
          detail:
            'Implemented SIP registration, call handling, and subscription flows while extending the communication system with React.js, Node.js, cpprestsdk, and REST APIs.',
        },
      ],
    },
    {
      heading: 'Awards & Recognition',
      icon: 'awards',
      items: [
        {
          title: '3-Star Award & Consecutive Appraisal Honors — GEODIS',
          detail:
            'Received the 3-Star Award for performance and ownership; rated "Exceeds Expectations" in two consecutive annual appraisals (2025 & 2026).',
          meta: '2025 & 2026 · Performance Recognition',
        },
        {
          title: 'First Year Appreciation Certificate — GEODIS',
          detail:
            'Recognized for dedication, ownership, and high-impact delivery during the first year as Software Developer I.',
          meta: '2025 · Certificate of Appreciation',
        },
        {
          title: 'Campus Leadership — SVCE',
          detail: 'Lead Volunteer at Youth Red Cross Club & Team Lead at SVCE Photography Club.',
          meta: '2020 – 2023 · Leadership & Extracurriculars',
        },
      ],
    },
  ],
  apiEndpoints: [
    {
      key: 'profile',
      label: '/profile',
      path: '/api/v1/developer/profile',
      payload: {
        name: 'Sreeram SampathKumar',
        role: 'Software Developer I',
        experience: 'dynamic',
        organization: 'GEODIS',
        location: 'Chennai, India',
        primaryStack: 'Angular (v13–v22), TypeScript & PrimeNG',
        backend: '.NET (v6–v10) Microservices, Dapper, RabbitMQ & Oracle SQL',
        architecture: '11-App Micro Frontend & Event-Driven Microservices Ecosystem',
        specialization: 'Legacy Modernization & UI/API Performance',
        recognition: '3-Star Award & Exceeds Expectations (2025 & 2026)',
      },
    },
    {
      key: 'skills',
      label: '/skills',
      path: '/api/v1/developer/skills',
      payload: {
        frontend: [
          'Angular 13–21',
          'PrimeNG (v13–v22)',
          'Micro Frontends (Single-SPA / Module Federation)',
          'Standalone Components & Signals',
          'RxJS',
          'TypeScript',
          'HTML5 & SCSS',
        ],
        backend: [
          '.NET 6–10',
          '.NET Core',
          'Microservices Architecture',
          'Dapper',
          'RabbitMQ',
          'C#',
          'Keycloak (SSO / OAuth / JWT)',
          'REST APIs & Webhooks',
          'NuGet Dependency Management',
        ],
        database: ['Oracle SQL', 'PL/SQL Stored Procedures', 'Query Optimization'],
        tools: [
          'Yellowfin BI',
          'n8n',
          'Node.js',
          'SonarQube',
          'GitHub Copilot Workflows',
          'Husky',
          'Vitest, Jasmine & xUnit',
          'Puppeteer',
          'JMeter',
          'Postman',
          'Git & GoCD CI/CD',
        ],
        practices: [
          'Lazy Loading & Bundle Optimization',
          '85%–95% Unit Test Coverage & SonarQube Quality Gates',
          'AI-Assisted CI/CD Remediation',
          'Automated i18n Localization (n8n)',
        ],
      },
    },
    {
      key: 'experience',
      label: '/experience',
      path: '/api/v1/developer/experience',
      payload: {
        organization: 'GEODIS',
        designation: 'Software Developer I',
        period: 'November 2024 – Present',
        architecture: '11-App Micro Frontend & .NET Microservices Visibility Platform',
        highlights: [
          'Single-handedly rewrote a 10-year-old legacy system from Angular 13 to Angular 21 with PrimeNG in 6 months',
          'Drastically reduced main.js bundle size and load times across 5+ micro frontends via lazy loading',
          'Migrated .NET 6 microservices to .NET 10 & xUnit with RabbitMQ, JMeter webhook load testing, and 95% UT coverage',
          'Cut critical search and tracking API latency by 30%–40% via MiniProfiler, Dapper, Oracle SP tuning & RxJS caching',
          'Built high-speed Control Tower shipment search & PrimeNG data grids across Truckload, LTL, Intermodal, and Parcel',
          'Built an automated n8n workflow pipeline to extract, translate & sync ngx-translate locale files across 5+ languages',
          'Enforced Husky pre-commit checks, SonarQube quality gates & GitHub Copilot auto-remediation across GoCD pipelines',
          'Achieved 85%–95% unit test coverage, delivered 15+ releases, and resolved 400+ SNOW tickets within SLA',
        ],
        previousExperience: 'Software Developer Intern – CEWIT, IIT Madras (Feb 2024 – Aug 2024)',
      },
    },
  ],
};
