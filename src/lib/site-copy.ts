import type { Language } from "./language";

/** The page title and description, shared by the metadata, the tab title and the home heading. */
export const SITE_TITLE: Record<Language, string> = {
  en: "Alexis Reyna — Software Engineer, AI Agents & Infrastructure",
  es: "Alexis Reyna — Ingeniero de Software, Agentes de IA e Infraestructura",
};

export const SITE_DESCRIPTION: Record<Language, string> = {
  en: "Software engineer who ships AI agents, MCP servers and an OpenAI-compatible inference API to production, along with the cloud infrastructure and payments behind them.",
  es: "Ingeniero de software que lleva a producción agentes de IA, servidores MCP y una API de inferencia compatible con OpenAI, junto con la infraestructura en la nube y los pagos que los sostienen.",
};
