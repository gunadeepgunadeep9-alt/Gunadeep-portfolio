import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Eye, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section id="projects" className="border-b border-slate-800/75 bg-[#0A1428]/55 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-cyan-300 tabular-nums">04 · Projects</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Selected Academic &amp; Web Projects
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Practical implementations spanning AI-powered sensor monitoring and responsive web applications.
            </p>
          </div>

          <a
            href={featuredProject.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 self-start text-sm font-medium text-cyan-300 transition-colors duration-150 hover:text-cyan-200 sm:self-auto whitespace-nowrap shrink-0"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Featured full-width project card */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group mt-12 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A1428] transition-colors duration-150 hover:border-cyan-400/45"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative aspect-video overflow-hidden bg-[#060D1B] lg:col-span-7 lg:aspect-auto lg:h-full">
              <ResilientImage
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                fallbackTitle={featuredProject.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1B]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0A1428]/50"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono text-cyan-300 tabular-nums">
                    {featuredProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-300">Featured Project</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-cyan-300/95">
                  {featuredProject.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {featuredProject.description}
                </p>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="text-xs font-medium text-slate-400">Technologies Used</p>
                  <p className="mt-1.5 text-sm text-slate-200">
                    {featuredProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredProject)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Overview</span>
                </button>

                <a
                  href={featuredProject.repositoryUrl ?? featuredProject.githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#060D1B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub (Profile Link)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Secondary two-column project cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A1428] transition-colors duration-150 hover:border-cyan-400/45"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#060D1B]">
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1428]/80 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono text-cyan-300 tabular-nums">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-300/90">{project.tagline}</p>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-xs font-medium text-slate-400">Technologies Used</p>
                    <p className="mt-1 text-sm text-slate-200">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>View Overview</span>
                  </button>

                  <a
                    href={project.repositoryUrl ?? project.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-[#060D1B] px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-300 whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub (Profile Link)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Note: Individual repository links currently point to E T Gunadeep&apos;s GitHub profile as placeholders until dedicated project repository URLs are added.
        </p>
      </div>

      {/* Fullscreen Project Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0A1428] shadow-2xl"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#060D1B]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1428] via-[#0A1428]/20 to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project overview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#060D1B]/90 text-slate-100 transition-colors duration-150 hover:border-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-mono text-cyan-300 tabular-nums">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">{selectedProject.tagline}</p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedProject.description}
              </p>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-semibold text-slate-400">Key Scope</h4>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                  {selectedProject.details.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-1 font-mono text-xs text-cyan-300 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <h4 className="text-xs font-semibold text-slate-400">Technologies Used</h4>
                <p className="mt-2 text-sm text-slate-200">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
                <p className="text-xs text-slate-400">
                  Direct repository URL placeholder — opens GitHub profile.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={selectedProject.repositoryUrl ?? selectedProject.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Open GitHub Profile</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
