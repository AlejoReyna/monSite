import type { Language } from "@/components/lang-context";

export type LocalizedText = Record<Language, string>;

export type ProjectDetail = {
  id: string;
  title: string;
  category?: string;
  color: string;
  image: string;
  video?: string;
  containImage: boolean;
  tags: string[];
  href: string;
  description: LocalizedText;
  role?: LocalizedText;
  weddingDate?: LocalizedText;
  highlights?: Record<Language, string[]>;
};

export type AppProjectDetail = {
  id: string;
  title: string;
  color: string;
  icon: string;
  video: string;
  poster: string;
  href: string;
  tags: string[];
  subtitle: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  highlights: Record<Language, string[]>;
  info: { label: LocalizedText; value: string | LocalizedText }[];
};

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    id: "inverater",
    title: "Inverater",
    color: "#9aab78",
    image: "/inverater/icon.png",
    video: "/project-previews/inverater.mp4",
    containImage: true,
    tags: ["Stripe", "STP / SPEI", "Ruby on Rails", "Go", "SQL Server", "AWS", "Docker", "NGINX"],
    href: "https://www.inverater.com",
    description: {
      en: "A proptech platform affiliated with Corporación Quimbo that lets anyone take part in real-estate crowdfunding from $1,000 MXN; investors get their capital back plus returns once the project is built. The business model is backed by a trust (fideicomiso), and the company runs banking infrastructure that gives users their own CLABE accounts for deposits and withdrawals.",
      es: "Proyecto proptech afiliado a Corporación Quimbo que ofrece la oportunidad de ser partícipe de un crowdfunding inmobiliario: se puede invertir desde $1,000 MXN y el cliente recibe su inversión más rendimientos cuando el proyecto ya se ha construido. El modelo de negocio está respaldado por un fideicomiso y la empresa cuenta con infraestructura bancaria para proporcionar cuentas CLABE a sus usuarios y permitirles hacer depósitos o retiros.",
    },
    role: {
      en: "Full-Stack Software Engineer / DevOps · Oct 2024 – Sep 2026",
      es: "Full-Stack Software Engineer / DevOps · Oct 2024 – Sep 2026",
    },
    highlights: {
      en: [
        "Took over the MVP delivered by an outside agency and, with two fellow developers, built the production system the company runs on today — starting on the front end, moving to the back end, and finally owning both the code and DevOps.",
        "Built manual sales end to end: referral checkout links payable by Stripe or bank transfer to an STP CLABE, recorded in the database automatically.",
        "Migrated checkout to STP/SPEI and built the platform's payment and deposit experiences.",
        "Created a white-label theming system so partner brands can run the platform under their own colours and assets.",
        "Helped move the backend from Ruby on Rails to Go microservices and helped build Inverpay, connecting Inverater's users to its database.",
        "Wrote the SQL Server stored procedures behind Inverpay, cutting response times by more than 50%.",
        "Integrated Truora's KYC API (national ID, face photo, proof of address) for regulatory compliance.",
        "Planned and ran the AWS infrastructure (EC2, RDS, S3, ElastiCache, CodeDeploy) with NGINX over TLS, Docker and CI/CD, plus DNS and SSL certificates auto-renewed with Let’s Encrypt.",
        "Moved the whole infrastructure from AWS to an Atlantic.net VPS, cutting hosting costs by 57.5%.",
      ],
      es: [
        "Tomé el MVP entregado por un equipo externo y, con dos compañeros, construí el sistema de producción con el que opera la empresa hoy: empecé en front-end, pasé a back-end y terminé a cargo del código y de DevOps.",
        "Construí la venta manual: links de compra para referidos, pagables con Stripe o por transferencia a una CLABE de STP, que se registran solos en la base de datos.",
        "Migré el checkout a STP/SPEI y desarrollé las experiencias de pago y depósito de la plataforma.",
        "Creé un sistema de marca blanca para que socios operen la plataforma con sus propios colores y assets.",
        "Participé en la migración del backend de Ruby on Rails a microservicios en Go y ayudé a construir Inverpay, conectando los usuarios de Inverater con su base de datos.",
        "Escribí los procedimientos almacenados de SQL Server para Inverpay, reduciendo los tiempos de respuesta en más de 50%.",
        "Integré la API KYC de Truora (INE, fotografía facial y comprobante de domicilio) para cumplir con la normativa.",
        "Diseñé y operé la infraestructura en AWS (EC2, RDS, S3, ElastiCache, CodeDeploy) con NGINX sobre TLS, Docker y CI/CD, además de DNS y certificados SSL renovados automáticamente con Let’s Encrypt.",
        "Migré toda la infraestructura de AWS a un VPS en Atlantic.net, reduciendo el costo de hosting 57.5%.",
      ],
    },
  },
  {
    id: "plebes",
    title: "Plebes DAO",
    color: "#ac9ee2",
    image: "/plebes_bg.png",
    video: "/plebes_video.mp4",
    containImage: false,
    tags: ["ICP", "ckBTC", "Swapzone", "Motoko", "Figma", "UI/UX"],
    href: "https://plebes.xyz",
    description: {
      en: "An NFT DAO on the Internet Computer (ICP) blockchain, driven by its community. I worked on the front end: the landing page, the deposit flow and the payments integration that opened the platform to far more users.",
      es: "DAO de NFT en la blockchain Internet Computer (ICP), impulsada por su comunidad. Trabajé en el front-end: la página de inicio, el flujo de depósito y la integración de pagos que abrió la plataforma a muchos más usuarios.",
    },
    role: {
      en: "Frontend Developer · Dec 2024 – Jun 2025",
      es: "Frontend Developer · Dic 2024 – Jun 2025",
    },
    highlights: {
      en: [
        "Redesigned the plebes.xyz landing page, replacing a cluttered site with a minimal single-page design and a public view of the total crypto assets raised.",
        "Redesigned the /deposit UI as a guided four-step flow that walks users through depositing.",
        "Integrated the Swapzone API to accept crypto from 30+ blockchains and convert it to ckBTC on ICP; funds can be withdrawn and converted back to tokens on other chains.",
        "That integration lowered the minimum deposit from $80 to $5, which is what made the platform work for far more users.",
        "The project received a $5,000 developer grant from the DFINITY Foundation, which maintains the Internet Computer blockchain.",
      ],
      es: [
        "Rediseñé la página de inicio de plebes.xyz: sustituí un sitio recargado por un diseño minimalista de una sola página y publiqué una vista pública del total de criptoactivos recaudados.",
        "Rediseñé la UI de la ruta /deposit como un proceso guiado de cuatro pasos que acompaña al usuario mientras deposita.",
        "Integré la API de Swapzone para recibir criptomonedas de más de 30 blockchains y convertirlas a ckBTC dentro de ICP; los fondos se pueden retirar y reconvertir a tokens de otras chains.",
        "Con esa integración el depósito mínimo bajó de $80 a $5 dólares, lo que hizo funcionar la plataforma para muchos más usuarios.",
        "El proyecto recibió una beca para desarrolladores de $5,000 dólares de la Fundación DFINITY, responsable de la blockchain Internet Computer.",
      ],
    },
  },
  {
    id: "cafeteria",
    title: "Artisanal Brew",
    color: "#d0a17b",
    image: "/blog/artisanal-brew-assets/layer-0.webp",
    video: "/project-previews/artisanal-brew.mp4",
    containImage: false,
    tags: ["C#", ".NET", "Blazor", "PostgreSQL", "Solidity", "OpenZeppelin", "Azure"],
    href: "https://cafe.alexisrs.dev",
    description: {
      en: "A production online store with Ethereum payments. Checkout uses testnet tokens, so buying is free: connect a wallet, pay on-chain, and the order goes through once the payment is verified.",
      es: "Tienda en línea en producción con pagos en Ethereum. El checkout usa tokens de testnet, así que comprar es gratis: conectas tu billetera, pagas en la cadena y el pedido se procesa en cuanto se verifica el pago.",
    },
    role: {
      en: "Full-Stack Developer · Apr 2026 – Present",
      es: "Full-Stack Developer · Abr 2026 – Presente",
    },
    highlights: {
      en: [
        "Designed and launched the production store in C# and .NET / ASP.NET Core, with interactive server-side rendering through Blazor.",
        "Designed and integrated RESTful APIs with ASP.NET Core controllers, modelled the relational data with Entity Framework Core on PostgreSQL, and built authentication with ASP.NET Core Identity.",
        "Built the whole payment flow: the Blazor front end starts settlement from the connected wallet and the .NET back end verifies the transaction on-chain before processing the order.",
        "Wrote the Solidity smart contracts on the Sepolia testnet on top of OpenZeppelin's audited libraries: two ERC-20 tokens (CAFE and COFFEE) and an ERC-4626 liquid-staking vault that issues a transferable position (stCAFE) and distributes rewards with per-user checkpoints.",
        "Deployed it first on Microsoft Azure (Container Apps, Azure Database for PostgreSQL, Blob Storage, Service Bus, Key Vault), then migrated it to a Linux VPS on Atlantic.net.",
      ],
      es: [
        "Diseñé y lancé la tienda en producción con C# y .NET / ASP.NET Core, con renderizado interactivo en servidor mediante Blazor.",
        "Diseñé e integré APIs RESTful con controladores de ASP.NET Core, modelé los datos relacionales con Entity Framework Core sobre PostgreSQL e implementé la autenticación con ASP.NET Core Identity.",
        "Implementé el flujo de pago completo: Blazor inicia la liquidación con la billetera conectada y el back-end de .NET verifica la transacción en la cadena antes de procesar el pedido.",
        "Desarrollé los contratos inteligentes en Solidity sobre la red de pruebas Sepolia con las bibliotecas auditadas de OpenZeppelin: dos tokens ERC-20 (CAFE y COFFEE) y un vault de liquid staking ERC-4626 que emite una posición transferible (stCAFE) y reparte recompensas con checkpoints por usuario.",
        "La desplegué primero en Microsoft Azure (Container Apps, Azure Database for PostgreSQL, Blob Storage, Service Bus y Key Vault) y después la migré a un VPS Linux en Atlantic.net.",
      ],
    },
  },
  {
    id: "wedding",
    title: "Andrea & Aldo",
    color: "#d5a4b2",
    image: "/andrea_hero.jpeg",
    video: "/wedding_preview.mp4",
    containImage: false,
    tags: ["Next.js", "React", "Google Maps", "WhatsApp"],
    href: "/weddings/andrea",
    description: {
      en: "An interactive wedding invitation for a celebration in Montemorelos, Nuevo León: everything a guest needs, from the countdown and schedule to directions, dress code, gifts and RSVP, in one page built for the phone.",
      es: "Invitación de boda interactiva para una celebración en Montemorelos, Nuevo León: todo lo que un invitado necesita, de la cuenta regresiva y el itinerario a la ubicación, el código de vestimenta, los regalos y la confirmación, en una sola página pensada para el celular.",
    },
    weddingDate: { en: "October 18, 2025", es: "18 de octubre de 2025" },
    role: { en: "Designer & Front-end Developer", es: "Diseñador y desarrollador front-end" },
    highlights: {
      en: [
        "Designed and built the whole invitation in Next.js and React, phone-first.",
        "A countdown to the big day, a photo carousel and a section for the couple's parents.",
        "Ceremony and reception schedule, with buttons that open Google Maps directions to each venue.",
        "Dress code and gift registry, with bank-transfer details and a link to the Amazon registry.",
        "RSVP over WhatsApp and a button to add the event to the guest's calendar.",
        "Automatic night mode that follows the system, and the phone's status bar changes colour with each section.",
      ],
      es: [
        "Diseñé y desarrollé la invitación completa en Next.js y React, pensada primero para el celular.",
        "Una cuenta regresiva al gran día, una galería en carrusel y la sección de los padres de los novios.",
        "Itinerario de la ceremonia y la recepción, con botones que abren la ruta en Google Maps para cada lugar.",
        "Código de vestimenta y mesa de regalos, con datos para transferencia y un enlace a la mesa de Amazon.",
        "Confirmación de asistencia por WhatsApp y un botón para agregar el evento al calendario.",
        "Modo nocturno automático según el sistema, y la barra de estado del celular cambia de color con cada sección.",
      ],
    },
  },
  {
    id: "wedding-cindy",
    title: "Cindy & Jorge",
    color: "#c9b7a4",
    image: "/cindy_hero.jpg",
    video: "/project-previews/cindy-jorge.mp4",
    containImage: false,
    tags: ["Next.js", "React", "CSS 3D", "Web3Forms", "Google Maps"],
    href: "/weddings/cindy",
    description: {
      en: "An immersive wedding invitation that opens like a sealed envelope, with the couple's song playing, a 3D photo gallery and everything guests need: schedule, directions, dress code, hotels, gifts and RSVP.",
      es: "Invitación de boda inmersiva que se abre como un sobre sellado, con la canción de los novios de fondo, una galería 3D y todo lo que los invitados necesitan: itinerario, ubicación, código de vestimenta, hoteles, regalos y confirmación.",
    },
    weddingDate: { en: "August 22, 2026", es: "22 de agosto de 2026" },
    role: { en: "Designer & Front-end Developer", es: "Diseñador y desarrollador front-end" },
    highlights: {
      en: [
        "Designed and built the whole invitation in Next.js and React, phone-first.",
        "An entrance screen with an envelope and a monogrammed wax seal: opening it starts the couple's song, with a player to pause it.",
        "A 3D perspective gallery built in CSS, browsed with arrows or by swiping.",
        "Schedule, Google Maps locations for the ceremony and reception, dress code and recommended hotels near the venue.",
        "Gift details inside an envelope, and an RSVP form that sends responses through Web3Forms.",
        "The phone's status bar changes colour with each section, and the envelope doesn't reappear on reload.",
      ],
      es: [
        "Diseñé y desarrollé la invitación completa en Next.js y React, pensada primero para el celular.",
        "Una pantalla de entrada con un sobre y un sello de lacre con el monograma: al abrirlo empieza la canción de los novios, con un reproductor para pausarla.",
        "Una galería 3D en perspectiva hecha con CSS, que se recorre con flechas o deslizando el dedo.",
        "Itinerario, ubicación de la ceremonia y la recepción en Google Maps, código de vestimenta y hoteles recomendados cerca del evento.",
        "Datos para regalos en un sobre, y un formulario de confirmación de asistencia que envía las respuestas con Web3Forms.",
        "La barra de estado del celular cambia de color con cada sección, y el sobre no vuelve a aparecer al recargar la página.",
      ],
    },
  },
  {
    id: "nonamedbot",
    title: "NoNamedBot",
    category: "AI / Trading agent",
    color: "#86b8ad",
    image: "/bnb_logo.webp",
    video: "/project-previews/nonamedbot.mp4",
    containImage: true,
    tags: ["Python", "pandas", "TWAK", "Next.js"],
    href: "https://github.com/AlejoReyna/no-named-yet-bot",
    description: {
      en: "An autonomous BNB Chain trading agent built for BNB Hack. Python scores tokens with regime-aware guardrails; TWAK executes self-custody swaps.",
      es: "Agente autónomo de trading en BNB Chain para BNB Hack. Python evalúa tokens con controles de riesgo y TWAK ejecuta swaps de autocustodia.",
    },
  },
  {
    id: "aipenguins",
    title: "AI Penguins",
    category: "AI agents / Kubernetes",
    color: "#63b3ed",
    image: "/ai-penguins-cover.webp",
    containImage: true,
    tags: ["Python", "LangGraph", "RAG", "K3s", "Terraform"],
    href: "https://aipenguins.xyz",
    description: {
      en: "A self-hosted Club Penguin world with AI-driven penguins, running on a Raspberry Pi.",
      es: "Un mundo de Club Penguin autohospedado con pingüinos impulsados por IA, corriendo en una Raspberry Pi.",
    },
  },
  {
    id: "clabe402",
    title: "Clabe402",
    category: "AI / Inference platform",
    color: "#c9a227",
    image: "/clabe402-cover.webp",
    containImage: false,
    tags: ["CoDi", "OpenAI-compatible API", "vLLM", "TypeScript"],
    href: "https://www.clabe402.xyz",
    description: {
      en: "AI inference credits in Mexican pesos: top up with CoDi and use open-weight models from the web chat or coding CLIs through an OpenAI-compatible API.",
      es: "Créditos de inferencia de IA en pesos mexicanos: recarga con CoDi y usa modelos de pesos abiertos desde el chat web o desde CLIs de código con una API compatible con OpenAI.",
    },
  },
  {
    id: "cards402",
    title: "Cards402",
    category: "Shopify / Gift cards",
    color: "#c2410c",
    image: "/cards402-cover.webp",
    containImage: false,
    tags: ["Shopify", "CoDi", "pey", "AWS", "Python"],
    href: "https://cards402.xyz",
    description: {
      en: "Batch Shopify gift cards for Mexican stores: one CoDi push payment via pey issues native gift cards, delivered to customers over WhatsApp.",
      es: "Tarjetas de regalo de Shopify en lote para tiendas mexicanas: un solo pago push CoDi vía pey emite las tarjetas nativas y se entregan por WhatsApp.",
    },
  },
];

export const MONETTA_DETAIL: AppProjectDetail = {
  id: "monetta",
  title: "Monetta",
  color: "#b98b4c",
  icon: "/desktop-icons/monetta.webp",
  video: "/project-previews/monetta.mp4",
  poster: "/monetta/home.jpg",
  href: "https://monetta.mx",
  tags: ["Flutter", "Dart", "Riverpod", "Shopify", "Firebase"],
  subtitle: { en: "Original bags, wallets & watches", es: "Bolsas, carteras y relojes originales" },
  status: { en: "In development", es: "En desarrollo" },
  description: {
    en: "A native iOS and Android shopping app for monetta.mx, a Mexican boutique of original imported bags, wallets and watches — currently in development and not yet in the App Store or Google Play. The catalog streams live from Shopify, and an on-device engine learns what each shopper likes and explains its picks.",
    es: "App nativa de compras para iOS y Android de monetta.mx, boutique mexicana de bolsas, carteras y relojes originales importados. Está en desarrollo y todavía no se publica en App Store ni Google Play. El catálogo llega en vivo desde Shopify y un motor en el dispositivo aprende qué le gusta a cada cliente y explica sus recomendaciones.",
  },
  role: { en: "Flutter Developer · In development", es: "Flutter Developer · En desarrollo" },
  highlights: {
    en: [
      "I'm building Monetta's cross-platform mobile client for iOS and Android with Flutter and Dart, showing the same products as the web store.",
      "I'm designing a mobile interface that follows the design patterns of brands in the same line of business.",
      "Checkout uses Shopify's Shop platform as the payment gateway, supporting Stripe, Apple Pay / Google Pay, PayPal, cards, Kueski Pay and Mercado Pago.",
    ],
    es: [
      "Estoy desarrollando para Monetta un cliente móvil multiplataforma para iOS y Android con Flutter y Dart, que muestra los mismos productos disponibles en la tienda web.",
      "Construyo una interfaz móvil que sigue los patrones de diseño de marcas del mismo giro que la empresa.",
      "El pago usa la plataforma Shop de Shopify como pasarela, con Stripe, Apple Pay / Google Pay, PayPal, tarjeta, Kueski Pay y Mercado Pago.",
    ],
  },
  info: [
    { label: { en: "Platforms", es: "Plataformas" }, value: "iOS · Android" },
    { label: { en: "Built with", es: "Hecha con" }, value: "Flutter" },
    { label: { en: "Backend", es: "Backend" }, value: "Shopify · Firebase" },
    { label: { en: "Region", es: "Región" }, value: { en: "Mexico", es: "México" } },
  ],
};

// Icons are pre-sized WebPs in public/desktop-icons (192px on the short side, 2x the largest tile)
// and served as-is, so they arrive with the page instead of waiting on the image optimizer. Plebes
// keeps its small original PNG: it is pixel art drawn with image-rendering: pixelated.
export const PROJECT_BRAND_ICONS: Record<string, string> = {
  inverater: "/desktop-icons/inverater.webp",
  plebes: "/plebes-icon-clean.png",
  cafeteria: "/desktop-icons/artisanal-brew.webp",
  wedding: "/desktop-icons/andrea-aldo.webp",
  "wedding-cindy": "/desktop-icons/cindy-jorge.webp",
  nonamedbot: "/desktop-icons/nonamedbot.webp",
  aipenguins: "/desktop-icons/ai-penguins.webp",
  clabe402: "/desktop-icons/clabe402.webp",
  cards402: "/desktop-icons/cards402.svg",
  monetta: MONETTA_DETAIL.icon,
};

export const GAMEBOY_APP = {
  id: "gameboy",
  title: "Game Boy Color",
  icon: "/desktop-icons/gameboy-color.svg",
};

export const AWS_AI_BADGE = {
  href: "https://www.credly.com/badges/a58ebe0a-da77-4ffe-8499-3d46b84b2059",
  icon: "/desktop-icons/aws-badge.webp",
  label: "AWS Certified AI Practitioner",
  title: "AWS AI",
};

export const AWS_CLOUD_BADGE = {
  href: "https://www.credly.com/badges/40beddae-6b84-42af-a691-3e76dde659b4/public_url",
  icon: "/desktop-icons/aws-cloud-badge.webp",
  label: "AWS Certified Cloud Practitioner",
  title: "AWS Cloud",
};

export const CV_APP = {
  id: "cv",
  title: "CV.pdf",
  href: "/cv/alexis-reyna-cv.pdf",
};

export const DESKTOP_ITEMS = [...PROJECT_DETAILS.map(item => item.id), MONETTA_DETAIL.id, GAMEBOY_APP.id, "aws-ai", "aws-cloud"];
export const DESKTOP_ORDER = ["clabe402", "aipenguins", "cards402", "inverater", "nonamedbot", "cafeteria", "monetta", "plebes", "gameboy", "aws-ai", "wedding-cindy", "wedding", "aws-cloud"];

export function findProjectDetail(id: string): ProjectDetail | undefined {
  return PROJECT_DETAILS.find(item => item.id === id);
}

export function getProjectTitle(id: string): string | null {
  if (id === MONETTA_DETAIL.id) return MONETTA_DETAIL.title;
  return findProjectDetail(id)?.title ?? null;
}

export function isTerminalProjectId(id: string): boolean {
  return id === MONETTA_DETAIL.id || PROJECT_DETAILS.some(item => item.id === id);
}
