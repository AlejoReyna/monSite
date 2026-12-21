"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/lang-context";
import { CASE_STUDIES, caseStudyProjects } from "@/lib/desktop/portfolio-content";
import styles from "./case-study-window.module.css";

const COPY = {
  en: { problem: "The problem", built: "What I built", architecture: "Architecture", results: "Results", projects: "Projects", window: "Case studies" },
  es: { problem: "El problema", built: "Qué construí", architecture: "Arquitectura", results: "Resultados", projects: "Proyectos", window: "Casos de estudio" },
};

type Props = {
  projectId: string;
  onSelect: (projectId: string) => void;
  isActive?: boolean;
};

/** One window for every project: the same sections, filled from portfolio-content.ts. */
export default function CaseStudyWindow({ projectId, onSelect, isActive = true }: Props) {
  const { language } = useLanguage();
  const copy = COPY[language];
  const groups = caseStudyProjects();
  const study = CASE_STUDIES[projectId] ?? CASE_STUDIES[groups[0].projects[0].id];
  const project = groups.flatMap(group => group.projects).find(item => item.id === projectId) ?? groups[0].projects[0];
  const bodyRef = useRef<HTMLDivElement>(null);

  // A new project opens at its top, not where the previous one was scrolled to.
  useEffect(() => { bodyRef.current?.scrollTo({ top: 0 }); }, [projectId]);

  const internal = (href: string) => href.startsWith("/");

  return (
    <section className={styles.window} aria-label={copy.window} inert={!isActive}>
      <nav className={styles.sidebar} aria-label={copy.projects}>
        <div className={styles.lights} aria-hidden="true"><i /><i /><i /></div>
        {groups.map(({ group, projects }) => (
          <div className={styles.group} key={group.id}>
            <p className={styles.groupLabel}>{group.label[language]}</p>
            <ul>
              {projects.map(item => (
                <li key={item.id}>
                  <button type="button" aria-current={item.id === project.id ? "page" : undefined} onClick={() => onSelect(item.id)}>
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className={styles.body} ref={bodyRef} data-carousel-scrollable="true" tabIndex={0} aria-live="polite">
        <header className={styles.head}>
          <Image className={styles.icon} src={study.icon} alt="" width={84} height={84} unoptimized />
          <div className={styles.titles}>
            <h2>{project.title}</h2>
            <p>{study.tagline[language]}</p>
          </div>
          <div className={styles.links}>
            {study.links.map((link, index) => (
              <a key={link.href} className={index === 0 ? styles.primary : styles.secondary} href={link.href} {...(internal(link.href) ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                {link.label[language]}{!internal(link.href) && <ArrowUpRight size={15} aria-hidden="true" />}
              </a>
            ))}
          </div>
        </header>

        <ul className={styles.tags} aria-label="Stack">
          <li className={styles.roleTag}>{study.role[language]}</li>
          {study.when && <li>{study.when[language]}</li>}
          {study.stack.map(item => <li key={item}>{item}</li>)}
        </ul>

        <div className={styles.columns}>
          <section>
            <h3>{copy.problem}</h3>
            <p>{study.problem[language]}</p>
          </section>
          <section>
            <h3>{copy.built}</h3>
            <p>{study.built[language]}</p>
          </section>
        </div>

        <section>
          <h3>{copy.architecture}</h3>
          <div className={styles.diagram} role="img" aria-label={study.architecture.map(column => column.map(node => node.label[language]).join(", ")).join(" → ")}>
            {study.architecture.map((column, index) => (
              <Fragment key={index}>
                {index > 0 && <span className={styles.arrow} aria-hidden="true">→</span>}
                <div className={styles.layer}>
                  {column.map(node => (
                    <div key={node.label.en} className={node.accent ? `${styles.node} ${styles.accent}` : styles.node}>
                      {node.label[language]}
                      {node.detail && <span>{node.detail[language]}</span>}
                    </div>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </section>

        <section>
          <h3>{copy.results}</h3>
          <ul className={styles.results}>
            {study.results.map(result => (
              <li key={result.big.en}>
                <strong>{result.big[language]}</strong>
                <span>{result.small[language]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
