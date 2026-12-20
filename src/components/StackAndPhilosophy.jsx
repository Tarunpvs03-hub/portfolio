import { Cpu, Database, Lock, Terminal } from 'lucide-react';
import { PHILOSOPHY, STACK_PILLARS } from '../data/portfolioData';

const PILLAR_ICONS = [Database, Lock, Cpu, Terminal];

export default function StackAndPhilosophy() {
  return (
    <section id="stack" className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            Technical Toolkit
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            How I build & reason about software
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Every tool below has been battle-tested in multi-user, database-backed applications rather
            than isolated tutorials.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pillar.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PHILOSOPHY.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-6"
            >
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                0{idx + 1} / PRINCIPLE
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
