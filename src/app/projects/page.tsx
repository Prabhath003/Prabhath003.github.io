"use client";

import { Github, ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/constants/projects";

/**
 * Projects Page (source: resume)
 */
export default function ProjectsPage() {
  return (
    <PageLayout
      title="Projects"
      subtitle="Open-source work, research and systems I've built in production."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.08} className="h-full">
            <article
              id={`project-${project.id}`}
              className="solar-card flex h-full scroll-mt-32 flex-col gap-4 rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                {project.context && (
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">{project.context}</span>
                )}
                {project.year && <span className="text-sun">{project.year}</span>}
              </div>

              <div>
                <h2 className="text-lg font-bold text-fg sm:text-xl">{project.title}</h2>
                {project.subtitle && <p className="text-sm font-medium text-sun">{project.subtitle}</p>}
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip rounded-full px-2.5 py-1 text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              {(project.github || project.link) && (
                <div className="flex flex-wrap gap-4 border-t border-line pt-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-sun"
                    >
                      <Github size={16} />
                      Source code
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-sun hover:underline"
                    >
                      Live demo
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </PageLayout>
  );
}
