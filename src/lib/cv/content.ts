import type { Language } from "@/lib/language";

/**
 * The CV shown at /cv. The English text follows the December 2026 English CV; the Spanish text
 * is its translation, reusing the wording of the Spanish PDF where the two say the same thing.
 * Phone and personal email are left out on purpose: this page is public.
 */
type Localized = Record<Language, string>;
type Entry = { title: Localized; org: string; place: Localized; dates: Localized; bullets: Localized[] };

export const CV_PDF = "/cv/alexis-reyna-cv.pdf";

export const CV_LINKS = [
  { label: "alexisrs.dev", href: "https://alexisrs.dev" },
  { label: "GitHub", href: "https://github.com/AlejoReyna" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alexis-alberto-reyna-sánchez-6953102b4" },
];

export const CV_COPY = {
  en: {
    metaTitle: "Alexis Reyna — CV",
    metaDescription: "CV of Alexis Reyna, full-stack engineer in payments, cloud and AI agents.",
    role: "Full-stack engineer · payments, cloud and AI agents",
    location: "San Nicolás de los Garza, Nuevo León, Mexico",
    download: "Download PDF",
    back: "Back to the portfolio",
    experience: "Experience",
    projects: "Projects",
    skills: "Technical skills",
    education: "Education",
    certifications: "Certifications",
    extracurricular: "Extracurricular",
    contact: "Contact me",
  },
  es: {
    metaTitle: "Alexis Reyna — CV",
    metaDescription: "CV de Alexis Reyna, ingeniero full-stack en pagos, nube y agentes de IA.",
    role: "Ingeniero full-stack · pagos, nube y agentes de IA",
    location: "San Nicolás de los Garza, Nuevo León, México",
    download: "Descargar PDF",
    back: "Volver al portafolio",
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Habilidades técnicas",
    education: "Educación",
    certifications: "Certificaciones",
    extracurricular: "Actividades extracurriculares",
    contact: "Contáctame",
  },
} satisfies Record<Language, Record<string, string>>;

export const CV_EXPERIENCE: Entry[] = [
  {
    title: { en: "Full-Stack Software Engineer", es: "Full-Stack Software Engineer" },
    org: "Inverater",
    place: { en: "Monterrey, Mexico", es: "Monterrey, México" },
    dates: { en: "Oct 2024 – Sep 2026", es: "Oct 2024 – Sep 2026" },
    bullets: [
      { en: "Developed Inverater’s platform to enable the SOFIPO to raise funds through SPEI bank transfers and Stripe card payments.", es: "Desarrollé la plataforma de Inverater para que la SOFIPO captara fondos con transferencias SPEI y pagos con tarjeta mediante Stripe." },
      { en: "Implemented referral purchase links with payments via Stripe or transfers to an STP CLABE account. Migrated the checkout and deposit flows to the STP REST API.", es: "Desarrollé enlaces de compra para referidos con pagos mediante Stripe o transferencias a una CLABE de STP. Migré el checkout y los flujos de depósito a la API REST de STP." },
      { en: "Optimized the Inverpay integration with SQL Server stored procedures. Moving complex queries from Ruby into the database cut response times by more than 50%.", es: "Optimicé la integración con Inverpay mediante procedimientos almacenados en SQL Server. Trasladar las consultas complejas de Ruby a la base de datos redujo los tiempos de respuesta en más de un 50%." },
      { en: "Took part in migrating the backend from Ruby on Rails to Go microservices and in integrating Inverater users with Inverpay.", es: "Participé en la migración del back-end de Ruby on Rails a microservicios en Go y en la integración de los usuarios de Inverater con Inverpay." },
      { en: "Grew from frontend development into full-stack and DevOps responsibilities. Worked with two developers to take an MVP inherited from an external team to production.", es: "Evolucioné de desarrollador front-end a responsable del desarrollo full-stack y de DevOps. Junto con dos desarrolladores, llevé a producción el MVP recibido de un equipo externo." },
      { en: "Built a Vue 3 and TypeScript module to customize the platform for each partner’s brand. Managed context by domain, route, and session with a state machine and API synchronization.", es: "Desarrollé un módulo en Vue 3 y TypeScript para adaptar la plataforma a la marca de cada socio. Coordiné el contexto según dominio, ruta y sesión con una máquina de estados y sincronización con APIs." },
      { en: "Integrated the Truora KYC API for identity verification using an INE (Mexican national ID), a facial photo, and proof of address.", es: "Integré la API KYC de Truora para la verificación de identidad mediante INE, fotografía facial y comprobante de domicilio." },
      { en: "Managed NGINX with TLS, Docker containers, and AWS services. Automated certificate renewal with Let’s Encrypt and contributed to the CI/CD workflows.", es: "Administré NGINX con TLS, contenedores Docker y servicios de AWS. Automaticé la renovación de certificados con Let’s Encrypt y colaboré en los flujos de CI/CD." },
      { en: "Migrated the infrastructure from AWS to a VPS, cutting monthly hosting costs from $800 to $340 MXN (57.5%). Updated the CI/CD pipeline to target the new host.", es: "Migré la infraestructura de AWS a un VPS y reduje los costos mensuales de alojamiento de $800 a $340 MXN (57.5%). Actualicé el pipeline de CI/CD para el nuevo servidor." },
      { en: "Prepared the system to apply for PCI DSS certification, following its guidelines.", es: "Preparé el sistema para solicitar la certificación PCI DSS, siguiendo sus lineamientos." },
    ],
  },
  {
    title: { en: "Blockchain Frontend Developer", es: "Blockchain Frontend Developer" },
    org: "Plebes DAO",
    place: { en: "Remote, Mexico", es: "Remoto, México" },
    dates: { en: "Dec 2024 – Jun 2025", es: "Dic 2024 – Jun 2025" },
    bullets: [
      { en: "Built the multichain deposit interface with asset and network selection, minimum amounts, a QR code, and transaction tracking.", es: "Desarrollé la interfaz de depósitos multichain con selección de activo y red, montos mínimos, código QR y seguimiento de transacciones." },
      { en: "Integrated the ICP-to-ckBTC swap with ICPSwap and the Bioniq wallet. Displayed balances, validated amounts, and visualized progress from approval through withdrawal.", es: "Integré la conversión de ICP a ckBTC con ICPSwap y la wallet Bioniq. Mostré saldos, validé montos y visualicé el avance desde la aprobación hasta el retiro." },
      { en: "Redesigned the Plebes DAO portal’s landing page, animations, and responsive navigation in React.", es: "Rediseñé en React la página de inicio, las animaciones y la navegación adaptable del portal de Plebes DAO." },
    ],
  },
];

export const CV_PROJECTS: Entry[] = [
  {
    title: { en: "Online store with Ethereum payments", es: "Tienda en línea con pagos en Ethereum" },
    org: "ArtisanalBrew",
    place: { en: "", es: "" },
    dates: { en: "Apr 2026 – Sep 2026", es: "Abr 2026 – Sep 2026" },
    bullets: [
      { en: "Built an online store with C#/.NET, ASP.NET Core, and Blazor that approves payments on Ethereum Sepolia.", es: "Desarrollé una tienda en línea con C#/.NET, ASP.NET Core y Blazor que aprueba pagos en Ethereum Sepolia." },
      { en: "Developed REST APIs with ASP.NET Core, modeled data in PostgreSQL with Entity Framework Core, and implemented authentication and identity management with ASP.NET Core Identity.", es: "Desarrollé APIs REST con ASP.NET Core, modelé datos en PostgreSQL con Entity Framework Core e implementé autenticación y gestión de identidades con ASP.NET Core Identity." },
      { en: "Developed Solidity contracts with OpenZeppelin: two ERC-20 tokens and an ERC-4626 vault that distributes rewards per user.", es: "Desarrollé contratos en Solidity con OpenZeppelin: dos tokens ERC-20 y un vault ERC-4626 que distribuye recompensas por usuario." },
      { en: "Set up a CI/CD pipeline with GitHub Actions to deploy to Azure Container Apps, with PostgreSQL, Blob Storage, Service Bus, and Key Vault. Later migrated the application to a Linux VPS.", es: "Configuré un pipeline de CI/CD con GitHub Actions para desplegar en Azure Container Apps, con PostgreSQL, Blob Storage, Service Bus y Key Vault. Después migré la aplicación a un VPS Linux." },
    ],
  },
  {
    title: { en: "E-commerce platform · Full-Stack Developer", es: "Plataforma de comercio electrónico · Full-Stack Developer" },
    org: "Monetta",
    place: { en: "", es: "" },
    dates: { en: "UI v4.3 on app and web", es: "UI v4.3 en app y web" },
    bullets: [
      { en: "Updated the Flutter app for iOS and Android and the Shopify storefront in Liquid and JavaScript to UI v4.3.", es: "Actualicé a la UI v4.3 la app en Flutter para iOS y Android y la tienda de Shopify en Liquid y JavaScript." },
      { en: "Integrated the Shopify Customer Account API and native checkout with Checkout Sheet Kit (Swift and Kotlin).", es: "Integré la Customer Account API de Shopify y el checkout nativo con Checkout Sheet Kit (Swift y Kotlin)." },
      { en: "Deployed the orders API (Node.js, TypeScript, and PostgreSQL) with idempotent webhooks and the notification worker on Fly.io.", es: "Desplegué la API de pedidos (Node.js, TypeScript y PostgreSQL) con webhooks idempotentes y el worker de notificaciones en Fly.io." },
    ],
  },
  {
    title: { en: "AI-powered Club Penguin online server", es: "Servidor en línea de Club Penguin con IA" },
    org: "AIPenguins",
    place: { en: "", es: "" },
    dates: { en: "", es: "" },
    bullets: [
      { en: "Set up a CI/CD pipeline with GitHub Actions to publish ARM64 images to Azure Container Registry and deploy to K3s on a Raspberry Pi 5, exposed through Cloudflare Tunnel.", es: "Configuré un pipeline de CI/CD con GitHub Actions que publica imágenes ARM64 en Azure Container Registry y despliega en K3s sobre una Raspberry Pi 5, expuesto con Cloudflare Tunnel." },
      { en: "Defined Deployments, Services, ConfigMaps, Secrets, and NetworkPolicies in Terraform. Deployed Prometheus and Grafana with Helm.", es: "Definí Deployments, Services, ConfigMaps, Secrets y NetworkPolicies en Terraform. Desplegué Prometheus y Grafana con Helm." },
      { en: "Implemented Python characters that join as players and converse through the Moonshot Kimi K2.6 LLM, with a budget that caps calls to the model.", es: "Implementé personajes en Python que entran como jugadores y conversan con el LLM Kimi K2.6 de Moonshot, con un presupuesto que limita las llamadas al modelo." },
    ],
  },
  {
    title: { en: "Web emulator with AI control via MCP", es: "Emulador web con control por IA vía MCP" },
    org: "Game Boy",
    place: { en: "", es: "" },
    dates: { en: "", es: "" },
    bullets: [
      { en: "Integrated EmulatorJS and WebAssembly into Next.js for Game Boy, Game Boy Color, and Game Boy Advance, with local ROMs and save backups.", es: "Integré EmulatorJS y WebAssembly en Next.js para Game Boy, Game Boy Color y Game Boy Advance, con ROMs locales y respaldos de partidas." },
      { en: "Developed an MCP server in Node.js that, through a WebSocket bridge, lets vision-capable AI agents capture the screen, press buttons, advance the game, and pause it.", es: "Desarrollé un servidor MCP en Node.js que, mediante un puente WebSocket, permite a agentes de IA con visión capturar la pantalla, presionar botones, avanzar el juego y pausarlo." },
    ],
  },
];

export const CV_SKILLS: { label: Localized; items: Localized }[] = [
  { label: { en: "Languages and frameworks", es: "Lenguajes y frameworks" }, items: { en: "C#/.NET, Python, TypeScript, ASP.NET Core, Vue, React, Go, Node.js, Flutter", es: "C#/.NET, Python, TypeScript, ASP.NET Core, Vue, React, Go, Node.js, Flutter" } },
  { label: { en: "Databases", es: "Bases de datos" }, items: { en: "SQL, SQL Server, PostgreSQL, stored procedures", es: "SQL, SQL Server, PostgreSQL, procedimientos almacenados" } },
  { label: { en: "Integrations", es: "Integraciones" }, items: { en: "REST APIs, webhooks, microservices, payment flows", es: "APIs REST, webhooks, microservicios, flujos de pago" } },
  { label: { en: "Version control and CI/CD", es: "Control de versiones y CI/CD" }, items: { en: "Git, GitHub, GitHub Actions, Azure Pipelines, AWS CodeDeploy", es: "Git, GitHub, GitHub Actions, Azure Pipelines, AWS CodeDeploy" } },
  { label: { en: "Infrastructure", es: "Infraestructura" }, items: { en: "NGINX, TLS, Linux, Docker, Kubernetes, Helm, AWS, Azure", es: "NGINX, TLS, Linux, Docker, Kubernetes, Helm, AWS, Azure" } },
  { label: { en: "Operations and automation", es: "Operación y automatización" }, items: { en: "Prometheus, Grafana, Terraform, Ansible, Bash", es: "Prometheus, Grafana, Terraform, Ansible, Bash" } },
  { label: { en: "Languages", es: "Idiomas" }, items: { en: "Native Spanish, conversational English", es: "Español nativo, inglés conversacional" } },
];

export const CV_EDUCATION = {
  school: "Universidad Autónoma de Nuevo León (UANL)",
  place: { en: "San Nicolás de los Garza, Mexico", es: "San Nicolás de los Garza, México" },
  program: { en: "Software Technology Engineering — School of Mechanical and Electrical Engineering (FIME)", es: "Estudios en Ingeniería de Software — Facultad de Ingeniería Mecánica y Eléctrica (FIME)" },
};

export const CV_CERTIFICATIONS: { name: string; note: Localized }[] = [
  { name: "AWS Certified Cloud Practitioner", note: { en: "Valid through November 2029", es: "Vigente hasta noviembre de 2029" } },
  { name: "AWS Certified AI Practitioner", note: { en: "Valid through July 2029", es: "Vigente hasta julio de 2029" } },
  { name: "TOEFL ITP B2+", note: { en: "", es: "" } },
];

export const CV_EXTRACURRICULAR = {
  title: { en: "Martial arts competitor · UANL LIMA-LAMA", es: "Competidor de artes marciales · UANL LIMA-LAMA" },
  dates: "2023 – 2024",
  text: { en: "Purple belt in Imua Lima Lama at FIME. Won one second-place and two third-place medals in UANL inter-university tournaments.", es: "Cinta morada en Imua Lima Lama de FIME. Obtuve una medalla de segundo lugar y dos de tercer lugar en torneos interuniversitarios de la UANL." },
};
