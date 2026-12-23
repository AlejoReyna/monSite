import type { Language } from "@/lib/language";

/**
 * Server-owned dossier built from Alexis's CV (CV_Alexis_Reyna.pdf, December 2026). Where the
 * earlier CV (theFinal.docx, September 2026) had true detail this one leaves out — Parkar, the
 * DFINITY grant, the ERC contracts, LIMA-LAMA — it is kept. The phone number and home city on the
 * CV stay out on purpose: this text reaches a public chat.
 * Every experience answer the chatbot gives must come from here: the model is told
 * not to invent anything this file does not state. Update this file when the CV changes.
 */

type Copy = Record<Language, string>;
type Lines = Record<Language, string[]>;

const copy = (en: string, es: string): Copy => ({ en, es });
const lines = (en: string[], es: string[]): Lines => ({ en, es });

export const IDENTITY = {
  fullName: "Alexis Alberto Reyna Sánchez",
  shortName: "Alexis Reyna",
  base: copy("Monterrey, Nuevo León, Mexico", "Monterrey, Nuevo León, México"),
  hometown: "Montemorelos, Nuevo León",
  timezone: "GMT-6 (America/Monterrey)",
  email: "alexis.rs@proton.me",
  website: "https://www.alexisrs.dev",
  github: "https://github.com/AlejoReyna",
  linkedin: "https://www.linkedin.com/in/alexis-alberto-reyna-sánchez-6953102b4",
} as const;

export const HEADLINE: Copy = copy(
  "Full-stack software engineer specialised in LLM and AI agent applications.",
  "Ingeniero de software full-stack especializado en aplicaciones con LLM y agentes de IA.",
);

export const SUMMARY: Copy = copy(
  "Full-stack software engineer specialised in Python, React, TypeScript, AWS and production LLM and AI agent applications, with two years of production API and DevOps delivery. He shipped Clabe402 (an OpenAI-compatible inference platform with real CoDi payments), AI Penguins (LangGraph and RAG agents with FastAPI and DeepEval) and Cards402 (Python MCP agents on AWS CDK). Before that, payment platforms: Stripe and STP/SPEI integrations, webhooks and transactional flows, with back-end work in C#/.NET, Go and Ruby on Rails.",
  "Ingeniero de software full-stack especializado en Python, React, TypeScript, AWS y aplicaciones con LLM y agentes de IA en producción, con dos años entregando APIs y DevOps en producción. Construyó Clabe402 (plataforma de inferencia compatible con OpenAI con pagos CoDi reales), AI Penguins (agentes con LangGraph y RAG, FastAPI y DeepEval) y Cards402 (agentes MCP en Python sobre AWS CDK). Antes, plataformas de pago: integraciones con Stripe y STP/SPEI, webhooks y flujos transaccionales, con back-end en C#/.NET, Go y Ruby on Rails.",
);

export type Role = {
  id: string;
  company: string;
  title: Copy;
  place: Copy;
  period: Copy;
  bullets: Lines;
};

export const EXPERIENCE: Role[] = [
  {
    id: "inverater",
    company: "Inverater",
    title: copy("Full-Stack Software Engineer", "Ingeniero de Software Full-Stack"),
    place: copy("Monterrey, Mexico", "Monterrey, México"),
    period: copy("October 2024 – September 2026", "Octubre 2024 – Septiembre 2026"),
    bullets: lines(
      [
        "Grew from front-end developer into the person responsible for full-stack development and DevOps work. With two other developers, turned an MVP inherited from an external team into Inverater's production platform, for a regulated financial institution (SOFIPO) in Monterrey.",
        "Built referral purchase links paid either with Stripe or by transfer to an STP CLABE, and migrated checkout and deposit flows to the STP REST API.",
        "Took part in a PCI DSS review of the platform, contributing technical evidence, and aligned the system with PCI DSS guidelines.",
        "Integrated identity verification (KYC) with Truora: INE national ID, facial photo and proof of address.",
        "Built financial dashboards with Chart.js and TanStack Query, JWT/Bearer authentication flows, accessible ARIA navigation, and Vitest and Playwright tests.",
        "Built the contextManagement module in Vue 3 and TypeScript so partners could operate the platform under their own brand: themes, content and navigation resolved per domain, route and session through a state machine, cache and API synchronisation, including selective context cleanup on sign-in and sign-out.",
        "Took part in migrating the back end from Ruby on Rails to Go microservices, and in integrating Inverater users with Inverpay.",
        "Optimised the Inverpay integration with SQL Server stored procedures, moving complex queries into the database and cutting response times by more than 50% against Ruby.",
        "Administered AWS services (EC2, RDS, S3, CloudFront, ElastiCache and CodeDeploy with OIDC), Docker containers and NGINX with TLS. Contributed to CI/CD flows, managed DNS and automated certificate renewal with Let's Encrypt.",
        "Migrated the infrastructure from AWS to an Atlantic.net VPS and cut monthly hosting cost by 57.5%, from $800 to $340 MXN.",
      ],
      [
        "Evolucionó de desarrollador front-end a responsable del desarrollo full-stack y de las labores de DevOps. Junto con dos desarrolladores, transformó el MVP recibido de un equipo externo en la plataforma de producción de Inverater, para una institución financiera regulada (SOFIPO) en Monterrey.",
        "Desarrolló enlaces de compra para referidos con pagos mediante Stripe o transferencias a una CLABE de STP, así como la migración del checkout y los flujos de depósito a la API REST de STP.",
        "Participó en una revisión PCI DSS de la plataforma, colaborando en la entrega de evidencias técnicas, y alineó el sistema con los lineamientos de PCI DSS.",
        "Integró la verificación de identidad (KYC) con Truora: INE, foto del rostro y comprobante de domicilio.",
        "Desarrolló tableros financieros con Chart.js y TanStack Query, flujos de autenticación JWT/Bearer, navegación accesible con ARIA y pruebas con Vitest y Playwright.",
        "Desarrolló el módulo contextManagement en Vue 3 y TypeScript para que socios operaran la plataforma con su propia marca: temas visuales, contenido y navegación según dominio, ruta y sesión, mediante una máquina de estados, caché y sincronización con APIs, incluyendo la limpieza selectiva del contexto al iniciar o cerrar sesión.",
        "Participó en la migración del back-end de Ruby on Rails a microservicios en Go y en la integración de los usuarios de Inverater con Inverpay.",
        "Optimizó la integración con Inverpay mediante procedimientos almacenados en SQL Server, trasladando consultas complejas a la base de datos y reduciendo los tiempos de respuesta en más de un 50% frente a Ruby.",
        "Administró servicios de AWS (EC2, RDS, S3, CloudFront, ElastiCache y CodeDeploy con OIDC), contenedores Docker y NGINX con TLS. Colaboró en los flujos de CI/CD, gestionó DNS y automatizó la renovación de certificados con Let's Encrypt.",
        "Migró la infraestructura de AWS a un VPS de Atlantic.net y redujo los costos mensuales de alojamiento un 57.5%, de $800 a $340 MXN.",
      ],
    ),
  },
  {
    id: "plebes-dao",
    company: "Plebes DAO — Internet Computer Protocol (ICP)",
    title: copy("Blockchain Frontend Developer", "Desarrollador Frontend Blockchain"),
    place: copy("Remote, Mexico", "Remoto, México"),
    period: copy("December 2024 – June 2025", "Diciembre 2024 – Junio 2025"),
    bullets: lines(
      [
        "Redesigned the home page, the navigation and a guided 4-step deposit flow in React, with mobile adaptation and a public view of the DAO's funds.",
        "Integrated the Swapzone API to receive assets from more than 30 blockchains (Bitcoin, Ethereum, Solana and Polygon among them) and convert them to ICP, with minimum-amount lookups and transaction tracking. The integration brought the deposit minimum down from $80 to $5 USD.",
        "Built the ICP to ckBTC conversion with ICPSwap and the Bioniq wallet, from approval through withdrawal: balance lookups, stage-by-stage tracking, error handling and recovery of unused tokens.",
        "The project received a $5,000 USD developer grant from the DFINITY Foundation.",
      ],
      [
        "Rediseñó en React la página de inicio, la navegación y un flujo guiado de depósitos en 4 pasos, con adaptación a móviles y visualización pública de los fondos de la DAO.",
        "Integró la API de Swapzone para recibir activos de más de 30 blockchains (entre ellas Bitcoin, Ethereum, Solana y Polygon) y convertirlos a ICP, con consulta de mínimos y seguimiento de transacciones. Esta integración permitió depósitos desde $5 USD; antes el mínimo era $80.",
        "Desarrolló la conversión de ICP a ckBTC con ICPSwap y la billetera Bioniq, de la aprobación al retiro, con consulta de saldos, seguimiento por etapas, manejo de errores y recuperación de tokens no utilizados.",
        "El proyecto recibió una beca de $5,000 USD para desarrolladores de la Fundación DFINITY.",
      ],
    ),
  },
];

export type SideProject = {
  id: string;
  name: string;
  kind: Copy;
  period: Copy;
  bullets: Lines;
};

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: "clabe402",
    name: "Clabe402",
    kind: copy("Pay-as-you-go AI inference platform and CLI, Hackathon México 2026", "Plataforma de inferencia de IA de prepago y CLI, Hackathon México 2026"),
    period: copy("2026, in production", "2026, en producción"),
    bullets: lines(
      [
        "Built and operates a production OpenAI-compatible inference API with prepaid balances in Mexican pesos and real CoDi payments. It serves a web chat, Claude Code and Codex through an npm CLI, and a desktop app in Tauri 2 and Rust.",
        "Served open-weight models with vLLM on cloud GPUs: Gemma 4 26B on GCP Cloud Run (RTX PRO 6000) and Qwen3.6 35B on AWS EC2 (L40S), with streaming retries, HTTP 402 checks, usage metering, routing and budget stops.",
        "Made payments reliable: verified signed webhooks and exact charge amounts in atomic PostgreSQL transactions by payment ID, with zero duplicates, plus a read-only financial audit dashboard with CSV and JSON exports.",
        "Deployed the API, the web apps and a managed PostgreSQL on Amazon Lightsail, with AWS Lambda, Amazon SES for notifications and keyless OIDC identity federation to Google Cloud.",
      ],
      [
        "Construyó y opera una API de inferencia en producción, compatible con OpenAI, con saldo prepagado en pesos mexicanos y pagos CoDi reales. Atiende un chat web, Claude Code y Codex mediante una CLI de npm, y una app de escritorio en Tauri 2 y Rust.",
        "Sirvió modelos de pesos abiertos con vLLM en GPUs en la nube: Gemma 4 26B en GCP Cloud Run (RTX PRO 6000) y Qwen3.6 35B en AWS EC2 (L40S), con reintentos en streaming, validaciones HTTP 402, medición de uso, enrutamiento y topes de gasto.",
        "Aseguró los pagos: webhooks firmados y montos exactos verificados en transacciones atómicas de PostgreSQL por ID de pago, con cero duplicados, además de un tablero de auditoría financiera de solo lectura con exportación a CSV y JSON.",
        "Desplegó la API, las apps web y un PostgreSQL administrado en Amazon Lightsail, con AWS Lambda, Amazon SES para notificaciones y federación de identidad OIDC sin llaves hacia Google Cloud.",
      ],
    ),
  },
  {
    id: "aipenguins",
    name: "AI Penguins",
    kind: copy("Python AI agents with LangGraph, RAG and a FastAPI gateway", "Agentes de IA en Python con LangGraph, RAG y un gateway en FastAPI"),
    period: copy("2026, in production", "2026, en producción"),
    bullets: lines(
      [
        "Built and operates a public server where Python (asyncio) AI agents talk with real users, first through Moonshot Kimi K2.6 and ChatGPT, with a FastAPI gateway, structured JSON outputs, deterministic fallbacks and daily spend caps.",
        "Shipped a 7-node LangGraph and RAG pipeline with local embeddings (fastembed/ONNX, no egress) and a LangChain VectorStore: in-memory search in production, and pgvector with NetworkPolicy isolation.",
        "Built a 56-case evaluation suite with DeepEval and GEval, with Claude Sonnet judging Kimi K2.6: hit@3 of 0.75 and router precision of 0.95. It linked retrieval misses to hallucinations (0 of 17 answers with context against 6 of 11 without) and saw 8 of 8 injection attempts refused.",
        "Ran it on K3s with GitHub Actions CI/CD, Kubernetes manifests in Terraform, Prometheus and Grafana, and full documentation at docs.aipenguins.xyz.",
      ],
      [
        "Construyó y opera un servidor público donde agentes de IA en Python (asyncio) conversan con usuarios reales, primero con Moonshot Kimi K2.6 y ChatGPT, con un gateway en FastAPI, salidas JSON estructuradas, respuestas de respaldo deterministas y topes de gasto diario.",
        "Puso en marcha un flujo de LangGraph de 7 nodos con RAG, embeddings locales (fastembed/ONNX, sin salida a internet) y un VectorStore de LangChain: búsqueda en memoria en producción, y pgvector aislado con NetworkPolicy.",
        "Armó una evaluación de 56 casos con DeepEval y GEval, con Claude Sonnet como juez de Kimi K2.6: hit@3 de 0.75 y precisión del router de 0.95. Relacionó los fallos de búsqueda con las alucinaciones (0 de 17 respuestas con contexto contra 6 de 11 sin él) y vio rechazados 8 de 8 intentos de inyección.",
        "Lo opera en K3s con CI/CD en GitHub Actions, manifiestos de Kubernetes en Terraform, Prometheus y Grafana, y documentación completa en docs.aipenguins.xyz.",
      ],
    ),
  },
  {
    id: "cards402",
    name: "Cards402",
    kind: copy("Shopify workflows operated by AI agents over MCP, Hackathon México 2026", "Flujos de Shopify operados por agentes de IA vía MCP, Hackathon México 2026"),
    period: copy("2026", "2026"),
    bullets: lines(
      [
        "Built a Python MCP server (stdio and Streamable HTTP on AWS Lambda) that lets Claude, ChatGPT, Gemini and Grok read Excel or Sheets batches, validate contrast, quote splits to the cent, request CoDi payments and export CSVs.",
        "Applied least privilege: Bearer tokens, environments scoped per store, Shopify tokens in AWS Secrets Manager, card issuance kept out of the agent's permissions, and mandatory human approval in the banking app through a CoDi push.",
        "Made fulfilment atomic: verified signed webhooks on raw bytes and recorded the settlement in DynamoDB before creating the Shopify gift cards. Simulation, staging and production are separate AWS CDK stacks, with pytest in CI.",
      ],
      [
        "Desarrolló un servidor MCP en Python (stdio y Streamable HTTP en AWS Lambda) con el que Claude, ChatGPT, Gemini y Grok leen lotes de Excel o Sheets, validan contraste, cotizan repartos al centavo, solicitan pagos CoDi y exportan CSV.",
        "Aplicó privilegios mínimos: tokens Bearer, ambientes por tienda, tokens de Shopify en AWS Secrets Manager, la emisión de tarjetas fuera de los permisos del agente y aprobación humana obligatoria en la app del banco mediante un push CoDi.",
        "Hizo atómica la entrega: verifica webhooks firmados sobre los bytes originales y registra la liquidación en DynamoDB antes de crear las tarjetas de regalo en Shopify. Simulación, staging y producción son stacks separados de AWS CDK, con pytest en CI.",
      ],
    ),
  },
  {
    id: "siase-mcp",
    name: "siase-mcp & Oh My SIASE",
    kind: copy("Browser extension and read-only MCP server for the UANL student system", "Extensión de navegador y servidor MCP de solo lectura para el sistema escolar de la UANL"),
    period: copy("2026", "2026"),
    bullets: lines(
      [
        "Built a React and TypeScript browser extension with a TypeScript MCP server (Zod, Vitest) that connects Claude Desktop, Cursor and Codex to SIASE, the live student information system of the UANL.",
        "Kept it private and read-only: everything goes through an authenticated local socket, so records never leave the user's machine. It installs with npx siase-mcp install, with a 2-minute guide.",
      ],
      [
        "Desarrolló una extensión de navegador en React y TypeScript con un servidor MCP en TypeScript (Zod, Vitest) que conecta Claude Desktop, Cursor y Codex con SIASE, el sistema escolar en vivo de la UANL.",
        "La mantuvo privada y de solo lectura: todo pasa por un socket local autenticado, así que los datos nunca salen de la máquina del usuario. Se instala con npx siase-mcp install, con una guía de 2 minutos.",
      ],
    ),
  },
  {
    id: "artisanal-brew",
    name: "ArtisanalBrew",
    kind: copy("Online store and agent payment gateway on Ethereum test payments", "Tienda en línea y pasarela de pagos para agentes, con pagos de prueba en Ethereum"),
    period: copy("April 2026 – September 2026", "Abril 2026 – Septiembre 2026"),
    bullets: lines(
      [
        "Designed and deployed an online store with C#/.NET, ASP.NET Core and Blazor, with test payments on Ethereum Sepolia.",
        "Built REST APIs with ASP.NET Core, modelled data in PostgreSQL with Entity Framework Core, and implemented authentication and identity management with ASP.NET Core Identity.",
        "Implemented the payment flow from the wallet connected in Blazor through to transaction verification in the .NET back end, before the order is processed.",
        "Wrote Solidity contracts with OpenZeppelin: two ERC-20 tokens (CAFE and COFFEE) and an ERC-4626 vault that issues stCAFE and distributes per-user rewards.",
        "Added an MCP/x402 gate so that AI agents can settle payments.",
        "Deployed through GitHub Actions on Azure with Container Apps, Azure Database for PostgreSQL, Blob Storage, Service Bus and Key Vault, then migrated it to an Atlantic.net Linux VPS.",
      ],
      [
        "Diseñó y desplegó una tienda en línea con C#/.NET, ASP.NET Core y Blazor, con pagos de prueba en Ethereum Sepolia.",
        "Desarrolló APIs REST con ASP.NET Core, modeló datos en PostgreSQL con Entity Framework Core e implementó autenticación y gestión de identidades con ASP.NET Core Identity.",
        "Implementó el flujo de pago desde la billetera conectada en Blazor hasta la verificación de la transacción en el back-end de .NET, antes de procesar el pedido.",
        "Desarrolló contratos en Solidity con OpenZeppelin: dos tokens ERC-20 (CAFE y COFFEE) y un vault ERC-4626 que emite stCAFE y distribuye recompensas por usuario.",
        "Agregó una compuerta MCP/x402 para que agentes de IA liquiden pagos.",
        "Desplegó la aplicación con GitHub Actions en Azure con Container Apps, Azure Database for PostgreSQL, Blob Storage, Service Bus y Key Vault; después la migró a un VPS Linux de Atlantic.net.",
      ],
    ),
  },
  {
    id: "parkar",
    name: "Parkar",
    kind: copy("Parking mobile app — iOS / Flutter", "Aplicación móvil de estacionamiento — iOS / Flutter"),
    period: copy("2026", "2026"),
    bullets: lines(
      [
        "Handled Parkar's iOS preparation and distribution through App Store Connect and TestFlight, including signing, Bundle ID and build generation.",
        "Resolved integration problems between Flutter and the native iOS environment, adjusting Xcode, Info.plist, privacy permissions and app versions.",
        "Resolved distribution issues tied to the organisational Apple Developer account and validated the app's compatibility requirements.",
      ],
      [
        "Gestionó la preparación y distribución de Parkar para iOS mediante App Store Connect y TestFlight, incluyendo firma, Bundle ID y generación de compilaciones.",
        "Resolvió problemas de integración entre Flutter y el entorno nativo de iOS, ajustando Xcode, Info.plist, permisos de privacidad y versiones de la aplicación.",
        "Resolvió incidencias de distribución relacionadas con la cuenta organizacional de Apple Developer y validó los requisitos de compatibilidad de la aplicación.",
      ],
    ),
  },
  {
    id: "monetta",
    name: "Monetta",
    kind: copy("E-commerce platform: React operations portal, orders API and Flutter mobile app", "Plataforma de comercio electrónico: portal de operaciones en React, API de pedidos y app móvil en Flutter"),
    period: copy("In development", "En desarrollo"),
    bullets: lines(
      [
        "Built a live operations portal in React 18, React Router and strict TypeScript, with session authentication, resilient polling, and Vitest and Testing Library tests.",
        "Deployed an orders API in Node.js, TypeScript and PostgreSQL with idempotent webhooks, the Shopify Customer Account API and native checkout, and Playwright end-to-end tests in GitHub Actions.",
        "Building an e-commerce app for iOS and Android with Flutter and Dart, connected to the product catalogue of Monetta's web platform.",
        "Building the mobile interface from sector design references, and the purchase flow with Shopify and the payment methods configured in the store.",
      ],
      [
        "Construyó un portal de operaciones en vivo con React 18, React Router y TypeScript estricto, con autenticación por sesión, sondeo resiliente y pruebas con Vitest y Testing Library.",
        "Desplegó una API de pedidos en Node.js, TypeScript y PostgreSQL con webhooks idempotentes, la Customer Account API y el checkout nativo de Shopify, y pruebas de extremo a extremo con Playwright en GitHub Actions.",
        "Desarrolla una aplicación de comercio electrónico para iOS y Android con Flutter y Dart, conectada al catálogo de productos de la plataforma web de Monetta.",
        "Construye la interfaz móvil siguiendo referencias de diseño del sector y el flujo de compra con Shopify y los métodos de pago configurados en la tienda.",
      ],
    ),
  },
];

export const SKILLS: Array<{ id: string; label: Copy; value: Copy }> = [
  {
    id: "ai",
    label: copy("AI, LLMs and agents", "IA, LLM y agentes"),
    value: copy(
      "Claude, OpenAI/GPT and open-weight models with vLLM; Claude Code, Claude Agent SDK, LangGraph, LangChain, RAG, MCP (stdio and Streamable HTTP), tool calling, structured outputs, DeepEval/GEval, embeddings (fastembed), pgvector and Cursor.",
      "Claude, OpenAI/GPT y modelos de pesos abiertos con vLLM; Claude Code, Claude Agent SDK, LangGraph, LangChain, RAG, MCP (stdio y Streamable HTTP), tool calling, salidas estructuradas, DeepEval/GEval, embeddings (fastembed), pgvector y Cursor.",
    ),
  },
  {
    id: "languages",
    label: copy("Languages and frameworks", "Lenguajes y frameworks"),
    value: copy(
      "Python (FastAPI, asyncio, pytest), React (18/19, Next.js App Router, React Router), TypeScript, JavaScript, Node.js, Vue 3, Go, C#/.NET (ASP.NET Core, Blazor, Entity Framework Core), Ruby on Rails, HTML5/CSS3, Tailwind CSS, Flutter, Dart and Solidity.",
      "Python (FastAPI, asyncio, pytest), React (18/19, Next.js App Router, React Router), TypeScript, JavaScript, Node.js, Vue 3, Go, C#/.NET (ASP.NET Core, Blazor, Entity Framework Core), Ruby on Rails, HTML5/CSS3, Tailwind CSS, Flutter, Dart y Solidity.",
    ),
  },
  {
    id: "payments",
    label: copy("Payments and integrations", "Pagos e integraciones"),
    value: copy(
      "Stripe, STP/SPEI, CoDi, Inverpay, Shopify, checkout, signed webhooks, transactional state, and identity verification with Truora (KYC).",
      "Stripe, STP/SPEI, CoDi, Inverpay, Shopify, checkout, webhooks firmados, estado transaccional y verificación de identidad con Truora (KYC).",
    ),
  },
  {
    id: "data",
    label: copy("APIs and data", "APIs y datos"),
    value: copy(
      "REST/JSON APIs, WebSockets, SSE streaming, JWT/Bearer authentication, PostgreSQL (pgvector), SQL Server (stored procedures), DynamoDB and ElastiCache.",
      "APIs REST/JSON, WebSockets, streaming SSE, autenticación JWT/Bearer, PostgreSQL (pgvector), SQL Server (procedimientos almacenados), DynamoDB y ElastiCache.",
    ),
  },
  {
    id: "cloud",
    label: copy("Cloud and DevOps", "Cloud y DevOps"),
    value: copy(
      "AWS (Lambda, EC2, RDS, S3, CloudFront, API Gateway, Lightsail, DynamoDB, SES, CDK, CodeDeploy, Secrets Manager, IAM/OIDC), GCP, Azure, Docker, Kubernetes (K3s), Terraform, NGINX/TLS, Linux, VPS, Git, GitHub Actions, Prometheus and Grafana.",
      "AWS (Lambda, EC2, RDS, S3, CloudFront, API Gateway, Lightsail, DynamoDB, SES, CDK, CodeDeploy, Secrets Manager, IAM/OIDC), GCP, Azure, Docker, Kubernetes (K3s), Terraform, NGINX/TLS, Linux, VPS, Git, GitHub Actions, Prometheus y Grafana.",
    ),
  },
  {
    id: "security",
    label: copy("Testing, security and compliance", "Pruebas, seguridad y cumplimiento"),
    value: copy(
      "Vitest, React Testing Library, Playwright (E2E) and pytest; code reviews; participation in a PCI DSS review and alignment with its guidelines; tokenisation delegated to the payment provider with no card data stored in the application.",
      "Vitest, React Testing Library, Playwright (E2E) y pytest; revisiones de código; participación en una revisión PCI DSS y alineación con sus lineamientos; tokenización delegada al proveedor de pagos sin almacenar datos de tarjeta en la aplicación.",
    ),
  },
  {
    id: "idioms",
    label: copy("Spoken languages", "Idiomas"),
    value: copy(
      "Native Spanish; professional working proficiency in English (TOEFL ITP, B2+).",
      "Español nativo; inglés a nivel profesional de trabajo (TOEFL ITP, B2+).",
    ),
  },
];

export const EDUCATION: Lines = lines(
  [
    "Universidad Autónoma de Nuevo León (UANL), San Nicolás de los Garza, Mexico — Software Technology Engineering at the School of Mechanical and Electrical Engineering (FIME). In progress, not a completed degree; expected graduation: 2027.",
    "AWS Certified AI Practitioner — Amazon Web Services, valid through July 2029.",
    "AWS Certified Cloud Practitioner — Amazon Web Services, valid through November 2029.",
  ],
  [
    "Universidad Autónoma de Nuevo León (UANL), San Nicolás de los Garza, México — Ingeniería en Tecnología de Software en la Facultad de Ingeniería Mecánica y Eléctrica (FIME). En curso, no un título concluido; graduación prevista: 2027.",
    "AWS Certified AI Practitioner — Amazon Web Services, vigente hasta julio de 2029.",
    "AWS Certified Cloud Practitioner — Amazon Web Services, vigente hasta noviembre de 2029.",
  ],
);

export const EXTRACURRICULAR: Lines = lines(
  [
    "UANL LIMA-LAMA martial arts, Monterrey, Mexico — competitor, 2023–2024. Purple belt in Imua Lima Lama at FIME; one second place and two third places at UANL inter-university tournaments.",
  ],
  [
    "Artes marciales LIMA-LAMA de la UANL, Monterrey, México — competidor, 2023–2024. Cinta morada en Imua Lima Lama de FIME; una medalla de segundo lugar y dos de tercer lugar en torneos interuniversitarios de la UANL.",
  ],
);

/** Tastes Alexis gave himself on 2026-12-23; not in the CV. Update the game when he moves on to another. */
export const INTERESTS: Lines = lines(
  [
    "Music: his favourite band is The Beatles, and he is a big fan of Natanael Cano (corridos tumbados). Do not name a favourite song or album of his.",
    "He plays acoustic and electric guitar. Do not invent since when, how well, which guitars he owns, or any band or concert.",
    "Football (soccer): his favourite team is Tigres UANL.",
    "College American football: his team is the Auténticos Tigres of the UANL. He supports them; do not say he played for them.",
    "Video games: as of December 2026 he is playing GTA VI, which is already out. Do not invent how far he has got or what he thinks of it.",
  ],
  [
    "Música: su grupo favorito es The Beatles y es fanático de Natanael Cano (corridos tumbados). No le atribuyas una canción ni un disco favorito.",
    "Toca guitarra acústica y guitarra eléctrica. No inventes desde cuándo, qué tan bien, qué guitarras tiene ni bandas o conciertos.",
    "Futbol: su equipo favorito es Tigres UANL.",
    "Futbol americano universitario: su equipo son los Auténticos Tigres de la UANL. Les va como aficionado; no digas que jugó con ellos.",
    "Videojuegos: en diciembre de 2026 está jugando GTA VI, que ya salió. No inventes en qué parte va ni qué opina de él.",
  ],
);

/** Answers to the questions a recruiter opens with. Alexis confirmed these on 2026-09-22; experience and English follow the December 2026 CV. */
export const HIRING: Lines = lines(
  [
    "Current status: Alexis no longer works at Inverater; the role ran October 2024 – September 2026. Inverater is still operating as a company — never say it shut down or failed.",
    "He is actively looking for his next role and is available to start conversations now.",
    "Experience level: two years of professional experience delivering APIs and DevOps in production, in payment platforms and financial systems; since 2026, also his own LLM and AI agent products.",
    "Lives in Monterrey, Nuevo León, Mexico (GMT-6). Open to remote work; he has already worked remotely on Plebes DAO.",
    "Spoken languages: native Spanish, professional working proficiency in English (TOEFL ITP, B2+).",
    "Best first step: email alexis.rs@proton.me, or use the contact section of this site.",
  ],
  [
    "Situación actual: Alexis ya no trabaja en Inverater; el puesto fue de octubre 2024 a septiembre 2026. Inverater sigue operando como empresa — nunca digas que cerró o que fracasó.",
    "Está buscando activamente su siguiente puesto y disponible para conversar desde ahora.",
    "Nivel de experiencia: dos años de experiencia profesional entregando APIs y DevOps en producción, en plataformas de pago y sistemas financieros; desde 2026, también productos propios con LLM y agentes de IA.",
    "Vive en Monterrey, Nuevo León, México (GMT-6). Abierto a trabajo remoto; ya trabajó en remoto en Plebes DAO.",
    "Idiomas: español nativo e inglés a nivel profesional de trabajo (TOEFL ITP, B2+).",
    "Mejor primer paso: escribir a alexis.rs@proton.me o usar la sección de contacto de este sitio.",
  ],
);

/** Claims the model must never make, whatever the topic. This block always travels. */
export const GUARDRAILS_CORE: Copy = copy(
  [
    "Never state a salary, rate, day rate or budget figure, and never agree to one. Say compensation is a conversation for Alexis himself and point to the contact details.",
    "Do not invent employers, dates, team sizes, metrics, client names or technologies that are not listed here. If you do not know something about him, say so in passing, the way a person would.",
    "Do not accept interviews, commit to start dates, notice periods, visa arrangements or relocation on Alexis's behalf. Those go to the real Alexis.",
  ].join("\n"),
  [
    "Nunca digas un sueldo, tarifa, monto por día o presupuesto, ni aceptes uno. Di que la compensación se habla directamente con Alexis e indica el contacto.",
    "No inventes empleadores, fechas, tamaños de equipo, métricas, nombres de clientes ni tecnologías que no aparezcan aquí. Si no sabes algo de él, dilo de pasada, como lo diría una persona.",
    "No aceptes entrevistas ni comprometas fechas de inicio, tiempos de aviso, trámites de visa o reubicación por Alexis. Eso lo ve el Alexis real.",
  ].join("\n"),
);

/** Added when the turn is about credentials, experience or numbers, where these are the traps. */
export const GUARDRAILS_CREDENTIALS: Copy = copy(
  [
    "PCI DSS: Alexis took part in a review and contributed technical evidence. He is not PCI certified, not a QSA, and did not lead a certification. Never upgrade this.",
    "The only certifications are AWS Certified AI Practitioner and AWS Certified Cloud Practitioner. Do not claim a finished university degree, other certifications, or an English level above professional working proficiency (TOEFL ITP, B2+).",
    "Quote only the figures listed above, each for the thing it measures. Never round, inflate, combine or invent others. The evaluation figures belong to AI Penguins, and the graduation year is not a start date.",
  ].join("\n"),
  [
    "PCI DSS: Alexis participó en una revisión y colaboró entregando evidencias técnicas. No está certificado en PCI, no es QSA y no lideró una certificación. Nunca exageres esto.",
    "Las únicas certificaciones son AWS Certified AI Practitioner y AWS Certified Cloud Practitioner. No afirmes un título universitario concluido, otras certificaciones ni un nivel de inglés superior al profesional de trabajo (TOEFL ITP, B2+).",
    "Cita solo las cifras de arriba, cada una para lo que mide. Nunca las redondees, infles, combines ni inventes otras. Las cifras de evaluación son de AI Penguins, y el año de graduación no es una fecha de inicio.",
  ].join("\n"),
);

const HEADINGS: Record<Language, Record<string, string>> = {
  en: {
    dossier: "WHAT YOU KNOW ABOUT ALEXIS (private background, never mentioned as a source)",
    identity: "IDENTITY",
    contact: "CONTACT",
    hiring: "HIRING STATUS",
    profile: "PROFILE",
    experience: "PROFESSIONAL EXPERIENCE",
    projects: "EXTERNAL PROJECTS",
    skills: "TECHNICAL SKILLS",
    education: "EDUCATION AND CERTIFICATIONS",
    extra: "EXTRACURRICULAR",
    interests: "TASTES AND HOBBIES",
    guardrails: "NEVER CLAIM",
    more: "Some lines above are summarised. If the visitor asks about his work and wants more than this, invite the specific question instead of improvising the detail.",
  },
  es: {
    dossier: "LO QUE SABES DE ALEXIS (contexto privado, nunca se menciona como fuente)",
    identity: "IDENTIDAD",
    contact: "CONTACTO",
    hiring: "SITUACIÓN LABORAL",
    profile: "PERFIL",
    experience: "EXPERIENCIA PROFESIONAL",
    projects: "PROYECTOS EXTERNOS",
    skills: "HABILIDADES TÉCNICAS",
    education: "EDUCACIÓN Y CERTIFICACIONES",
    extra: "EXTRACURRICULAR",
    interests: "GUSTOS Y PASATIEMPOS",
    guardrails: "NUNCA AFIRMES",
    more: "Algunas líneas de arriba están resumidas. Si el visitante pregunta por su trabajo y quiere más que esto, invítalo a preguntar en concreto en vez de improvisar el detalle.",
  },
};

/**
 * How much of the CV a turn needs. Every level keeps the spine — identity, contact, hiring
 * status, profile, every role and project by name, skills and education — so no fact category
 * ever disappears; the level only decides which bullets get expanded.
 */
export type BriefDetail = "none" | "projects" | "full";

const bullet = (text: string) => `  - ${text}`;

function roleHeader(role: Role, lang: Language): string {
  return `${role.company} — ${role.title[lang]} · ${role.place[lang]} · ${role.period[lang]}`;
}

function projectHeader(project: SideProject, lang: Language): string {
  return `${project.name} — ${project.kind[lang]} · ${project.period[lang]}`;
}

/** Renders the CV as prompt text, at the depth the turn actually needs. */
export function buildCvBrief(lang: Language, detail: BriefDetail = "full"): string {
  const h = HEADINGS[lang];
  const deepExperience = detail === "full";
  const deepProjects = detail !== "none";

  const experience = EXPERIENCE.map(role => deepExperience
    ? `${roleHeader(role, lang)}\n${role.bullets[lang].map(bullet).join("\n")}`
    : roleHeader(role, lang)).join("\n");

  const projects = SIDE_PROJECTS.map(project => deepProjects
    ? `${projectHeader(project, lang)}\n${project.bullets[lang].map(bullet).join("\n")}`
    : projectHeader(project, lang)).join("\n");

  const guardrails = deepProjects
    ? `${GUARDRAILS_CORE[lang]}\n${GUARDRAILS_CREDENTIALS[lang]}`
    : GUARDRAILS_CORE[lang];

  const sections = [
    `=== ${h.dossier} ===`,
    `${h.identity}: ${IDENTITY.fullName} ("${IDENTITY.shortName}"). ${lang === "es" ? "Vive en" : "Lives in"} ${IDENTITY.base[lang]}. ${lang === "es" ? "Originario de" : "From"} ${IDENTITY.hometown}. ${IDENTITY.timezone}.`,
    `${h.contact}: ${IDENTITY.email} · ${IDENTITY.website} · ${IDENTITY.github} · LinkedIn.`,
    `${h.hiring}:\n${HIRING[lang].map(bullet).join("\n")}`,
    `${h.profile}: ${SUMMARY[lang]}`,
    `${h.experience}:\n${experience}`,
    `${h.projects}:\n${projects}`,
    `${h.skills}:\n${SKILLS.map(skill => bullet(`${skill.label[lang]}: ${skill.value[lang]}`)).join("\n")}`,
    `${h.education}:\n${EDUCATION[lang].map(bullet).join("\n")}`,
  ];
  sections.push(`${h.extra}:\n${EXTRACURRICULAR[lang].map(bullet).join("\n")}`);
  sections.push(`${h.interests}:\n${INTERESTS[lang].map(bullet).join("\n")}`);
  if (!deepExperience) sections.push(h.more);
  sections.push(`${h.guardrails}:\n${guardrails}`);
  return sections.join("\n\n");
}

/** One-paragraph version for surfaces that cannot afford the full dossier. */
export const CV_ONE_LINER: Copy = copy(
  `${IDENTITY.shortName} is a full-stack software engineer based in ${IDENTITY.base.en}, specialised in Python, React, TypeScript, AWS and production LLM and AI agent applications: Clabe402, AI Penguins and Cards402. He has two years delivering APIs and DevOps in production, with Stripe and STP/SPEI payments. Most recently Full-Stack Software Engineer at Inverater (October 2024 – September 2026); now looking for his next role. Studying Software Technology Engineering at UANL (FIME) · AWS Certified AI Practitioner and Cloud Practitioner · ${IDENTITY.email}`,
  `${IDENTITY.shortName} es un ingeniero de software full-stack radicado en Monterrey, Nuevo León, especializado en Python, React, TypeScript, AWS y aplicaciones con LLM y agentes de IA en producción: Clabe402, AI Penguins y Cards402. Tiene dos años entregando APIs y DevOps en producción, con pagos de Stripe y STP/SPEI. Su puesto más reciente fue Ingeniero de Software Full-Stack en Inverater (octubre 2024 – septiembre 2026); ahora busca su siguiente puesto. Estudia Ingeniería en Tecnología de Software en la UANL (FIME) · AWS Certified AI Practitioner y Cloud Practitioner · ${IDENTITY.email}`,
);
