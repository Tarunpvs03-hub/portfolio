import { Award, ExternalLink, FileText, GraduationCap, Printer } from 'lucide-react';
import { PROFILE, TIMELINE } from '../data/portfolioData';

export default function JourneyAndResume() {
  return (
    <section id="journey" className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            Learning & Growth
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            From semantic HTML to real-time systems
          </h2>

          <ol className="mt-8 space-y-6 border-l border-[var(--border-subtle)] pl-6">
            {TIMELINE.map((item) => (
              <li key={item.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)]"
                />
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  {item.period} · {item.org}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Resume & Credentials Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Resume & Credentials
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">Quick recruiter snapshot</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-5 text-sm">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    B.Tech in Computer Science
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Focused on full-stack web engineering, relational databases, and system design.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">
                    The Odin Project & freeCodeCamp
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Full-Stack JavaScript Path (Node.js, Express, PostgreSQL, React) &amp;
                    Responsive Web Design Certification.
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={PROFILE.resumeStudioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-primary)] hover:opacity-90"
              >
                <span>Open Resume Studio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]/60 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
