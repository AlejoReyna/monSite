import type { Metadata } from "next";
import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { getRequestLanguage } from "@/lib/request-language";
import {
  CV_CERTIFICATIONS,
  CV_COPY,
  CV_EDUCATION,
  CV_LINKS,
  CV_PDF,
  CV_SECTIONS,
  CV_SKILLS,
  CV_SUMMARY,
  type CvEntry,
} from "@/lib/cv/content";
import styles from "./cv.module.css";

/* A plain, fast page for recruiters: one column, real text, no desktop chrome, prints cleanly. */

export async function generateMetadata(): Promise<Metadata> {
  const copy = CV_COPY[await getRequestLanguage()];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: { canonical: "/cv" },
  };
}

export default async function CvPage() {
  const language = await getRequestLanguage();
  const copy = CV_COPY[language];
  const entry = (item: CvEntry) => (
    <article className={styles.entry} key={item.org}>
      <header className={styles.entryHead}>
        <h3>
          {item.href
            ? <a className={styles.org} href={item.href} target="_blank" rel="noopener noreferrer">{item.org}</a>
            : <span className={styles.org}>{item.org}</span>} · {item.title[language]}
        </h3>
        <p className={styles.meta}>{[item.place?.[language], item.dates?.[language]].filter(Boolean).join(" · ")}</p>
      </header>
      <ul>{item.bullets.map(bullet => <li key={bullet.en}>{bullet[language]}</li>)}</ul>
    </article>
  );

  return (
    <div className={styles.page}>
      <nav className={styles.toolbar} aria-label="CV">
        <Link href="/" className={styles.back}>← {copy.back}</Link>
        <div className={styles.toolbarActions}>
          <LanguageSwitcher size="sm" surface="light" />
          <a className={styles.download} href={CV_PDF} download>{copy.download}</a>
        </div>
      </nav>

      <div className={styles.sheet}>
        <header className={styles.hero}>
          <h1>Alexis Reyna</h1>
          <p className={styles.role}>{copy.role}</p>
          <p className={styles.contact}>
            <span>{copy.location}</span>
            {CV_LINKS.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>)}
          </p>
        </header>

        <section aria-labelledby="cv-summary">
          <h2 id="cv-summary">{copy.summary}</h2>
          <p className={styles.summary}>{CV_SUMMARY[language]}</p>
        </section>

        {CV_SECTIONS.map(section => (
          <section aria-labelledby={`cv-${section.id}`} key={section.id}>
            <h2 id={`cv-${section.id}`}>{section.heading[language]}</h2>
            {section.entries.map(entry)}
          </section>
        ))}

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">{copy.skills}</h2>
          <dl className={styles.skills}>
            {CV_SKILLS.map(skill => <div key={skill.label.en}><dt>{skill.label[language]}</dt><dd>{skill.items[language]}</dd></div>)}
          </dl>
        </section>

        <div className={styles.columns}>
          <section aria-labelledby="cv-education">
            <h2 id="cv-education">{copy.education}</h2>
            <p className={styles.strong}>{CV_EDUCATION.school}</p>
            <p>{CV_EDUCATION.program[language]}</p>
            <p className={styles.meta}>{CV_EDUCATION.place[language]} · {CV_EDUCATION.graduation[language]}</p>
          </section>
          <section aria-labelledby="cv-certifications">
            <h2 id="cv-certifications">{copy.certifications}</h2>
            <ul className={styles.plain}>
              {CV_CERTIFICATIONS.map(cert => <li key={cert.name}><a className={styles.strong} href={cert.href} target="_blank" rel="noopener noreferrer">{cert.name}</a>{cert.note[language] && <span className={styles.meta}> · {cert.note[language]}</span>}</li>)}
            </ul>
          </section>
        </div>

      </div>
    </div>
  );
}
