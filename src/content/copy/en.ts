import { site } from "@/content/site";
import type { Copy } from "@/types/content";

export const en: Copy = {
  meta: {
    siteTitle:
      "Jorge Carrera Diez, software engineer: I build technology products and keep them running in production",
    description:
      "I take care of the technical side of digital products, from the first version to maintenance. I run Snowy, La Rioja Meteo and the digital products of the Elite Quality Index and the Value Creation Rating.",
    location: "Logroño, La Rioja, Spain",
    jobTitle: "Forward Deployed Engineer and full stack engineer",
    universityLabel: "University of La Rioja",
    collegeLabel: "Official Association of Computer Engineers of La Rioja",
    ogAlt: `${site.name} - Software engineer`,
    ogEyebrow: "Software engineer",
    ogTagline:
      "I build technology products and keep them running in production.",
    ogStats: [
      ["in production", "Snowy, EQx, VCr and La Rioja Meteo"],
      ["how", "One technical lead per product"],
      ["where", "Remote, Europe"],
    ],
  },
  nav: {
    brandRole: "Software engineer",
    contact: "Contact",
    writeToMe: "Email me",
    homeAriaLabel: "Home",
    mainNavLabel: "Main navigation",
    mobileNavLabel: "Mobile navigation",
    menuButton: "Menu",
    closeButton: "Close",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    sectionsLabel: "Sections",
    pagesLabel: "Pages",
    localeLabel: "Language",
    items: [
      { key: "home", label: "Home" },
      { key: "services", label: "Services" },
      { key: "projects", label: "Projects" },
      { key: "cv", label: "CV" },
      { key: "contact", label: "Contact" },
    ],
    sections: [
      { anchor: "proyectos", label: "Products" },
      { anchor: "como-trabajo", label: "How I work" },
      { anchor: "snowy-showcase", label: "Snowy" },
      { anchor: "experiencia", label: "Track record" },
    ],
  },
  profile: {
    headline:
      "Software engineer. I build technology products and keep them running in production: Snowy, La Rioja Meteo and the digital products of the Elite Quality Index and the Value Creation Rating.",
    positioning: "Software engineer · Products in production",
    positioningLong:
      "Forward Deployed Engineer and full stack engineer, from architecture to production.",

    aboutTitle: "Chartered computer engineer, based in Logroño, Spain.",
    aboutStatement: [
      { text: "Software engineer. " },
      { text: "I build technology products", strong: true },
      { text: " and keep them running in production: " },
      { text: "Snowy", strong: true },
      { text: ", " },
      { text: "La Rioja Meteo", strong: true },
      { text: " and the digital products of the " },
      { text: "Elite Quality Index", strong: true },
      { text: " and the " },
      { text: "Value Creation Rating", strong: true },
      { text: "." },
    ],
    tagline: [
      "I build technology products",
      "and keep them running in production.",
    ],
    taglineSub:
      "I take care of the technical side of your product: I decide how it is built, develop it and stay in charge once people use it every day.",
    clientsLabel: "Where I have worked",
    clientsNow: "now",
    clientsOf: "Clients:",
    clientVia: "through",
    capabilities: [
      {
        layer: "Product",
        title: "From the problem to the plan",
        text: "I learn how your business works and what the product needs, and turn it into a technical plan with clear priorities.",
        stack: ["Requirements", "Priorities", "Rollout"],
      },
      {
        layer: "Architecture",
        title: "Software architecture",
        text: "I decide how it is built so the product holds up as it grows: what the frontend handles, what the backend handles, where the data lives and how it is deployed.",
        stack: ["Frontend", "Backend", "Data", "Deployment"],
      },
      {
        layer: "Application",
        title: "Web and mobile development",
        text: "I use the stack each product calls for. My deepest experience is with React and Next.js on the frontend, NestJS on the backend and React Native for mobile apps.",
        stack: ["React", "Next.js", "TypeScript", "NestJS", "React Native"],
      },
      {
        layer: "AI",
        title: "AI agents",
        text: "I develop with agents following my own method, with written procedures and checks on every delivery. And I build them into the product where they save work for the people who use it.",
        stack: ["Agents", "Models", "Evaluation"],
      },
      {
        layer: "Infrastructure",
        title: "Data and infrastructure",
        text: "Databases, caching, deployments and servers, monitored after delivery too.",
        stack: ["MySQL", "PostgreSQL", "Redis", "Docker"],
      },
    ],
    focus: [
      "Web product with React, Next.js, TypeScript and NestJS",
      "Agent orchestration and generative AI integration",
      "SEO-first products with SSR and indexable content",
      "Decoupled backend, Redis, MySQL, Docker and VPS",
      "UX, performance, weather data and Artificial Intelligence",
    ],
    summary: [
      { text: "Computer engineer from the " },
      {
        text: "University of La Rioja",
        href: site.universityUrl,
        external: true,
      },
      { text: ", chartered by the " },
      {
        text: "Official Association of Computer Engineers of La Rioja",
        href: site.collegeUrl,
        external: true,
      },
      {
        text: ". Over five years in the industry: currently Forward Deployed Engineer at ",
      },
      { text: "Lumyna", href: site.lumyna, external: true },
      {
        text: " and technical lead for the digital products of the ",
      },
      { text: "Elite Quality Index", href: site.eqxIndex, external: true },
      {
        text: " under the University of St. Gallen. Alongside that I build Snowy, a weather platform with real users that I use to work product, data and infrastructure end to end.",
      },
    ],
    visualStats: [
      ["Current", "Forward Deployed Engineer"],
      ["Product", "Snowy"],
      ["Based in", "Logroño"],
      ["Stack", "Full stack"],
    ],
  },
  hero: {
    paths: {
      team: { question: "Hiring for your team?", label: "See CV" },
    },
    ctaPrimary: "Book a call",
    ctaSecondary: "See the products",
    ctaContact: "Get in touch",
    proof:
      "Products for the Foundation for Value Creation (University of St. Gallen). Before that, technical leadership on projects for Inditex, Openbank and VidaCaixa.",
    cycle: {
      label: "Delivery cycle",
      state: "running",
      steps: [
        {
          title: "Architecture",
          caption: "the decision gets written down",
          tag: "ADR",
        },
        {
          title: "Implementation",
          caption: "in an isolated workspace",
          tag: "branch",
        },
        {
          title: "Review and tests",
          caption: "nothing lands unverified",
          tag: "tests",
        },
        {
          title: "Build and deploy",
          caption: "container and cache",
          tag: "CI",
        },
        { title: "In production", caption: "with real users", tag: "live" },
      ],
      foot: "snowy.es · eqx",
      badge: "3 in production",
    },
  },
  currentRole: {
    homeTitle: "I currently work as a Forward Deployed Engineer at Lumyna.",
    homeText:
      "Since November 2026 I build software for Lumyna's clients and for its own products. It is the same work I do for my own clients: I start with the people who will use it and stay until it works in production.",
    fronts: [
      {
        label: "client",
        title: "With the client",
        text: "I sit down with their team to understand how they work and turn that process into requirements.",
      },
      {
        label: "delivery",
        title: "Build and deploy",
        text: "I build the tool and get it running in their environment.",
      },
      {
        label: "production",
        title: "After delivery",
        text: "I stay in charge once they use it, and every change is documented.",
      },
    ],
    eyebrow: "Current role",
    title:
      "Forward Deployed Engineer at Lumyna and technical lead of the Elite Quality Index.",
    text: "I build and deploy software for clients and in-house products at Lumyna, and alongside that I run the technical side of the Foundation for Value Creation's digital products.",
    paragraphs: [
      [
        {
          text: "At Lumyna I work as a Forward Deployed Engineer: I build and deploy software solutions for clients and for in-house products, work with clients to turn their processes into technical requirements and stay with the rollout.",
        },
      ],
      [
        {
          text: "Alongside that I freelance for the Foundation for Value Creation, which publishes the ",
        },
        { text: "Elite Quality Index", href: site.eqxIndex, external: true },
        {
          text: ", a political economy index led academically by the University of St. Gallen. I am the technical lead of its digital products and work directly with leadership and design to decide what ships and when.",
        },
      ],
    ],
    signals: [
      {
        title: "With the client",
        text: "Processes turned into technical requirements and a rollout followed through.",
      },
      {
        title: "Build and deploy",
        text: "Solutions for clients and for in-house products, end to end.",
      },
      {
        title: "Production",
        text: "Upkeep and improvement of what is already in production.",
      },
    ],
  },
  ai: {
    titleAccent: "AI agents",
    title: "Crux, my tool for working with AI agents",
    lead: "I designed it to work with agents across several computers without ever losing context. What is known about each project lives in git, not in the memory of a session or of a single machine.",
    detailTitle: "Code and documentation, each in its own repository",
    detail:
      "Each project keeps its code apart from its documentation, where the decisions taken and the conventions are recorded. Agents read it before starting and update it when they finish.",
    trees: {
      columns: ["Path", "What it holds", "Repository"],
      kinds: ["code", "documentation"],
      code: "jorge-carrera-diez/",
      docs: "personal-brand-docs/",
      codeItems: [
        ["src/", "the website"],
        ["public/", "images and the CV pdf"],
        ["AGENTS.md", "points to the documentation"],
      ],
      docsItems: [
        ["decisions/", "the decisions taken and why"],
        ["conventions/", "design, writing"],
        ["repos/jorge-carrera-diez/", "notes for this website"],
        ["operations/", "procedures and runbooks"],
        ["crux.json", "which repositories make up the project"],
      ],
    },

    rows: [
      [
        "In each project",
        "A documentation repository, apart from the code, with the decisions taken and the conventions. It is updated with every change.",
      ],
      [
        "Across all projects",
        "Shared procedures the agent follows instead of improvising: how a task is isolated, what is checked before it ships.",
      ],
      [
        "On each computer",
        "When switching machines, one command brings back the projects, the open tasks and the procedures.",
      ],
    ],
    journey: {
      label: "One task, start to finish",
      commandsLabel: "See the commands (for developers)",
      steps: [
        {
          kicker: "Isolated workspaces",
          title: "Every task in its own space",
          text: "Several tasks move forward at once without stepping on each other.",
          command: "crux workspace new mapa-3d",
          output: "workspace 'mapa-3d' ready · own branch, copy and ports",
        },
        {
          kicker: "Procedures",
          title: "The agent follows a written procedure",
          text: "The steps are documented. Nothing is improvised.",
          command: "/ship",
          output: "the agent opens the written procedure before committing",
        },
        {
          kicker: "Quality gate",
          title: "Nothing moves on without passing the tests",
          text: "If something fails, it stops before it reaches production.",
          command: "crux ship run -- npm test",
          output: "tests green, result written to the receipt",
        },
        {
          kicker: "Receipt",
          title: "Every delivery comes with its proof",
          text: "What was checked, and on which version, is written down.",
          command: "crux workspace finish mapa-3d",
          output: "pull request opened, with the receipt as proof",
        },
        {
          kicker: "Measurement",
          title: "What isn't used gets removed",
          text: "Which procedures help and which are dead weight is measured.",
          command: "crux usage",
          output: "which procedures get used and which are dead weight",
        },
      ],
    },
    diagram: {
      eyebrow: "Every task, in any project",
      inLabel: "Goes in",
      systemLabel: "The system provides",
      outLabel: "Stays in git",
      inTitle: "One task",
      inCaption: "from any project",
      projects: [
        "a new feature",
        "a production bug",
        "an infrastructure change",
      ],
      system: [
        "The procedure to follow",
        "An isolated workspace",
        "The gates it has to pass",
        "The project context",
      ],
      output: [
        "The code",
        "The decision and its rationale",
        "The procedure learned",
        "What was measured",
      ],
      note: "Without a system behind it, only the code survives a working session.",
    },
    principlesTitle: "The principles behind it",
    principles: [
      {
        title: "Reasoning weighs as much as code",
        text: "What a project knows is not only in what gets programmed: it is in the decisions taken, in the reasoning that led to them, and in what was discussed with whoever defines the product. That shapes every later step and is the first thing to be lost, so I built the architecture to keep it.",
      },
      {
        title: "The standard is verified",
        text: "The rules holding the work together have automated checks wired into the cycle. A rule you have to remember gets followed some of the time.",
      },
      {
        title: "What goes unused is retired",
        text: "Which procedures actually get invoked is measured. A catalogue that grows without pruning stops being useful for finding anything.",
      },
    ],
  },
  process: {
    title: "How I work",
    text: "One technical lead from the first conversation through to maintenance.",
    steps: [
      {
        title: "A half-hour call",
        text: "You tell me what the product is, where it stands and what it needs.",
      },
      {
        title: "A written proposal",
        text: "What I would do first, by when and the monthly fee, before we start.",
      },
      {
        title: "Progress every week",
        text: "You see the changes in a staging environment before they reach your users.",
      },
      {
        title: "Production and maintenance",
        text: "I make sure it keeps working, update what goes stale and improve it with usage data.",
      },
    ],
  },
  snowyShowcase: {
    title: "A weather platform in production.",
    closing: "Does your product face a similar challenge?",
    lead: "Snowy is a complex product covering multi-model forecasts, radar, weather stations, alerts, climate history and an AI assistant. Over the last three months it had 16.8 million impressions on Google and 257,000 clicks, and it has more than 1,400 registered users.",
    ctaPrimary: "See the engineering case",
    ctaSecondary: "Open Snowy",
    gallery: [
      {
        image: "/images/snowy-clima-crestas.webp",
        imageMobile: "/images/snowy-clima-crestas-movil.webp",
        title: "Climate since 1950",
        caption:
          "Each ridge is a year: how its days split between colder and warmer than normal.",
        alt: "Snowy ridgeline chart with the warm days of each year in Spain since 1950, shifting from blue to red",
      },
      {
        image: "/images/snowy-red-estaciones-movil.webp",
        imageMobile: "/images/snowy-red-estaciones-movil.webp",
        title: "Station network",
        caption:
          "1,863 stations from AEMET, regional networks and hobbyists, with the ones reporting right now.",
        alt: "Snowy weather station network list on a phone",
      },
      {
        image: "/images/snowy-estacion-ficha-movil.webp",
        imageMobile: "/images/snowy-estacion-ficha-movil.webp",
        title: "Your station, with an owner",
        caption:
          "Every station has an owner: connect yours to the network, follow them and save favourites.",
        alt: "Snowy station page with its owner and the follow and favourite buttons",
      },
      {
        image: "/images/snowy-reportes-movil.webp",
        imageMobile: "/images/snowy-reportes-movil.webp",
        title: "Live reports",
        caption:
          "Rain, hail, snow or fog, reported by the community and shown on the map instantly.",
        alt: "Snowy live reports screen with the report the weather button",
      },
      {
        image: "/images/snowy-nieve-3d.webp",
        imageMobile: "/images/snowy-nieve-3d-movil.webp",
        title: "Ski slopes in 3D",
        caption:
          "Terrain and slopes for each resort, in 3D over the real relief.",
        alt: "Snowy 3D map with the Formigal slopes over the Pyrenees relief",
      },
      {
        image: "/images/snowy-home.webp",
        imageMobile: "/images/snowy-tiempo-movil.webp",
        title: "Forecast, with confidence",
        caption:
          "Three models cross-checked, a confidence indicator and more than 1,800 live stations.",
        alt: "Snowy forecast landing, with cross-checked models and the confidence indicator",
      },
      {
        image: "/images/snowy-stations-map.webp",
        imageMobile: "/images/snowy-perfil-movil.webp",
        title: "User profile",
        caption:
          "Stations, reports, streak and queries: the community side of the product.",
        alt: "A Snowy user profile with activity stats and their featured station",
      },
    ],
    imageAlt: "Snowy weather models with the ECMWF temperature map over Spain",
  },
  experiencePreview: {
    eyebrow: "Experience",
    title: "Technical leadership at Inditex, Openbank and VidaCaixa.",
    text: "Five years deciding how things get built, reviewing other people's code and answering when something fails in production.",
    cta: "See full career",
  },
  projectsPreview: {
    eyebrow: "Products",
    title: "Products I run in production.",
    text: "Four products people use every day. In all of them I make the technical decisions, build them and maintain them.",
  },
  sectionLabels: {
    work: "What I do for your product",
    role: "Now",
    method: "Method",
    projects: "Projects",
    snowy: "Snowy",
    experience: "Career",
    about: "About me",
    contact: "Contact",
  },
  testimonial: {
    quote:
      "“Something I especially value is that he does not just execute. He always looks for ways to improve, and proposes technical solutions and new ideas that help optimise processes, with a great capacity for work and impeccable execution.”",
    name: "Gina Rodriguez",
    role: "Graphic designer and art director at Mutu Design. We work together on the EQx and the VCr. Translated from Spanish.",
    source: "Read the recommendation on Malt",
  },
  booking: {
    newTab: "opens in a new tab",
    pickTime: "Pick a day and time",
    facts: [
      {
        title: "Length",
        text: "30 minutes over Google Meet. You get the link when you book.",
      },
      {
        title: "Hours",
        text: "Weekday afternoons, Madrid time. The calendar shows the free slots.",
      },
      {
        title: "Afterwards",
        text: "I send you in writing what I would do first, by when, and the monthly fee.",
      },
    ],
  },
  contactCta: {
    terminalCommand: "contact --with jorge",
    terminalHint: "Click to open your email",
    title: "Do you have a product in the works?",
    text: "Tell me what the product is and where it stands. I will tell you whether I can help and how I would start.",
    cta: "Book a call",
  },
  footer: {
    casesLabel: "Cases",
    pagesLabel: "Pages",
    profilesLabel: "Profiles",
    rights: "All rights reserved.",
    tagline: "Technology products, from the first version to production.",
    contact: "Contact",
  },
  cvTimeline: {
    label: "Track record",
    note: "From technical leadership at large companies to running my own products and those of international clients in production.",
  },
  experience: [
    {
      company: "Lumyna",
      role: "Forward Deployed Engineer",
      context: "Lumyna",
      headline: "Forward Deployed Engineer - Lumyna",
      url: site.lumyna,
      period: "November 2026 - Present",
      start: "2026-11",
      end: null,
      summary:
        "Building and deploying software solutions for clients and for Lumyna's own products, working with each client from the first requirement to the rollout.",
      highlights: [
        "Building and deploying solutions for clients and for in-house products.",
        "Working with clients to understand their processes and turn them into technical requirements.",
        "Staying with the rollout until the client's team uses the solution.",
        "Maintaining, improving and documenting the solutions in production.",
      ],
      logo: {
        src: "/images/logos/lumyna.png",
        alt: "Lumyna",
        fallback: "Lumyna",
      },
    },
    {
      company: "EQx",
      role: "Freelance software engineer",
      context: "University of St. Gallen, Switzerland",
      headline:
        "Software engineer - Elite Quality Index and Value Creation Rating",
      client: "Foundation for Value Creation",
      image: "/images/eqx26/eqx-home.webp",
      imageAlt: "elitequality.org home page, the Elite Quality Index website",
      imageLabel: "elitequality.org",
      image2: "/images/vcr/vcr-scorecard.webp",
      image2Alt:
        "Firm scorecard on valuecreation.org, the Value Creation Rating website",
      image2Label: "www.valuecreation.org",
      period: "July 2026 - Present",
      start: "2026-07",
      end: null,
      summary:
        "Technical lead for the digital products of the Foundation for Value Creation: the official platforms of the Elite Quality Index and the Value Creation Rating. The Elite Quality Index measures across 151 countries whether the business models of elites create value or extract it, under the academic leadership of the University of St. Gallen.",
      highlights: [
        "Handover from the previous developer with no interruption to the running product.",
        "End-to-end ownership of the user experience across both products.",
        "Direct contact with the index directors, designers and the people behind the rating model.",
        "Product-level prioritisation: deciding what ships for each client milestone.",
        "Remote work with an international team on an applied research project.",
      ],
      logo: {
        src: "/images/logos/eqx.png",
        alt: "EQx - Elite Quality Index",
        fallback: "EQx",
      },
    },
    {
      company: "Capgemini",
      role: "Tech Lead",
      context: "Capgemini",
      headline: "Tech Lead - VidaCaixa",
      client: "VidaCaixa",
      period: "October 2025 - November 2026",
      start: "2025-10",
      end: "2026-11",
      summary:
        "Frontend technical leadership on a strategic project in the insurance sector, defining architecture, development standards, best practices and the integration of generative AI into enterprise flows.",
      highlights: [
        "Frontend architecture definition and key technical decisions.",
        "Leading the integration of generative AI across Caixa projects.",
        "Agent orchestration, use-case assessment and the technical landing of AI flows.",
        "Code reviews, quality standards and mentoring.",
        "Coordination with backend, QA and business.",
      ],
      logo: {
        src: "/images/logos/vidacaixa.png",
        alt: "VidaCaixa",
        fallback: "VidaCaixa",
      },
    },
    {
      company: "Capgemini",
      role: "Lead Software Engineer",
      context: "Capgemini",
      headline: "Lead Software Engineer - Openbank",
      client: "Openbank, Santander Group",
      period: "March 2025 - October 2025",
      start: "2025-03",
      end: "2025-10",
      summary:
        "Built the UI of a banking operations system for branches, focused on React, scalability, maintainability and hexagonal architecture patterns.",
      highlights: [
        "Building scalable banking interfaces.",
        "Mentoring junior engineers on React and architecture.",
        "Applying good practices on a large-scale financial project.",
      ],
      logo: {
        src: "/images/logos/openbank.png",
        alt: "Openbank Santander Group",
        fallback: "Openbank",
      },
    },
    {
      company: "Minsait (Indra)",
      role: "Full Stack and Frontend Developer",
      context: "Inditex",
      client: "Inditex",
      period: "June 2023 - March 2025",
      start: "2023-06",
      end: "2025-03",
      summary:
        "Development and maintenance of Inditex's store management terminal, deployed across thousands of points of sale worldwide.",
      highlights: [
        "Frontend with React and TypeScript; backend with Java and Spring Boot.",
        "CI/CD with GitHub Actions, testing and quality improvements.",
        "Scrum teams and deployments on cloud environments.",
      ],
      logo: {
        src: "/images/logos/minsait.png",
        alt: "Minsait",
        fallback: "Minsait",
      },
    },
    {
      company: "Hiberus Digital",
      role: "Full Stack and Frontend React Developer",
      context: "React, Next.js, Node.js",
      period: "February 2022 - June 2023",
      start: "2022-02",
      end: "2023-06",
      summary:
        "Web applications in production, reusable components and projects such as the Hiberus corporate site and SivasDescalzo.",
      highlights: [
        "React, Next.js, Node.js, Jest and React Testing Library.",
        "Components for the internal OnlyUI library.",
        "Weather station management system as my final degree project.",
      ],
      logo: {
        src: "/images/logos/hiberus.png",
        alt: "Hiberus",
        fallback: "Hiberus",
      },
    },
    {
      company: "JIG",
      role: "Frontend Vue Developer (intern)",
      context: "Wolfsburg mobility",
      period: "September 2021 - December 2021",
      start: "2021-09",
      end: "2021-12",
      summary:
        "Frontend internship with Vue, CSS, HTML, Docker and Git, building a site for transport users and an admin panel.",
      highlights: [
        "Interface for bus line passengers.",
        "Control panel for monitoring fleet components.",
        "First professional contact with web product and real operations.",
      ],
      logo: {
        src: "/images/logos/jig.png",
        alt: "JIG",
        fallback: "JIG",
      },
    },
  ],
  aboutFacts: {
    location: "Based in",
    languages: "Languages",
    education: "Education",
  },
  education: [
    {
      title: "Computer Engineering",
      org: site.university,
      url: site.universityUrl,
      note: "Chartered by the " + site.college,
    },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],
  skills: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "SSR", "SEO", "Tailwind CSS"],
    },
    {
      title: "Backend",
      items: ["NestJS", "Node.js", "Java", "Spring Boot", "APIs", "Auth"],
    },
    {
      title: "Data and infrastructure",
      items: ["MySQL", "Redis", "Prisma", "Docker", "Coolify", "AWS"],
    },
    {
      title: "AI and agents",
      items: ["Vercel AI SDK", "RAG", "LLMs", "MCP", "Tools", "Evals"],
    },
    {
      title: "Product",
      items: ["UX", "Roadmap", "Automation", "Analytics", "CI/CD"],
    },
  ],
  projects: [
    {
      slug: "snowy",
      imageMobile: "/images/cards/snowy-modelos.webp",
      pitch:
        "Multi-model forecasting, radar and an assistant for all of Spain.",
      name: "Snowy",
      url: site.snowy,
      label: "Weather platform",
      logo: "/images/snowy-logo.webp",
      image: "/images/snowy-home.webp",
      description:
        "Weather platform with real-time data, maps, radar, stations and an AI assistant.",
      impact:
        "My part: I built all of it, from the radar to the deployments, and have maintained it since it first shipped.",
      metrics: [
        { value: "12", label: "weather models" },
        { value: "1,800+", label: "live stations" },
        { value: "374", label: "reservoirs tracked" },
        { value: "1,400+", label: "registered users" },
      ],
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "NestJS",
        "MySQL",
        "Redis",
        "Docker",
        "Coolify",
        "AI SDK",
      ],
    },
    {
      slug: "eqx",
      imageMobile: "/images/cards/eqx-ficha.webp",
      pitch:
        "Annual index measuring whether the elites of 151 countries create or extract value.",
      name: "EQx",
      url: "https://elitequality.org/",
      label: "Foundation for Value Creation",
      image: "/images/eqx26/eqx-home.webp",
      description:
        "Elite Quality Index: the Foundation for Value Creation index ranking 151 countries by whether their elites' business models create or extract value.",
      impact:
        "My part: the architecture, the data, the four tools and the deployment, on top of the design by MUTU Design.",
      metrics: [
        { value: "151", label: "countries ranked" },
        { value: "148", label: "indicators" },
        { value: "12", label: "pillars across 4 areas" },
        { value: "7th", label: "annual edition" },
      ],
      stack: [
        "Astro",
        "React",
        "Next.js",
        "PostgreSQL",
        "D3",
        "GitHub Actions",
      ],
    },
    {
      slug: "vcr",
      imageMobile: "/images/cards/vcr-matrix.webp",
      pitch: "Annual rating of the world's 1,000 largest listed companies.",
      name: "VCr",
      url: "https://www.valuecreation.org",
      label: "Foundation for Value Creation",
      image: "/images/vcr/vcr-home.webp",
      description:
        "Value Creation Rating: the Foundation for Value Creation rating of whether the 1,000 largest listed firms create more value than they extract.",
      impact:
        "My part: I built the official website of the rating on top of the design by MUTU Design, with the firm scorecards, the comparison tool and the value matrix.",
      metrics: [
        { value: "1,000", label: "listed firms" },
        { value: "10", label: "sectors" },
        { value: "123", label: "metrics" },
        { value: "9", label: "rating classes" },
      ],
      stack: ["Astro", "React", "TypeScript", "SVG", "Azure"],
    },
    {
      slug: "lariojameteo",
      imageMobile: "/images/cards/lrm-lluvia.webp",
      imageApp: {
        src: "/images/lrm/app/tiempo.webp",
        alt: "The LaRiojaMeteo app with the Logroño forecast",
      },
      pitch:
        "The weather website and app for La Rioja, with forecasts by town.",
      name: "LaRiojaMeteo",
      url: site.lariojameteo,
      label: "Regional website and app",
      logo: "/images/lariojameteo-logo-white.png",
      image: "/images/lariojameteo-home.webp",
      description:
        "La Rioja's weather site and its app: audience, content, SEO, community and editorial distribution for La Rioja and Logroño.",
      impact:
        "My part: since 2024 I run the technical side of the website, the plugin that brings in Snowy's data and the Google Play app.",
      metrics: [
        { value: "2012", label: "project origin" },
        { value: "2024", label: "I join" },
        { value: "130+", label: "archive pages" },
        { value: "2026", label: "app on Google Play" },
      ],
      stack: ["SEO", "WordPress", "React Native", "Performance", "UX"],
    },
  ],
  sideProjects: [],
  featuredProjects: {
    leadCta: "See the case",
    secondaryCta: "See the case",
    leadImageAlt: "Main project interface",
    secondaryImageAlt: "Project home page",
  },
  pages: {
    projects: {
      title: "Projects",
      description:
        "Projects by Jorge Carrera Diez: Snowy, the EQx Elite Quality Index, the Value Creation Rating website and LaRiojaMeteo. Product, architecture, data, SEO and infrastructure.",
      eyebrow: "Projects",
      heading: "Products I run in production.",
      text: "Snowy is my own weather platform for all of Spain. The Elite Quality Index and the Value Creation Rating are the digital products of a foundation with academic direction from the University of St. Gallen. La Rioja Meteo is the weather website and app for La Rioja.",
      sideTitle: "Side projects",
      sideText:
        "Tools I build on my own, to solve a problem of mine or to test an idea.",
    },
    experience: {
      title: "Experience",
      description:
        "Professional experience of Jorge Carrera Diez as a software engineer, Forward Deployed Engineer, Tech Lead, Lead Software Engineer and Full Stack Developer, and how he applies generative AI and agents inside enterprise workflows.",
      eyebrow: "Experience",
      heading:
        "Software engineer, from enterprise consultancy to deploying alongside the client.",
      text: "The full track record, in order. Where I led the technical decisions, what I built at each place, and how I have been putting AI agents into flows that were already in production.",
      spanLegend: "Running right now",
    },
    cv: {
      title: "CV",
      description:
        "CV of Jorge Carrera Diez, software engineer and chartered computer engineer specialised in digital product, architecture, frontend, backend and SEO.",
      eyebrow: "CV",
      experienceEyebrow: "Experience",
      experienceTitle: "Career",
      stackEyebrow: "Stack",
      stackTitle: "Technical skills",
      stackText:
        "I pick tools for performance, maintainability, SEO, cost and user experience.",
      educationTitle: "Education",
      languagesTitle: "Languages",
      downloadCta: "Download as PDF",
      printHint: "Two pages, updated November 2026.",
    },
    contact: {
      title: "Let's talk about your product",
      description:
        "Contact Jorge Carrera Diez, software engineer: I build technology products and keep them running in production.",
      lead: "I build technology products and keep them running in production, whether they already exist or start from zero.",
      detail:
        "Write to me with what you have and where it stands. I answer personally.",
      availabilityLabel: "how we start",
      availabilityText:
        "We talk for half an hour and then I send you, in writing, what I would do first, how often you will see progress and the monthly fee.",
      stepsTitle: "How we start",
      stepsText: "One conversation and a written proposal, before we start.",
      steps: [
        {
          title: "A half-hour call",
          text: "You tell me what the product is, where it stands and what it needs.",
        },
        {
          title: "We scope the work",
          text: "What comes first and what can wait. If it does not fit, I tell you on that call.",
        },
        {
          title: "A written proposal",
          text: "What I would do, how often you will see progress and the monthly fee, before we start.",
        },
      ],
      review: {
        title: "Start with a technical review",
        text: "If the product already exists, I can start with a fixed-scope review: I look at the code, the infrastructure and the SEO, and give you in writing what is fine, what is urgent and what I would do first. Then you decide whether we continue with the monthly fee.",
        cta: "Request the review",
      },
      clientsTitle: "Where I have worked",
      clientsText:
        "Software in production, where a failure is felt by the people using it.",
      clients: [
        {
          title: "Foundation for Value Creation",
          text: "Digital products of the Elite Quality Index and the Value Creation Rating, with academic direction from the University of St. Gallen.",
        },
        {
          title: "Inditex",
          text: "Store management terminal, deployed across thousands of points of sale.",
        },
        {
          title: "Openbank · Santander Group",
          text: "Interface for a banking operations system used in branches.",
        },
        {
          title: "VidaCaixa",
          text: "Frontend technical leadership: architecture, standards and code review.",
        },
      ],
      emailLabel: "write to me",
      emailHint:
        "Tell me in four lines what the product is, where it stands and what it needs. I will reply whether it fits or not.",
      ctaPrimary: "Send an email",
      ctaSecondary: "See CV",
      servicesCtaTitle: "What you can hire me for",
      servicesCtaText:
        "What the service includes and how it is priced is on the services page.",
      servicesCtaButton: "See services",
      linksTitle: "Before you write",
      linksText:
        "If you would rather have more context first, here is the relevant part of my profile and where to see my work.",
      links: [
        { key: "malt", label: "Malt" },
        { key: "linkedin", label: "LinkedIn" },
        { key: "github", label: "GitHub" },
        { key: "cv", label: "Web CV" },
        { key: "snowy", label: "Snowy" },
      ],
    },
    services: {
      title: "I take care of the technical side of your product",
      description:
        "Jorge Carrera Diez, software engineer: I take care of the technical side of your product, from the first version to production.",
      eyebrow: "Services",
      heading: "I take care of the technical side of your product",
      lead: "I decide how it is built, develop it and answer when something fails, from the first version until people use it every day.",
      detail:
        "Five years on production systems for Inditex, Openbank and VidaCaixa. Today I run Snowy, which gathered 16.8 million impressions and 257,000 clicks from Google in three months, La Rioja Meteo and the digital products of the Elite Quality Index and the Value Creation Rating.",
      ctaCall: "Book a call",
      ctaCase: "Read the Snowy SEO case",
      chart: {
        title: "Daily clicks from Google on Snowy",
        ariaLabel:
          "Daily clicks from Google on Snowy between 26 June and 24 September 2026, peaking at 27,351 on 12 August, the day of the eclipse.",
        peakLabel: "27,351 clicks on eclipse day",
        startLabel: "26 Jun",
        endLabel: "24 Sep",
        caption: "Source: Google Search Console, 91 days.",
      },
      productionTitle: "In production",
      productionText: "Products I run in production today.",
      productionLink: "See the case",
      production: [
        {
          name: "Snowy",
          text: "Weather intelligence platform: multi-model forecast, radar and an AI assistant.",
          domain: "snowy.es",
          image: "/images/snowy-home.webp",
          alt: "Snowy weather models with the ECMWF temperature map over Spain",
          route: "snowy",
        },
        {
          name: "EQx",
          text: "Annual index by the Foundation for Value Creation measuring whether the elites of 151 countries create or extract value.",
          domain: "elitequality.org",
          image: "/images/eqx26/eqx-home.webp",
          alt: "Elite Quality Index homepage with the world map",
          route: "eqx",
        },
        {
          name: "La Rioja Meteo",
          text: "The weather website and app for La Rioja, with forecasts by town.",
          domain: "lariojameteo.es",
          image: "/images/lariojameteo-home.webp",
          alt: "La Rioja Meteo homepage",
          route: "lariojameteo",
        },
      ],
      metrics: [
        {
          value: 16830175,
          label: "organic impressions",
          detail: "on Snowy, over the last 90 days",
        },
        {
          value: 257346,
          label: "clicks from search",
          detail: "over that same period",
        },
        {
          value: 1400,
          suffix: "+",
          label: "registered users",
          detail: "on Snowy",
        },
      ],
      formTitle: "First, a half-hour call",
      formText:
        "You tell me what the product is and what it needs. Afterwards I send you a written proposal with what I would do first and the monthly fee.",
    },
    seoService: {
      title: "Technical SEO consultant: audit and implementation",
      description:
        "Freelance technical SEO consultant: a technical SEO audit of your website and implementation of the changes. Indexing, Core Web Vitals, JavaScript rendering and AI search, specialising in React and Next.js.",
      eyebrow: "Services · Technical SEO",
      heading: "Technical SEO consultant",
      lead: "I review your website's technical SEO and get it ready for Google and for AI search. Since I am also a developer, I can implement the changes myself in your repository.",
      detail:
        "It is the work behind Snowy, a weather intelligence platform that gathered 16.8 million impressions and 257,000 organic clicks in 90 days. It works for any website, and where I add the most is on products built with React or Next.js.",
      facts: [
        { label: "Impressions on Snowy", value: "16.8 M" },
        { label: "Clicks in 90 days", value: "257,346" },
        { label: "Average position", value: "8.1" },
        { label: "Speciality", value: "React and Next.js" },
      ],
      ctaPrimary: "Book a call",
      ctaSecondary: "See the Snowy case",
      forWhomTitle: "When it makes sense",
      forWhomText: "Situations where the problem is usually technical.",
      forWhom: [
        {
          title: "Google does not show your website",
          text: "The product is good, but the pages are not indexed or rank below the competition.",
        },
        {
          title: "You are about to migrate",
          text: "A change of domain, CMS or framework. A well-built redirect map keeps the traffic you already have.",
        },
        {
          title: "Your website is built with React or Next.js",
          text: "If the content depends on JavaScript, Google and AI bots may not see what your users see.",
        },
        {
          title: "You want to show up in AI answers",
          text: "ChatGPT, Perplexity and Google's AI summaries cite pages they can read and that bring data of their own.",
        },
      ],
      auditTitle: "What the technical SEO audit covers",
      auditText:
        "The areas I review, with the terms you will find in the report.",
      audit: [
        {
          title: "Crawling and indexing",
          text: "robots.txt, meta robots, indexing status in Search Console, discovered but not indexed pages, soft 404s and status codes.",
        },
        {
          title: "Architecture and internal linking",
          text: "Click depth, orphan pages, URL parameters and pagination.",
        },
        {
          title: "JavaScript rendering",
          text: "What Googlebot sees in the initial HTML and after rendering, and whether the canonical and noindex come from the server.",
        },
        {
          title: "Core Web Vitals",
          text: "LCP, INP and CLS with field data from real users, as well as lab tests.",
        },
        {
          title: "Duplicates, canonicals and hreflang",
          text: "Which version of each page counts for Google, and whether language or country versions are linked correctly.",
        },
        {
          title: "Redirects and sitemaps",
          text: "Chains, loops and 302s that should be 301s. XML sitemaps that only include indexable, canonical URLs.",
        },
        {
          title: "Structured data",
          text: "Markup that is valid and says the same as the page.",
        },
        {
          title: "Log file analysis",
          text: "What Googlebot, Bingbot and AI bots actually crawl, and how often.",
        },
        {
          title: "AI search",
          text: "Access for the ChatGPT and Perplexity bots in robots.txt and at the CDN, content available without JavaScript, and data of your own that can be cited.",
        },
        {
          title: "Migrations",
          text: "A URL-to-URL redirect map before the change, and follow-up in Search Console afterwards.",
        },
      ],
      deliverablesTitle: "What you get",
      deliverablesText:
        "A diagnosis with the cause of each problem and the order in which to fix them.",
      deliverables: [
        {
          title: "Report",
          text: "Each problem with its cause, where it appears and how to fix it.",
        },
        {
          title: "Prioritised backlog",
          text: "Tasks ordered by impact and effort, ready to go into the sprint.",
        },
        {
          title: "Walkthrough session",
          text: "We go through the report together, with your team if you have one.",
        },
        {
          title: "Implementation, if you want it",
          text: "I do it in your repository, with changes your team can review, and then validate it in Search Console and Bing Webmaster Tools.",
        },
      ],
      jsTitle: "SEO for React and Next.js",
      jsText: "Where it shows most that the reviewer also writes code.",
      js: [
        {
          title: "Server rendering",
          text: "SSR, SSG or ISR depending on how quickly each page goes stale, so Google and AI bots get the content in the first HTML.",
        },
        {
          title: "Performance",
          text: "Hydration, JavaScript weight and images. It is the first thing I look at when LCP or INP come out badly.",
        },
        {
          title: "Metadata and linking from the code",
          text: "Titles, canonicals, hreflang and links with a real href generated by the product itself, without relying on someone filling them in by hand.",
        },
      ],
      search: {
        title: "Where Google has no answer of its own",
        text: "One page for each specific search. This is the one that performs best on Snowy.",
        query: "bandera playa guardamar del segura hoy",
        domain: "snowy.es",
        path: "playas › guardamar-centro",
        resultTitle:
          "Playa Centro de Guardamar hoy: estado del mar, oleaje y banderas",
        resultSnippet:
          "Hoy en Playa Centro de Guardamar (Guardamar del Segura, Alicante): mar marejadilla, bandera verde prevista por oleaje, olas de 0,5 m, agua a 26°.",
        badge: "Position 1.8, 41% click through",
        caption:
          "The page's real title and description, in Spanish. Position and click-through rate from Search Console, 90 days.",
      },
      chart: {
        title: "Daily clicks from Google on Snowy",
        ariaLabel:
          "Daily clicks from Google on Snowy between 26 June and 24 September 2026, peaking at 27,351 on 12 August, the day of the eclipse.",
        peakLabel: "27,351 clicks on eclipse day",
        startLabel: "26 Jun",
        endLabel: "24 Sep",
        caption: "Source: Google Search Console, 91 days.",
      },
      render: {
        before: {
          label: "A website that depends on JavaScript",
          caption:
            "The bot gets an empty page. The content appears when the JavaScript runs, and AI bots do not run it.",
        },
        after: {
          label: "Snowy, rendered on the server",
          caption:
            "What OAI-SearchBot, ChatGPT's search bot, received on 26 September 2026.",
        },
      },
      vitalsTitle: "Core Web Vitals",
      vitalsText:
        "The three metrics Google uses to measure loading experience, with the thresholds it publishes.",
      vitals: [
        {
          name: "LCP",
          full: "Largest Contentful Paint",
          good: "≤ 2.5 s",
          poor: "> 4 s",
          text: "How long the main content takes to render.",
        },
        {
          name: "INP",
          full: "Interaction to Next Paint",
          good: "≤ 200 ms",
          poor: "> 500 ms",
          text: "How long the page takes to respond when you tap something.",
        },
        {
          name: "CLS",
          full: "Cumulative Layout Shift",
          good: "≤ 0.1",
          poor: "> 0.25",
          text: "How much the content moves while it loads.",
        },
      ],
      vitalsScale: { good: "Good", improve: "Needs work", poor: "Poor" },
      faqTitle: "Frequently asked questions",
      faqText: "What people usually ask before ordering an audit.",
      faq: [
        {
          question: "How is this different from an SEO agency?",
          answer:
            "I focus on the technical side and, being a developer, I can implement the changes in your code instead of handing your team a list. I do not run campaigns or write content.",
        },
        {
          question: "What is SEO for AI, or GEO?",
          answer:
            "Getting your website ready for AI search engines to understand and cite it, such as Google's AI summaries or ChatGPT. The basis is the same as technical SEO, with two additions: letting their bots in and serving content without relying on JavaScript.",
        },
        {
          question: "Do I need an llms.txt?",
          answer:
            "Google has said it does not use it and that no special files are needed for AI. You can publish one, but it is not what will make you show up. What counts is content that is accessible and brings data of its own.",
        },
        {
          question: "Do you implement the changes?",
          answer:
            "If you want, yes. The audit and the implementation are quoted separately, so you can order just the diagnosis.",
        },
        {
          question: "How much does it cost?",
          answer:
            "It depends on the size of the website and whether implementation is included. After a half-hour call I send you a fixed written proposal.",
        },
        {
          question: "Do you only work with Next.js?",
          answer:
            "No. I review any website. React and Next.js are where I add the most because it is the stack I develop with every day.",
        },
      ],
      closingTitle: "Shall we review your website's SEO?",
      closingText:
        "A half-hour call to look at your case. Afterwards I send you in writing what I would do and what it would cost.",
      closingCta: "Book a call",
      closingSecondary: "See services",
    },
    snowySeo: {
      title: "Case study: Snowy's technical SEO",
      description:
        "The technical SEO that took Snowy to 16.8 million impressions and 257,000 organic clicks in 90 days, measured in Search Console, and how I apply it to other websites, including for AI search.",
      eyebrow: "Case study · Snowy",
      heading: "Snowy's technical SEO: 257,000 clicks in 90 days",
      lead: "16.8 million impressions on Google in three months, without spending a euro on advertising. This is the technical work behind it, and the same work I apply when I review another website.",
      detail:
        "Snowy is a weather platform built with Next.js. I lead its development, and the technical SEO comes with it. Figures are from Search Console, 26 June to 24 September 2026.",
      facts: [
        { label: "Impressions", value: "16.8 M" },
        { label: "Clicks", value: "257,346" },
        { label: "Average position", value: "8.1" },
        { label: "URLs in the sitemap", value: "7,538" },
      ],
      ctaPrimary: "Review my website's SEO",
      ctaSecondary: "See the Snowy case",
      workTitle: "What was done",
      workText:
        "The technical work, from what weighs most on the result to what weighs least.",
      work: [
        {
          title: "One page per specific search",
          text: "Every beach has its own page with the day's flag, every eclipse viewing spot has its own, and every earthquake its own record. That is more than 200 beaches and around 300 spots for the 2026 eclipse, with over 500 pages already set up for 2027. Someone searching for today's flag at Gandia beach lands on a page that answers exactly that.",
        },
        {
          title: "Caching at the pace of each piece of data",
          text: "Each page type is regenerated according to how long its content takes to go stale: the sitemap once a day, the eclipse spots once a week, pages about a past event once a month. Google finds fresh content and the server does not rebuild everything on every visit.",
        },
        {
          title: "Sitemaps and structured data",
          text: "A sitemap of 7,538 addresses, a news sitemap with consistent modification dates, and structured data on the pages, including the FAQs in articles.",
        },
        {
          title: "Fewer pages competing with each other",
          text: "Several earthquake pages were fighting for the same searches. One was declared the hub, the others were consolidated, and retired addresses redirect with a 301 so nothing gained is lost.",
        },
        {
          title: "Readable by AI search",
          text: "The ChatGPT and Perplexity bots do not run JavaScript. Snowy serves every page already rendered on the server, so ChatGPT's search bot gets the day's flag for each beach in the first HTML. The robots.txt lets them in and the structured data tells them what each page is.",
        },
        {
          title: "Deciding with Search Console",
          text: "Traffic is measured by section every few weeks, and that decides where to invest and what to leave alone. The repository has 138 changes tagged as SEO.",
        },
      ],
      resultTitle: "Where the traffic came from",
      resultText: "Clicks over the 90 days, grouped by section.",
      shares: [
        {
          label: "Beaches",
          value: "35.8%",
          detail: "92,288 clicks, almost all looking for the day's flag",
        },
        {
          label: "Eclipse",
          value: "32.6%",
          detail: "83,988 clicks, 27,351 on 12 August alone",
        },
        {
          label: "Earthquakes",
          value: "15.7%",
          detail: "40,461 clicks, the section that holds up best out of season",
        },
        {
          label: "WikiMeteo",
          value: "7.2%",
          detail: "18,468 clicks on the weather glossary",
        },
      ],
      resultNote:
        "The best-performing query is today's flag at Guardamar del Segura beach: position 1.8, and 41% of the people who see it click through.",
      lessonsTitle: "What I apply when reviewing your website",
      lessonsText: "What these numbers teach before a single page is touched.",
      lessons: [
        {
          title: "Go for the searches that can be won",
          text: "For “weather in…” Google puts its own panel at the top and those Snowy pages convert at 0.1%. For today's flag at Guardamar beach it has none, and 41% of the people who see it click through. Before creating pages I check which searches really have room.",
        },
        {
          title: "Get there before the peak",
          text: "The eclipse brought 27,351 clicks in a single day because the page for each city had been indexed for weeks when the date came. Whatever your business knows is coming gets prepared in advance.",
        },
      ],
      closingTitle: "Your website does not show up on Google or in AI answers?",
      closingText:
        "We look at it on a half-hour call, and afterwards I send you in writing what I would change and what it would cost.",
      closingCta: "Book a call",
      closingSecondary: "See services",
      source:
        "Source: Google Search Console, snowy.es property, 26-06-2026 to 24-09-2026. Clicks by section, grouped by URL.",
      chart: {
        title: "Daily clicks from Google",
        ariaLabel:
          "Daily clicks from Google on Snowy between 26 June and 24 September 2026, peaking at 27,351 on 12 August, the day of the eclipse.",
        peakLabel: "27,351 clicks on 12 August",
        startLabel: "26 Jun",
        endLabel: "24 Sep",
        caption: "Source: Google Search Console, 91 days.",
      },
      phoneAlt:
        "Snowy's page for Playa Centro de Guardamar, with a green flag and 0.5 metre waves",
    },
    snowy: {
      title: "Snowy",
      description:
        "How Snowy is built, a weather platform in production: architecture, real-time data, radar, SEO and AI, told from the inside.",
      eyebrow: "In production",
      heading: "Snowy: a weather platform with maps, real-time data and AI.",
      facts: [
        { label: "Role", value: "Design, development and infrastructure" },
        { label: "Period", value: "Since 2025, ongoing" },
        { label: "Scope", value: "Whole product, from database to SEO" },
        { label: "Reach", value: "16.8M impressions in 90 days" },
      ],
      lead: "Snowy is a weather platform for forecasts, maps, stations, alerts, reservoirs, air quality, earthquakes and smart tools, in a fast experience aimed at real decisions.",
      detail:
        "It combines the main weather models into a single forecast that states how much confidence it deserves, generates its own radar from the source data and has an assistant that answers with the network's data. Over the last three months it has recorded 16.8 million impressions on Google, 257,000 clicks and more than 1,400 registered users.",
      ctaPrimary: "Open Snowy",
      ctaSecondary: "See the SEO case",
      imageAlts: {
        home: "Snowy weather models with the ECMWF temperature map over Spain",
        stations: "Map of weather stations in Snowy",
        radar: "Snowy weather map with radar, alerts and stations",
      },
      details: {
        eyebrow: "Details",
        title: "Three places where the work shows.",
        text: "A full screenshot proves the site exists. These crops show how it is put together.",
        items: [
          {
            title: "Every figure says how much to trust it",
            text: "The card gives the temperature and how much confidence that forecast deserves. When the models disagree, it says so.",
            image: "/images/detalle/ficha.webp",
            alt: "Station card with temperature, humidity, wind, UV index and reliability",
          },
          {
            title: "Seventy years of series, in one sentence",
            text: '"Madrid is 1.4 °C warmer today than in 1950-1979." Behind it sits our own processing of the historical series; in front, a sentence you do not need a meteorology degree to read.',
            image: "/images/detalle/clima.webp",
            alt: "Temperature trend by decade with the warming map of Spain",
          },
          {
            title: "Official data, refreshed on its own",
            text: "374 reservoirs from MITECO, with volume, weekly variation and last year's comparison, refreshed automatically.",
            image: "/images/detalle/embalses.webp",
            alt: "National water reserve at 64% with volume, variation and year-on-year comparison",
          },
        ],
      },
      product: {
        eyebrow: "Product",
        title: "What Snowy is",
        text: "A weather platform for Spain: multi-model forecasting over live data, with interactive maps and an assistant that answers in plain language.",
      },
      convergence: {
        eyebrow: "The underlying problem",
        title: "The models do not always agree.",
        text: "Each source gives a different forecast for the same point, and the further ahead you look, the further apart they drift. The product work is not showing them all: it is giving one answer and saying how much it can be trusted.",
        ticks: [
          { at: 0.02, label: "Now" },
          { at: 0.42, label: "+3 days" },
          { at: 0.98, label: "+10 days" },
        ],
        spreadLabel: "Spread between models",
        answerLabel: "The answer",
        note: "A schematic of the behaviour, not a measurement: what it shows is that uncertainty grows with lead time.",
      },
      features: [
        {
          title: "Multi-model forecasting",
          text: "Comparison of weather models, forecasts by location and tools to make sense of uncertainty.",
        },
        {
          title: "Weather map",
          text: "Radar, stations, alerts, earthquakes, air quality and environmental layers in one interactive interface.",
        },
        {
          title: "Live stations",
          text: "A station network with current and historical data, plus an onboarding flow for users.",
        },
        {
          title: "SEO content",
          text: "Indexable pages for locations, phenomena, pollen, air quality, reservoirs and WikiMeteo.",
        },
        {
          title: "AI assistant",
          text: "Conversation, voice, specialised tools and answers grounded in weather data.",
        },
      ],
      traction: {
        title: "Organic growth, with no ad spend.",
        text: "SEO, performance and product usefulness already show up in usage: organic search, clicks and registered users on a platform of my own.",
      },
      seo: {
        eyebrow: "SEO and data",
        title: "Seven official agencies, one data model.",
        text: "Each source publishes its data in its own way. Snowy maps it into one internal model and computes the costly parts in advance, so every page loads fast and Google can index it.",
        sourcesTitle: "Integrated sources",
        sources: [
          {
            sigla: "AEMET",
            nombre: "Spain's national weather agency",
            aporta: "Stations and warnings",
            campo: "tiempo",
          },
          {
            sigla: "Euskalmet",
            nombre: "Basque weather agency",
            aporta: "Basque Country stations",
            campo: "tiempo",
          },
          {
            sigla: "MeteoGalicia",
            nombre: "Galician regional weather service",
            aporta: "Galicia stations",
            campo: "tiempo",
          },
          {
            sigla: "MITECO",
            nombre: "Spanish ministry for ecological transition",
            aporta: "Reservoirs and water reserve",
            campo: "agua",
          },
          {
            sigla: "IGN",
            nombre: "Spain's national geographic institute",
            aporta: "Earthquakes in Spain",
            campo: "sismo",
          },
          {
            sigla: "USGS",
            nombre: "United States Geological Survey",
            aporta: "Earthquakes worldwide",
            campo: "sismo",
          },
          {
            sigla: "CAMS",
            nombre: "Copernicus Atmosphere Monitoring",
            aporta: "Air quality and pollen",
            campo: "aire",
          },
        ],
      },
      models: {
        title: "Models, from the maps to the stratosphere",
        text: "It is the section that has grown most in Snowy. It turns professional models into maps and charts that make sense without being a meteorologist, and everything can be downloaded and shared.",
        items: [
          {
            key: "maps",
            name: "Maps",
            text: "Twelve models hour by hour over Spain, Europe and each region, with values per city, anomalies against the reference climate, a globe and a 3D view.",
            alt: "ECMWF IFS 2 m temperature map over Spain on snowy.es",
          },
          {
            key: "satellite",
            name: "Satellite",
            text: "Meteosat imagery from the last 12 hours, with live lightning on top, and NASA's daily high-resolution images.",
            alt: "Meteosat colour image of the Iberian Peninsula at night on snowy.es",
          },
          {
            key: "point",
            name: "At a point",
            text: "What each model forecasts for a specific place, how much they agree and the snow line computed from the vertical profile of the atmosphere.",
            alt: "Seven-day forecast for Madrid from several models on snowy.es",
          },
          {
            key: "vortex",
            name: "Polar vortex",
            text: "The strength of the polar vortex against normal and its record, the probability of a sudden warming and what the models expect for the coming weeks.",
            alt: "Polar vortex panel with the wind at 60 degrees north on snowy.es",
          },
          {
            key: "airMasses",
            name: "Air masses",
            text: "Where the air over a place comes from and where it is going, with trajectories at several heights computed with ECMWF.",
            alt: "Air mass trajectories arriving in Logroño on snowy.es",
          },
          {
            key: "teleconnections",
            name: "Teleconnections",
            text: "NAO, AO, PNA, MJO, QBO and ENSO: which phase they are in, what the ensemble expects and what each phase has meant for the Peninsula.",
            alt: "Teleconnections panel with the NAO, AO, PNA, MJO, QBO and ENSO indices on snowy.es",
          },
        ],
      },
      press: {
        eyebrow: "Press",
        title: "Snowy has had public reach too.",
        text: "The project was born out of LaRiojaMeteo and has appeared in press, radio and public portals. That's a signal of a real product, a community and continuity.",
        openDataLabel: "datos.gob.es",
        openDataTag: "Public listing",
        openDataTitle: "Snowy is listed on Spain's national open data portal.",
        proof: [
          {
            source: "RNE",
            title: "A radio interview to explain it",
            text: "Radio appearance explaining Snowy and how the weather project has evolved.",
            image: "/images/snowy-rne.png",
            alt: "Jorge Carrera and Daniel Benito in an RNE interview about Snowy",
          },
          {
            source: "larioja.com",
            title: "Coverage in the regional press",
            text: "Regional press coverage of the Snowy launch out of LaRiojaMeteo.",
            image: "/images/snowy-larioja-foto.webp",
            alt: "larioja.com article about the launch of Snowy",
            url: "https://www.larioja.com/la-rioja/snowy-asistente-rioja-meteo-20260122182611-nt.html",
          },
        ],
      },
      metrics: [
        {
          value: "12",
          label: "models",
          detail: "ECMWF, GFS, ICON, AROME, HARMONIE and more",
        },
        {
          value: "1,800+",
          label: "stations",
          detail: "live, official network and community",
        },
        {
          value: "370+",
          label: "reservoirs",
          detail: "status and evolution across Spain",
        },
        { value: "1,000+", label: "terms", detail: "WikiMeteo in Spanish" },
        {
          value: "20+",
          label: "AI tools",
          detail: "assistant, voice and daily decisions",
        },
        {
          value: "10+",
          label: "map layers",
          detail: "radar, stations, risks and air",
        },
      ],
      tractionMetrics: [
        {
          value: "16.8M",
          label: "impressions",
          detail: "last 3 months in organic search",
        },
        {
          value: "242k",
          label: "clicks",
          detail: "traffic from Google over 3 months",
        },
        {
          value: "1,400+",
          label: "registered users",
          detail: "an owned base for community and new features",
        },
      ],
      mediaMentions: [
        {
          outlet: "El Confidencial",
          cover: "/images/prensa/el-confidencial.webp",
          date: "18 January 2026",
          title:
            "La Rioja Meteo launches Snowy, an AI-powered site for everyday weather decisions.",
          url: "https://www.elconfidencial.com/tecnologia/2026-01-18/web-ia-la-rioja-prevision-tiempo-1tna-1qrt_4282037/",
        },
        {
          outlet: "larioja.com",
          cover: "/images/prensa/larioja-com.webp",
          date: "22 January 2026",
          title:
            "Snowy is born: a La Rioja assistant for umbrellas, laundry and daily recommendations.",
          url: "https://www.larioja.com/la-rioja/snowy-asistente-rioja-meteo-20260122182611-nt.html",
        },
        {
          outlet: "eldiario.es",
          cover: "/images/prensa/eldiario-es.webp",
          date: "12 January 2026",
          title:
            "La Rioja Meteo creates Snowy, a weather platform with practical recommendations.",
          url: "https://www.eldiario.es/la-rioja/rioja-meteo-crea-snowy-nueva-plataforma-meteorologia-dice-poner-lavadora-ropa-ponerte_1_12898410.html",
        },
        {
          outlet: "nuevecuatrouno",
          cover: "/images/prensa/nuevecuatrouno.webp",
          date: "12 January 2026",
          title: "Snowy launches as La Rioja Meteo's new weather platform.",
          url: "https://nuevecuatrouno.com/2026/01/12/nace-snowy-la-plataforma-meteorologica-de-la-rioja-meteo/",
        },
        {
          outlet: "Diario de León",
          cover: "/images/prensa/diario-de-leon.webp",
          date: "14 April 2026",
          title: "Snowy as a tool for planning eclipse viewing in León.",
          url: "https://www.diariodeleon.es/sociedad/260414/2081770/mejor-alia-leon-eclipse.html",
        },
        {
          outlet: "Actualidad Rioja Baja",
          cover: "/images/prensa/actualidad-rioja-baja.webp",
          date: "12 January 2026",
          title:
            "La Rioja Meteo launches Snowy as an advanced, accessible weather platform.",
          url: "https://actualidadriojabaja.com/la-rioja-meteo-lanza-snowy-una-nueva-plataforma-meteorologica-avanzada-y-accesible/",
        },
        {
          outlet: "nuevecuatrouno",
          cover: "/images/prensa/nuevecuatrouno-2.webp",
          date: "11 April 2026",
          title:
            "Snowy and La Rioja Meteo in the planning for August's eclipse.",
          url: "https://nuevecuatrouno.com/2026/04/11/cielo-rioja-apunta-despejado-gran-eclipse-de-agosto/",
        },
      ],
    },
    lariojameteo: {
      title: "LaRiojaMeteo",
      description:
        "LaRiojaMeteo project case: La Rioja's weather site and its app, where Jorge Carrera Diez is partner and technical lead.",
      eyebrow: "Collaboration",
      heading: "LaRiojaMeteo: the weather site for La Rioja and its app.",
      facts: [
        { label: "Role", value: "Partner and technical lead" },
        { label: "Period", value: "Since 2024" },
        { label: "Scope", value: "Site, app, SEO and live data" },
        { label: "Origin", value: "Running since 2012" },
      ],
      lead: "I work as a partner and technical lead at LaRiojaMeteo, the reference weather site for La Rioja and Logroño, and on its app: forecasts, analysis, live data, news, guides and community.",
      cta: "Visit LaRiojaMeteo",
      appCta: "See the app on Google Play",
      imageAlt: "LaRiojaMeteo home with cover, categories and latest article",
      timeline: {
        eyebrow: "Track record",
        title: "From a regional weather blog to an ecosystem with Snowy.",
        text: "LaRiojaMeteo brings history, community, local knowledge and editorial distribution. Snowy brings product, data, AI and infrastructure.",
      },
      app: {
        title: "The weather for every town in La Rioja, on your phone.",
        text: "The LaRiojaMeteo app shares articles with the site and station data with Snowy. It is free, already on Google Play and coming soon to the App Store.",
        items: [
          {
            title: "Forecast for every town",
            text: "Hourly and seven-day forecasts for every town, with how reliable each one is from comparing three models.",
          },
          {
            title: "Warnings and plans",
            text: "AEMET warnings with notifications, and an alert if the weather changes for a planned outing.",
          },
          {
            title: "Live data",
            text: "AEMET stations and the Snowy network, community reports and the Valdezcaray forecast.",
          },
        ],
        shots: [
          {
            image: "/images/lrm/app/tiempo.webp",
            title: "The weather in every town",
            alt: "Logroño forecast in the LaRiojaMeteo app",
          },
          {
            image: "/images/lrm/app/confianza.webp",
            title: "Forecast confidence",
            alt: "Confidence indicator comparing three models in the LaRiojaMeteo app",
          },
          {
            image: "/images/lrm/app/plan.webp",
            title: "Plans with alerts",
            alt: "Form to plan an outing in the LaRiojaMeteo app",
          },
          {
            image: "/images/lrm/app/avisos.webp",
            title: "AEMET warnings",
            alt: "Map of AEMET warnings in La Rioja inside the app",
          },
          {
            image: "/images/lrm/app/estacion.webp",
            title: "Live stations",
            alt: "A Logroño weather station page in the app",
          },
          {
            image: "/images/lrm/app/valdezcaray.webp",
            title: "Valdezcaray",
            alt: "Valdezcaray forecast and slope map in the app",
          },
        ],
        badgeAlt: "Get it on Google Play",
        pageCta: "See the app page",
      },
      product: {
        eyebrow: "The work",
        title: "Modernising without breaking what already worked.",
        text: "The portal had been publishing for twelve years and had an audience, an archive and search rankings. The job was to bring it up to date inside and out, and to wire it to Snowy's data.",
        items: [
          {
            title: "Redesign and modernisation",
            text: "The whole portal brought up to date —look, navigation and structure— without losing the archive or the search positions it already held.",
          },
          {
            title: "A custom plugin",
            text: "A plugin of my own that pulls Snowy's data (stations, reservoirs and webcams) into the portal instead of pasting it by hand into every post.",
          },
          {
            title: "Performance and mobile",
            text: "Core Web Vitals, images, caching and comfortable reading on a phone, which is where almost all the traffic comes from.",
          },
        ],
        shots: [
          {
            image: "/images/lrm/portada.webp",
            title: "Home",
            alt: "LaRiojaMeteo home on a phone, with the active warning and the day's data",
          },
          {
            image: "/images/lrm/predicciones.webp",
            title: "Forecasts",
            alt: "LaRiojaMeteo forecasts section on a phone",
          },
          {
            image: "/images/lrm/embalses.webp",
            title: "Reservoirs, with Snowy data",
            alt: "LaRiojaMeteo reservoirs category on a phone, with data pulled from Snowy",
          },
        ],
      },
      metrics: [
        {
          value: "2012",
          label: "origin",
          detail: "start of the original weather project",
        },
        {
          value: "2020",
          label: "La Rioja Meteo",
          detail: "evolution into the current brand",
        },
        {
          value: "2024",
          label: "I join",
          detail: "technical work and product vision",
        },
        {
          value: "2025",
          label: "Snowy",
          detail: "launch of the advanced weather product",
        },
        {
          value: "2026",
          label: "App",
          detail: "launch of the app",
        },
      ],
    },
    eqx: {
      title: "Elite Quality Index",
      description:
        "Official website of the Elite Quality Index (EQx), the Foundation for Value Creation index that ranks 151 countries by whether their elites' business models create or extract value.",
      eyebrow: "Foundation for Value Creation",
      heading: "Elite Quality Index (EQx)",
      lead: "The Elite Quality Index (EQx) is an internationally comparative political economy index that measures the propensity of each country's elites to create rather than extract value. It does not measure elites directly but their business models, ranking 151 countries on 148 indicators.",
      detail:
        "It is a project of the Switzerland-based Foundation for Value Creation, developed under the academic leadership of three institutes of the University of St. Gallen. It is published every year and the 2026 edition is the seventh. The official website lets readers look up and compare its results.",
      ctaPrimary: "Visit elitequality.org",
      ctaSecondary: "Official reports",
      facts: [],
      imageAlts: {
        home: "elitequality.org home page with the Elite Quality Index world map",
        homeMobile: "elitequality.org home page on a phone",
      },
      tools: {
        title: "From report to website",
        text: "Four tools bring the index's results into an interactive format.",
        items: [
          {
            key: "map",
            name: "Interactive maps",
            text: "They plot on the world map the EQx score and those of its two sub-indexes, power and value.",
            alt: "EQx2026 world map on elitequality.org",
          },
          {
            key: "rankings",
            name: "Country rankings",
            text: "It ranks the 151 countries by their EQx2026 score, with region filters and columns for the power and value sub-indexes.",
            alt: "EQx2026 rankings table with the top ten countries",
          },
          {
            key: "comparison",
            name: "Comparison tool",
            text: "It compares up to five countries on the EQx and its power and value sub-indexes.",
            alt: "EQx country comparison tool with five countries selected",
          },
          {
            key: "pvq",
            name: "Power vs value",
            text: "It places each country by its power and value sub-indexes, and shows where the two disagree.",
            alt: "Scatter plot of countries by their power and value sub-indexes",
          },
        ],
      },
      credits: {
        title: "Credits",
        items: [
          {
            role: "Index direction",
            who: "Tomas Casas i Klett and Guido Cozzi",
            note: "Index Director and Chief Economist",
          },
          {
            role: "Coordination, art direction and visual identity",
            who: "MUTU Design",
            note: "User experience and information design",
            href: site.mutuDesign,
          },
          {
            role: "Engineering and system",
            who: "Jorge Carrera Diez",
            note: "Architecture, data, tools and deployment",
          },
        ],
      },
      sources: {
        title: "Sources",
        items: [
          { label: "elitequality.org, the official website", href: site.eqx },
          { label: "Official EQx reports", href: site.eqxReports },
          {
            label: "The index at the University of St. Gallen",
            href: site.eqxIndex,
          },
          { label: "Value Creation Rating", href: site.vcr },
        ],
      },
    },
    vcr: {
      title: "Value Creation Rating",
      description:
        "Official website of the Value Creation Rating (VCr), the Foundation for Value Creation rating that assesses the world's 1,000 largest listed firms.",
      eyebrow: "Foundation for Value Creation",
      heading: "Value Creation Rating (VCr)",
      lead: "The Value Creation Rating (VCr) measures whether a firm creates more value than it extracts. The 2026 edition assesses the world's 1,000 largest listed firms, weighing their value creation and inclusive transfers to stakeholders against the extractive transfers they take from them.",
      detail:
        "It is a project of the Switzerland-based Foundation for Value Creation, developed under the academic leadership of three institutes of the University of St. Gallen. The report is published every year and the 2026 edition is the third. The official website lets readers look up and compare its results.",
      ctaPrimary: "Visit valuecreation.org",
      ctaSecondary: "Official reports",
      facts: [],
      imageAlts: {
        home: "valuecreation.org home page with the rating's question and its headline figures",
        homeMobile: "valuecreation.org home page on a phone",
      },
      compare: {
        book: "VCr2026 report, page 312",
        bookAlt: "RTX Corporation's scorecard in the printed VCr2026 report",
        web: "valuecreation.org",
        webAlt: "RTX Corporation's scorecard on valuecreation.org",
        handle: "Slide to compare the report's scorecard with the website's",
      },
      tools: {
        title: "From report to website",
        text: "Three tools bring the report's results into an interactive format.",
        items: [
          {
            key: "scorecard",
            name: "Firm scorecards",
            text: "Each firm has its own scorecard. It assigns one of the rating's nine classes, from V1 to Z2, on a scale comparable to credit ratings, and benchmarks the firm's VCr against its sector and country baselines.",
            alt: "RTX Corporation's scorecard on valuecreation.org, class V4 and a VCr of 1.04",
            mobileAlt: "The same scorecard on a phone",
          },
          {
            key: "comparison",
            name: "Comparison tool",
            text: "It compares the VCr and VCp of up to eight firms.",
            alt: "valuecreation.org comparison tool with two firms and their indicators",
          },
          {
            key: "matrix",
            name: "Sustainable Value Matrix",
            text: "It places up to three firms in one of four quadrants, according to how their business model combines value creation and profitability.",
            alt: "Sustainable value matrix with two firms in different quadrants",
            mobileAlt: "The matrix on a phone",
          },
        ],
      },
      credits: {
        title: "Credits",
        items: [
          {
            role: "Methodology",
            who: "Tomas Casas i Klett and Martin Nerlinger",
            note: "Co-directors of the rating",
          },
          {
            role: "Coordination, art direction and visual identity",
            who: "MUTU Design",
            note: "User experience and information design",
            href: site.mutuDesign,
          },
          {
            role: "Engineering and system",
            who: "Jorge Carrera Diez",
            note: "Architecture, data, tools and deployment",
          },
        ],
      },
      sources: {
        title: "Sources",
        items: [
          { label: "valuecreation.org, the official website", href: site.vcr },
          { label: "Official VCr reports", href: site.vcrReports },
          { label: "VCr2026 report on SSRN", href: site.vcr2026Report },
          { label: "University of St. Gallen", href: site.unisg },
          { label: "Elite Quality Index", href: site.eqx },
        ],
      },
    },
  },
  radarScrub: {
    eyebrow: "Live data",
    title: "Precipitation, live.",
    caption:
      "Snowy's precipitation radar, half an hour per step, over the more than 1,800 stations reporting live.",
    imageAlt:
      "Sequence of Snowy's rain radar over Spain, with live weather stations",
  },
  stickyShowcase: {
    eyebrow: "Snowy",
    title: "From scattered data to a useful tool.",
    imageAlt: "Snowy weather models with the ECMWF temperature map over Spain",
    steps: [
      {
        title: "Bringing very different sources together",
        text: "Public data from official agencies, weather stations run by individuals and values Snowy computes from the forecast models. The work is ordering them and presenting them so they help people make everyday decisions.",
        image: "/images/snowy-stations-map.webp",
        imageAlt: "Map of Snowy's live weather stations",
      },
      {
        title: "Snowy Developer, the data through an API",
        text: "Snowy Developer is the portal that offers that data to anyone who wants to build it into their own services, with public documentation and a live demo that needs no sign-up.",
        image: "/images/snowy-developers.webp",
        imageAlt: "Snowy Developer portal: Snowy's weather API",
      },
    ],
  },
  bigStat: {
    value: 16830175,
    label:
      "organic search impressions for Snowy in the last 90 days, with no ad spend.",
    support: [
      { value: "257,000", label: "visits from search" },
      { value: "8.1", label: "average position on Google" },
      { value: "1,400+", label: "registered users" },
    ],
    link: "See the Snowy case",
  },
  situations: {
    title: "How I can help",
    lead: "I work with companies and foundations that have, or want to launch, a digital product and have no technical lead of their own. They usually call me at one of these moments.",
    items: [
      {
        title: "You have an idea and need the first version",
        text: "We decide together what goes into the first version, I build it and launch it with deployment, analytics and SEO in place from day one.",
        example: "That is how Snowy and the La Rioja Meteo app started",
        route: "snowy",
        sky: "growth",
      },
      {
        title: "You have a live product and nobody technical in charge",
        text: "I take over the technical side: I fix what is urgent, sort out what slows the product down and stay in charge every month, with progress you can see.",
        example:
          "That is how I run the digital products of the Elite Quality Index and the Value Creation Rating",
        route: "eqx",
        sky: "trails",
      },
      {
        title: "You want to use AI in your product or your team",
        text: "I bring AI agents into the tasks where they save hours, with review and tests before anything reaches production. Your team keeps the method.",
        example: "It is how I build my own products every day",
        route: "experience",
        hash: "#ia",
        sky: "signals",
      },
      {
        title: "You want to be found on Google and in AI search",
        text: "I review your site's technical SEO and get it ready for Google and for AI search engines. It is included in the other three and I also take it on as a separate job.",
        example: "See the technical SEO service",
        route: "seoService",
        sky: "radar",
      },
    ],
  },
  founder: {
    title: "Who is behind it",
    photoAlt: "Jorge Carrera Diez",
    paragraphs: [
      {
        lead: "I am Jorge Carrera Diez, a chartered computer engineer from the University of La Rioja.",
        text: "I have spent more than five years building software in production, and I have led the technical side of projects for Inditex, Openbank and VidaCaixa.",
      },
      {
        lead: "Today I am the technical lead for the digital products of the Elite Quality Index and the Value Creation Rating.",
        text: "I work directly with each client: the person you talk to is the one who decides and builds.",
      },
    ],
    cv: "See CV",
  },

  enVivo: {
    eyebrow: "Right now",
    reportando: "stations reporting right now, across",
    redesLabel: "different networks",
    minimaLabel: "lowest",
    maximaLabel: "highest",
    leidoLabel: "read at",
    texto:
      "These numbers are not written into the page: the Snowy API just served them, the same one explained below.",
    enlace: "Open the map",
  },
  caseCta: {
    title: "Do you have a product in the works?",
    text: "Tell me what the product is and where it stands. I will tell you whether I can help and how I would start.",
    cta: "Book a call",
    ctaSecondary: "See all projects",
  },
};
