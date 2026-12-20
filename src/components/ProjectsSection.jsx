import { useMemo, useState } from 'react';
import { ArrowUpRight, Github, Layers, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = ['All', 'Full-Stack', 'Real-Time', 'Frontend'];

export default function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter(
      (project) =>
        project.category === activeFilter || project.tags.includes(activeFilter),
    );
  }, [activeFilter]);

  return (
    <section id="projects" className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
              Selected Engineering Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Projects that showcase the craft
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Built iteratively across The Odin Project curriculum — click any project&apos;s deep
              dive for database schemas, security decisions, and test coverage.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-print inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-lg"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${project.accent} opacity-60`}
              />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <Layers className="h-3 w-3 text-[var(--accent)]" />
                    {project.statusLabel}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{project.year}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[var(--accent)]">{project.subtitle}</p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="no-print relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Engineering Deep Dive</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)] hover:opacity-90"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
