"use client";

import { useLocale } from "@/context/LanguageContext";
import LanguagePicker from "@/components/LanguagePicker";

function printPage() {
  window.print();
}

export default function CVPage() {
  const { t } = useLocale();
  const about = t.data.about;
  const cvExperience = t.data.experience;
  const cvEducation = t.data.education;
  const cvProjects = t.data.projects;

  return (
    <div className="cv-page">
      <div className="cv-toolbar print-hidden">
        <LanguagePicker />
        <button type="button" className="cv-print-btn" onClick={printPage}>
          {t.cv.printBtn}
        </button>
      </div>

      <header className="cv-header">
        <img
          src="/images/avatars/avatar.jpg"
          alt={about.name}
          className="cv-header-photo"
        />
        <div className="cv-header-info">
          <h1 className="cv-header-name">{about.name}</h1>
          <p className="cv-header-title">{about.title}</p>
          <p className="cv-header-tagline">{about.tagline}</p>
          <div className="cv-header-contact">
            <span>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" className="cv-icon"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg>
              m.angles@nakshisoft.com
            </span>
            <a href="https://ooin.github.io" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" className="cv-icon"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
              ooin.github.io
            </a>
          </div>
        </div>
      </header>

      <section className="cv-section">
        <h2 className="cv-section-label">{t.cv.sectionLabels.about}</h2>
        <div className="cv-section-content">
          <p className="cv-about-text">
            {about.cvDescription}
          </p>
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">{t.cv.sectionLabels.experience}</h2>
        <div className="cv-section-content">
          {cvExperience.map((entry, i) => (
            <div key={i} className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-title">{entry.title}</span>
                <span className="cv-entry-period">{entry.period}</span>
              </div>
              <div className="cv-entry-company">{entry.company}</div>
              <p className="cv-entry-desc">
                {(entry as { cvDescription?: string }).cvDescription || entry.description.replace(/<[^>]*>/g, "")}
              </p>
              {entry.roles?.map((role, j) => (
                <div key={j} className="cv-entry-role">
                  <div className="cv-entry-role-title">{role.title}</div>
                  <p className="cv-entry-role-desc">
                    {role.description.replace(/<[^>]*>/g, "")}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">{t.cv.sectionLabels.education}</h2>
        <div className="cv-section-content">
          {cvEducation.map((entry, i) => (
            <div key={i} className="cv-education-entry">
              <div className="cv-entry-header">
                <span className="cv-education-degree">{entry.title}</span>
                <span className="cv-entry-period">{entry.period}</span>
              </div>
              <div className="cv-education-school">{entry.institution}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">{t.cv.sectionLabels.projects}</h2>
        <div className="cv-section-content">
          <div className="cv-projects">
            {cvProjects.map((project, i) => (
              <div key={i} className="cv-project-card">
                <div className="cv-project-title">{project.title}</div>
                <div className="cv-project-status">{t.sections.projects.statuses?.[project.status] ?? project.status}</div>
                <p className="cv-project-desc">
                  {(project as { cvDescription?: string }).cvDescription || project.description.replace(/<[^>]*>/g, "")}
                </p>
                {project.tags && (
                  <div className="cv-project-tags">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="cv-project-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
