import type { Metadata } from "next";
import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { getRequestLanguage } from "@/lib/request-language";
import {
  CV_CERTIFICATIONS,
  CV_COPY,
  CV_EDUCATION,
  CV_EXPERIENCE,
  CV_EXTRACURRICULAR,
  CV_LINKS,
  CV_PDF,
  CV_PROJECTS,
  CV_SKILLS,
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
  const entries = (list: typeof CV_EXPERIENCE) => list.map(entry => (
    <article className={styles.entry} key={entry.org}>
      <header className={styles.entryHead}>
        <h3><span className={styles.org}>{entry.org}</span> · {entry.title[language]}</h3>
        <p className={styles.meta}>{[entry.place[language], entry.dates[language]].filter(Boolean).join(" · ")}</p>
      </header>
      <ul>{entry.bullets.map(bullet => <li key={bullet.en}>{bullet[language]}</li>)}</ul>
    </article>
  ));

  return (
    <div className={styles.page}>
      <nav className={styles.toolbar} aria-label="CV">
        <Link href="/" className={styles.back}>← {copy.back}</Link>
        <div className={styles.toolbarActions}>
          <LanguageSwitcher size="sm" />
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

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience">{copy.experience}</h2>
          {entries(CV_EXPERIENCE)}
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">{copy.projects}</h2>
          {entries(CV_PROJECTS)}
        </section>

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
            <p className={styles.meta}>{CV_EDUCATION.place[language]}</p>
          </section>
          <section aria-labelledby="cv-certifications">
            <h2 id="cv-certifications">{copy.certifications}</h2>
            <ul className={styles.plain}>
              {CV_CERTIFICATIONS.map(cert => <li key={cert.name}><span className={styles.strong}>{cert.name}</span>{cert.note[language] && <span className={styles.meta}> · {cert.note[language]}</span>}</li>)}
            </ul>
          </section>
        </div>

        <section aria-labelledby="cv-extracurricular">
          <h2 id="cv-extracurricular">{copy.extracurricular}</h2>
          <p><span className={styles.strong}>{CV_EXTRACURRICULAR.title[language]}</span><span className={styles.meta}> · {CV_EXTRACURRICULAR.dates}</span></p>
          <p>{CV_EXTRACURRICULAR.text[language]}</p>
        </section>
      </div>
    </div>
  );
}
