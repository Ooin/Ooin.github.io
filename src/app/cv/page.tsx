"use client";

import { about } from "@/data/about";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { projects } from "@/data/projects";

function printPage() {
  window.print();
}

export default function CVPage() {
  const cvExperience = experience.filter((e) => e.includeInCV !== false);
  const cvEducation = education.filter((e) => e.includeInCV !== false);
  const cvProjects = projects.filter((p) => p.includeInCV !== false);

  return (
    <div className="cv-page">
      <button className="cv-print-btn" onClick={printPage}>
        Print / PDF
      </button>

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
        </div>
      </header>

      <section className="cv-section">
        <h2 className="cv-section-label">About</h2>
        <div className="cv-section-content">
          <p className="cv-about-text">
            {about.cvDescription}
          </p>
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">Experience</h2>
        <div className="cv-section-content">
          {cvExperience.map((entry, i) => (
            <div key={i} className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-title">{entry.title}</span>
                <span className="cv-entry-period">{entry.period}</span>
              </div>
              <div className="cv-entry-company">{entry.company}</div>
              <p className="cv-entry-desc">
                {entry.cvDescription || entry.description.replace(/<[^>]*>/g, "")}
              </p>
              {entry.roles?.map((role, j) => (
                <div key={j} className="cv-entry-role">
                  <div className="cv-entry-role-title">{role.title}</div>
                  <p className="cv-entry-role-desc">
                    {role.cvDescription || role.description.replace(/<[^>]*>/g, "")}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">Education</h2>
        <div className="cv-section-content">
          {cvEducation.map((entry, i) => (
            <div key={i} className="cv-education-entry">
              <div className="cv-entry-header">
                <span className="cv-education-degree">{entry.title}</span>
                <span className="cv-entry-period">{entry.period}</span>
              </div>
              <div className="cv-education-school">{entry.institution}</div>
              {entry.cvDescription && (
                <p className="cv-education-desc">{entry.cvDescription}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="cv-section">
        <h2 className="cv-section-label">Projects</h2>
        <div className="cv-section-content">
          <div className="cv-projects">
            {cvProjects.map((project, i) => (
              <div key={i} className="cv-project-card">
                <div className="cv-project-title">{project.title}</div>
                <div className="cv-project-status">{project.status}</div>
                <p className="cv-project-desc">
                  {project.cvDescription || project.description.replace(/<[^>]*>/g, "")}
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
