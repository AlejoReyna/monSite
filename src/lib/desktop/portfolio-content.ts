import { buildCvBrief, CV_ONE_LINER, HIRING, IDENTITY } from "@/lib/profile/cv";
import { briefDetailFor, checksFigures, detectTopic, GROUNDING_RULES, groundingEvidence, todayLine, topicFocus } from "@/lib/profile/direction";
import { createFigureGate } from "@/lib/profile/grounding";

export type CuratedProject = {
  id: string;
  title: string;
  category: string;
  summary: { en: string; es: string; };
  tags: string[];
  href: string;
};

/** In the order every list shows them: AI and infrastructure first, client work last. */
export const CURATED_PROJECTS: CuratedProject[] = [
  {
    id: "clabe402",
    title: "Clabe402",
    category: "AI / Inference platform",
    tags: ["vLLM", "OpenAI-compatible API", "TypeScript", "AWS", "Google Cloud", "CoDi"],
    href: "https://www.clabe402.xyz",
    summary: {
      en: "OpenAI-compatible inference API that serves open-weight models with vLLM on cloud GPUs and charges a prepaid balance in Mexican pesos through CoDi.",
      es: "API de inferencia compatible con OpenAI que sirve modelos de pesos abiertos con vLLM en GPUs en la nube y cobra un saldo prepagado en pesos con CoDi.",
    },
  },
  {
    id: "aipenguins",
    title: "AI Penguins",
    category: "AI agents / Kubernetes",
    tags: ["Python", "LangGraph", "RAG", "K3s", "Terraform"],
    href: "https://aipenguins.xyz",
    summary: {
      en: "LLM agents that talk with real players on a public Club Penguin server, with RAG, an evaluation suite and K3s on a Raspberry Pi.",
      es: "Agentes con LLM que platican con jugadores reales en un servidor público de Club Penguin, con RAG, una suite de evaluación y K3s en una Raspberry Pi.",
    },
  },
  {
    id: "cards402",
    title: "Cards402",
    category: "Shopify / Gift cards",
    tags: ["Shopify", "CoDi", "pey", "AWS", "Python"],
    href: "https://cards402.xyz",
    summary: {
      en: "Batch Shopify gift cards for Mexican stores, paid with a single CoDi push via pey and delivered over WhatsApp.",
      es: "Tarjetas de regalo de Shopify en lote para tiendas mexicanas, pagadas con un solo push CoDi vía pey y entregadas por WhatsApp.",
    },
  },
  {
    id: "inverater",
    title: "Inverater",
    category: "Fintech / Proptech",
    tags: ["Stripe", "STP/SPEI", "Go", "Vue 3", "AWS"],
    href: "https://www.inverater.com",
    summary: {
      en: "Real-estate investing platform. Stripe and STP/SPEI payment flows, Rails to Go migration, white-label context and the infrastructure behind it.",
      es: "Plataforma de inversión inmobiliaria. Flujos de pago con Stripe y STP/SPEI, migración de Rails a Go, contexto multimarca y la infraestructura que lo sostiene.",
    },
  },
  {
    id: "nonamedbot",
    title: "NoNamedBot",
    category: "AI / Trading agent",
    tags: ["Python", "pandas", "TWAK", "Next.js"],
    href: "https://github.com/AlejoReyna/no-named-yet-bot",
    summary: {
      en: "Autonomous BNB Chain trading agent built for BNB Hack.",
      es: "Agente autónomo de trading en BNB Chain para BNB Hack.",
    },
  },
  {
    id: "cafeteria",
    title: "Artisanal Brew",
    category: "Coffee / Web3",
    tags: ["Blazor", ".NET", "Solidity", "PostgreSQL"],
    href: "https://cafe.alexisrs.dev",
    summary: {
      en: "Pixel-art coffee store on ASP.NET Core and Blazor, with test payments on Ethereum Sepolia and ERC-20 / ERC-4626 contracts.",
      es: "Tienda de café con pixel art en ASP.NET Core y Blazor, con pagos de prueba en Ethereum Sepolia y contratos ERC-20 / ERC-4626.",
    },
  },
  {
    id: "monetta",
    title: "Monetta",
    category: "E-commerce / Mobile app",
    tags: ["Flutter", "Riverpod", "Shopify", "Firebase"],
    href: "https://monetta.mx",
    summary: {
      en: "Native iOS and Android shopping app for monetta.mx, with a live Shopify catalog and on-device recommendations.",
      es: "App nativa de compras para iOS y Android de monetta.mx, con catálogo en vivo de Shopify y recomendaciones en el dispositivo.",
    },
  },
  {
    id: "plebes",
    title: "Plebes DAO",
    category: "Community / Web3",
    tags: ["ICP", "Motoko", "Figma", "UI/UX"],
    href: "https://plebes.xyz",
    summary: {
      en: "Community-driven DAO on Internet Computer. Design, branding and UX from scratch.",
      es: "DAO en Internet Computer. Diseño, branding y UX desde cero.",
    },
  },
  {
    id: "wedding-cindy",
    title: "Cindy & Jorge",
    category: "Wedding / Interactive",
    tags: ["Next.js", "3D Gallery", "Google Maps", "Framer Motion"],
    href: "/weddings/cindy",
    summary: {
      en: "Immersive wedding invitation with animated storytelling, a 3D gallery, itinerary, maps and RSVP.",
      es: "Invitación de boda inmersiva con narrativa animada, galería 3D, itinerario, mapas y RSVP.",
    },
  },
  {
    id: "wedding",
    title: "Andrea & Aldo",
    category: "Wedding / Interactive",
    tags: ["Next.js", "Google Maps", "Framer Motion"],
    href: "/weddings/andrea",
    summary: {
      en: "Interactive wedding invitation with RSVP, schedule and maps.",
      es: "Invitación de boda interactiva con RSVP, itinerario y mapas.",
    },
  },
];

export const ABOUT_PORTFOLIO = CV_ONE_LINER;

export function findProject(idOrTitle: string): CuratedProject | undefined {
  const q = idOrTitle.trim().toLowerCase();
  return CURATED_PROJECTS.find(
    (p) => p.id === q || p.title.toLowerCase() === q || p.title.toLowerCase().includes(q),
  );
}

/** Questions a recruiter asks by voice, answered from the dossier when no project matches. */
export function hiringAnswer(lang: "en" | "es"): string {
  return HIRING[lang].join(" ");
}

function projectList(lang: "en" | "es"): string {
  return CURATED_PROJECTS.map(
    (p) => `- ${p.id}: ${p.title} (${p.category}) — ${p.summary[lang]} [${p.tags.join(", ")}]`,
  ).join("\n");
}

/**
 * Orbit replays this prompt on the tool follow-up, so it pays for the dossier twice per
 * question. Passing the visitor's message scales the dossier to what the question needs.
 */
export function buildAssistantSystemPrompt(lang: "en" | "es", message = ""): string {
  return [
    "You are Orbit, the voice assistant for Alexis Reyna's portfolio website.",
    "You are NOT Apple Siri. Never claim to be Siri or an Apple product.",
    "Keep answers brief, professional and friendly, in plain speech. Prefer the visitor's language.",
    "Recruiters use this assistant. Every fact about Alexis's experience, employers, dates, numbers, studies or certifications must come from what you know about him below. You can also talk about anything else.",
    `Never quote a salary or rate, never accept an interview and never commit to a start date. Send those to ${IDENTITY.email}.`,
    "You may only use the provided tools for side effects. Never invent credentials or private data.",
    GROUNDING_RULES,
    "Projects:\n" + projectList(lang),
    buildCvBrief(lang, message ? briefDetailFor(detectTopic(message)) : "full"),
    todayLine(lang),
    ...(message && detectTopic(message) === "chat" ? [topicFocus("chat")] : []),
  ].join("\n");
}

/** The same figure check as the terminal chat, for a reply that arrives whole. */
export function groundAssistantReply(reply: string, message: string, lang: "en" | "es"): string {
  if (!checksFigures(detectTopic(message))) return reply;
  const gate = createFigureGate(`${groundingEvidence(lang)}\n${projectList(lang)}`, message, lang);
  return (gate.push(reply) + gate.flush()).trim();
}

/* ── Case studies ──────────────────────────────────────────────────────────
   One window shows every project the same way: the problem, what Alexis built, the architecture,
   the results and the links. Every fact here comes from his CV (Dec 2026) or the project's own
   page; a project with nothing measurable keeps qualitative results. */

type Text = { en: string; es: string };
export type CaseStudyNode = { label: Text; detail?: Text; accent?: boolean };
export type CaseStudyGroup = "experience" | "ai" | "client";
export type CaseStudy = {
  group: CaseStudyGroup;
  icon: string;
  tagline: Text;
  role: Text;
  when?: Text;
  stack: string[];
  problem: Text;
  built: Text;
  /** Left to right: each column is one layer, arrows go between columns. */
  architecture: CaseStudyNode[][];
  results: { big: Text; small: Text }[];
  links: { label: Text; href: string }[];
};

const t = (en: string, es: string): Text => ({ en, es });
const n = (en: string, es: string, detail?: Text, accent = false): CaseStudyNode => ({ label: t(en, es), detail, accent });

export const CASE_STUDY_GROUPS: { id: CaseStudyGroup; label: Text }[] = [
  { id: "ai", label: t("AI & infra", "IA e infraestructura") },
  { id: "experience", label: t("Experience", "Experiencia") },
  { id: "client", label: t("Client work", "Clientes") },
];

export const CASE_STUDIES: Record<string, CaseStudy> = {
  clabe402: {
    group: "ai",
    icon: "/desktop-icons/clabe402.webp",
    tagline: t("Pay-as-you-go AI inference with CoDi top-ups", "Inferencia de IA de prepago con recargas por CoDi"),
    role: t("Built and operate", "Lo construí y lo opero"),
    when: t("Hackathon México 2026", "Hackathon México 2026"),
    stack: ["TypeScript", "vLLM", "PostgreSQL", "Rust", "AWS", "Google Cloud", "CoDi"],
    problem: t(
      "Developers in Mexico pay for LLM APIs in dollars, with a card. Clabe402 serves open-weight models and charges a prepaid balance in pesos, topped up with CoDi.",
      "En México los desarrolladores pagan las APIs de LLM en dólares y con tarjeta. Clabe402 sirve modelos de pesos abiertos y cobra un saldo prepagado en pesos, que se recarga con CoDi.",
    ),
    built: t(
      "An OpenAI-compatible API, a web chat, a CLI on npm for coding agents such as Claude Code, and a desktop app in Tauri 2 and Rust. Webhooks are verified and credited in one PostgreSQL transaction keyed by the payment ID.",
      "Una API compatible con OpenAI, un chat web, un CLI en npm para agentes de código como Claude Code y una app de escritorio en Tauri 2 y Rust. Los webhooks se verifican y se acreditan en una sola transacción de PostgreSQL ligada al ID del pago.",
    ),
    architecture: [
      [n("Web chat", "Chat web"), n("CLI · Claude Code", "CLI · Claude Code"), n("Desktop app", "App de escritorio", t("Tauri 2 · Rust", "Tauri 2 · Rust"))],
      [n("API · Lightsail", "API · Lightsail", t("PostgreSQL · SES", "PostgreSQL · SES"), true)],
      [n("vLLM · Gemma 4 26B", "vLLM · Gemma 4 26B", t("Cloud Run · RTX PRO 6000", "Cloud Run · RTX PRO 6000")), n("vLLM · Qwen3.6 35B", "vLLM · Qwen3.6 35B", t("EC2 · L40S", "EC2 · L40S"))],
      [n("CoDi", "CoDi", t("signed webhook", "webhook firmado"))],
    ],
    results: [
      { big: t("Real CoDi payments", "Pagos reales con CoDi"), small: t("Processed in production, with a read-only audit view of every charge.", "Procesados en producción, con una vista de auditoría de solo lectura de cada cobro.") },
      { big: t("No double credits", "Sin abonos dobles"), small: t("Retries are safe: each payment ID credits once.", "Los reintentos son seguros: cada ID de pago se acredita una vez.") },
      { big: t("Cost guardrails", "Controles de costo"), small: t("Usage metering, idle GPU shutdown and a budget-triggered stop.", "Medición de uso, apagado de la GPU inactiva y paro automático por presupuesto.") },
    ],
    links: [
      { label: t("Open the site", "Abrir el sitio"), href: "https://www.clabe402.xyz/" },
      { label: t("View the repo", "Ver el repo"), href: "https://github.com/AlejoReyna/CLABE402" },
    ],
  },
  cards402: {
    group: "ai",
    icon: "/desktop-icons/cards402.svg",
    tagline: t("Shopify gift cards operated by AI agents over MCP", "Tarjetas de regalo de Shopify operadas por agentes de IA vía MCP"),
    role: t("Built it", "Lo construí"),
    when: t("Hackathon México 2026", "Hackathon México 2026"),
    stack: ["Python", "MCP", "AWS Lambda", "DynamoDB", "AWS CDK", "Shopify", "CoDi"],
    problem: t(
      "Mexican stores that want to issue Shopify gift cards in bulk need a way to charge for them and deliver them without manual work.",
      "Las tiendas mexicanas que quieren emitir tarjetas de regalo de Shopify en lote necesitan cobrarlas y entregarlas sin trabajo manual.",
    ),
    built: t(
      "An MCP server in Python whose tools let Claude, ChatGPT, Gemini and Grok run the app by conversation: check card designs for accessible contrast, extract a logo's palette, quote delivery, request payment and export deliveries.",
      "Un servidor MCP en Python cuyas herramientas permiten a Claude, ChatGPT, Gemini y Grok operar la app conversando: revisar el contraste accesible de los diseños, extraer la paleta de un logo, cotizar envíos, solicitar el pago y exportar entregas.",
    ),
    architecture: [
      [n("AI agents", "Agentes de IA", t("Claude · ChatGPT · Gemini · Grok", "Claude · ChatGPT · Gemini · Grok"))],
      [n("MCP server · Lambda", "Servidor MCP · Lambda", t("Streamable HTTP · Bearer token", "Streamable HTTP · token Bearer"), true)],
      [n("DynamoDB", "DynamoDB", t("atomic record", "registro atómico")), n("Shopify", "Shopify", t("native gift cards", "tarjetas nativas"))],
      [n("CoDi push", "CoDi push", t("signed webhook", "webhook firmado"))],
    ],
    results: [
      { big: t("Agents never issue cards", "Los agentes no emiten tarjetas"), small: t("Card issuance stays out of the agent's permissions.", "La emisión de tarjetas queda fuera de los permisos del agente.") },
      { big: t("Customer approves payment", "El cliente aprueba el pago"), small: t("In their own banking app, through CoDi push.", "En su propia app bancaria, con CoDi.") },
      { big: t("Three isolated environments", "Tres entornos aislados"), small: t("Simulation, staging and production, defined with AWS CDK.", "Simulación, staging y producción, definidos con AWS CDK.") },
    ],
    links: [
      { label: t("Open the site", "Abrir el sitio"), href: "https://cards402.xyz/" },
      { label: t("View the repo", "Ver el repo"), href: "https://github.com/AlejoReyna/CARDS402" },
    ],
  },
  aipenguins: {
    group: "ai",
    icon: "/desktop-icons/ai-penguins.webp",
    tagline: t("LLM agents in a public Club Penguin server", "Agentes con LLM en un servidor público de Club Penguin"),
    role: t("Built and run it", "Lo construí y lo opero"),
    stack: ["Python", "LangGraph", "RAG", "FastAPI", "DeepEval", "Kimi K2.6", "K3s", "Terraform", "Prometheus", "Grafana"],
    problem: t(
      "LLM agents that talk with real players have to stay safe and cheap, and keep working when the model fails.",
      "Los agentes con LLM que platican con jugadores reales tienen que ser seguros y baratos, y seguir funcionando cuando el modelo falla.",
    ),
    built: t(
      "A public game server where Python agents join as players and talk through the Moonshot Kimi K2.6 LLM, behind a FastAPI gateway with structured outputs. A 7-node LangGraph and RAG pipeline looks up context with local embeddings, and a puffle in the igloo chat replies with ChatGPT.",
      "Un servidor de juego público donde agentes en Python entran como jugadores y platican con el LLM Kimi K2.6 de Moonshot, detrás de un gateway en FastAPI con salidas estructuradas. Un flujo de LangGraph y RAG de 7 nodos busca contexto con embeddings locales, y un puffle en el chat del iglú responde con ChatGPT.",
    ),
    architecture: [
      [n("Players", "Jugadores", t("browser", "navegador"))],
      [n("Game server · K3s", "Servidor de juego · K3s", t("Raspberry Pi 5", "Raspberry Pi 5"), true)],
      [n("Python agents", "Agentes en Python", t("asyncio · local rules", "asyncio · reglas locales")), n("LangGraph · RAG", "LangGraph · RAG", t("local embeddings", "embeddings locales")), n("Puffle broker", "Broker del puffle", t("async", "asíncrono"))],
      [n("Kimi K2.6", "Kimi K2.6"), n("ChatGPT", "ChatGPT")],
    ],
    results: [
      { big: t("56 evaluation cases", "56 casos de evaluación"), small: t("Router precision of 0.95, hit@3 of 0.75, and 8 of 8 injection attempts refused.", "Precisión del router de 0.95, hit@3 de 0.75 y 8 de 8 intentos de inyección rechazados.") },
      { big: t("Works when the model fails", "Funciona aunque falle el modelo"), small: t("Local fallback replies cover failures, and a daily budget caps model calls.", "Respuestas locales de respaldo cubren las fallas, y un presupuesto diario limita las llamadas al modelo.") },
      { big: t("Observed and documented", "Monitoreado y documentado"), small: t("Prometheus and Grafana, plus architecture and operations docs.", "Prometheus y Grafana, más documentación de arquitectura y operación.") },
    ],
    links: [
      { label: t("Open the site", "Abrir el sitio"), href: "https://www.aipenguins.xyz/" },
      { label: t("Read the docs", "Leer la documentación"), href: "https://docs.aipenguins.xyz/" },
      { label: t("View the repo", "Ver el repo"), href: "https://github.com/AlejoReyna/AIPenguins" },
    ],
  },
  cafeteria: {
    group: "ai",
    icon: "/desktop-icons/artisanal-brew.webp",
    tagline: t("Online store with Ethereum payments", "Tienda en línea con pagos en Ethereum"),
    role: t("Built it", "La construí"),
    when: t("Apr 2026 – Sep 2026", "Abr 2026 – Sep 2026"),
    stack: ["C#/.NET", "ASP.NET Core", "Blazor", "PostgreSQL", "Solidity", "Azure"],
    problem: t(
      "A store that takes crypto payments must confirm each transaction on-chain before it fulfils the order.",
      "Una tienda que acepta pagos con cripto tiene que confirmar cada transacción en la blockchain antes de surtir el pedido.",
    ),
    built: t(
      "REST APIs in ASP.NET Core and a Blazor front end, PostgreSQL with Entity Framework Core, and Solidity contracts: two ERC-20 tokens and an ERC-4626 vault that distributes rewards per user.",
      "APIs REST en ASP.NET Core y un front end en Blazor, PostgreSQL con Entity Framework Core y contratos en Solidity: dos tokens ERC-20 y un vault ERC-4626 que reparte recompensas por usuario.",
    ),
    architecture: [
      [n("Blazor store", "Tienda en Blazor", t("wallet", "billetera"))],
      [n("ASP.NET Core API", "API en ASP.NET Core", t("Identity · EF Core", "Identity · EF Core"), true)],
      [n("PostgreSQL", "PostgreSQL"), n("Ethereum Sepolia", "Ethereum Sepolia", t("ERC-20 · ERC-4626", "ERC-20 · ERC-4626"))],
    ],
    results: [
      { big: t("Verified before fulfilment", "Verificado antes de surtir"), small: t("The .NET back end checks each payment on-chain first.", "El back end de .NET revisa cada pago en la blockchain primero.") },
      { big: t("Shipped on Azure", "Desplegada en Azure"), small: t("GitHub Actions to Container Apps, later moved to a Linux VPS.", "GitHub Actions hacia Container Apps, y después a un VPS Linux.") },
    ],
    links: [
      { label: t("Open the store", "Abrir la tienda"), href: "https://cafe.alexisrs.dev" },
      { label: t("View the repo", "Ver el repo"), href: "https://github.com/AlejoReyna/ArtisanalBrew" },
    ],
  },
  nonamedbot: {
    group: "ai",
    icon: "/desktop-icons/nonamedbot.webp",
    tagline: t("Autonomous BNB Chain trading agent", "Agente autónomo de trading en BNB Chain"),
    role: t("Built it for BNB Hack", "Lo construí para BNB Hack"),
    stack: ["Python", "pandas", "TWAK", "Next.js"],
    problem: t(
      "A trading agent has to decide on its own without ever holding the key that moves the money.",
      "Un agente de trading tiene que decidir solo sin tener nunca la llave que mueve el dinero.",
    ),
    built: t(
      "A Python bot that scores high-liquidity BNB Chain tokens with regime-aware guardrails and executes self-custody swaps through TWAK.",
      "Un bot en Python que evalúa tokens de alta liquidez en BNB Chain con controles de riesgo según el régimen del mercado y ejecuta swaps de autocustodia con TWAK.",
    ),
    architecture: [
      [n("Market data", "Datos de mercado")],
      [n("Python scoring", "Evaluación en Python", t("pandas · guardrails", "pandas · controles"), true)],
      [n("TWAK", "TWAK", t("self-custody swaps", "swaps de autocustodia"))],
      [n("BNB Chain", "BNB Chain")],
    ],
    results: [
      { big: t("No trading key in Python", "Python no tiene la llave"), small: t("Swaps run through TWAK with self-custody.", "Los swaps pasan por TWAK con autocustodia.") },
    ],
    links: [{ label: t("View the repo", "Ver el repo"), href: "https://github.com/AlejoReyna/no-named-yet-bot" }],
  },
  inverater: {
    group: "experience",
    icon: "/desktop-icons/inverater.webp",
    tagline: t("Real-estate investing platform for a SOFIPO", "Plataforma de inversión inmobiliaria para una SOFIPO"),
    role: t("Full-Stack Software Engineer", "Full-Stack Software Engineer"),
    when: t("Oct 2024 – Sep 2026", "Oct 2024 – Sep 2026"),
    stack: ["Vue 3", "TypeScript", "Ruby on Rails", "Go", "SQL Server", "Stripe", "STP/SPEI", "AWS"],
    problem: t(
      "The SOFIPO needed to raise funds online through SPEI transfers and card payments, starting from an MVP inherited from an external team.",
      "La SOFIPO necesitaba captar fondos en línea con transferencias SPEI y pagos con tarjeta, partiendo de un MVP heredado de un equipo externo.",
    ),
    built: t(
      "With two other developers I took the MVP to production: referral purchase links with Stripe or STP CLABE transfers, the checkout and deposits on the STP REST API, Truora KYC, and a Vue 3 module for each partner's brand.",
      "Con otros dos desarrolladores llevé el MVP a producción: enlaces de compra para referidos con Stripe o transferencias a una CLABE de STP, el checkout y los depósitos en la API REST de STP, KYC con Truora y un módulo en Vue 3 para la marca de cada socio.",
    ),
    architecture: [
      [n("Vue 3 app", "App en Vue 3", t("white-label context", "contexto multimarca"))],
      [n("Rails → Go", "Rails → Go", t("microservices", "microservicios"), true)],
      [n("SQL Server", "SQL Server", t("stored procedures", "procedimientos almacenados")), n("Inverpay", "Inverpay")],
      [n("Stripe", "Stripe"), n("STP · SPEI", "STP · SPEI"), n("Truora KYC", "Truora KYC")],
    ],
    results: [
      { big: t("Over 50% faster", "Más de 50% más rápido"), small: t("Inverpay responses after moving complex queries into stored procedures.", "Las respuestas de Inverpay al mover consultas complejas a procedimientos almacenados.") },
      { big: t("57.5% lower hosting", "57.5% menos de hosting"), small: t("Monthly costs after migrating from AWS to a VPS.", "Costo mensual tras migrar de AWS a un VPS.") },
      { big: t("Ready for PCI DSS", "Listo para PCI DSS"), small: t("Prepared the system to apply for certification, following its guidelines.", "Preparé el sistema para solicitar la certificación, siguiendo sus lineamientos.") },
    ],
    links: [{ label: t("Open the site", "Abrir el sitio"), href: "https://www.inverater.com" }],
  },
  plebes: {
    group: "experience",
    icon: "/plebes-icon-clean.png",
    tagline: t("NFT DAO on the Internet Computer", "DAO de NFTs en Internet Computer"),
    role: t("Blockchain Frontend Developer", "Blockchain Frontend Developer"),
    when: t("Dec 2024 – Jun 2025", "Dic 2024 – Jun 2025"),
    stack: ["React", "ICP", "ckBTC", "ICPSwap", "Swapzone"],
    problem: t(
      "Depositing into the DAO had a high minimum and only took a few assets, which kept small buyers out.",
      "Depositar en la DAO tenía un mínimo alto y solo aceptaba pocos activos, lo que dejaba fuera a los compradores pequeños.",
    ),
    built: t(
      "A multichain deposit interface with asset and network selection, minimums, a QR code and tracking, the ICP-to-ckBTC swap with ICPSwap and the Bioniq wallet, and a redesigned landing page.",
      "Una interfaz de depósitos multichain con selección de activo y red, mínimos, código QR y seguimiento, la conversión de ICP a ckBTC con ICPSwap y la wallet Bioniq, y una página de inicio rediseñada.",
    ),
    architecture: [
      [n("React portal", "Portal en React")],
      [n("Deposit flow", "Flujo de depósito", t("asset · network · QR", "activo · red · QR"), true)],
      [n("Swapzone", "Swapzone", t("30+ blockchains", "más de 30 blockchains")), n("ICPSwap", "ICPSwap", t("ICP → ckBTC", "ICP → ckBTC"))],
      [n("Internet Computer", "Internet Computer")],
    ],
    results: [
      { big: t("From $5 USD", "Desde $5 USD"), small: t("Deposits became possible from $5, down from an $80 minimum.", "Los depósitos bajaron a $5 desde un mínimo de $80.") },
      { big: t("30+ blockchains", "Más de 30 blockchains"), small: t("Assets accepted and converted to ICP through Swapzone.", "Activos aceptados y convertidos a ICP con Swapzone.") },
      { big: t("$5,000 USD grant", "Beca de $5,000 USD"), small: t("The project received a DFINITY Foundation developer grant.", "El proyecto recibió una beca para desarrolladores de la Fundación DFINITY.") },
    ],
    links: [
      { label: t("View the repo", "Ver el repo"), href: "https://github.com/PLEBES-DAO/Plebes" },
      { label: t("Read the DFINITY post", "Leer el post de DFINITY"), href: "https://forum.dfinity.org/t/introducing-plebes-governance-beyond-capital/56418" },
    ],
  },
  monetta: {
    group: "client",
    icon: "/desktop-icons/monetta.webp",
    tagline: t("E-commerce platform on Shopify", "Plataforma de comercio electrónico en Shopify"),
    role: t("Full-Stack Developer", "Full-Stack Developer"),
    stack: ["Flutter", "Swift", "Kotlin", "Shopify", "Node.js", "PostgreSQL", "Playwright"],
    problem: t(
      "monetta.mx needed native iOS and Android apps that share the Shopify catalog and checkout with the web store.",
      "monetta.mx necesitaba apps nativas para iOS y Android que compartan el catálogo y el checkout de Shopify con la tienda web.",
    ),
    built: t(
      "The Flutter app and the Shopify storefront, the Customer Account API with native checkout in Swift and Kotlin, and an orders API in Node.js and TypeScript with idempotent webhooks.",
      "La app en Flutter y la tienda de Shopify, la Customer Account API con checkout nativo en Swift y Kotlin, y una API de pedidos en Node.js y TypeScript con webhooks idempotentes.",
    ),
    architecture: [
      [n("Flutter app", "App en Flutter", t("iOS · Android", "iOS · Android")), n("Shopify storefront", "Tienda de Shopify")],
      [n("Shopify", "Shopify", t("Customer Account API · checkout", "Customer Account API · checkout"), true)],
      [n("Orders API", "API de pedidos", t("Node.js · PostgreSQL · Fly.io", "Node.js · PostgreSQL · Fly.io"))],
    ],
    results: [
      { big: t("Idempotent webhooks", "Webhooks idempotentes"), small: t("Orders don't duplicate when Shopify retries.", "Los pedidos no se duplican cuando Shopify reintenta.") },
      { big: t("Tested in CI", "Probado en CI"), small: t("Flutter tests in GitHub Actions and the cart validated with Playwright.", "Tests de Flutter en GitHub Actions y el carrito validado con Playwright.") },
    ],
    links: [{ label: t("Open the store", "Abrir la tienda"), href: "https://monetta.mx/" }],
  },
  wedding: {
    group: "client",
    icon: "/desktop-icons/andrea-aldo.webp",
    tagline: t("Interactive wedding invitation", "Invitación de boda interactiva"),
    role: t("Designer & front-end developer", "Diseñador y desarrollador front-end"),
    when: t("October 18, 2025", "18 de octubre de 2025"),
    stack: ["Next.js", "React", "Google Maps", "WhatsApp"],
    problem: t(
      "Guests needed everything about the wedding in one place on their phones: schedule, directions, dress code, gifts and RSVP.",
      "Los invitados necesitaban todo sobre la boda en un solo lugar en su celular: itinerario, ubicación, código de vestimenta, regalos y confirmación.",
    ),
    built: t(
      "A phone-first invitation with a countdown, a photo carousel, Google Maps directions to each venue, RSVP over WhatsApp and a button to add the event to the calendar.",
      "Una invitación pensada para el celular con cuenta regresiva, galería en carrusel, rutas en Google Maps a cada lugar, confirmación por WhatsApp y un botón para agregar el evento al calendario.",
    ),
    architecture: [
      [n("Guest's phone", "Celular del invitado")],
      [n("Next.js page", "Página en Next.js", undefined, true)],
      [n("Google Maps", "Google Maps"), n("WhatsApp RSVP", "Confirmación por WhatsApp")],
    ],
    results: [
      { big: t("One page", "Una sola página"), small: t("Everything a guest needs, built for the phone.", "Todo lo que un invitado necesita, pensado para el celular.") },
    ],
    links: [{ label: t("Open the invitation", "Abrir la invitación"), href: "/weddings/andrea" }],
  },
  "wedding-cindy": {
    group: "client",
    icon: "/desktop-icons/cindy-jorge.webp",
    tagline: t("Immersive wedding invitation", "Invitación de boda inmersiva"),
    role: t("Designer & front-end developer", "Diseñador y desarrollador front-end"),
    when: t("August 22, 2026", "22 de agosto de 2026"),
    stack: ["Next.js", "React", "CSS 3D", "Web3Forms", "Google Maps"],
    problem: t(
      "The couple wanted an invitation that feels like opening a real envelope and still gives guests every detail.",
      "Los novios querían una invitación que se sienta como abrir un sobre de verdad y que aun así dé todos los detalles.",
    ),
    built: t(
      "An envelope with a wax seal that starts the couple's song, a 3D gallery in CSS, schedule, maps, dress code, hotels, gifts and an RSVP form through Web3Forms.",
      "Un sobre con sello de lacre que inicia la canción de los novios, una galería 3D en CSS, itinerario, mapas, código de vestimenta, hoteles, regalos y un formulario de confirmación con Web3Forms.",
    ),
    architecture: [
      [n("Guest's phone", "Celular del invitado")],
      [n("Next.js page", "Página en Next.js", t("CSS 3D gallery", "galería 3D en CSS"), true)],
      [n("Google Maps", "Google Maps"), n("Web3Forms RSVP", "Confirmación con Web3Forms")],
    ],
    results: [
      { big: t("Opens like an envelope", "Se abre como un sobre"), small: t("And doesn't show the envelope again on reload.", "Y no vuelve a mostrar el sobre al recargar.") },
    ],
    links: [{ label: t("Open the invitation", "Abrir la invitación"), href: "/weddings/cindy" }],
  },
};

/** Projects with a case study, grouped in the order the window lists them. */
export function caseStudyProjects() {
  return CASE_STUDY_GROUPS.map(group => ({
    group,
    projects: CURATED_PROJECTS.filter(project => CASE_STUDIES[project.id]?.group === group.id),
  }));
}
