import { site } from "@/content/site";
import type { Copy } from "@/types/content";

export const es: Copy = {
  meta: {
    siteTitle:
      "Jorge Carrera Diez, ingeniero de software: construyo productos tecnológicos y los mantengo en producción",
    description:
      "Me encargo de la parte técnica de productos digitales, de la primera versión al mantenimiento. Llevo Snowy, La Rioja Meteo y los productos digitales del Elite Quality Index y del Value Creation Rating.",
    location: "Logroño, La Rioja, España",
    jobTitle: "Forward Deployed Engineer e ingeniero full stack",
    universityLabel: site.university,
    collegeLabel: site.college,
    ogAlt: `${site.name} - Ingeniero de software`,
    ogEyebrow: "Ingeniero de software",
    ogTagline: "Construyo productos tecnológicos y los mantengo en producción.",
    ogStats: [
      ["en producción", "Snowy, EQx, VCr y La Rioja Meteo"],
      ["cómo", "Un responsable técnico por producto"],
      ["dónde", "Remoto, Europa"],
    ],
  },
  nav: {
    brandRole: "Ingeniero de software",
    contact: "Contacto",
    writeToMe: "Escríbeme",
    homeAriaLabel: "Inicio",
    mainNavLabel: "Navegación principal",
    mobileNavLabel: "Navegación móvil",
    menuButton: "Menú",
    closeButton: "Cerrar",
    openMenu: "Abrir navegación",
    closeMenu: "Cerrar navegación",
    sectionsLabel: "Secciones",
    pagesLabel: "Páginas",
    localeLabel: "Idioma",
    items: [
      { key: "home", label: "Inicio" },
      { key: "services", label: "Servicios" },
      { key: "projects", label: "Proyectos" },
      { key: "cv", label: "CV" },
      { key: "contact", label: "Contacto" },
    ],
    sections: [
      { anchor: "proyectos", label: "Productos" },
      { anchor: "como-trabajo", label: "Cómo trabajo" },
      { anchor: "snowy-showcase", label: "Snowy" },
      { anchor: "experiencia", label: "Trayectoria" },
    ],
  },
  profile: {
    headline:
      "Ingeniero de software. Construyo productos tecnológicos y los mantengo en producción: Snowy, La Rioja Meteo y los productos digitales del Elite Quality Index y del Value Creation Rating.",
    positioning: "Ingeniero de software · Productos en producción",
    positioningLong:
      "Forward Deployed Engineer e ingeniero full stack, de la arquitectura a producción.",

    aboutTitle: "Ingeniero informático colegiado, desde Logroño.",
    aboutStatement: [
      { text: "Ingeniero de software. " },
      { text: "Construyo productos tecnológicos", strong: true },
      { text: " y los mantengo en producción: " },
      { text: "Snowy", strong: true },
      { text: ", " },
      { text: "La Rioja Meteo", strong: true },
      { text: " y los productos digitales del " },
      { text: "Elite Quality Index", strong: true },
      { text: " y del " },
      { text: "Value Creation Rating", strong: true },
      { text: "." },
    ],

    tagline: [
      "Construyo productos tecnológicos",
      "y los mantengo en producción.",
    ],
    taglineSub:
      "Me encargo de la parte técnica de tu producto: decido cómo se construye, lo desarrollo y sigo a cargo cuando ya lo usa gente cada día.",

    clientsLabel: "Dónde he trabajado",
    clientsNow: "ahora",
    clientsOf: "Clientes:",
    clientVia: "a través de",
    capabilities: [
      {
        layer: "Producto",
        title: "Del problema al plan",
        text: "Entiendo cómo funciona tu negocio y qué necesita el producto, y lo convierto en un plan técnico con prioridades claras.",
        stack: ["Requisitos", "Prioridades", "Implantación"],
      },
      {
        layer: "Arquitectura",
        title: "Arquitectura de software",
        text: "Decido cómo se construye para que el producto aguante cuando crece: qué resuelve el frontend, qué el backend, dónde viven los datos y cómo se despliega.",
        stack: ["Frontend", "Backend", "Datos", "Despliegue"],
      },
      {
        layer: "Aplicación",
        title: "Desarrollo web y móvil",
        text: "Uso el stack que pide cada producto. Donde más experiencia tengo es en React, Next.js y TypeScript, en Node y NestJS para el backend y en React Native para las apps móviles.",
        stack: ["React", "Next.js", "TypeScript", "NestJS", "React Native"],
      },
      {
        layer: "IA",
        title: "Agentes de IA",
        text: "Desarrollo con agentes siguiendo un método propio, con procedimientos escritos y comprobaciones en cada entrega. Y los integro en el producto cuando ahorran trabajo a quien lo usa.",
        stack: ["Agentes", "Modelos", "Evaluación"],
      },
      {
        layer: "Infraestructura",
        title: "Datos e infraestructura",
        text: "Bases de datos, caché, despliegues y servidores, vigilados también después de la entrega.",
        stack: ["MySQL", "PostgreSQL", "Redis", "Docker"],
      },
    ],
    focus: [
      "Producto web con React, Next.js, TypeScript y NestJS",
      "Orquestación de agentes e integración de IA generativa",
      "Productos SEO-first con SSR y contenido indexable",
      "Backend desacoplado, Redis, MySQL, Docker y VPS",
      "UX, rendimiento, datos meteorológicos e Inteligencia Artificial",
    ],
    summary: [
      { text: "Ingeniero Informático por la " },
      { text: site.university, href: site.universityUrl, external: true },
      { text: " y colegiado en el " },
      { text: site.college, href: site.collegeUrl, external: true },
      {
        text: ". Más de cinco años en el sector: ahora como Forward Deployed Engineer en ",
      },
      { text: "Lumyna", href: site.lumyna, external: true },
      {
        text: " y como responsable técnico de los productos digitales del ",
      },
      { text: "Elite Quality Index", href: site.eqxIndex, external: true },
      {
        text: " de la Universidad de St. Gallen. En paralelo desarrollo Snowy, una plataforma meteorológica con usuarios reales que uso para trabajar producto, datos e infraestructura de punta a punta.",
      },
    ],
    visualStats: [
      ["Actual", "Forward Deployed Engineer"],
      ["Producto", "Snowy"],
      ["Base", "Logroño"],
      ["Stack", "Full stack"],
    ],
  },
  hero: {
    paths: {
      team: { question: "¿Buscas a alguien para tu equipo?", label: "Ver CV" },
    },
    ctaPrimary: "Reservar una llamada",
    ctaSecondary: "Ver los productos",
    ctaContact: "Hablemos",
    proof:
      "Productos para la Foundation for Value Creation (Universidad de St. Gallen). Antes, liderazgo técnico en proyectos para Inditex, Openbank y VidaCaixa.",

    cycle: {
      label: "Ciclo de entrega",
      state: "en curso",
      steps: [
        {
          title: "Arquitectura",
          caption: "la decisión queda escrita",
          tag: "ADR",
        },
        {
          title: "Implementación",
          caption: "en un espacio aislado",
          tag: "rama",
        },
        {
          title: "Revisión y pruebas",
          caption: "nada entra sin verificar",
          tag: "tests",
        },
        {
          title: "Build y despliegue",
          caption: "contenedor y caché",
          tag: "CI",
        },
        { title: "En producción", caption: "con usuarios reales", tag: "live" },
      ],
      foot: "snowy.es · eqx",
      badge: "3 en producción",
    },
  },
  currentRole: {
    homeTitle: "Actualmente trabajo como Forward Deployed Engineer en Lumyna.",
    homeText:
      "Desde noviembre de 2026 construyo software para los clientes de Lumyna y para sus productos propios. Es el mismo trabajo que hago para mis clientes: empiezo con quien lo va a usar y sigo hasta que funciona en producción.",
    fronts: [
      {
        label: "cliente",
        title: "Con el cliente",
        text: "Me siento con su equipo para entender cómo trabaja y convertir ese proceso en requisitos.",
      },
      {
        label: "entrega",
        title: "Desarrollo y despliegue",
        text: "Construyo la herramienta y la pongo en marcha en su entorno.",
      },
      {
        label: "producción",
        title: "Después de entregar",
        text: "Sigo a cargo cuando ya la usan, y cada cambio queda documentado.",
      },
    ],
    eyebrow: "Rol actual",
    title:
      "Forward Deployed Engineer en Lumyna y responsable técnico del Elite Quality Index.",
    text: "Desarrollo y despliego software para clientes y producto propio en Lumyna, y en paralelo llevo la parte técnica de los productos digitales de la Foundation for Value Creation.",
    paragraphs: [
      [
        {
          text: "En Lumyna trabajo como Forward Deployed Engineer: desarrollo y despliego soluciones de software para clientes y para productos propios, trabajo con los clientes para convertir sus procesos en requisitos técnicos y acompaño la implantación.",
        },
      ],
      [
        {
          text: "En paralelo colaboro como freelance con la Foundation for Value Creation, que publica el ",
        },
        { text: "Elite Quality Index", href: site.eqxIndex, external: true },
        {
          text: ", un índice de economía política dirigido académicamente por la Universidad de St. Gallen. Soy el responsable técnico de sus productos digitales y trabajo directamente con dirección y diseño para decidir qué se entrega y cuándo.",
        },
      ],
    ],
    signals: [
      {
        title: "Con el cliente",
        text: "Procesos convertidos en requisitos técnicos e implantación acompañada.",
      },
      {
        title: "Desarrollo y despliegue",
        text: "Soluciones para clientes y para producto propio, de principio a fin.",
      },
      {
        title: "Producción",
        text: "Mantenimiento y mejora de lo que ya está en producción.",
      },
    ],
  },
  ai: {
    titleAccent: "agentes de IA",
    title: "Crux, mi herramienta para trabajar con agentes de IA",
    lead: "La diseñé para trabajar con agentes en varios ordenadores sin perder nunca el contexto. Lo que se sabe de cada proyecto vive en git, no en la memoria de una sesión ni en un solo ordenador.",
    detailTitle: "Código y documentación, cada uno en su repositorio",
    detail:
      "Cada proyecto separa su código de su documentación, donde quedan las decisiones tomadas y las convenciones. Los agentes la leen antes de empezar y la actualizan al terminar.",
    trees: {
      columns: ["Ruta", "Qué guarda", "Repositorio"],
      kinds: ["código", "documentación"],
      code: "jorge-carrera-diez/",
      docs: "personal-brand-docs/",
      codeItems: [
        ["src/", "la web"],
        ["public/", "imágenes y PDF del CV"],
        ["AGENTS.md", "apunta a la documentación"],
      ],
      docsItems: [
        ["decisions/", "las decisiones tomadas y por qué"],
        ["conventions/", "diseño, redacción"],
        ["repos/jorge-carrera-diez/", "notas propias de esta web"],
        ["operations/", "procedimientos y runbooks"],
        ["crux.json", "qué repositorios forman el proyecto"],
      ],
    },

    rows: [
      [
        "En cada proyecto",
        "Un repositorio de documentación, aparte del código, con las decisiones tomadas y las convenciones. Se actualiza con cada cambio.",
      ],
      [
        "En todos los proyectos",
        "Procedimientos comunes que el agente sigue en lugar de improvisar: cómo se aísla una tarea, qué se comprueba antes de subirla.",
      ],
      [
        "En cada ordenador",
        "Al cambiar de máquina, una orden trae los proyectos, las tareas abiertas y los procedimientos.",
      ],
    ],
    journey: {
      label: "Una tarea, de principio a fin",
      commandsLabel: "Ver los comandos (para desarrolladores)",
      steps: [
        {
          kicker: "Espacios aislados",
          title: "Cada tarea, en su propio espacio",
          text: "Varias tareas avanzan a la vez sin pisarse entre ellas.",
          command: "crux workspace new mapa-3d",
          output: "espacio 'mapa-3d' listo · rama, copia y puertos propios",
        },
        {
          kicker: "Procedimientos",
          title: "El agente sigue un procedimiento escrito",
          text: "Los pasos están documentados. Nada se improvisa.",
          command: "/ship",
          output: "el agente abre el procedimiento escrito antes de commitear",
        },
        {
          kicker: "Puerta de calidad",
          title: "Nada avanza sin pasar las pruebas",
          text: "Si algo falla, se para antes de llegar a producción.",
          command: "crux ship run -- npm test",
          output: "tests en verde, resultado anotado en el recibo",
        },
        {
          kicker: "Recibo",
          title: "Cada entrega llega con su prueba",
          text: "Queda escrito qué se comprobó y sobre qué versión.",
          command: "crux workspace finish mapa-3d",
          output: "propuesta abierta, con el recibo como prueba",
        },
        {
          kicker: "Medición",
          title: "Lo que no se usa, se retira",
          text: "Se mide qué procedimientos sirven y cuáles sobran.",
          command: "crux usage",
          output: "qué procedimientos se usan y cuáles sobran",
        },
      ],
    },
    diagram: {
      eyebrow: "Cada tarea, en cualquier proyecto",
      inLabel: "Entra",
      systemLabel: "El sistema aporta",
      outLabel: "Queda en git",
      inTitle: "Una tarea",
      inCaption: "de cualquier proyecto",
      projects: [
        "una funcionalidad nueva",
        "un fallo en producción",
        "un cambio de infraestructura",
      ],
      system: [
        "El procedimiento a seguir",
        "Un espacio de trabajo aislado",
        "Las puertas que hay que pasar",
        "El contexto del proyecto",
      ],
      output: [
        "El código",
        "La decisión y su porqué",
        "El procedimiento aprendido",
        "Lo medido",
      ],
      note: "Sin un sistema detrás, de una sesión de trabajo solo sobrevive el código.",
    },
    principlesTitle: "Los principios que lo sostienen",
    principles: [
      {
        title: "El razonamiento pesa tanto como el código",
        text: "El conocimiento de un proyecto no está solo en lo que se programa: está en las decisiones que se tomaron, en el razonamiento que llevó a ellas y en lo que se habló con quien define el producto. Eso condiciona todo el desarrollo posterior y es lo primero que se pierde, así que construí la arquitectura para conservarlo.",
      },
      {
        title: "El estándar se verifica",
        text: "Las reglas que sostienen el trabajo tienen comprobaciones automáticas enganchadas al ciclo. Una norma que hay que recordar se cumple a veces.",
      },
      {
        title: "Lo que no se usa, se retira",
        text: "Se mide qué procedimientos se invocan de verdad. Un catálogo que crece sin podarse deja de servir para encontrar nada.",
      },
    ],
  },
  process: {
    title: "Cómo trabajo",
    text: "Un mismo responsable técnico desde la primera conversación hasta el mantenimiento.",
    steps: [
      {
        title: "Una llamada de media hora",
        text: "Me cuentas qué producto es, en qué punto está y qué necesita.",
      },
      {
        title: "Una propuesta por escrito",
        text: "Qué haría primero, en qué plazo y la cuota mensual, antes de empezar.",
      },
      {
        title: "Avances cada semana",
        text: "Ves los cambios en un entorno de pruebas antes de que lleguen a tus usuarios.",
      },
      {
        title: "Producción y mantenimiento",
        text: "Vigilo que funcione, actualizo lo que caduca y lo mejoro con los datos de uso.",
      },
    ],
  },
  snowyShowcase: {
    title: "Una plataforma meteorológica en producción.",
    closing: "¿Tu producto tiene un reto parecido?",
    lead: "Snowy es un producto complejo que abarca previsión con varios modelos, radar, estaciones, avisos, clima histórico y un asistente con IA. En los últimos tres meses ha tenido 16,8 millones de impresiones en Google y 257.000 clics, y tiene más de 1.400 usuarios registrados.",
    ctaPrimary: "Ver caso técnico",
    ctaSecondary: "Abrir Snowy",
    gallery: [
      {
        image: "/images/snowy-clima-crestas.webp",
        imageMobile: "/images/snowy-clima-crestas-movil.webp",
        title: "El clima desde 1950",
        caption:
          "Cada cresta es un año: cómo se repartieron sus días entre más fríos y más cálidos de lo normal.",
        alt: "Gráfico de crestas de Snowy con los días cálidos de cada año en España desde 1950, que pasan del azul al rojo",
      },
      {
        image: "/images/snowy-red-estaciones-movil.webp",
        imageMobile: "/images/snowy-red-estaciones-movil.webp",
        title: "Red de estaciones",
        caption:
          "1.863 estaciones de AEMET, redes regionales y aficionados, con las que reportan ahora mismo.",
        alt: "Listado de la red de estaciones meteorológicas de Snowy en el móvil",
      },
      {
        image: "/images/snowy-estacion-ficha-movil.webp",
        imageMobile: "/images/snowy-estacion-ficha-movil.webp",
        title: "Tu estación, con dueño",
        caption:
          "Cada estación tiene su propietario: conecta la tuya a la red, síguelas y guárdalas en favoritos.",
        alt: "Ficha de una estación en Snowy con su propietario y los botones de seguir y favorito",
      },
      {
        image: "/images/snowy-reportes-movil.webp",
        imageMobile: "/images/snowy-reportes-movil.webp",
        title: "Reportes en vivo",
        caption:
          "Lluvia, granizo, nieve o niebla, reportados por la comunidad y al instante sobre el mapa.",
        alt: "Pantalla de reportes en vivo de Snowy con el botón para reportar el tiempo",
      },
      {
        image: "/images/snowy-nieve-3d.webp",
        imageMobile: "/images/snowy-nieve-3d-movil.webp",
        title: "Pistas de esquí en 3D",
        caption:
          "Relieve y pistas de cada estación, en 3D sobre el terreno real.",
        alt: "Mapa 3D de Snowy con las pistas de Formigal sobre el relieve del Pirineo",
      },
      {
        image: "/images/snowy-home.webp",
        imageMobile: "/images/snowy-tiempo-movil.webp",
        title: "El tiempo, con confianza",
        caption:
          "Tres modelos cruzados, indicador de confianza y más de 1.800 estaciones en directo.",
        alt: "Portada de El Tiempo en Snowy, con los modelos cruzados y el indicador de confianza",
      },
      {
        image: "/images/snowy-stations-map.webp",
        imageMobile: "/images/snowy-perfil-movil.webp",
        title: "Perfil de usuario",
        caption:
          "Estaciones, reportes, racha y consultas: la parte de comunidad del producto.",
        alt: "Perfil de un usuario de Snowy con sus estadísticas de actividad y su estación destacada",
      },
    ],
    imageAlt:
      "Home de Snowy con buscador meteorológico, asistente IA y planificador",
  },
  experiencePreview: {
    eyebrow: "Experiencia",
    title: "Liderazgo técnico en Inditex, Openbank y VidaCaixa.",
    text: "Cinco años decidiendo cómo se construye, revisando el código de otros y respondiendo cuando algo falla en producción.",
    cta: "Ver trayectoria completa",
  },
  projectsPreview: {
    eyebrow: "Productos",
    title: "Productos que llevo en producción.",
    text: "Cuatro productos que la gente usa cada día. En todos decido la parte técnica, los desarrollo y los mantengo.",
  },
  sectionLabels: {
    work: "Qué hago por tu producto",
    role: "Ahora",
    method: "Método",
    projects: "Proyectos",
    snowy: "Snowy",
    experience: "Experiencia",
    about: "Sobre mí",
    contact: "Contacto",
  },
  testimonial: {
    quote:
      "«Algo que valoro especialmente es que no se limita a ejecutar. Siempre busca cómo mejorar, propone soluciones técnicas y nuevas ideas que contribuyen a optimizar los procesos, con una gran capacidad de trabajo y una ejecución impecable.»",
    name: "Gina Rodriguez",
    role: "Diseñadora gráfica y directora de arte en Mutu Design. Trabajamos juntos en el EQx y el VCr.",
    source: "Leer la recomendación en Malt",
  },
  booking: {
    newTab: "se abre en otra pestaña",
    pickTime: "Elegir día y hora",
    facts: [
      {
        title: "Duración",
        text: "30 minutos por videollamada de Google Meet. El enlace te llega al reservar.",
      },
      {
        title: "Horario",
        text: "De lunes a viernes por la tarde, hora de Madrid. El calendario muestra los huecos libres.",
      },
      {
        title: "Después",
        text: "Te mando por escrito qué haría primero, en qué plazo y la cuota mensual.",
      },
    ],
  },
  contactCta: {
    terminalCommand: "contactar --con jorge",
    terminalHint: "Pulsa para abrir tu correo",
    title: "¿Tienes un producto entre manos?",
    text: "Cuéntame qué producto es y en qué punto está. Te digo si puedo ayudarte y cómo empezaría.",
    cta: "Reservar una llamada",
  },
  footer: {
    casesLabel: "Casos",
    pagesLabel: "Páginas",
    profilesLabel: "Perfiles",
    rights: "Todos los derechos reservados.",
    tagline: "Productos tecnológicos, de la primera versión a producción.",
    contact: "Contacto",
  },
  cvTimeline: {
    label: "Trayectoria",
    note: "Del liderazgo técnico en grandes empresas a llevar en producción productos propios y de clientes internacionales.",
  },
  experience: [
    {
      company: "Lumyna",
      role: "Forward Deployed Engineer",
      context: "Lumyna",
      headline: "Forward Deployed Engineer - Lumyna",
      url: site.lumyna,
      period: "Noviembre 2026 - Actualidad",
      start: "2026-11",
      end: null,
      summary:
        "Desarrollo y despliegue de soluciones de software para clientes y para los productos propios de Lumyna, trabajando con cada cliente desde el primer requisito hasta la implantación.",
      highlights: [
        "Desarrollo y despliegue de soluciones para clientes y para producto propio.",
        "Trabajo con los clientes para entender sus procesos y convertirlos en requisitos técnicos.",
        "Acompañamiento de la implantación hasta que el equipo del cliente usa la solución.",
        "Mantenimiento, mejora y documentación de las soluciones en producción.",
      ],
      logo: {
        src: "/images/logos/lumyna.png",
        alt: "Lumyna",
        fallback: "Lumyna",
      },
    },
    {
      company: "EQx",
      role: "Ingeniero de software freelance",
      context: "Universidad de St. Gallen, Suiza",
      headline:
        "Ingeniero de software - Elite Quality Index y Value Creation Rating",
      client: "Foundation for Value Creation",
      image: "/images/eqx26/eqx-home.webp",
      imageAlt: "Portada de elitequality.org, la web del Elite Quality Index",
      imageLabel: "elitequality.org",
      image2: "/images/vcr/vcr-scorecard.webp",
      image2Alt:
        "Ficha de empresa en valuecreation.org, la web del Value Creation Rating",
      image2Label: "www.valuecreation.org",
      period: "Julio 2026 - Actualidad",
      start: "2026-07",
      end: null,
      summary:
        "Responsable técnico de los productos digitales de la Foundation for Value Creation: las plataformas oficiales del Elite Quality Index y del Value Creation Rating. El Elite Quality Index mide en 151 países si los modelos de negocio de las élites crean valor o lo extraen, bajo la dirección académica de la Universidad de St. Gallen.",
      highlights: [
        "Traspaso del desarrollador anterior y continuidad del producto sin parar la operativa.",
        "Responsabilidad de punta a punta sobre la experiencia de usuario de ambos productos.",
        "Interlocución directa con dirección del índice, diseño y responsables del modelo de valoración.",
        "Priorización con criterio de producto: qué entra en cada entrega según los hitos del cliente.",
        "Trabajo en remoto con un equipo internacional sobre un proyecto de investigación aplicada.",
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
      period: "Octubre 2025 - Noviembre 2026",
      start: "2025-10",
      end: "2026-11",
      summary:
        "Liderazgo técnico frontend en un proyecto estratégico del sector asegurador, definiendo arquitectura, estándares de desarrollo, buenas prácticas e integración de Inteligencia Artificial generativa en flujos enterprise.",
      highlights: [
        "Definición de arquitectura frontend y decisiones técnicas clave.",
        "Liderazgo de la integración de IA generativa en proyectos de Caixa.",
        "Orquestación de agentes, evaluación de casos de uso y aterrizaje técnico de flujos con IA.",
        "Code reviews, estándares de calidad y mentoring.",
        "Coordinación con backend, QA y negocio.",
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
      client: "Openbank, Grupo Santander",
      period: "Marzo 2025 - Octubre 2025",
      start: "2025-03",
      end: "2025-10",
      summary:
        "Desarrollo de la UI de un sistema de operativa bancaria para sucursales, con foco en React, escalabilidad, mantenibilidad y patrones de arquitectura hexagonal.",
      highlights: [
        "Construcción de interfaces bancarias escalables.",
        "Mentorización de perfiles junior en React y arquitectura.",
        "Aplicación de buenas prácticas en un proyecto financiero de alto alcance.",
      ],
      logo: {
        src: "/images/logos/openbank.png",
        alt: "Openbank Grupo Santander",
        fallback: "Openbank",
      },
    },
    {
      company: "Minsait (Indra)",
      role: "Full Stack Developer y Front-end",
      context: "Inditex",
      client: "Inditex",
      period: "Junio 2023 - Marzo 2025",
      start: "2023-06",
      end: "2025-03",
      summary:
        "Desarrollo y mantenimiento del terminal de gestión de tiendas de Inditex, desplegado en miles de puntos de venta a nivel global.",
      highlights: [
        "Frontend con React y TypeScript; backend con Java y Spring Boot.",
        "CI/CD con GitHub Actions y tests automatizados.",
        "Trabajo en equipos Scrum y despliegues sobre entornos cloud.",
      ],
      logo: {
        src: "/images/logos/minsait.png",
        alt: "Minsait",
        fallback: "Minsait",
      },
    },
    {
      company: "Hiberus Digital",
      role: "Full Stack Developer y Front-end Developer React",
      context: "React, Next.js, Node.js",
      period: "Febrero 2022 - Junio 2023",
      start: "2022-02",
      end: "2023-06",
      summary:
        "Desarrollo de aplicaciones web en producción, componentes reutilizables y proyectos como la web corporativa de Hiberus y SivasDescalzo.",
      highlights: [
        "React, Next.js, Node.js, Jest y React Testing Library.",
        "Componentes para librería interna OnlyUI.",
        "Sistema de gestión de estaciones meteorológicas como TFG.",
      ],
      logo: {
        src: "/images/logos/hiberus.png",
        alt: "Hiberus",
        fallback: "Hiberus",
      },
    },
    {
      company: "JIG",
      role: "Intern Front-end Developer Vue",
      context: "Wolfsburg mobility",
      period: "Septiembre 2021 - Diciembre 2021",
      start: "2021-09",
      end: "2021-12",
      summary:
        "Prácticas frontend con Vue, CSS, HTML, Docker y Git, desarrollando una web para usuarios de transporte y un panel de administración.",
      highlights: [
        "Interfaz para usuarios de líneas de autobús.",
        "Panel de control para monitorización de componentes de flota.",
        "Primer contacto profesional con producto web y operativa real.",
      ],
      logo: {
        src: "/images/logos/jig.png",
        alt: "JIG",
        fallback: "JIG",
      },
    },
  ],
  aboutFacts: {
    location: "Base",
    languages: "Idiomas",
    education: "Formación",
  },
  education: [
    {
      title: "Ingeniería Informática",
      org: site.university,
      url: site.universityUrl,
      note: "Colegiado en el " + site.college,
    },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Competencia profesional" },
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
      title: "Datos e infraestructura",
      items: ["MySQL", "Redis", "Prisma", "Docker", "Coolify", "AWS"],
    },
    {
      title: "IA y agentes",
      items: ["Vercel AI SDK", "RAG", "LLMs", "MCP", "Tools", "Evals"],
    },
    {
      title: "Producto",
      items: ["UX", "Roadmap", "Automatizaciones", "Analítica", "CI/CD"],
    },
  ],
  projects: [
    {
      slug: "snowy",
      imageMobile: "/images/cards/snowy-modelos.webp",
      pitch: "Pronóstico multi-modelo, radar y asistente para toda España.",
      name: "Snowy",
      url: site.snowy,
      label: "Plataforma meteorológica",
      logo: "/images/snowy-logo.webp",
      image: "/images/snowy-home.webp",
      description:
        "Plataforma meteorológica con datos en tiempo real, mapas, radar, estaciones y un asistente con IA.",
      impact:
        "Mi parte: lo he construido entero, del radar a los despliegues, y lo mantengo desde que salió a producción.",
      metrics: [
        { value: "12", label: "modelos meteorológicos" },
        { value: "1.800+", label: "estaciones en vivo" },
        { value: "374", label: "embalses monitorizados" },
        { value: "1.400+", label: "usuarios registrados" },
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
        "Índice anual que mide si las élites de 151 países crean valor o lo extraen.",
      name: "EQx",
      url: "https://elitequality.org/",
      label: "Foundation for Value Creation",
      image: "/images/eqx26/eqx-home.webp",
      description:
        "Elite Quality Index: el índice de la Foundation for Value Creation que clasifica 151 países según si los modelos de negocio de sus élites crean o extraen valor.",
      impact:
        "Mi parte: la arquitectura, los datos, las cuatro herramientas y el despliegue, sobre el diseño de MUTU Design.",
      metrics: [
        { value: "151", label: "países en el ranking" },
        { value: "148", label: "indicadores" },
        { value: "12", label: "pilares en 4 áreas" },
        { value: "7ª", label: "edición anual" },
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
      pitch: "Rating anual de las 1.000 mayores empresas cotizadas del mundo.",
      name: "VCr",
      url: "https://www.valuecreation.org",
      label: "Foundation for Value Creation",
      image: "/images/vcr/vcr-home.webp",
      description:
        "Value Creation Rating: el rating de la Foundation for Value Creation que mide si las 1.000 mayores empresas cotizadas crean más valor del que extraen.",
      impact:
        "Mi parte: construí la web oficial del rating sobre el diseño de MUTU Design, con las fichas de empresa, el comparador y la matriz de valor.",
      metrics: [
        { value: "1.000", label: "empresas cotizadas" },
        { value: "10", label: "sectores" },
        { value: "123", label: "métricas" },
        { value: "9", label: "clases de rating" },
      ],
      stack: ["Astro", "React", "TypeScript", "SVG", "Azure"],
    },
    {
      slug: "lariojameteo",
      imageMobile: "/images/cards/lrm-lluvia.webp",
      imageApp: {
        src: "/images/lrm/app/tiempo.webp",
        alt: "La app de LaRiojaMeteo con la previsión de Logroño",
      },
      pitch:
        "La web y la app del tiempo en La Rioja, con previsión por municipio.",
      name: "LaRiojaMeteo",
      url: site.lariojameteo,
      label: "Web y app regional",
      logo: "/images/lariojameteo-logo-white.png",
      image: "/images/lariojameteo-home.webp",
      description:
        "La web meteorológica de La Rioja y su app: audiencia, contenido, SEO, comunidad y distribución editorial para La Rioja y Logroño.",
      impact:
        "Mi parte: desde 2024 llevo la parte técnica de la web, el plugin que trae los datos de Snowy y la app de Google Play.",
      metrics: [
        { value: "2012", label: "origen del proyecto" },
        { value: "2024", label: "me incorporo" },
        { value: "130+", label: "páginas de archivo" },
        { value: "2026", label: "app en Google Play" },
      ],
      stack: ["SEO", "WordPress", "React Native", "Rendimiento", "UX"],
    },
  ],
  sideProjects: [],
  featuredProjects: {
    leadCta: "Ver el caso",
    secondaryCta: "Ver el caso",
    leadImageAlt: "Interfaz del proyecto principal",
    secondaryImageAlt: "Portada del proyecto",
  },
  pages: {
    projects: {
      title: "Proyectos",
      description:
        "Proyectos de Jorge Carrera Diez: Snowy, el Elite Quality Index de EQx, la web del Value Creation Rating y LaRiojaMeteo. Producto, arquitectura, datos, SEO e infraestructura.",
      eyebrow: "Proyectos",
      heading: "Productos que llevo en producción.",
      text: "Snowy es una plataforma meteorológica propia para toda España. El Elite Quality Index y el Value Creation Rating son los productos digitales de una fundación con dirección académica de la Universidad de St. Gallen. La Rioja Meteo es la web y la app del tiempo de La Rioja.",
      sideTitle: "Proyectos personales",
      sideText:
        "Herramientas que construyo por mi cuenta, para resolver un problema propio o probar una idea.",
    },
    experience: {
      title: "Experiencia",
      description:
        "Experiencia profesional de Jorge Carrera Diez como ingeniero de software, Forward Deployed Engineer, Tech Lead, Lead Software Engineer y Full Stack Developer, y cómo aplica IA generativa y agentes dentro de flujos enterprise.",
      eyebrow: "Experiencia",
      heading:
        "Ingeniero de software, de la consultoría enterprise al despliegue junto al cliente.",
      text: "El recorrido completo, por orden. Dónde he liderado las decisiones técnicas, qué he construido en cada sitio y cómo he ido metiendo agentes de IA en flujos que ya estaban en producción.",
      spanLegend: "En marcha ahora mismo",
    },
    cv: {
      title: "CV",
      description:
        "CV de Jorge Carrera Diez, ingeniero de software e Ingeniero Informático especializado en producto digital, arquitectura, frontend, backend y SEO.",
      eyebrow: "CV",
      experienceEyebrow: "Experiencia",
      experienceTitle: "Trayectoria profesional",
      stackEyebrow: "Stack",
      stackTitle: "Competencias técnicas",
      stackText:
        "Elijo herramientas por rendimiento, mantenibilidad, SEO, costes y experiencia de usuario.",
      educationTitle: "Formación",
      languagesTitle: "Idiomas",
      downloadCta: "Descargar en PDF",
      printHint: "Dos páginas, actualizado a noviembre de 2026.",
    },
    contact: {
      title: "Hablemos de tu producto",
      description:
        "Contacto con Jorge Carrera Diez, ingeniero de software: construyo productos tecnológicos y los mantengo en producción.",
      lead: "Construyo productos tecnológicos y los mantengo en producción, tanto si ya existen como si empiezan de cero.",
      detail:
        "Escríbeme con lo que tienes y en qué punto está. Te contesto personalmente.",
      availabilityLabel: "cómo empezamos",
      availabilityText:
        "Hablamos media hora y después te mando por escrito qué haría primero, cada cuánto verás avances y la cuota mensual.",
      stepsTitle: "Cómo empezamos",
      stepsText:
        "Una conversación y una propuesta por escrito, antes de empezar.",
      steps: [
        {
          title: "Una llamada de media hora",
          text: "Me cuentas qué producto es, en qué punto está y qué necesita.",
        },
        {
          title: "Acotamos el encargo",
          text: "Qué entra primero y qué puede esperar. Si no encaja, te lo digo en esa llamada.",
        },
        {
          title: "Propuesta por escrito",
          text: "Lo que haría, cada cuánto verás avances y la cuota mensual, antes de empezar.",
        },
      ],
      review: {
        title: "Empezar por una revisión técnica",
        text: "Si el producto ya existe, puedo empezar por una revisión cerrada: miro el código, la infraestructura y el SEO, y te entrego por escrito qué está bien, qué es urgente y qué haría primero. Después decides si seguimos con la cuota mensual.",
        cta: "Pedir la revisión",
      },
      clientsTitle: "Dónde he trabajado",
      clientsText:
        "Software en producción, donde un fallo lo nota quien lo usa.",
      clients: [
        {
          title: "Foundation for Value Creation",
          text: "Productos digitales del Elite Quality Index y del Value Creation Rating, con dirección académica de la Universidad de St. Gallen.",
        },
        {
          title: "Inditex",
          text: "Terminal de gestión de tiendas, desplegado en miles de puntos de venta.",
        },
        {
          title: "Openbank, Grupo Santander",
          text: "Interfaz de un sistema de operativa bancaria para sucursales.",
        },
        {
          title: "VidaCaixa",
          text: "Liderazgo técnico frontend: arquitectura, estándares y revisión de código.",
        },
      ],
      emailLabel: "escríbeme",
      emailHint:
        "Cuéntame en cuatro líneas qué producto es, en qué punto está y qué necesita. Te respondo tanto si encaja como si no.",
      ctaPrimary: "Enviar correo",
      ctaSecondary: "Ver CV",
      servicesCtaTitle: "Qué puedes encargarme",
      servicesCtaText:
        "Qué incluye el servicio y cómo se presupuesta está en la página de servicios.",
      servicesCtaButton: "Ver servicios",
      linksTitle: "Antes de escribir",
      linksText:
        "Si prefieres tener más contexto, aquí está lo relevante de mi perfil y dónde ver mi trabajo.",
      links: [
        { key: "malt", label: "Malt" },
        { key: "linkedin", label: "LinkedIn" },
        { key: "github", label: "GitHub" },
        { key: "cv", label: "CV web" },
        { key: "snowy", label: "Snowy" },
      ],
    },
    services: {
      title: "Me encargo de la parte técnica de tu producto",
      description:
        "Jorge Carrera Diez, ingeniero de software: me encargo de la parte técnica de tu producto, desde la primera versión hasta producción.",
      eyebrow: "Servicios",
      heading: "Me encargo de la parte técnica de tu producto",
      lead: "Decido cómo se construye, lo desarrollo y respondo cuando algo falla, desde la primera versión hasta que lo usa gente cada día.",
      detail:
        "Cinco años en sistemas en producción para Inditex, Openbank y VidaCaixa. Hoy llevo Snowy, que sumó 16,8 millones de impresiones y 257.000 clics desde Google en tres meses, La Rioja Meteo y los productos digitales del Elite Quality Index y del Value Creation Rating.",
      ctaCall: "Reservar una llamada",
      ctaCase: "Ver el caso SEO de Snowy",
      chart: {
        title: "Clics diarios desde Google en Snowy",
        ariaLabel:
          "Clics diarios desde Google en Snowy entre el 26 de junio y el 24 de septiembre de 2026, con un máximo de 27.351 el 12 de agosto, día del eclipse.",
        peakLabel: "27.351 clics el día del eclipse",
        startLabel: "26 jun",
        endLabel: "24 sep",
        caption: "Fuente: Google Search Console, 91 días.",
      },
      productionTitle: "En producción",
      productionText: "Productos que llevo hoy en producción.",
      productionLink: "Ver el caso",
      production: [
        {
          name: "Snowy",
          text: "Plataforma de inteligencia meteorológica: pronóstico multimodelo, radar y asistente con IA.",
          domain: "snowy.es",
          image: "/images/snowy-home.webp",
          alt: "Modelos meteorológicos de Snowy con el mapa de temperatura del ECMWF sobre España",
          route: "snowy",
        },
        {
          name: "EQx",
          text: "Índice anual de la Foundation for Value Creation que mide si las élites de 151 países crean valor o lo extraen.",
          domain: "elitequality.org",
          image: "/images/eqx26/eqx-home.webp",
          alt: "Portada del Elite Quality Index con el mapa mundial",
          route: "eqx",
        },
        {
          name: "La Rioja Meteo",
          text: "La web y la app del tiempo en La Rioja, con previsión por municipio.",
          domain: "lariojameteo.es",
          image: "/images/lariojameteo-home.webp",
          alt: "Portada de La Rioja Meteo",
          route: "lariojameteo",
        },
      ],
      metrics: [
        {
          value: 16830175,
          label: "impresiones orgánicas",
          detail: "en Snowy, los últimos 90 días",
        },
        {
          value: 257346,
          label: "clics desde búsqueda",
          detail: "en ese mismo periodo",
        },
        {
          value: 1400,
          suffix: "+",
          label: "usuarios registrados",
          detail: "en Snowy",
        },
      ],
      formTitle: "Primero, una llamada de media hora",
      formText:
        "Me cuentas qué producto es y qué necesita. Después te mando una propuesta por escrito con lo que haría primero y la cuota mensual.",
    },
    seoService: {
      title: "Consultor SEO técnico: auditoría e implementación",
      description:
        "Consultor SEO técnico freelance: auditoría SEO técnica de tu web e implementación de los cambios. Indexación, Core Web Vitals, renderizado de JavaScript y búsqueda con IA, con especialidad en React y Next.js.",
      eyebrow: "Servicios · SEO técnico",
      heading: "Consultor SEO técnico",
      lead: "Reviso el SEO técnico de tu web y la dejo lista para Google y para los buscadores con IA. Como además soy desarrollador, los cambios los puedo implementar yo en tu repositorio.",
      detail:
        "Es el trabajo que hay detrás de Snowy, una plataforma de inteligencia meteorológica que sumó 16,8 millones de impresiones y 257.000 clics orgánicos en 90 días. Sirve para cualquier web, y donde más aporto es en productos hechos con React o Next.js.",
      facts: [
        { label: "Impresiones en Snowy", value: "16,8 M" },
        { label: "Clics en 90 días", value: "257.346" },
        { label: "Posición media", value: "8,1" },
        { label: "Especialidad", value: "React y Next.js" },
      ],
      ctaPrimary: "Reservar una llamada",
      ctaSecondary: "Ver el caso de Snowy",
      forWhomTitle: "Cuándo tiene sentido",
      forWhomText: "Situaciones en las que el problema suele ser técnico.",
      forWhom: [
        {
          title: "Google no enseña tu web",
          text: "El producto es bueno, pero las páginas no se indexan o salen por debajo de la competencia.",
        },
        {
          title: "Vas a migrar",
          text: "Cambio de dominio, de CMS o de framework. Un mapa de redirecciones bien hecho evita perder el tráfico que ya tienes.",
        },
        {
          title: "Tu web está hecha en React o Next.js",
          text: "Si el contenido depende de JavaScript, Google y los bots de IA pueden no ver lo mismo que tus usuarios.",
        },
        {
          title: "Quieres salir en las respuestas de la IA",
          text: "ChatGPT, Perplexity y los resúmenes de Google citan páginas que pueden leer y que aportan datos propios.",
        },
      ],
      auditTitle: "Qué incluye la auditoría SEO técnica",
      auditText:
        "Las áreas que reviso, con los términos que vas a encontrar en el informe.",
      audit: [
        {
          title: "Rastreo e indexación",
          text: "robots.txt, meta robots, estado de indexación en Search Console, páginas descubiertas sin indexar, soft 404 y códigos de estado.",
        },
        {
          title: "Arquitectura y enlazado interno",
          text: "Profundidad de clics, páginas huérfanas, parámetros de URL y paginación.",
        },
        {
          title: "Renderizado de JavaScript",
          text: "Qué ve Googlebot en el HTML inicial y qué ve después de renderizar, y si el canonical y el noindex llegan desde el servidor.",
        },
        {
          title: "Core Web Vitals",
          text: "LCP, INP y CLS con datos de campo de usuarios reales, además de las pruebas de laboratorio.",
        },
        {
          title: "Duplicados, canonicals y hreflang",
          text: "Qué versión de cada página cuenta para Google y si las versiones por idioma o país están bien enlazadas.",
        },
        {
          title: "Redirecciones y sitemaps",
          text: "Cadenas, bucles y 302 que deberían ser 301. Sitemaps XML que solo incluyan URLs indexables y canónicas.",
        },
        {
          title: "Datos estructurados",
          text: "Que el marcado sea válido y diga lo mismo que la página.",
        },
        {
          title: "Análisis de logs",
          text: "Qué rastrean de verdad Googlebot, Bingbot y los bots de IA, y con qué frecuencia.",
        },
        {
          title: "Búsqueda con IA",
          text: "Acceso de los bots de ChatGPT y Perplexity en el robots.txt y en el CDN, contenido disponible sin JavaScript y datos propios que se puedan citar.",
        },
        {
          title: "Migraciones",
          text: "Mapa de redirecciones URL a URL antes del cambio y seguimiento en Search Console después.",
        },
      ],
      deliverablesTitle: "Qué recibes",
      deliverablesText:
        "Un diagnóstico con la causa de cada problema y el orden en que conviene arreglarlo.",
      deliverables: [
        {
          title: "Informe",
          text: "Cada problema con su causa, dónde aparece y cómo se arregla.",
        },
        {
          title: "Backlog priorizado",
          text: "Las tareas ordenadas por impacto y esfuerzo, listas para meterlas en el sprint.",
        },
        {
          title: "Sesión de presentación",
          text: "Repasamos el informe juntos, con tu equipo si lo tienes.",
        },
        {
          title: "Implementación, si la quieres",
          text: "La hago yo en tu repositorio, con cambios que tu equipo puede revisar, y después lo valido en Search Console y en Bing Webmaster Tools.",
        },
      ],
      jsTitle: "SEO para React y Next.js",
      jsText: "Donde más se nota que quien revisa también programa.",
      js: [
        {
          title: "Renderizado en servidor",
          text: "SSR, SSG o ISR según lo que tarda en caducar cada página, para que Google y los bots de IA reciban el contenido en el primer HTML.",
        },
        {
          title: "Rendimiento",
          text: "Hidratación, peso del JavaScript e imágenes. Es lo primero que miro cuando el LCP o el INP salen mal.",
        },
        {
          title: "Metadatos y enlazado desde el código",
          text: "Títulos, canonical, hreflang y enlaces con href real generados por el propio producto, sin depender de que alguien los rellene a mano.",
        },
      ],
      search: {
        title: "Donde Google no tiene respuesta propia",
        text: "Una página para cada búsqueda concreta. Esta es la que mejor funciona en Snowy.",
        query: "bandera playa guardamar del segura hoy",
        domain: "snowy.es",
        path: "playas › guardamar-centro",
        resultTitle:
          "Playa Centro de Guardamar hoy: estado del mar, oleaje y banderas",
        resultSnippet:
          "Hoy en Playa Centro de Guardamar (Guardamar del Segura, Alicante): mar marejadilla, bandera verde prevista por oleaje, olas de 0,5 m, agua a 26°.",
        badge: "Posición 1,8, entra el 41 %",
        caption:
          "Título y descripción reales de la página. Posición y porcentaje de clics de Search Console, 90 días.",
      },
      chart: {
        title: "Clics diarios desde Google en Snowy",
        ariaLabel:
          "Clics diarios desde Google en Snowy entre el 26 de junio y el 24 de septiembre de 2026, con un máximo de 27.351 el 12 de agosto, día del eclipse.",
        peakLabel: "27.351 clics el día del eclipse",
        startLabel: "26 jun",
        endLabel: "24 sep",
        caption: "Fuente: Google Search Console, 91 días.",
      },
      render: {
        before: {
          label: "Web que depende de JavaScript",
          caption:
            "El bot recibe una página vacía. El contenido aparece al ejecutar el JavaScript, y los bots de IA no lo ejecutan.",
        },
        after: {
          label: "Snowy, renderizada en el servidor",
          caption:
            "Lo que recibió OAI-SearchBot, el bot de búsqueda de ChatGPT, el 26 de septiembre de 2026.",
        },
      },
      vitalsTitle: "Core Web Vitals",
      vitalsText:
        "Las tres métricas con las que Google mide la experiencia de carga, con los umbrales que publica.",
      vitals: [
        {
          name: "LCP",
          full: "Largest Contentful Paint",
          good: "≤ 2,5 s",
          poor: "> 4 s",
          text: "Cuánto tarda en pintarse lo principal de la página.",
        },
        {
          name: "INP",
          full: "Interaction to Next Paint",
          good: "≤ 200 ms",
          poor: "> 500 ms",
          text: "Cuánto tarda la página en responder cuando tocas algo.",
        },
        {
          name: "CLS",
          full: "Cumulative Layout Shift",
          good: "≤ 0,1",
          poor: "> 0,25",
          text: "Cuánto se mueve el contenido mientras carga.",
        },
      ],
      vitalsScale: { good: "Bueno", improve: "Mejorable", poor: "Malo" },
      faqTitle: "Preguntas frecuentes",
      faqText: "Lo que se suele preguntar antes de encargar una auditoría.",
      faq: [
        {
          question: "¿En qué se diferencia de una agencia de SEO?",
          answer:
            "Me centro en la parte técnica y, como soy desarrollador, puedo implementar los cambios en tu código en lugar de dejarte una lista para tu equipo. No hago campañas ni redacción de contenidos.",
        },
        {
          question: "¿Qué es el SEO para IA, o GEO?",
          answer:
            "Es preparar tu web para que los buscadores con IA la entiendan y la citen, como los resúmenes de Google o ChatGPT. La base es la misma que la del SEO técnico, con dos añadidos: dejar pasar a sus bots y servir el contenido sin depender de JavaScript.",
        },
        {
          question: "¿Hace falta un llms.txt?",
          answer:
            "Google ha dicho que no lo usa y que no hacen falta ficheros especiales para la IA. Se puede publicar, pero no es lo que te va a hacer aparecer. Lo que cuenta es que el contenido sea accesible y aporte datos propios.",
        },
        {
          question: "¿Implementas tú los cambios?",
          answer:
            "Si quieres, sí. La auditoría y la implementación se presupuestan por separado, así que puedes encargar solo el diagnóstico.",
        },
        {
          question: "¿Cuánto cuesta?",
          answer:
            "Depende del tamaño de la web y de si incluye implementación. Después de una llamada de media hora te mando una propuesta cerrada por escrito.",
        },
        {
          question: "¿Trabajas solo con Next.js?",
          answer:
            "No. Reviso cualquier web. React y Next.js son donde más aporto porque es el stack con el que desarrollo a diario.",
        },
      ],
      closingTitle: "¿Revisamos el SEO de tu web?",
      closingText:
        "Media hora de llamada para ver tu caso. Después te mando por escrito qué haría y cuánto costaría.",
      closingCta: "Reservar una llamada",
      closingSecondary: "Ver servicios",
    },
    snowySeo: {
      title: "Caso técnico: SEO de Snowy",
      description:
        "El SEO técnico que llevó a Snowy a 16,8 millones de impresiones y 257.000 clics orgánicos en 90 días, medidos en Search Console, y cómo lo aplico a otras webs, también de cara a los buscadores con IA.",
      eyebrow: "Caso técnico · Snowy",
      heading: "SEO técnico de Snowy: 257.000 clics en 90 días",
      lead: "16,8 millones de impresiones en Google en tres meses, sin un euro en publicidad. Este es el trabajo técnico que hay detrás, y es el mismo que aplico cuando reviso otra web.",
      detail:
        "Snowy es una plataforma meteorológica en Next.js. Llevo su desarrollo, y el SEO técnico va dentro. Las cifras son de Search Console, del 26 de junio al 24 de septiembre de 2026.",
      facts: [
        { label: "Impresiones", value: "16,8 M" },
        { label: "Clics", value: "257.346" },
        { label: "Posición media", value: "8,1" },
        { label: "URLs en el sitemap", value: "7.538" },
      ],
      ctaPrimary: "Revisar el SEO de mi web",
      ctaSecondary: "Ver el caso de Snowy",
      workTitle: "Qué se hizo",
      workText:
        "El trabajo técnico, de lo que más pesa en el resultado a lo que menos.",
      work: [
        {
          title: "Una página por búsqueda concreta",
          text: "Cada playa tiene su página con la bandera del día, cada punto de observación del eclipse la suya y cada terremoto su ficha. Son más de 200 playas y unos 300 puntos del eclipse de 2026, y ya hay más de 500 páginas preparadas para el de 2027. Quien busca «bandera playa Gandía hoy» llega a una página que responde exactamente a eso.",
        },
        {
          title: "Caché al ritmo de cada dato",
          text: "Cada tipo de página se regenera según lo que tarda en caducar lo que enseña: el sitemap una vez al día, las fichas del eclipse una vez por semana, las de un evento ya pasado una vez al mes. Google encuentra contenido fresco y el servidor no rehace todo en cada visita.",
        },
        {
          title: "Sitemaps y datos estructurados",
          text: "Un sitemap de 7.538 direcciones, otro de noticias con fechas de modificación coherentes, y datos estructurados en las páginas, incluidas las preguntas frecuentes de los artículos.",
        },
        {
          title: "Menos páginas compitiendo entre sí",
          text: "Varias páginas de terremotos se disputaban las mismas búsquedas. Se declaró una página central, se consolidaron las demás y las direcciones retiradas redirigen con un 301 para conservar lo ganado.",
        },
        {
          title: "Legible para los buscadores con IA",
          text: "Los bots de ChatGPT o Perplexity no ejecutan JavaScript. Snowy sirve cada página ya renderizada desde el servidor, así que el bot de búsqueda de ChatGPT recibe la bandera del día de cada playa en el primer HTML. El robots.txt les deja pasar y los datos estructurados les dicen qué es cada página.",
        },
        {
          title: "Decidir con Search Console",
          text: "El tráfico se mide por sección cada pocas semanas, y con eso se decide dónde invertir y qué se deja quieto. En el repositorio hay 138 cambios etiquetados como SEO.",
        },
      ],
      resultTitle: "De dónde salió el tráfico",
      resultText: "Clics de los 90 días, agrupados por sección.",
      shares: [
        {
          label: "Playas",
          value: "35,8 %",
          detail: "92.288 clics, casi todos buscando la bandera del día",
        },
        {
          label: "Eclipse",
          value: "32,6 %",
          detail: "83.988 clics, 27.351 solo el 12 de agosto",
        },
        {
          label: "Terremotos",
          value: "15,7 %",
          detail: "40.461 clics, la sección que más aguanta fuera de temporada",
        },
        {
          label: "WikiMeteo",
          value: "7,2 %",
          detail: "18.468 clics en el glosario meteorológico",
        },
      ],
      resultNote:
        "La consulta que mejor funciona es «bandera playa Guardamar del Segura hoy»: posición 1,8, y entra el 41 % de quien la ve.",
      lessonsTitle: "Qué aplico al revisar tu web",
      lessonsText:
        "Lo que enseñan estos números antes de tocar una sola página.",
      lessons: [
        {
          title: "Ir a las búsquedas que se pueden ganar",
          text: "Para «el tiempo en…» Google pone su propio panel arriba y esas páginas de Snowy convierten un 0,1 %. Para «bandera playa Guardamar hoy» no lo tiene, y entra el 41 % de quien la ve. Antes de crear páginas miro qué búsquedas tienen hueco de verdad.",
        },
        {
          title: "Llegar antes que el pico",
          text: "El eclipse trajo 27.351 clics en un solo día porque las páginas de cada ciudad llevaban semanas indexadas cuando llegó la fecha. Lo que tu negocio sabe que va a pasar se prepara con tiempo.",
        },
      ],
      closingTitle:
        "¿Tu web no aparece en Google ni en las respuestas de la IA?",
      closingText:
        "Lo vemos en una llamada de media hora y después te mando por escrito qué cambiaría y cuánto costaría.",
      closingCta: "Reservar una llamada",
      closingSecondary: "Ver servicios",
      source:
        "Fuente: Google Search Console, propiedad snowy.es, del 26-06-2026 al 24-09-2026. Clics por sección agrupados por URL.",
      chart: {
        title: "Clics diarios desde Google",
        ariaLabel:
          "Clics diarios desde Google en Snowy entre el 26 de junio y el 24 de septiembre de 2026, con un máximo de 27.351 el 12 de agosto, día del eclipse.",
        peakLabel: "27.351 clics el 12 de agosto",
        startLabel: "26 jun",
        endLabel: "24 sep",
        caption: "Fuente: Google Search Console, 91 días.",
      },
      phoneAlt:
        "Página de la playa Centro de Guardamar en Snowy, con bandera verde y olas de 0,5 metros",
    },
    snowy: {
      title: "Snowy",
      description:
        "Cómo está construida Snowy, plataforma meteorológica en producción: arquitectura, datos en tiempo real, radar, SEO e IA, contado por dentro.",
      eyebrow: "En producción",
      heading:
        "Snowy: plataforma meteorológica con mapas, datos en tiempo real e IA.",
      facts: [
        { label: "Rol", value: "Diseño, desarrollo e infraestructura" },
        { label: "Periodo", value: "Desde 2025, en activo" },
        {
          label: "Ámbito",
          value: "Producto completo, de la base de datos al SEO",
        },
        { label: "Alcance", value: "16,8 M de impresiones en 90 días" },
      ],
      lead: "Snowy es una plataforma meteorológica con previsión, mapas, estaciones, avisos, embalses, calidad del aire y terremotos.",
      detail:
        "Combina los principales modelos meteorológicos en una única previsión que indica cuánta confianza merece, genera su propio radar a partir de los datos de origen y dispone de un asistente que responde con los datos de la red. En los últimos tres meses ha registrado 16,8 millones de impresiones en Google, 257.000 clics y más de 1.400 usuarios registrados.",
      ctaPrimary: "Abrir Snowy",
      ctaSecondary: "Ver el caso de SEO",
      imageAlts: {
        home: "Modelos meteorológicos de Snowy con el mapa de temperatura del ECMWF sobre España",
        stations: "Mapa de estaciones meteorológicas en Snowy",
        radar: "Mapa meteorológico de Snowy con radar, avisos y estaciones",
      },
      details: {
        eyebrow: "Detalles",
        title: "Tres sitios donde se nota el trabajo.",
        text: "Un pantallazo entero demuestra que la web existe. Estos recortes enseñan cómo está resuelta por dentro.",
        items: [
          {
            title: "Cada dato dice de qué se fía",
            text: "La ficha da la temperatura y cuánta confianza merece esa previsión. Si los modelos no se ponen de acuerdo, se dice.",
            image: "/images/detalle/ficha.webp",
            alt: "Ficha de estación con temperatura, humedad, viento, índice UV y fiabilidad",
          },
          {
            title: "Series de setenta años, en una frase",
            text: "«Madrid es hoy 1,4 °C más cálido que en 1950-1979». Detrás hay un procesamiento propio de las series históricas; delante, una frase que se entiende sin ser meteorólogo.",
            image: "/images/detalle/clima.webp",
            alt: "Tendencia de temperatura por décadas con el mapa de calentamiento de España",
          },
          {
            title: "Datos oficiales, actualizados solos",
            text: "374 embalses del MITECO, con su volumen, su variación semanal y la comparación con el año pasado, actualizados de forma automática.",
            image: "/images/detalle/embalses.webp",
            alt: "Reserva hídrica nacional al 64 % con volumen, variación y comparación anual",
          },
        ],
      },
      product: {
        eyebrow: "Producto",
        title: "Qué es Snowy",
        text: "Una plataforma meteorológica para España: predicción multi-modelo sobre datos en vivo, con mapas interactivos y un asistente que responde en lenguaje normal.",
      },
      convergence: {
        eyebrow: "El problema de fondo",
        title: "Los modelos no siempre coinciden.",
        text: "Cada fuente da un pronóstico distinto para el mismo punto, y cuanto más lejos se mira, más se separan entre sí. Snowy da una sola respuesta y dice cuánto se puede uno fiar de ella.",
        ticks: [
          { at: 0.02, label: "Ahora" },
          { at: 0.42, label: "+3 días" },
          { at: 0.98, label: "+10 días" },
        ],
        spreadLabel: "Dispersión entre modelos",
        answerLabel: "La respuesta",
        note: "Esquema del comportamiento, no una medición: lo que se representa es que la incertidumbre crece con el alcance.",
      },
      features: [
        {
          title: "Predicción multi-modelo",
          text: "Comparación de modelos meteorológicos, predicción por localidades y herramientas para entender incertidumbre.",
        },
        {
          title: "Mapa meteorológico",
          text: "Radar, estaciones, avisos, terremotos, calidad del aire y capas ambientales en una interfaz interactiva.",
        },
        {
          title: "Estaciones en vivo",
          text: "Red de estaciones con datos en vivo e históricos, a la que cualquier usuario puede conectar la suya.",
        },
        {
          title: "Contenido SEO",
          text: "Páginas indexables para localidades, fenómenos, polen, calidad del aire, embalses y WikiMeteo.",
        },
        {
          title: "Asistente IA",
          text: "Conversación, voz, herramientas especializadas y respuestas apoyadas en datos meteorológicos.",
        },
      ],
      traction: {
        title: "Crecimiento orgánico, sin inversión en publicidad.",
        text: "En los últimos tres meses: 16,8 millones de impresiones en búsqueda orgánica, 257.000 clics y una posición media de 8.",
      },
      seo: {
        eyebrow: "SEO y datos",
        title: "Siete organismos oficiales, un mismo modelo de datos.",
        text: "Cada fuente publica sus datos a su manera. Snowy los pasa a un modelo interno común y calcula de antemano lo más costoso, para que cada página cargue rápido y Google pueda indexarla.",
        sourcesTitle: "Fuentes integradas",
        sources: [
          {
            sigla: "AEMET",
            nombre: "Agencia Estatal de Meteorología",
            aporta: "Estaciones y avisos",
            campo: "tiempo",
          },
          {
            sigla: "Euskalmet",
            nombre: "Agencia Vasca de Meteorología",
            aporta: "Estaciones del País Vasco",
            campo: "tiempo",
          },
          {
            sigla: "MeteoGalicia",
            nombre: "Meteorología de la Xunta",
            aporta: "Estaciones de Galicia",
            campo: "tiempo",
          },
          {
            sigla: "MITECO",
            nombre: "Ministerio para la Transición Ecológica",
            aporta: "Embalses y reserva hídrica",
            campo: "agua",
          },
          {
            sigla: "IGN",
            nombre: "Instituto Geográfico Nacional",
            aporta: "Sismos en España",
            campo: "sismo",
          },
          {
            sigla: "USGS",
            nombre: "United States Geological Survey",
            aporta: "Sismos en el mundo",
            campo: "sismo",
          },
          {
            sigla: "CAMS",
            nombre: "Copernicus Atmosphere Monitoring",
            aporta: "Calidad del aire y polen",
            campo: "aire",
          },
        ],
      },
      models: {
        title: "Modelos, de los mapas a la estratosfera",
        text: "Es la sección que más ha crecido en Snowy. Lleva los modelos profesionales a mapas y gráficas que se entienden sin ser meteorólogo, y todo se puede descargar y compartir.",
        items: [
          {
            key: "maps",
            name: "Mapas",
            text: "Doce modelos hora a hora sobre España, Europa y cada comunidad, con valores por ciudad, anomalías frente al clima de referencia, globo y vista en 3D.",
            alt: "Mapa de temperatura a 2 metros del modelo ECMWF IFS sobre España en snowy.es",
          },
          {
            key: "satellite",
            name: "Satélite",
            text: "Las imágenes de Meteosat de las últimas 12 horas, con los rayos en directo encima, y las imágenes diarias de alta resolución de la NASA.",
            alt: "Imagen en color de Meteosat sobre la península ibérica de noche en snowy.es",
          },
          {
            key: "point",
            name: "En un punto",
            text: "Lo que prevé cada modelo en un lugar concreto, cuánto coinciden entre sí y la cota de nieve calculada a partir del perfil vertical de la atmósfera.",
            alt: "Previsión de los próximos siete días en Madrid con varios modelos en snowy.es",
          },
          {
            key: "vortex",
            name: "Vórtice polar",
            text: "La fuerza del vórtice polar frente a lo normal y a su récord, la probabilidad de un calentamiento súbito y lo que prevén los modelos para las semanas siguientes.",
            alt: "Panel del vórtice polar con el viento a 60 grados norte en snowy.es",
          },
          {
            key: "airMasses",
            name: "Masas de aire",
            text: "De dónde viene el aire que hay sobre un lugar y hacia dónde va, con trayectorias a varias alturas calculadas con el ECMWF.",
            alt: "Trayectorias de las masas de aire que llegan a Logroño en snowy.es",
          },
          {
            key: "teleconnections",
            name: "Teleconexiones",
            text: "NAO, AO, PNA, MJO, QBO y ENSO: en qué fase están, qué prevé el ensemble y qué ha supuesto cada fase en la Península.",
            alt: "Panel de teleconexiones con los índices NAO, AO, PNA, MJO, QBO y ENSO en snowy.es",
          },
        ],
      },
      press: {
        eyebrow: "Prensa",
        title: "Snowy también ha tenido recorrido público.",
        text: "El proyecto nació desde LaRiojaMeteo y ha tenido presencia en prensa, radio y portales públicos.",
        openDataLabel: "datos.gob.es",
        openDataTag: "Ficha pública",
        openDataTitle:
          "Snowy aparece recogido en el portal nacional de datos abiertos.",
        proof: [
          {
            source: "RNE",
            title: "Una entrevista de radio para explicarlo",
            text: "Participación en radio para explicar Snowy y la evolución del proyecto meteorológico.",
            image: "/images/snowy-rne.png",
            alt: "Jorge Carrera y Daniel Benito en una entrevista de RNE sobre Snowy",
          },
          {
            source: "larioja.com",
            title: "Cobertura en la prensa regional",
            text: "Cobertura en prensa regional sobre el lanzamiento de Snowy desde LaRiojaMeteo.",
            image: "/images/snowy-larioja-foto.webp",
            alt: "Artículo de larioja.com sobre el lanzamiento de Snowy",
            url: "https://www.larioja.com/la-rioja/snowy-asistente-rioja-meteo-20260122182611-nt.html",
          },
        ],
      },
      metrics: [
        {
          value: "12",
          label: "modelos",
          detail: "ECMWF, GFS, ICON, AROME, HARMONIE y más",
        },
        {
          value: "1.800+",
          label: "estaciones",
          detail: "en directo, red oficial y comunidad",
        },
        {
          value: "370+",
          label: "embalses",
          detail: "estado y evolución en España",
        },
        { value: "1.000+", label: "términos", detail: "WikiMeteo en español" },
        {
          value: "20+",
          label: "herramientas IA",
          detail: "asistente, voz y decisiones diarias",
        },
        {
          value: "10+",
          label: "capas de mapa",
          detail: "radar, estaciones, riesgos y aire",
        },
      ],
      tractionMetrics: [
        {
          value: "16,8M",
          label: "impresiones",
          detail: "últimos 3 meses en búsqueda orgánica",
        },
        {
          value: "242k",
          label: "clics",
          detail: "tráfico captado desde Google en 3 meses",
        },
        {
          value: "1.400+",
          label: "usuarios registrados",
          detail: "base propia para comunidad y nuevas funcionalidades",
        },
      ],
      mediaMentions: [
        {
          outlet: "El Confidencial",
          cover: "/images/prensa/el-confidencial.webp",
          date: "18 enero 2026",
          title:
            "La Rioja Meteo lanza Snowy como web con IA para decisiones cotidianas sobre el tiempo.",
          url: "https://www.elconfidencial.com/tecnologia/2026-01-18/web-ia-la-rioja-prevision-tiempo-1tna-1qrt_4282037/",
        },
        {
          outlet: "larioja.com",
          cover: "/images/prensa/larioja-com.webp",
          date: "22 enero 2026",
          title:
            "Nace Snowy, asistente riojano para paraguas, lavadora y recomendaciones diarias.",
          url: "https://www.larioja.com/la-rioja/snowy-asistente-rioja-meteo-20260122182611-nt.html",
        },
        {
          outlet: "eldiario.es",
          cover: "/images/prensa/eldiario-es.webp",
          date: "12 enero 2026",
          title:
            "La Rioja Meteo crea Snowy, una plataforma meteorológica con recomendaciones prácticas.",
          url: "https://www.eldiario.es/la-rioja/rioja-meteo-crea-snowy-nueva-plataforma-meteorologia-dice-poner-lavadora-ropa-ponerte_1_12898410.html",
        },
        {
          outlet: "nuevecuatrouno",
          cover: "/images/prensa/nuevecuatrouno.webp",
          date: "12 enero 2026",
          title:
            "Snowy se presenta como nueva plataforma meteorológica de La Rioja Meteo.",
          url: "https://nuevecuatrouno.com/2026/01/12/nace-snowy-la-plataforma-meteorologica-de-la-rioja-meteo/",
        },
        {
          outlet: "Diario de León",
          cover: "/images/prensa/diario-de-leon.webp",
          date: "14 abril 2026",
          title:
            "Snowy como apoyo para planificar la observación del eclipse en León.",
          url: "https://www.diariodeleon.es/sociedad/260414/2081770/mejor-alia-leon-eclipse.html",
        },
        {
          outlet: "Actualidad Rioja Baja",
          cover: "/images/prensa/actualidad-rioja-baja.webp",
          date: "12 enero 2026",
          title:
            "La Rioja Meteo lanza Snowy como plataforma meteorológica avanzada y accesible.",
          url: "https://actualidadriojabaja.com/la-rioja-meteo-lanza-snowy-una-nueva-plataforma-meteorologica-avanzada-y-accesible/",
        },
        {
          outlet: "nuevecuatrouno",
          cover: "/images/prensa/nuevecuatrouno-2.webp",
          date: "11 abril 2026",
          title:
            "Snowy y La Rioja Meteo en la planificación del eclipse de agosto.",
          url: "https://nuevecuatrouno.com/2026/04/11/cielo-rioja-apunta-despejado-gran-eclipse-de-agosto/",
        },
      ],
    },
    lariojameteo: {
      title: "LaRiojaMeteo",
      description:
        "Caso de proyecto LaRiojaMeteo: la web meteorológica de La Rioja y su app, donde Jorge Carrera Diez es socio y responsable técnico.",
      eyebrow: "Colaboración",
      heading: "LaRiojaMeteo: la web del tiempo en La Rioja y su app.",
      facts: [
        { label: "Rol", value: "Socio y responsable técnico" },
        { label: "Periodo", value: "Desde 2024" },
        { label: "Ámbito", value: "Web, app, SEO y datos en directo" },
        { label: "Origen", value: "Proyecto en marcha desde 2012" },
      ],
      lead: "Colaboro como socio y responsable técnico en LaRiojaMeteo, la web meteorológica de referencia en La Rioja y Logroño, y en su app: predicciones, análisis, datos en directo, noticias, guías y comunidad.",
      cta: "Visitar LaRiojaMeteo",
      appCta: "Ver la app en Google Play",
      imageAlt:
        "Home de LaRiojaMeteo con portada, categorías y último artículo",
      timeline: {
        eyebrow: "Trayectoria",
        title: "De blog meteorológico regional a ecosistema con Snowy.",
        text: "LaRiojaMeteo aporta historia, comunidad, conocimiento local y distribución editorial. Snowy aporta producto, datos, IA e infraestructura.",
      },
      app: {
        title: "El tiempo de cada municipio de La Rioja, en el móvil.",
        text: "La app de LaRiojaMeteo comparte con la web los artículos y con Snowy los datos de las estaciones. Es gratuita, ya está en Google Play y llegará pronto a la App Store.",
        items: [
          {
            title: "Previsión por municipio",
            text: "Por horas y a siete días en todos los municipios, con lo fiable que es cada pronóstico al comparar tres modelos.",
          },
          {
            title: "Avisos y planes",
            text: "Avisos de AEMET con notificación y un aviso si cambia el tiempo de una salida planeada.",
          },
          {
            title: "Datos en directo",
            text: "Estaciones de AEMET y de la red de Snowy, reportes de la comunidad y la previsión de Valdezcaray.",
          },
        ],
        shots: [
          {
            image: "/images/lrm/app/tiempo.webp",
            title: "El tiempo en cada municipio",
            alt: "Previsión de Logroño en la app de LaRiojaMeteo",
          },
          {
            image: "/images/lrm/app/confianza.webp",
            title: "Confianza del pronóstico",
            alt: "Indicador de confianza que compara tres modelos en la app de LaRiojaMeteo",
          },
          {
            image: "/images/lrm/app/plan.webp",
            title: "Planes con aviso",
            alt: "Formulario para planear una salida en la app de LaRiojaMeteo",
          },
          {
            image: "/images/lrm/app/avisos.webp",
            title: "Avisos de AEMET",
            alt: "Mapa de avisos de AEMET en La Rioja dentro de la app",
          },
          {
            image: "/images/lrm/app/estacion.webp",
            title: "Estaciones en directo",
            alt: "Ficha de una estación meteorológica de Logroño en la app",
          },
          {
            image: "/images/lrm/app/valdezcaray.webp",
            title: "Valdezcaray",
            alt: "Previsión y mapa de pistas de Valdezcaray en la app",
          },
        ],
        badgeAlt: "Disponible en Google Play",
        pageCta: "Ver la página de la app",
      },
      product: {
        eyebrow: "El trabajo",
        title: "Modernizar sin romper lo que ya funcionaba.",
        text: "El portal llevaba doce años publicando y tenía audiencia, archivo y posicionamiento. El encargo fue ponerlo al día por dentro y por fuera, y conectarlo con los datos de Snowy.",
        items: [
          {
            title: "Rediseño y modernización",
            text: "Puesta al día del portal entero: aspecto, navegación y estructura, sin perder el archivo ni las posiciones que ya tenía en búsqueda.",
          },
          {
            title: "Plugin a medida",
            text: "Un plugin propio que incorpora al portal los datos de Snowy (estaciones, embalses y webcams) sin necesidad de copiarlos manualmente en cada entrada.",
          },
          {
            title: "Rendimiento y móvil",
            text: "Core Web Vitals, imágenes, caché y una lectura cómoda en el teléfono, que es desde donde entra casi todo el tráfico.",
          },
        ],
        shots: [
          {
            image: "/images/lrm/portada.webp",
            title: "Portada",
            alt: "Portada de LaRiojaMeteo en un móvil, con el aviso activo y los datos del día",
          },
          {
            image: "/images/lrm/predicciones.webp",
            title: "Predicciones",
            alt: "Sección de predicciones de LaRiojaMeteo en un móvil",
          },
          {
            image: "/images/lrm/embalses.webp",
            title: "Embalses, con datos de Snowy",
            alt: "Categoría de embalses de LaRiojaMeteo en un móvil, con los datos integrados desde Snowy",
          },
        ],
      },
      metrics: [
        {
          value: "2012",
          label: "origen",
          detail: "inicio del proyecto meteorológico original",
        },
        {
          value: "2020",
          label: "La Rioja Meteo",
          detail: "evolución hacia la marca actual",
        },
        {
          value: "2024",
          label: "Me incorporo",
          detail: "aportación técnica y visión de producto",
        },
        {
          value: "2025",
          label: "Snowy",
          detail: "lanzamiento del producto meteorológico avanzado",
        },
        {
          value: "2026",
          label: "App",
          detail: "lanzamiento de la app",
        },
      ],
    },
    eqx: {
      title: "Elite Quality Index",
      description:
        "Web oficial del Elite Quality Index (EQx), el índice de la Foundation for Value Creation que clasifica 151 países según si los modelos de negocio de sus élites crean o extraen valor.",
      eyebrow: "Foundation for Value Creation",
      heading: "Elite Quality Index (EQx)",
      lead: "El Elite Quality Index (EQx) es un índice internacional de economía política que mide la propensión de las élites de cada país a crear valor en lugar de extraerlo. No evalúa a las élites de forma directa, sino sus modelos de negocio: clasifica 151 países a partir de 148 indicadores.",
      detail:
        "Es un proyecto de la Foundation for Value Creation, con sede en Suiza, desarrollado bajo la dirección académica de tres institutos de la Universidad de St. Gallen. Se publica cada año y la edición de 2026 es la séptima. La web oficial permite consultar y comparar sus resultados.",
      ctaPrimary: "Ver elitequality.org",
      ctaSecondary: "Informes oficiales",
      facts: [],
      imageAlts: {
        home: "Portada de elitequality.org con el mapa mundial del Elite Quality Index",
        homeMobile: "Portada de elitequality.org en un móvil",
      },
      tools: {
        title: "Del informe a la web",
        text: "Cuatro herramientas trasladan los resultados del índice a un formato interactivo.",
        items: [
          {
            key: "map",
            name: "Mapas interactivos",
            text: "Representan sobre el mapa mundial la puntuación del EQx y la de sus dos subíndices, poder y valor.",
            alt: "Mapa mundial del EQx2026 en elitequality.org",
          },
          {
            key: "rankings",
            name: "Clasificación de países",
            text: "Ordena los 151 países por su puntuación en el EQx2026, con filtros por región y columnas para los subíndices de poder y valor.",
            alt: "Tabla de clasificación del EQx2026 con los diez primeros países",
          },
          {
            key: "comparison",
            name: "Comparador",
            text: "Compara hasta cinco países en el EQx y en sus subíndices de poder y valor.",
            alt: "Comparador de países del EQx con cinco países seleccionados",
          },
          {
            key: "pvq",
            name: "Poder frente a valor",
            text: "Sitúa cada país según sus subíndices de poder y de valor, y muestra dónde discrepan.",
            alt: "Gráfico de dispersión de los países según sus subíndices de poder y valor",
          },
        ],
      },
      credits: {
        title: "Créditos",
        items: [
          {
            role: "Dirección del índice",
            who: "Tomas Casas i Klett y Guido Cozzi",
            note: "Director del índice y economista jefe",
          },
          {
            role: "Coordinación, dirección de arte e identidad visual",
            who: "MUTU Design",
            note: "Experiencia de usuario y visualización de la información",
            href: site.mutuDesign,
          },
          {
            role: "Ingeniería y sistema",
            who: "Jorge Carrera Diez",
            note: "Arquitectura, datos, herramientas y despliegue",
          },
        ],
      },
      sources: {
        title: "Fuentes",
        items: [
          { label: "elitequality.org, la web oficial", href: site.eqx },
          { label: "Informes oficiales del EQx", href: site.eqxReports },
          {
            label: "El índice en la Universidad de St. Gallen",
            href: site.eqxIndex,
          },
          { label: "Value Creation Rating", href: site.vcr },
        ],
      },
    },
    vcr: {
      title: "Value Creation Rating",
      description:
        "Web oficial del Value Creation Rating (VCr), el rating de la Foundation for Value Creation que evalúa a las 1.000 mayores empresas cotizadas del mundo.",
      eyebrow: "Foundation for Value Creation",
      heading: "Value Creation Rating (VCr)",
      lead: "El Value Creation Rating (VCr) mide si una empresa crea más valor del que extrae. La edición de 2026 evalúa a las 1.000 mayores empresas cotizadas del mundo y, para cada una, pone en relación el valor que crea y el que transfiere a sus grupos de interés con el valor que obtiene de ellos de forma extractiva.",
      detail:
        "Es un proyecto de la Foundation for Value Creation, con sede en Suiza, desarrollado bajo la dirección académica de tres institutos de la Universidad de St. Gallen. El informe se publica cada año y la edición de 2026 es la tercera. La web oficial permite consultar y comparar sus resultados.",
      ctaPrimary: "Ver valuecreation.org",
      ctaSecondary: "Informes oficiales",
      facts: [],
      imageAlts: {
        home: "Portada de valuecreation.org con la pregunta del rating y sus cifras principales",
        homeMobile: "Portada de valuecreation.org en un móvil",
      },
      compare: {
        book: "Informe VCr2026, página 312",
        bookAlt: "Ficha de RTX Corporation en el informe impreso VCr2026",
        web: "valuecreation.org",
        webAlt: "Ficha de RTX Corporation en valuecreation.org",
        handle: "Desliza para comparar la ficha del informe con la de la web",
      },
      tools: {
        title: "Del informe a la web",
        text: "Tres herramientas trasladan los resultados del informe a un formato interactivo.",
        items: [
          {
            key: "scorecard",
            name: "Fichas de empresa",
            text: "Cada empresa tiene su ficha. En ella se le asigna una de las nueve clases del rating, de V1 a Z2, en una escala comparable a la de las calificaciones crediticias, y su VCr se compara con los valores de referencia de su sector y de su país.",
            alt: "Ficha de RTX Corporation en valuecreation.org, con su clase V4 y su VCr de 1,04",
            mobileAlt: "La misma ficha en un móvil",
          },
          {
            key: "comparison",
            name: "Comparador",
            text: "Compara el VCr y el VCp de hasta ocho empresas.",
            alt: "Comparador de valuecreation.org con dos empresas y sus indicadores",
          },
          {
            key: "matrix",
            name: "Matriz de valor sostenible",
            text: "Sitúa hasta tres empresas en uno de sus cuatro cuadrantes, según cómo combine su modelo de negocio la creación de valor y la rentabilidad.",
            alt: "Matriz de valor sostenible con dos empresas en distintos cuadrantes",
            mobileAlt: "La matriz en un móvil",
          },
        ],
      },
      credits: {
        title: "Créditos",
        items: [
          {
            role: "Metodología",
            who: "Tomas Casas i Klett y Martin Nerlinger",
            note: "Codirectores del rating",
          },
          {
            role: "Coordinación, dirección de arte e identidad visual",
            who: "MUTU Design",
            note: "Experiencia de usuario y visualización de la información",
            href: site.mutuDesign,
          },
          {
            role: "Ingeniería y sistema",
            who: "Jorge Carrera Diez",
            note: "Arquitectura, datos, herramientas y despliegue",
          },
        ],
      },
      sources: {
        title: "Fuentes",
        items: [
          { label: "valuecreation.org, la web oficial", href: site.vcr },
          { label: "Informes oficiales del VCr", href: site.vcrReports },
          { label: "Informe VCr2026 en SSRN", href: site.vcr2026Report },
          { label: "Universidad de St. Gallen", href: site.unisg },
          { label: "Elite Quality Index", href: site.eqx },
        ],
      },
    },
  },
  radarScrub: {
    eyebrow: "Datos en vivo",
    title: "Precipitación, en directo.",
    caption:
      "Radar de precipitación de Snowy, media hora por paso, sobre las más de 1.800 estaciones que reportan en directo.",
    imageAlt:
      "Secuencia del radar de lluvia de Snowy sobre la península, con las estaciones meteorológicas en vivo",
  },
  stickyShowcase: {
    eyebrow: "Snowy",
    title: "Del dato disperso a una herramienta útil.",
    imageAlt:
      "Modelos meteorológicos de Snowy con el mapa de temperatura del ECMWF sobre España",
    steps: [
      {
        title: "Reunir fuentes muy distintas",
        text: "Datos públicos de organismos oficiales, estaciones meteorológicas de particulares y valores que Snowy calcula a partir de los modelos. El trabajo consiste en ordenarlos y presentarlos de forma que ayuden a decidir en el día a día.",
        image: "/images/snowy-stations-map.webp",
        imageAlt: "Mapa de las estaciones meteorológicas en directo de Snowy",
      },
      {
        title: "Snowy Developer, los datos por API",
        text: "Snowy Developer es el portal que ofrece esos datos a quien quiera integrarlos en sus propios servicios, con documentación pública y una demostración en vivo sin registro.",
        image: "/images/snowy-developers.webp",
        imageAlt: "Portal Snowy Developer: la API meteorológica de Snowy",
      },
    ],
  },
  bigStat: {
    value: 16830175,
    label:
      "impresiones en búsqueda orgánica para Snowy en los últimos 90 días, sin inversión en publicidad.",
    support: [
      { value: "257.000", label: "visitas desde búsqueda" },
      { value: "8,1", label: "posición media en Google" },
      { value: "1.400+", label: "usuarios registrados" },
    ],
    link: "Ver el caso de Snowy",
  },
  situations: {
    title: "En qué puedo ayudarte",
    lead: "Trabajo con empresas y fundaciones que tienen o quieren lanzar un producto digital y no tienen un responsable técnico propio. Suelen llamarme en uno de estos momentos.",
    items: [
      {
        title: "Tienes una idea y necesitas la primera versión",
        text: "Decidimos juntos qué entra en la primera versión, la construyo y la publico con el despliegue, la analítica y el SEO preparados desde el primer día.",
        example: "Así nacieron Snowy y la app de La Rioja Meteo",
        route: "snowy",
        sky: "growth",
      },
      {
        title: "Tienes un producto en marcha y nadie técnico a cargo",
        text: "Me hago cargo de la parte técnica: resuelvo lo urgente, ordeno lo que frena el producto y sigo a cargo cada mes, con avances que puedes ver.",
        example:
          "Así llevo los productos digitales del Elite Quality Index y del Value Creation Rating",
        route: "eqx",
        sky: "trails",
      },
      {
        title: "Quieres aprovechar la IA en tu producto o en tu equipo",
        text: "Integro agentes de IA en las tareas donde ahorran horas, con revisión y pruebas antes de que nada llegue a producción. Tu equipo se queda con el método.",
        example: "Así desarrollo cada día mis propios productos",
        route: "experience",
        hash: "#ia",
        sky: "signals",
      },
      {
        title: "Quieres que te encuentren en Google y en la IA",
        text: "Reviso el SEO técnico de tu web y la dejo lista para Google y para los buscadores con IA. Va incluido en los otros tres casos y también lo hago como encargo aparte.",
        example: "Ver el servicio de SEO técnico",
        route: "seoService",
        sky: "radar",
      },
    ],
  },
  founder: {
    title: "Quién está detrás",
    photoAlt: "Jorge Carrera Diez",
    paragraphs: [
      {
        lead: "Soy Jorge Carrera Diez, ingeniero informático por la Universidad de La Rioja y colegiado.",
        text: "Llevo más de cinco años construyendo software en producción, y he liderado la parte técnica de proyectos para Inditex, Openbank y VidaCaixa.",
      },
      {
        lead: "Hoy soy el responsable técnico de los productos digitales del Elite Quality Index y del Value Creation Rating.",
        text: "Trabajo directamente con cada cliente: quien habla contigo es quien decide y construye.",
      },
    ],
    cv: "Ver CV",
  },

  enVivo: {
    eyebrow: "Ahora mismo",
    reportando: "estaciones reportando ahora mismo, repartidas en",
    redesLabel: "redes distintas",
    minimaLabel: "mínima",
    maximaLabel: "máxima",
    leidoLabel: "leído",
    texto:
      "Estos números no están escritos en la página: los acaba de servir la API de Snowy, la misma que se explica más abajo.",
    enlace: "Abrir el mapa",
  },
  caseCta: {
    title: "¿Tienes un producto entre manos?",
    text: "Cuéntame qué producto es y en qué punto está. Te digo si puedo ayudarte y cómo empezaría.",
    cta: "Reservar una llamada",
    ctaSecondary: "Ver todos los proyectos",
  },
};
