"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";

const statusColors: Record<string, string> = {
  "in-development": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  "released": "bg-green-500/20 text-green-300 border-green-500/30",
  "prototype": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "archived": "bg-gray-500/20 text-gray-400 border-gray-500/30",
  "early-work": "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

function ProjectCard({ project, index }: { project: { title: string; image: string; description: string; link?: string; status: string; tags?: string[] }; index: number }) {
  const { t } = useLocale();
  const sec = t.sections.projects;

  return (
    <Reveal delay={index * 100}>
      <div className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 right-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[project.status] || statusColors["early-work"]}`}>
              {sec.statuses?.[project.status] ?? project.status.replace("-", " ")}
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2"
              >
                {sec.viewProject} <i className="fas fa-external-link-alt text-sm"></i>
              </a>
            ) : (
              <span className="text-gray-400 italic">{sec.inDevelopment}</span>
            )}
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
              {project.title}
            </h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>
          {project.tags && (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded text-xs">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const { t } = useLocale();
  const sec = t.sections.projects;

  return (
    <section id="projects" className="py-24 px-6 bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm tracking-widest uppercase">{sec.label}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              {sec.title!.split(" ")[0]} <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{sec.title!.split(" ").slice(1).join(" ")}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{sec.description}</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {t.data.projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="text-center">
            <a
              href="https://github.com/ooin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-full text-gray-300 hover:text-white transition-all hover:scale-105"
            >
              <i className="fab fa-github text-lg"></i>
              {sec.seeMoreGithub}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
