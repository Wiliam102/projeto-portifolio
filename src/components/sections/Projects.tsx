import { ExternalLink, FolderGit2, Github } from 'lucide-react';
import { projects } from '@/config/portfolio';
import { Reveal, SectionHeading } from '@/components/ui/Reveal';

export function Projects() {
  return (
    <section id="projetos" className="relative py-24">
      <div className="section-shell">
        <SectionHeading kicker="03 — trabalho" title="Projetos em destaque" />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.12} className="h-full">
              <article className="card-surface group flex h-full flex-col overflow-hidden hover:border-accent-400/40 hover:shadow-xl hover:shadow-accent-500/5">
                <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-base-800 via-base-850 to-base-900">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:28px_28px]"
                    aria-hidden
                  />
                  <FolderGit2
                    className="h-12 w-12 text-accent-400/70 transition-transform duration-500 group-hover:scale-110 group-hover:text-accent-300"
                    aria-hidden
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-accent-400/20 bg-accent-500/10 px-3 py-1 font-mono text-xs text-accent-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-4">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-300 transition-colors hover:text-accent-400"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden />
                        Demonstração
                      </a>
                    ) : (
                      <span className="text-sm text-slate-600">Demonstração em breve</span>
                    )}
                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Repositório de ${project.title}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                      >
                        <Github className="h-4 w-4" aria-hidden />
                        Repositório
                      </a>
                    ) : (
                      <span className="text-sm text-slate-600">Repositório em breve</span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center font-mono text-sm text-slate-500">
            {'// novos projetos em desenvolvimento...'}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
