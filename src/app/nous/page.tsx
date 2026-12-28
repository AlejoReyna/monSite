import type { Metadata } from "next";
import Link from "next/link";
import { CV_LINKS, CV_PDF } from "@/lib/cv/content";
import styles from "../cv/cv.module.css";

/* Sent with the applications to Nous Research (Software Engineer, General and Software Engineer, Hermes Cloud).
   English only, out of search results and not linked from the site. Every fact here comes from src/lib/profile/cv.ts,
   except Daredevil, which comes from its public repo. */

const TITLE = "Alexis Reyna — for Nous Research";
const DESCRIPTION = "How Alexis Reyna's work on inference, LLM agents and cloud infrastructure maps to two open roles at Nous Research.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/nous" },
  robots: { index: false, follow: false },
  openGraph: { type: "website", url: "/nous", siteName: "Alexis Reyna", title: TITLE, description: DESCRIPTION, locale: "en_US", images: ["/og-image.png"] },
};

type Work = { name: string; what: string; links: { label: string; href: string }[]; points: string[] };

const WORK: Work[] = [
  {
    name: "Clabe402",
    what: "an OpenAI-compatible inference platform",
    links: [{ label: "Site", href: "https://www.clabe402.xyz/" }, { label: "Code", href: "https://github.com/AlejoReyna/CLABE402" }],
    points: [
      "Served open-weight models with vLLM on cloud GPUs: Gemma 4 26B on Google Cloud Run (RTX PRO 6000) and Qwen3.6 35B on AWS EC2 (L40S).",
      "Every request is metered against a prepaid balance. Streaming retries, model routing, idle GPU shutdown and a budget-triggered stop keep it running and affordable.",
      "People use it from a web chat, from Claude Code and Codex through a CLI on npm, and from a desktop app in Tauri 2 and Rust.",
      "It takes real payments. Signed webhooks and exact amounts are checked in one PostgreSQL transaction per payment ID, so a retry never credits twice.",
    ],
  },
  {
    name: "AI Penguins",
    what: "LLM agents that talk with real players on a public server",
    links: [{ label: "Site", href: "https://www.aipenguins.xyz/" }, { label: "Docs", href: "https://docs.aipenguins.xyz/" }, { label: "Code", href: "https://github.com/AlejoReyna/AIPenguins" }],
    points: [
      "Python (asyncio) agents behind a FastAPI gateway, with structured outputs, deterministic fallbacks and daily spend caps.",
      "A 7-node LangGraph and RAG pipeline with a 56-case evaluation suite: router precision of 0.95, hit@3 of 0.75, and 8 of 8 injection attempts refused.",
      "The evals tied retrieval misses to hallucinations: 6 of 11 answers without context, against 0 of 17 with it.",
      "Runs on K3s with GitHub Actions, Kubernetes manifests in Terraform, Prometheus and Grafana.",
    ],
  },
  {
    name: "Cards402",
    what: "a store that AI agents operate over MCP",
    links: [{ label: "Site", href: "https://cards402.xyz/" }, { label: "Code", href: "https://github.com/AlejoReyna/CARDS402" }],
    points: [
      "A Python MCP server on AWS Lambda that Claude, ChatGPT, Gemini and Grok use to quote, request payment and export deliveries.",
      "The agent never gets permission to issue a card, and a person approves every payment in their banking app.",
      "Simulation, staging and production are separate AWS CDK stacks.",
    ],
  },
  {
    name: "Daredevil",
    what: "a Rust sentinel that dispatches defensive AI agents",
    links: [{ label: "Code", href: "https://github.com/AlejoReyna/theThesis" }],
    points: [
      "A Rust workspace with a deterministic policy engine that no model can override, an MCP action broker, and a dispatcher with budget limits and a circuit breaker.",
      "Attacker-controlled input is redacted, truncated and marked untrusted before any model sees it.",
    ],
  },
];

type Fit = { id: string; role: string; href: string; rows: [ask: string, evidence: string][] };

const FIT: Fit[] = [
  {
    id: "cloud",
    role: "Software Engineer, Hermes Cloud",
    href: "https://nousresearch.com/careers/software-engineer-hermes-cloud",
    rows: [
      ["Ownership of cloud infrastructure", "Two years at Inverater, a platform for a regulated financial institution, growing from front end into full-stack and DevOps: EC2, RDS, S3, CloudFront, ElastiCache, Docker and NGINX."],
      ["Containers and orchestration", "Docker at Inverater and across my own projects, and K3s running AI Penguins in production."],
      ["CI/CD and infrastructure as code", "GitHub Actions, AWS CodeDeploy with OIDC, AWS CDK and Terraform."],
      ["Observability and reliability", "Prometheus and Grafana, fallbacks for model failures, streaming retries and idempotent webhooks."],
      ["Cost", "Cut Inverater's monthly hosting by 57.5%. Clabe402 shuts down idle GPUs and stops at a budget."],
      ["Serverless and multi-cloud", "AWS Lambda, Google Cloud Run with GPUs and Azure Container Apps, with keyless identity federation from AWS to Google Cloud."],
    ],
  },
  {
    id: "general",
    role: "Software Engineer, General",
    href: "https://nousresearch.com/careers/software-engineer",
    rows: [
      ["TypeScript and Python", "The languages behind Clabe402 (TypeScript), AI Penguins and Cards402 (Python)."],
      ["Rust when it fits", "Clabe402's desktop app and all of Daredevil."],
      ["Web, desktop and mobile", "React, Next.js and Vue 3 on the web, Tauri 2 on desktop, and Flutter for iOS and Android."],
      ["Agents and tool calling", "MCP servers in Python, TypeScript and Node.js, over stdio and Streamable HTTP."],
      ["AI-assisted development", "I work with Claude Code and Cursor, and built the CLI that runs Claude Code and Codex on Clabe402's models."],
      ["Side projects to show", "All four projects above have public code, and so does this site."],
    ],
  },
];

export default function NousPage() {
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <div className={styles.page} lang="en">
      <nav className={styles.toolbar} aria-label="Application">
        <Link href="/" className={styles.back}>← Portfolio</Link>
        <div className={styles.toolbarActions}>
          <Link href="/cv" className={styles.back}>Full CV</Link>
          <a className={styles.download} href={CV_PDF} download>Download PDF</a>
        </div>
      </nav>

      <div className={styles.sheet}>
        <header className={styles.hero}>
          <h1>Alexis Reyna</h1>
          <p className={styles.role}>For Nous Research: inference infrastructure, LLM agents and the cloud underneath</p>
          <p className={styles.contact}>
            <span>Monterrey, Mexico (GMT-6), open to remote work</span>
            {CV_LINKS.map(link => <a key={link.href} href={link.href} {...external}>{link.label}</a>)}
            <Link href="/#contact">Contact</Link>
          </p>
        </header>

        <section aria-labelledby="nous-why">
          <h2 id="nous-why">Why these roles</h2>
          <p className={styles.summary}>
            I built and operate a small inference platform: an OpenAI-compatible API over open-weight models, with metering, routing and
            billing. I also run LLM agents that talk with real players on a public server. Hermes Agent, Nous Portal and Hermes Cloud bring
            those two things together, and that is the work I want to do.
          </p>
        </section>

        <section aria-labelledby="nous-work">
          <h2 id="nous-work">Selected work</h2>
          {WORK.map(item => (
            <article className={styles.entry} key={item.name}>
              <header className={styles.entryHead}>
                <h3><span className={styles.org}>{item.name}</span>, {item.what}</h3>
                <p className={styles.entryLinks}>{item.links.map(link => <a key={link.href} href={link.href} aria-label={`${item.name}: ${link.label}`} {...external}>{link.label}</a>)}</p>
              </header>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </section>

        {FIT.map(fit => (
          <section aria-labelledby={`nous-${fit.id}`} key={fit.id}>
            <h2 id={`nous-${fit.id}`}><a href={fit.href} {...external}>{fit.role}</a></h2>
            <dl className={styles.skills}>
              {fit.rows.map(([ask, evidence]) => <div key={ask}><dt>{ask}</dt><dd>{evidence}</dd></div>)}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
