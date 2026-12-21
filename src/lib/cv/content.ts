import type { Language } from "@/lib/language";

/**
 * The CV shown at /cv. The English text follows the CV Alexis last sent (December 2026); the Spanish
 * text is its translation. Phone and email are left out on purpose: this page is public.
 */
type Localized = Record<Language, string>;
export type CvEntry = { org: string; title: Localized; href?: string; place?: Localized; dates?: Localized; bullets: Localized[] };
export type CvSection = { id: string; heading: Localized; entries: CvEntry[] };

export const CV_PDF = "/cv/alexis-reyna-cv.pdf";

export const CV_LINKS = [
  { label: "alexisrs.dev", href: "https://alexisrs.dev" },
  { label: "GitHub", href: "https://github.com/AlejoReyna" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alexis-alberto-reyna-sánchez-6953102b4" },
];

export const CV_COPY = {
  en: {
    metaTitle: "Alexis Reyna — CV",
    metaDescription: "CV of Alexis Reyna, software engineer who ships LLM systems, MCP servers and payment integrations to production.",
    role: "Software engineer · LLM systems, MCP and payments",
    location: "San Nicolás de los Garza, Nuevo León, Mexico",
    download: "Download PDF",
    back: "Back to the portfolio",
    summary: "Summary",
    skills: "Technical skills",
    education: "Education",
    certifications: "Certifications",
  },
  es: {
    metaTitle: "Alexis Reyna — CV",
    metaDescription: "CV de Alexis Reyna, ingeniero de software que lleva a producción sistemas con LLM, servidores MCP e integraciones de pago.",
    role: "Ingeniero de software · sistemas con LLM, MCP y pagos",
    location: "San Nicolás de los Garza, Nuevo León, México",
    download: "Descargar PDF",
    back: "Volver al portafolio",
    summary: "Resumen",
    skills: "Habilidades técnicas",
    education: "Educación",
    certifications: "Certificaciones",
  },
} satisfies Record<Language, Record<string, string>>;

export const CV_SUMMARY: Localized = {
  en: "Software engineer who has shipped LLM systems to production: CLABE402, an OpenAI-compatible inference platform on rented GPUs that serves open-weight models and charges real CoDi payments, and AIPenguins, a public game server where LLM agents talk with real players. Two years of production experience in Python, TypeScript, and Go building payment integrations, REST APIs, and webhooks on AWS.",
  es: "Ingeniero de software que ha llevado sistemas con LLM a producción: CLABE402, una plataforma de inferencia compatible con OpenAI sobre GPUs rentadas que sirve modelos de pesos abiertos y cobra pagos reales con CoDi, y AIPenguins, un servidor de juego público donde agentes con LLM platican con jugadores reales. Dos años de experiencia en producción con Python, TypeScript y Go, construyendo integraciones de pago, APIs REST y webhooks en AWS.",
};

const HACKATHON: Localized = { en: "Hackathon México 2026", es: "Hackathon México 2026" };

export const CV_SECTIONS: CvSection[] = [
  {
    id: "llm",
    heading: { en: "LLM systems in production", es: "Sistemas con LLM en producción" },
    entries: [
      {
        org: "CLABE402",
        href: "https://www.clabe402.xyz/",
        title: { en: "Pay-as-you-go AI inference with CoDi top-ups", es: "Inferencia de IA de prepago con recargas por CoDi" },
        dates: HACKATHON,
        bullets: [
          { en: "Built and operate an OpenAI-compatible inference API with a prepaid balance in Mexican pesos, used from a web chat and from coding agents such as Claude Code through a CLI published on npm. Processes real CoDi payments in production.", es: "Construí y opero una API de inferencia compatible con OpenAI con saldo prepagado en pesos, que se usa desde un chat web y desde agentes de código como Claude Code con un CLI publicado en npm. Procesa pagos reales con CoDi en producción." },
          { en: "Rented GPUs and served open-weight models with vLLM: Gemma 4 26B on Google Cloud Run (NVIDIA RTX PRO 6000) and Qwen3.6 35B on AWS EC2 (NVIDIA L40S).", es: "Renté GPUs y serví modelos de pesos abiertos con vLLM: Gemma 4 26B en Google Cloud Run (NVIDIA RTX PRO 6000) y Qwen3.6 35B en AWS EC2 (NVIDIA L40S)." },
          { en: "Handled failure paths: streaming errors from upstream providers with retries and tolerance settings, a status view when capacity is unavailable, and an HTTP 402 response with top-up instructions when the balance runs out.", es: "Manejé los casos de falla: errores de streaming de los proveedores con reintentos y tolerancia configurable, una vista de estado cuando no hay capacidad y una respuesta HTTP 402 con instrucciones de recarga cuando se acaba el saldo." },
          { en: "Added cost guardrails: per-request usage metering, a model selector to route each task to the right model, idle GPU shutdown, and a budget-triggered automatic stop.", es: "Agregué controles de costo: medición de uso por solicitud, un selector para mandar cada tarea al modelo adecuado, apagado de la GPU inactiva y un paro automático al llegar al presupuesto." },
          { en: "Verified webhook signatures and charge amounts, and credited balances in a single PostgreSQL transaction keyed by the payment ID, so retries never create duplicate credits. Built a read-only audit view of every charge.", es: "Verifiqué las firmas de los webhooks y los montos de cada cobro, y acredité saldos en una sola transacción de PostgreSQL ligada al ID del pago, para que los reintentos nunca dupliquen abonos. Construí una vista de auditoría de solo lectura de cada cobro." },
          { en: "Deployed the API, web app, and managed PostgreSQL on Amazon Lightsail, with AWS Lambda and Amazon SES for notifications and keyless workload identity federation to Google Cloud.", es: "Desplegué la API, la app web y PostgreSQL administrado en Amazon Lightsail, con AWS Lambda y Amazon SES para notificaciones y federación de identidad sin llaves hacia Google Cloud." },
        ],
      },
      {
        org: "AIPenguins",
        href: "https://www.aipenguins.xyz/",
        title: { en: "LLM agents in a public Club Penguin server", es: "Agentes con LLM en un servidor público de Club Penguin" },
        bullets: [
          { en: "Built and run a public game server where Python (asyncio) agents join as players and talk with real users through the Moonshot Kimi K2.6 LLM.", es: "Construí y opero un servidor de juego público donde agentes en Python (asyncio) entran como jugadores y platican con usuarios reales mediante el LLM Kimi K2.6 de Moonshot." },
          { en: "Kept the agents safe and cheap: deterministic local rules control movement, local fallback replies cover model failures, and a budget caps calls to the model.", es: "Mantuve a los agentes seguros y baratos: reglas locales deterministas controlan el movimiento, respuestas locales de respaldo cubren las fallas del modelo y un presupuesto limita las llamadas." },
          { en: "Integrated a puffle that replies with ChatGPT in the igloo chat through an asynchronous broker and a client bound to the player’s session.", es: "Integré un puffle que responde con ChatGPT en el chat del iglú mediante un broker asíncrono y un cliente ligado a la sesión del jugador." },
          { en: "Deployed on K3s on a Raspberry Pi 5 with CI/CD in GitHub Actions, Terraform-defined Kubernetes resources, and Prometheus and Grafana monitoring. Wrote the architecture, deployment, and operations documentation.", es: "Desplegué en K3s sobre una Raspberry Pi 5 con CI/CD en GitHub Actions, recursos de Kubernetes definidos en Terraform y monitoreo con Prometheus y Grafana. Escribí la documentación de arquitectura, despliegue y operación." },
        ],
      },
    ],
  },
  {
    id: "mcp",
    heading: { en: "Tool use and MCP", es: "Tool use y MCP" },
    entries: [
      {
        org: "CARDS402",
        href: "https://cards402.xyz/",
        title: { en: "Shopify gift cards operated by AI agents over MCP", es: "Tarjetas de regalo de Shopify operadas por agentes de IA vía MCP" },
        dates: HACKATHON,
        bullets: [
          { en: "Developed in Python an MCP server whose tools let AI agents (Claude, ChatGPT, Gemini, and Grok) operate the app through conversation: validate card designs for accessible contrast, extract a logo’s palette, quote delivery, request payment, and export deliveries.", es: "Desarrollé en Python un servidor MCP cuyas herramientas permiten a agentes de IA (Claude, ChatGPT, Gemini y Grok) operar la app conversando: validar el contraste accesible de los diseños, extraer la paleta de un logo, cotizar envíos, solicitar el pago y exportar entregas." },
          { en: "Added guardrails: Bearer-token access over Streamable HTTP on AWS Lambda, each environment limited to authorized stores, card issuance kept out of the agent’s permissions, and payment approved by the customer in their banking app through CoDi push.", es: "Agregué controles: acceso con token Bearer sobre Streamable HTTP en AWS Lambda, cada entorno limitado a tiendas autorizadas, la emisión de tarjetas fuera de los permisos del agente y el pago aprobado por el cliente en su app bancaria con CoDi." },
          { en: "Verified signed webhooks and wrote an atomic DynamoDB record before creating native Shopify gift cards. Defined the infrastructure with AWS CDK, with isolated simulation, staging, and production environments.", es: "Verifiqué webhooks firmados y escribí un registro atómico en DynamoDB antes de crear las tarjetas de regalo nativas de Shopify. Definí la infraestructura con AWS CDK, con entornos aislados de simulación, staging y producción." },
        ],
      },
      {
        org: "Game Boy",
        href: "https://gba.alexisrs.dev/",
        title: { en: "Web emulator with AI control via MCP", es: "Emulador web con control por IA vía MCP" },
        bullets: [
          { en: "Developed an MCP server in Node.js that, through a WebSocket bridge, lets vision-capable AI agents capture the screen, press buttons, advance the game, and pause it, over stdio locally or Streamable HTTP remotely.", es: "Desarrollé un servidor MCP en Node.js que, mediante un puente WebSocket, permite a agentes de IA con visión capturar la pantalla, presionar botones, avanzar el juego y pausarlo, por stdio en local o Streamable HTTP en remoto." },
        ],
      },
    ],
  },
  {
    id: "experience",
    heading: { en: "Professional experience", es: "Experiencia profesional" },
    entries: [
      {
        org: "Inverater",
        title: { en: "Full-Stack Software Engineer", es: "Full-Stack Software Engineer" },
        place: { en: "Monterrey, Mexico", es: "Monterrey, México" },
        dates: { en: "Oct 2024 – Sep 2026", es: "Oct 2024 – Sep 2026" },
        bullets: [
          { en: "Developed Inverater’s platform to enable the SOFIPO to raise funds through SPEI bank transfers and Stripe card payments.", es: "Desarrollé la plataforma de Inverater para que la SOFIPO captara fondos con transferencias SPEI y pagos con tarjeta mediante Stripe." },
          { en: "Implemented referral purchase links with payments via Stripe or transfers to an STP CLABE account. Migrated the checkout and deposit flows to the STP REST API.", es: "Desarrollé enlaces de compra para referidos con pagos mediante Stripe o transferencias a una CLABE de STP. Migré el checkout y los flujos de depósito a la API REST de STP." },
          { en: "Optimized the Inverpay integration with SQL Server stored procedures. Moving complex queries from Ruby into the database cut response times by more than 50%.", es: "Optimicé la integración con Inverpay mediante procedimientos almacenados en SQL Server. Trasladar las consultas complejas de Ruby a la base de datos redujo los tiempos de respuesta en más de un 50%." },
          { en: "Took part in migrating the backend from Ruby on Rails to Go microservices and in integrating Inverater users with Inverpay.", es: "Participé en la migración del back-end de Ruby on Rails a microservicios en Go y en la integración de los usuarios de Inverater con Inverpay." },
          { en: "Grew from frontend development into full-stack and DevOps responsibilities. Worked with two developers to take an MVP inherited from an external team to production.", es: "Evolucioné de desarrollador front-end a responsable del desarrollo full-stack y de DevOps. Junto con dos desarrolladores, llevé a producción el MVP recibido de un equipo externo." },
          { en: "Integrated the Truora KYC API for identity verification using an INE (Mexican national ID), a facial photo, and proof of address.", es: "Integré la API KYC de Truora para la verificación de identidad mediante INE, fotografía facial y comprobante de domicilio." },
          { en: "Managed NGINX with TLS, Docker containers, and AWS services. Migrated the infrastructure from AWS to a VPS, cutting monthly hosting costs by 57.5%, and updated the CI/CD pipeline to target the new host.", es: "Administré NGINX con TLS, contenedores Docker y servicios de AWS. Migré la infraestructura de AWS a un VPS, reduje los costos mensuales de alojamiento un 57.5% y actualicé el pipeline de CI/CD para el nuevo servidor." },
          { en: "Prepared the system to apply for PCI DSS certification, following its guidelines.", es: "Preparé el sistema para solicitar la certificación PCI DSS, siguiendo sus lineamientos." },
        ],
      },
      {
        org: "Plebes DAO",
        href: "https://github.com/PLEBES-DAO/Plebes",
        title: { en: "Blockchain Frontend Developer", es: "Blockchain Frontend Developer" },
        place: { en: "Remote, Mexico", es: "Remoto, México" },
        dates: { en: "Dec 2024 – Jun 2025", es: "Dic 2024 – Jun 2025" },
        bullets: [
          { en: "Built the multichain deposit interface with asset and network selection, minimum amounts, a QR code, and transaction tracking.", es: "Desarrollé la interfaz de depósitos multichain con selección de activo y red, montos mínimos, código QR y seguimiento de transacciones." },
          { en: "Integrated the ICP-to-ckBTC swap with ICPSwap and the Bioniq wallet, from approval through withdrawal.", es: "Integré la conversión de ICP a ckBTC con ICPSwap y la wallet Bioniq, desde la aprobación hasta el retiro." },
        ],
      },
    ],
  },
  {
    id: "other",
    heading: { en: "Other projects", es: "Otros proyectos" },
    entries: [
      {
        org: "ArtisanalBrew",
        href: "https://github.com/AlejoReyna/ArtisanalBrew",
        title: { en: "Online store with Ethereum payments", es: "Tienda en línea con pagos en Ethereum" },
        dates: { en: "Apr 2026 – Sep 2026", es: "Abr 2026 – Sep 2026" },
        bullets: [
          { en: "Built REST APIs with C#/.NET and ASP.NET Core, PostgreSQL with Entity Framework Core, and on-chain payment verification before processing orders. Deployed with GitHub Actions to Azure Container Apps.", es: "Construí APIs REST con C#/.NET y ASP.NET Core, PostgreSQL con Entity Framework Core y verificación del pago en la blockchain antes de procesar cada pedido. Desplegué con GitHub Actions en Azure Container Apps." },
        ],
      },
      {
        org: "Monetta",
        href: "https://monetta.mx/",
        title: { en: "E-commerce platform", es: "Plataforma de comercio electrónico" },
        bullets: [
          { en: "Integrated the Shopify Customer Account API and native checkout (Swift and Kotlin). Deployed an orders API (Node.js, TypeScript, PostgreSQL) with idempotent webhooks, validated the cart with Playwright, and added Flutter tests to GitHub Actions.", es: "Integré la Customer Account API de Shopify y el checkout nativo (Swift y Kotlin). Desplegué una API de pedidos (Node.js, TypeScript, PostgreSQL) con webhooks idempotentes, validé el carrito con Playwright y agregué tests de Flutter a GitHub Actions." },
        ],
      },
    ],
  },
];

export const CV_SKILLS: { label: Localized; items: Localized }[] = [
  { label: { en: "AI and LLM", es: "IA y LLM" }, items: { en: "Tool use and MCP (stdio and Streamable HTTP), Claude Agent SDK, Antigravity SDK, OpenAI-compatible APIs, DeepEval, vLLM, open-weight model serving, prompt engineering, cost and failure guardrails", es: "Tool use y MCP (stdio y Streamable HTTP), Claude Agent SDK, Antigravity SDK, APIs compatibles con OpenAI, DeepEval, vLLM, servir modelos de pesos abiertos, prompt engineering, controles de costo y de fallas" } },
  { label: { en: "Languages and frameworks", es: "Lenguajes y frameworks" }, items: { en: "Python, TypeScript, C#/.NET, Go, ASP.NET Core, Vue, React, Node.js, Flutter", es: "Python, TypeScript, C#/.NET, Go, ASP.NET Core, Vue, React, Node.js, Flutter" } },
  { label: { en: "Data and integrations", es: "Datos e integraciones" }, items: { en: "SQL, SQL Server, PostgreSQL, DynamoDB, stored procedures, REST APIs, JSON payloads, webhooks, payment flows", es: "SQL, SQL Server, PostgreSQL, DynamoDB, procedimientos almacenados, APIs REST, payloads JSON, webhooks, flujos de pago" } },
  { label: { en: "Testing and CI/CD", es: "Pruebas y CI/CD" }, items: { en: "Git, GitHub Actions, Azure Pipelines, AWS CodeDeploy, Playwright", es: "Git, GitHub Actions, Azure Pipelines, AWS CodeDeploy, Playwright" } },
  { label: { en: "Cloud and infrastructure", es: "Nube e infraestructura" }, items: { en: "AWS (Lambda, EC2, RDS, S3, CDK, SDK), Azure, Linux, Docker, Kubernetes, Helm, NGINX, Terraform, Prometheus, Grafana", es: "AWS (Lambda, EC2, RDS, S3, CDK, SDK), Azure, Linux, Docker, Kubernetes, Helm, NGINX, Terraform, Prometheus, Grafana" } },
  { label: { en: "Languages", es: "Idiomas" }, items: { en: "Native Spanish; professional working proficiency in English (TOEFL ITP B2+)", es: "Español nativo; inglés profesional (TOEFL ITP B2+)" } },
];

export const CV_EDUCATION = {
  school: "Universidad Autónoma de Nuevo León (UANL)",
  place: { en: "San Nicolás de los Garza, Mexico", es: "San Nicolás de los Garza, México" },
  program: { en: "Software Technology Engineering — School of Mechanical and Electrical Engineering (FIME)", es: "Ingeniería en Tecnología de Software — Facultad de Ingeniería Mecánica y Eléctrica (FIME)" },
  graduation: { en: "Expected graduation: 2027", es: "Egreso esperado: 2027" },
};

export const CV_CERTIFICATIONS: { name: string; href: string; note: Localized }[] = [
  { name: "AWS Certified AI Practitioner", href: "https://www.credly.com/badges/a58ebe0a-da77-4ffe-8499-3d46b84b2059/public_url", note: { en: "Valid through July 2029", es: "Vigente hasta julio de 2029" } },
  { name: "AWS Certified Cloud Practitioner", href: "https://www.credly.com/badges/40beddae-6b84-42af-a691-3e76dde659b4/public_url", note: { en: "Valid through November 2029", es: "Vigente hasta noviembre de 2029" } },
];
