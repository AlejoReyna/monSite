"use client";

import { useCopy } from "@/components/use-copy";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, ChevronLeft, Maximize2, Minimize2, Minus, X } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { animateGenie } from "@/lib/desktop/genie";
import { useWindowFrame } from "@/lib/desktop/use-window-frame";
import { CASE_STUDIES, CASE_STUDY_GROUPS } from "@/lib/desktop/portfolio-content";
import {
  AWS_AI_BADGE,
  AWS_CLOUD_BADGE,
  CV_APP,
  DESKTOP_ITEMS,
  DESKTOP_ORDER,
  GAMEBOY_APP,
  MONETTA_DETAIL,
  PROJECT_BRAND_ICONS,
  PROJECT_DETAILS,
  isTerminalProjectId,
  type ProjectDetail,
} from "@/lib/desktop/project-details";
import DesktopIcons, { type DesktopIconItem } from "./desktop-icons";
import WindowResizeHandles from "./window-resize-handles";
import styles from "./mac-projects.module.css";

const GameBoyPlayer = dynamic(() => import("./gameboy-player"), { ssr: false });

const projects = PROJECT_DETAILS;
const GAMEBOY = GAMEBOY_APP;
const AWS_BADGE = AWS_AI_BADGE;
const AWS_CLOUD_BADGE_INFO = AWS_CLOUD_BADGE;
const CV = CV_APP;
const MONETTA = MONETTA_DETAIL;

// The preview video plays on a plain dark panel; a project without one shows its image instead.
function Cover({ project, label }: { project: ProjectDetail; label: string }) {
  return <div className={styles.cover}>
    {project.video ? <video className={styles.coverVideo} autoPlay muted loop playsInline preload="metadata" poster={project.image ?? undefined} aria-label={`${project.title} — ${label}`}>
      <source src={project.video} type="video/mp4" />
    </video> : <Image className={project.containImage ? styles.coverContain : undefined} src={project.image} alt={`${project.title} — ${label}`} fill sizes="(max-width: 610px) 90vw, 360px" />}
  </div>;
}

export default function MacProjects({
  open,
  onOpen,
  onClose,
  selectedProjectId = null,
  projectRequest = 0,
  desktopFoldersInteractive = true,
  onOpenProjectInTerminal,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  selectedProjectId?: string | null;
  projectRequest?: number;
  desktopFoldersInteractive?: boolean;
  onOpenProjectInTerminal?: (projectId: string) => void;
}) {
  const copyText = useCopy();
  const { language } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [gameBoyOpen, setGameBoyOpen] = useState(false);
  const [homeQuery, setHomeQuery] = useState("");
  // Sync Spotlight / Orbit project selection when Finder opens or the id changes.
  useEffect(() => {
    if (!selectedProjectId) return;
    const timer = window.setTimeout(() => setSelected(selectedProjectId), 0);
    return () => window.clearTimeout(timer);
  }, [selectedProjectId, projectRequest, open]);
  const windowRef = useRef<HTMLElement>(null);
  // Small enough to tuck beside the terminal, large enough for the 3-column grid and a stacked detail page.
  const { style: frameStyle, resizable, handleProps, titleBarProps } = useWindowFrame(windowRef, { minWidth: 440, minHeight: 300 });
  const minimized = useRef(false);
  const cancelGenie = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    if (!open || !windowRef.current) return;
    cancelGenie.current?.();
    if (minimized.current) {
      cancelGenie.current = animateGenie(windowRef.current, document.getElementById("mac-projects-launcher"), true, () => closeRef.current?.focus({ preventScroll: true }));
      minimized.current = false;
    }
    closeRef.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => () => cancelGenie.current?.(), []);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const copy = language === "es"
    ? { title: copyText("Proyectos"), back: "Todos los proyectos", close: "Cerrar", minimize: "Minimizar al Dock", maximize: "Maximizar", restore: "Restaurar tamaño", open: "Abrir proyecto", applications: "Aplicaciones", preview: "Vista previa", visit: "Visitar tienda web", work: "Lo que hice", role: "Rol:", weddingDate: "Fecha de la boda:", cv: "Abrir CV (PDF)" }
    : { title: copyText("Projects"), back: "All projects", close: "Close", minimize: "Minimize to Dock", maximize: "Maximize", restore: "Restore window size", open: "Open project", applications: "Applications", preview: "Preview", visit: "Visit web store", work: "What I did", role: "Role:", weddingDate: "Wedding date:", cv: "Open CV (PDF)" };
  const project = projects.find(item => item.id === selected);
  const app = selected === MONETTA.id ? MONETTA : null;
  const dismiss = () => {
    cancelGenie.current?.();
    setSelected(null);
    minimized.current = false;
    setExpanded(false);
    onClose();
    requestAnimationFrame(() => (opener.current?.isConnected ? opener.current : document.getElementById("mac-projects-launcher"))?.focus({ preventScroll: true }));
  };
  const minimize = () => {
    if (!windowRef.current) return;
    cancelGenie.current?.();
    minimized.current = true;
    cancelGenie.current = animateGenie(windowRef.current, document.getElementById("mac-projects-launcher"));
    // Commit immediately: the inert visual layer finishes independently, and
    // the Dock can restore Finder even during the minimize animation.
    onClose();
    document.getElementById("mac-projects-launcher")?.focus({ preventScroll: true });
  };
  const isolate = (event: { stopPropagation: () => void }) => event.stopPropagation();
  const openItem = (id: string, button: HTMLButtonElement, preferTerminal = false) => {
    if (id === GAMEBOY.id) {
      button.focus({ preventScroll: true });
      setGameBoyOpen(true);
      return;
    }
    if (preferTerminal && onOpenProjectInTerminal && isTerminalProjectId(id)) {
      onOpenProjectInTerminal(id);
      return;
    }
    opener.current = button;
    setSelected(id);
    onOpen();
    requestAnimationFrame(() => closeRef.current?.focus());
  };
  const launcher = (id: string, title: string, art: ReactNode) => <button key={id} className={styles.folderButton} onClick={event => openItem(id, event.currentTarget)} aria-label={`${copy.open}: ${title}`}>
    {art}<strong>{title}</strong>
  </button>;

  // Desktop icons keep their own layer so opening Finder never unmounts them.
  // Project-specific artwork replaces the generic folder on both desktop and Finder.
  const brandIcon = (id: string) => PROJECT_BRAND_ICONS[id] ?? null;
  const brandArt = (id: string, icon: string) =>
    <span className={`${styles.appArt} ${styles.transparentArt} ${id === "plebes" || id === GAMEBOY.id ? styles.pixelArtAsset : id === "nonamedbot" ? styles.bscArt : id === "wedding-cindy" ? styles.cindyArt : ""}`} aria-hidden="true">
      <Image src={icon} alt="" width={96} height={96} unoptimized loading="eager" />
    </span>;
  const projectArt = (id: string) => {
    const icon = brandIcon(id);
    return icon
      ? brandArt(id, icon)
      : <span className={styles.folderArt} aria-hidden="true"><span className={styles.folderBack} /><span className={styles.folderFront} /></span>;
  };
  const monettaArt = <span className={styles.appArt} aria-hidden="true"><Image src={MONETTA.icon} alt="" width={96} height={96} unoptimized loading="eager" /></span>;
  const gameBoyArt = brandArt(GAMEBOY.id, GAMEBOY.icon);
  const awsArt = <span className={`${styles.appArt} ${styles.badgeArt}`} aria-hidden="true"><Image src={AWS_BADGE.icon} alt="" width={96} height={96} unoptimized loading="eager" /></span>;
  const awsCloudArt = <span className={`${styles.appArt} ${styles.badgeArt}`} aria-hidden="true"><Image src={AWS_CLOUD_BADGE_INFO.icon} alt="" width={96} height={96} unoptimized loading="eager" /></span>;
  // A blank page with a folded corner, like the generic PDF icon in macOS.
  const cvArt = <span className={styles.documentArt} aria-hidden="true"><span className={styles.documentPage}>PDF</span></span>;
  const itemTitle = (id: string) => projects.find(entry => entry.id === id)?.title ?? (id === MONETTA.id ? MONETTA.title : id === GAMEBOY.id ? GAMEBOY.title : id === "aws-ai" ? AWS_BADGE.title : id === "aws-cloud" ? AWS_CLOUD_BADGE_INFO.title : id);
  const itemArt = (id: string) => projects.some(entry => entry.id === id) ? projectArt(id) : id === MONETTA.id ? monettaArt : id === GAMEBOY.id ? gameBoyArt : id === "aws-ai" ? awsArt : awsCloudArt;
  // Order here is the default desktop arrangement, filled row by row in two columns (more columns when they don't fit).
  const desktopIcons: DesktopIconItem[] = [
    ...DESKTOP_ORDER.map((id): DesktopIconItem => id === "aws-ai" || id === "aws-cloud"
      ? { id, title: itemTitle(id), kind: "web", ariaLabel: id === "aws-ai" ? AWS_BADGE.label : AWS_CLOUD_BADGE_INFO.label, href: id === "aws-ai" ? AWS_BADGE.href : AWS_CLOUD_BADGE_INFO.href, art: itemArt(id) }
      : { id, title: itemTitle(id), kind: "application", ariaLabel: `${copy.open}: ${itemTitle(id)}`, art: itemArt(id), onOpen: button => openItem(id, button, true) }),
    { id: CV.id, title: CV.title, kind: "pdf", ariaLabel: copy.cv, href: CV.href, art: cvArt },
  ];
  const linkLauncher = (id: string, title: string, label: string, href: string, art: ReactNode) => <a key={id} className={styles.folderButton} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{art}<strong>{title}</strong></a>;
  const folderItem = (id: string) => {
    const item = projects.find(entry => entry.id === id);
    if (item) return launcher(item.id, item.title, projectArt(item.id));
    if (id === MONETTA.id) return launcher(MONETTA.id, MONETTA.title, monettaArt);
    if (id === GAMEBOY.id) return launcher(GAMEBOY.id, GAMEBOY.title, gameBoyArt);
    if (id === "aws-ai") return linkLauncher(id, AWS_BADGE.title, AWS_BADGE.label, AWS_BADGE.href, awsArt);
    if (id === "aws-cloud") return linkLauncher(id, AWS_CLOUD_BADGE_INFO.title, AWS_CLOUD_BADGE_INFO.label, AWS_CLOUD_BADGE_INFO.href, awsCloudArt);
    return null;
  };
  // Phones show every project as a home screen of apps, grouped like the case studies, as in the mockup Alexis picked.
  const appIcon = (id: string) => id === MONETTA.id ? MONETTA.icon : id === GAMEBOY.id ? GAMEBOY.icon : id === "aws-ai" ? AWS_BADGE.icon : id === "aws-cloud" ? AWS_CLOUD_BADGE_INFO.icon : brandIcon(id);
  const homeGroups = [
    ...CASE_STUDY_GROUPS.map(group => ({ id: group.id, label: group.label[language], items: Object.entries(CASE_STUDIES).filter(([, study]) => study.group === group.id).map(([id]) => id) })),
    { id: "more", label: language === "es" ? "Más" : "More", items: [GAMEBOY.id, "aws-ai", "aws-cloud", CV.id] },
  ];
  const query = homeQuery.trim().toLowerCase();
  const homeApp = (id: string) => {
    const title = id === CV.id ? CV.title : itemTitle(id);
    if (query && !title.toLowerCase().includes(query)) return null;
    const icon = appIcon(id);
    const art = id === CV.id
      ? <span className={styles.homePdf} aria-hidden="true">PDF</span>
      : icon && <Image className={`${styles.homeIcon} ${id === "plebes" || id === GAMEBOY.id ? styles.homePixel : ""} ${id === "clabe402" || id === MONETTA.id ? styles.homeRounded : ""} ${id === "nonamedbot" ? styles.homeBsc : ""} ${id === "wedding-cindy" ? styles.homeInvert : ""}`} src={icon} alt="" width={104} height={104} unoptimized loading="eager" />;
    const label = <span className={styles.homeLabel}>{title}</span>;
    if (id === CV.id) return <a key={id} className={styles.homeApp} href={CV.href} target="_blank" rel="noopener noreferrer" aria-label={copy.cv}>{art}{label}</a>;
    if (id === "aws-ai" || id === "aws-cloud") return <a key={id} className={styles.homeApp} href={id === "aws-ai" ? AWS_BADGE.href : AWS_CLOUD_BADGE_INFO.href} target="_blank" rel="noopener noreferrer" aria-label={id === "aws-ai" ? AWS_BADGE.label : AWS_CLOUD_BADGE_INFO.label}>{art}{label}</a>;
    return <button key={id} type="button" className={styles.homeApp} onClick={event => openItem(id, event.currentTarget, true)} aria-label={`${copy.open}: ${title}`}>{art}{label}</button>;
  };
  const homeSections = homeGroups.map(group => ({ ...group, apps: group.items.map(homeApp).filter(Boolean) })).filter(group => group.apps.length);

  return <>
    <div className={styles.desktopSurface} onKeyDown={isolate} onTouchStart={isolate} onTouchEnd={isolate}>
      <DesktopIcons items={desktopIcons} interactive={desktopFoldersInteractive} label={copy.title} className={styles.desktopFolders} iconClassName={styles.folderButton} ghostClassName={styles.dragGhost} />
      <section className={styles.home} aria-label={copy.title} inert={!desktopFoldersInteractive}>
        <label className={styles.homeFind}>
          <span aria-hidden="true">/</span>
          <input type="search" value={homeQuery} onChange={event => setHomeQuery(event.target.value)} placeholder={language === "es" ? "Buscar un proyecto" : "Search projects"} aria-label={language === "es" ? "Buscar un proyecto" : "Search projects"} enterKeyHint="search" autoComplete="off" />
        </label>
        <div className={styles.homeList}>
          {homeSections.map(group => <div key={group.id} className={styles.homeGroup}><h3>{group.label}</h3><div className={styles.homeGrid}>{group.apps}</div></div>)}
          {!homeSections.length && <p className={styles.homeEmpty}>{language === "es" ? "Ningún proyecto se llama así." : "No project matches that."}</p>}
        </div>
      </section>
    </div>
    {open && <div className={`${styles.surface} ${expanded ? styles.surfaceFullScreen : ""}`} onKeyDown={event => { event.stopPropagation(); if (event.key === "Escape") { event.preventDefault(); dismiss(); } }} onTouchStart={isolate} onTouchEnd={isolate}>
      <section ref={windowRef} className={`${styles.window} ${expanded ? styles.expanded : ""}`} style={expanded ? undefined : frameStyle} role="region" aria-label={`Finder — ${copy.title}`}>
        {/* The title bar moves the window; double-clicking it zooms, as in macOS's default setting. */}
        <header className={styles.toolbar} {...(expanded ? {} : titleBarProps)} onDoubleClick={event => { if (!(event.target as Element).closest("button, a")) setExpanded(value => !value); }}>
          <div className={styles.traffic}><button ref={closeRef} className={styles.close} onClick={dismiss} aria-label={copy.close}><X size={10} /></button><button className={styles.minimize} onClick={minimize} aria-label={copy.minimize}><Minus size={10} /></button><button className={styles.zoom} onClick={() => setExpanded(value => !value)} aria-label={expanded ? copy.restore : copy.maximize} aria-pressed={expanded}>{expanded ? <Minimize2 size={9} /> : <Maximize2 size={9} />}</button></div>
          {(project || app) && <div className={styles.navigation}><button onClick={() => setSelected(null)} aria-label={copy.back}><ChevronLeft size={20} /></button></div>}
          <strong>{project?.title ?? app?.title ?? copy.title}<span className={styles.titleContext}> — {app ? copy.applications : "Local"}</span></strong>
        </header>
        <div className={styles.body}>
          <div className={styles.content} key={selected ?? "all"}>
            {project ? <article className={`${styles.detail} ${project.highlights ? styles.detailLong : ""}`} style={{ "--folder-color": project.color } as CSSProperties}>
              <Cover project={project} label={copy.preview} />
              <div className={styles.detailText}>{project.category && <small>{copyText(project.category)}</small>}<h2>{copyText(project.title)}</h2>{project.role && <p className={styles.role}><strong>{copy.role}</strong> {project.role[language]}</p>}{project.weddingDate && <p className={styles.role}><strong>{copy.weddingDate}</strong> {project.weddingDate[language]}</p>}<p>{project.description[language]}</p>{project.highlights && <section className={styles.highlights} aria-label={copy.work}><h3>{copy.work}</h3><ol>{project.highlights[language].map(item => <li key={item}>{item}</li>)}</ol></section>}<ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><a href={project.href} target="_blank" rel="noopener noreferrer">{copy.open}<ArrowUpRight size={14} /></a></div>
            </article> : app ? <article className={`${styles.detail} ${styles.detailLong}`} style={{ "--folder-color": app.color } as CSSProperties}>
              <section className={styles.appMedia} aria-label={`${app.title} — ${copy.preview}`}><h3>{copy.preview}</h3><video className={`${styles.coverVideo} ${styles.appVideo}`} autoPlay muted loop playsInline preload="metadata" poster={app.poster} aria-label={`${app.title} — ${copy.preview}`}><source src={app.video} type="video/mp4" /></video></section>
              <div className={styles.appDetails}>
                <header className={styles.appHeader}>
                  <Image className={styles.appIcon} src={MONETTA.icon} alt="" width={96} height={96} unoptimized />
                  <div className={styles.detailText}><small className={styles.devStatus}>{app.status[language]}</small><h2>{copyText(app.title)}</h2><p>{app.subtitle[language]}</p><a href={app.href} target="_blank" rel="noopener noreferrer">{copy.visit}<ArrowUpRight size={14} /></a></div>
                </header>
                <dl className={styles.appInfo}>{app.info.map(item => <div key={item.label.en}><dt>{item.label[language]}</dt><dd>{typeof item.value === "string" ? item.value : item.value[language]}</dd></div>)}</dl>
                <div className={`${styles.detailText} ${styles.appDescription}`}><p className={styles.role}><strong>{copy.role}</strong> {app.role[language]}</p><p>{app.description[language]}</p><section className={styles.highlights} aria-label={copy.work}><h3>{copy.work}</h3><ol>{app.highlights[language].map(item => <li key={item}>{item}</li>)}</ol></section><ul>{app.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
              </div>
            </article> : <div className={styles.grid}>
              {DESKTOP_ITEMS.map(folderItem)}
              {linkLauncher(CV.id, CV.title, copy.cv, CV.href, cvArt)}
            </div>}
          </div>
        </div>
        {resizable && !expanded && <WindowResizeHandles handleProps={handleProps} />}
      </section>
    </div>}
    {gameBoyOpen && <GameBoyPlayer onExit={() => setGameBoyOpen(false)} />}
  </>;
}
