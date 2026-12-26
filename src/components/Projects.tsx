"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";

type Project = {
  title: string;
  image: string;
  description: string;
  link?: string;
  status: string;
  tags?: string[];
};

const statusDot: Record<string, string> = {
  "in-development": "bg-mustard",
  released: "bg-[#3f8f5a]",
  prototype: "bg-thread",
  archived: "bg-ink-faint",
  "early-work": "bg-ink-faint",
};

function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  const { t } = useLocale();
  const sec = t.sections.projects;
  const status = sec.statuses?.[project.status] ?? project.status.replace("-", " ");

  return (
    <article
      className={`project-card relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-sheet ${
        featured ? "md:grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : ""
      }`}
    >
      <div className={`overflow-hidden border-b border-line bg-ink ${featured ? "md:border-b-0 md:border-r" : ""}`}>
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className={`h-full w-full object-cover ${featured ? "aspect-video md:aspect-auto md:min-h-[22rem]" : "aspect-video"}`}
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:p-8" : ""}`}>
        <p className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
          <span className={`h-2.5 w-2.5 rounded-[2px] ${statusDot[project.status] ?? "bg-ink-faint"}`} aria-hidden="true" />
          {status}
        </p>

        <h3 className={`display mt-3 leading-[1] text-balance ${featured ? "text-[2.6rem] md:text-5xl" : "text-[1.85rem]"}`}>
          {project.link ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="stretched-link">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>

        <p className={`mt-3 text-ink-soft text-pretty ${featured ? "md:text-lg" : ""}`}>{project.description}</p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5">
          {project.tags && (
            <p className="text-sm text-ink-faint">{project.tags.join(" · ")}</p>
          )}
          {project.link ? (
            <span className="text-sm font-semibold underline decoration-mustard decoration-2 underline-offset-4" aria-hidden="true">
              {sec.viewProject} <i className="fas fa-arrow-up-right-from-square ml-1 text-xs"></i>
            </span>
          ) : (
            <span className="text-sm font-semibold text-ink-faint">{sec.inDevelopment}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLocale();
  const sec = t.sections.projects;
  const [first, ...rest] = t.data.projects;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-line bg-white/40">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <header className="mb-10 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end md:gap-10">
            <h2 id="projects-heading" className="display text-[2.75rem] sm:text-6xl text-balance">
              {sec.title}
            </h2>
            <p className="text-ink-soft text-pretty">
              <span className="font-semibold text-ink">{sec.label}.</span> {sec.description}
            </p>
          </header>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {first && (
            <li className="md:col-span-2 lg:col-span-3">
              <Reveal className="h-full">
                <ProjectCard project={first} featured />
              </Reveal>
            </li>
          )}
          {rest.map((project, index) => (
            <li key={project.title}>
              <Reveal delay={(index % 3) * 60} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="mt-10">
            <a href="https://github.com/ooin" target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <i className="fab fa-github text-lg" aria-hidden="true"></i>
              {sec.seeMoreGithub}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
