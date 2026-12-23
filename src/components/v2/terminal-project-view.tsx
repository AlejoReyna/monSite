"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { useCopy } from "@/components/use-copy";
import { CASE_STUDIES } from "@/lib/desktop/portfolio-content";
import {
  findProjectDetail,
  MONETTA_DETAIL,
  PROJECT_BRAND_ICONS,
} from "@/lib/desktop/project-details";
import styles from "./terminal-project-view.module.css";

type TerminalProjectViewProps = {
  projectId: string;
  onBack?: () => void;
  compact?: boolean;
};

type ProjectTab = "overview" | "architecture" | "work";
type MediaShape = "portrait" | "square" | "wide" | "ultrawide";

const MEDIA_META: Record<string, { shape: MediaShape; ratio: string }> = {
  inverater: { shape: "portrait", ratio: "720 / 900" },
  cafeteria: { shape: "portrait", ratio: "720 / 900" },
  "wedding-cindy": { shape: "portrait", ratio: "720 / 900" },
  nonamedbot: { shape: "portrait", ratio: "720 / 900" },
  wedding: { shape: "square", ratio: "1440 / 1378" },
  cards402: { shape: "square", ratio: "960 / 918" },
  aipenguins: { shape: "square", ratio: "1 / 1" },
  plebes: { shape: "wide", ratio: "1356 / 768" },
  clabe402: { shape: "wide", ratio: "960 / 528" },
  monetta: { shape: "ultrawide", ratio: "1600 / 552" },
};

const COPY = {
  en: {
    back: "Back",
    backLabel: "Back to terminal",
    tabsLabel: "Project sections",
    tabOverview: "Overview",
    tabArchitecture: "Architecture",
    tabWork: "What I did",
    preview: "Preview",
    open: "Open",
    visit: "Visit store",
    problem: "The problem",
    built: "What I built",
    results: "Key impact",
    architecture: "System flow",
    stack: "Stack",
    context: "Context",
    details: "Full context",
    role: "Role",
    when: "Timeline",
    weddingDate: "Wedding date",
  },
  es: {
    back: "Volver",
    backLabel: "Volver a la terminal",
    tabsLabel: "Secciones del proyecto",
    tabOverview: "Resumen",
    tabArchitecture: "Arquitectura",
    tabWork: "Lo que hice",
    preview: "Vista previa",
    open: "Abrir",
    visit: "Visitar tienda",
    problem: "El problema",
    built: "Qué construí",
    results: "Impacto clave",
    architecture: "Flujo del sistema",
    stack: "Tecnologías",
    context: "Contexto",
    details: "Contexto completo",
    role: "Rol",
    when: "Periodo",
    weddingDate: "Fecha de la boda",
  },
} as const;

function normalizeHref(href: string) {
  return href.replace(/\/+$/, "");
}

function mergeTags(primary: string[], secondary: string[] = []): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tag of [...primary, ...secondary]) {
    const key = tag.toLowerCase().replace(/\s+/g, "");
    if (seen.has(key)) continue;
    // Skip combined tags like "C#/.NET" when every part is already listed.
    const parts = tag.split("/").map(part => part.trim().toLowerCase().replace(/\s+/g, "")).filter(Boolean);
    if (parts.length > 1 && parts.every(part => seen.has(part))) continue;
    seen.add(key);
    out.push(tag);
  }
  return out;
}

export default function TerminalProjectView({
  projectId,
  onBack,
  compact = false,
}: TerminalProjectViewProps) {
  const copyText = useCopy();
  const { language } = useLanguage();
  const copy = COPY[language];
  const bodyRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const [tabState, setTabState] = useState<{ projectId: string; tab: ProjectTab }>({
    projectId,
    tab: "overview",
  });
  const activeTab: ProjectTab = tabState.projectId === projectId ? tabState.tab : "overview";
  const setActiveTab = (tab: ProjectTab) => setTabState({ projectId, tab });

  const app = projectId === MONETTA_DETAIL.id ? MONETTA_DETAIL : null;
  const project = app ? null : findProjectDetail(projectId);
  const study = CASE_STUDIES[projectId];

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    backRef.current?.focus({ preventScroll: true });
  }, [projectId]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [activeTab]);

  if (!project && !app) return null;

  const title = app ? app.title : project!.title;
  const color = app ? app.color : project!.color;
  const icon = PROJECT_BRAND_ICONS[projectId];
  const href = app ? app.href : project!.href;
  const baseTags = app ? app.tags : project!.tags;
  const allTags = mergeTags(baseTags, study?.stack);
  const description = app ? app.description[language] : project!.description[language];
  const tagline = study?.tagline[language] ?? (app ? app.subtitle[language] : undefined);
  const roleLabel = study?.role[language] ?? (app ? app.role[language] : project?.role?.[language]);
  const whenLabel = project?.weddingDate?.[language] ?? study?.when?.[language];
  const highlights = app ? app.highlights[language] : project?.highlights?.[language];

  const primaryLabel = study?.links[0]?.label[language] ?? (app ? copy.visit : copy.open);
  const primaryHref = study?.links[0]?.href ?? href;
  const secondaryLinks = (study?.links ?? []).filter(
    link => normalizeHref(link.href) !== normalizeHref(primaryHref),
  );

  const tabs: { id: ProjectTab; code: string; label: string; count?: number }[] = [
    { id: "overview", code: "01", label: copy.tabOverview },
    ...(study?.architecture.length ? [{ id: "architecture" as const, code: "02", label: copy.tabArchitecture }] : []),
    ...(highlights && highlights.length > 0
      ? [{ id: "work" as const, code: study?.architecture.length ? "03" : "02", label: copy.tabWork, count: highlights.length }]
      : []),
  ];

  const currentTab: ProjectTab = tabs.some(item => item.id === activeTab) ? activeTab : "overview";

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = tabs.findIndex(item => item.id === currentTab);
    const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    if (!next) return;
    setActiveTab(next.id);
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons[tabs.findIndex(item => item.id === next.id)]?.focus();
  };

  const iconClassName = [
    styles.icon,
    projectId === "plebes" ? styles.pixelArt : "",
    projectId === "nonamedbot" ? styles.bscCrop : "",
    projectId === "wedding-cindy" ? styles.invertIcon : "",
    projectId === "monetta" || projectId === "clabe402" ? styles.roundedIcon : "",
  ].filter(Boolean).join(" ");

  const isInternal = (url: string) => url.startsWith("/");
  const mediaMeta = MEDIA_META[projectId] ?? { shape: "wide" as MediaShape, ratio: "16 / 10" };

  return (
    <div
      className={`${styles.root} ${compact ? styles.compact : ""}`}
      style={{ "--project-color": color, "--media-ratio": mediaMeta.ratio } as CSSProperties}
      data-terminal-project={projectId}
      data-media-shape={mediaMeta.shape}
    >
      {/* Sticky navigation + primary actions */}
      <div className={styles.topbar}>
        {onBack && (
          <button
            ref={backRef}
            type="button"
            className={styles.backButton}
            onClick={onBack}
            aria-label={copy.backLabel}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>{copy.back}</span>
          </button>
        )}
        <span className={styles.path} aria-hidden="true">
          ~/projects/{projectId}
        </span>

        <div className={styles.topActions}>
          {secondaryLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={styles.secondaryAction}
              {...(isInternal(link.href) ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            >
              <span>{link.label[language]}</span>
              {!isInternal(link.href) && <ArrowUpRight size={13} aria-hidden="true" />}
            </a>
          ))}
          <a
            href={primaryHref}
            className={styles.primaryAction}
            {...(isInternal(primaryHref) ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            <span>{compact ? (app ? copy.visit : copy.open) : primaryLabel}</span>
            {!isInternal(primaryHref) && <ArrowUpRight size={13} aria-hidden="true" />}
          </a>
          {!compact && onBack && <kbd className={styles.escHint}>Esc</kbd>}
        </div>
      </div>

      {/* Compact single-row masthead: identity on the left, tabs on the right */}
      <div className={styles.masthead}>
        <div className={styles.identity}>
          {icon && (
            <span className={styles.iconFrame} aria-hidden="true">
              <Image
                src={icon}
                alt=""
                width={48}
                height={48}
                unoptimized
                className={iconClassName}
              />
            </span>
          )}
          <div className={styles.heading}>
            <div className={styles.titleRow}>
              <h2>{copyText(title)}</h2>
              {app ? (
                <span className={styles.devStatus}>{app.status[language]}</span>
              ) : (
                project?.category && <span className={styles.category}>{copyText(project.category)}</span>
              )}
            </div>
            {(tagline || roleLabel || whenLabel) && (
              <p className={styles.subline}>
                {tagline && <span className={styles.tagline}>{tagline}</span>}
                {tagline && (roleLabel || whenLabel) && <span className={styles.metaDot} aria-hidden="true">·</span>}
                {roleLabel && <span className={styles.metaPart}>{roleLabel}</span>}
                {roleLabel && whenLabel && <span className={styles.metaDot} aria-hidden="true">·</span>}
                {whenLabel && <span className={styles.metaPart}>{whenLabel}</span>}
              </p>
            )}
          </div>
        </div>

        {tabs.length > 1 && (
          <div
            className={styles.tabs}
            role="tablist"
            aria-label={copy.tabsLabel}
            onKeyDown={onTabKeyDown}
          >
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`project-tab-${tab.id}`}
                aria-selected={currentTab === tab.id}
                aria-controls={`project-panel-${tab.id}`}
                tabIndex={currentTab === tab.id ? 0 : -1}
                className={styles.tabButton}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className={styles.tabCode} aria-hidden="true">{tab.code}</span>
                <span>{tab.label}</span>
                {tab.count !== undefined && <span className={styles.tabCount}>{tab.count}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Scrollable active tab panel */}
      <div
        ref={bodyRef}
        key={`${projectId}-${currentTab}`}
        id={`project-panel-${currentTab}`}
        role="tabpanel"
        aria-labelledby={tabs.length > 1 ? `project-tab-${currentTab}` : undefined}
        className={styles.body}
        tabIndex={0}
        data-carousel-scrollable="true"
      >
        {currentTab === "overview" && (
          <div className={styles.overviewStack}>
            <div className={styles.bento} data-shape={mediaMeta.shape}>
              <div className={styles.mediaCol}>
                <div className={styles.media}>
                  {app ? (
                    <video
                      className={styles.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={app.poster}
                      aria-label={`${app.title} — ${copy.preview}`}
                    >
                      <source src={app.video} type="video/mp4" />
                    </video>
                  ) : project?.video ? (
                    <video
                      className={styles.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={project.image}
                      aria-label={`${project.title} — ${copy.preview}`}
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  ) : (
                    project && (
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${copy.preview}`}
                        fill
                        sizes="(max-width: 640px) 90vw, 520px"
                        className={project.containImage ? styles.imageContain : styles.imageCover}
                      />
                    )
                  )}
                </div>
              </div>

              <div className={styles.briefCol}>
                {study ? (
                  <>
                    <section className={styles.briefCard}>
                      <h3>{copy.problem}</h3>
                      <p>{study.problem[language]}</p>
                    </section>
                    <section className={styles.briefCard}>
                      <h3>{copy.built}</h3>
                      <p>{study.built[language]}</p>
                    </section>
                  </>
                ) : (
                  <section className={styles.briefCard}>
                    <h3>{copy.context}</h3>
                    <p>{description}</p>
                  </section>
                )}

                {app && (
                  <dl className={styles.appInfo}>
                    {app.info.map(item => (
                      <div key={item.label.en}>
                        <dt>{item.label[language]}</dt>
                        <dd>{typeof item.value === "string" ? item.value : item.value[language]}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <section className={styles.briefCard} aria-label={copy.stack}>
                  <h3>{copy.stack}</h3>
                  <ul className={styles.tags}>
                    {allTags.map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {study && study.results.length > 0 && (
              <section className={styles.impactSection} aria-label={copy.results}>
                <h3 className={styles.sectionHeading}>{copy.results}</h3>
                <ul className={styles.results}>
                  {study.results.map(result => (
                    <li key={result.big.en}>
                      <strong>{result.big[language]}</strong>
                      <span>{result.small[language]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {currentTab === "architecture" && study && (
          <div className={styles.archStack}>
            <section className={styles.archBlock}>
              <h3 className={styles.sectionHeading}>{copy.architecture}</h3>
              <div
                className={styles.diagram}
                role="img"
                aria-label={study.architecture
                  .map(column => column.map(node => node.label[language]).join(", "))
                  .join(" → ")}
              >
                {study.architecture.map((column, index) => (
                  <Fragment key={index}>
                    {index > 0 && <span className={styles.arrow} aria-hidden="true">→</span>}
                    <div className={styles.layer}>
                      {column.map(node => (
                        <div
                          key={node.label.en}
                          className={node.accent ? `${styles.node} ${styles.nodeAccent}` : styles.node}
                        >
                          <strong>{node.label[language]}</strong>
                          {node.detail && <span>{node.detail[language]}</span>}
                        </div>
                      ))}
                    </div>
                  </Fragment>
                ))}
              </div>
            </section>

            <div className={styles.archMetaGrid}>
              <section className={styles.briefCard}>
                <h3>{copy.stack}</h3>
                <ul className={styles.tags} aria-label={copy.stack}>
                  {allTags.map(tag => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>

              {(roleLabel || whenLabel) && (
                <section className={styles.briefCard}>
                  <h3>{copy.context}</h3>
                  <dl className={styles.metaList}>
                    {roleLabel && (
                      <div>
                        <dt>{copy.role}</dt>
                        <dd>{roleLabel}</dd>
                      </div>
                    )}
                    {whenLabel && (
                      <div>
                        <dt>{project?.weddingDate ? copy.weddingDate : copy.when}</dt>
                        <dd>{whenLabel}</dd>
                      </div>
                    )}
                  </dl>
                </section>
              )}
            </div>
          </div>
        )}

        {currentTab === "work" && highlights && (
          <div className={styles.workStack}>
            <section className={styles.briefCard}>
              <h3>{copy.details}</h3>
              <p>{description}</p>
            </section>

            <section aria-label={copy.tabWork}>
              <h3 className={styles.sectionHeading}>{copy.tabWork}</h3>
              <ol className={styles.workList}>
                {highlights.map((item, index) => (
                  <li key={item}>
                    <span className={styles.workIndex} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.workText}>{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
