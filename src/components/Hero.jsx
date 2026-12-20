import { useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Github,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { HIGHLIGHTS, PROFILE, TERMINAL_COMMANDS } from '../data/portfolioData';

export default function Hero({ onCopyEmail, emailCopied }) {
  const [history, setHistory] = useState([
    { cmd: 'whoami', lines: TERMINAL_COMMANDS.whoami },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const lines = TERMINAL_COMMANDS[cmd] ?? [
      `Command not found: ${cmd}. Try "help", "stack", "projects", or "contact".`,
    ];
    setHistory((prev) => [...prev.slice(-3), { cmd, lines }]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Hi, I&apos;m {PROFILE.name}.{' '}
            <span className="text-[var(--accent)]">Full-Stack</span> web systems built with clarity.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg-primary)] transition-transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/60 cursor-pointer"
            >
              {emailCopied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.resumeStudioUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <FileText className="h-4 w-4" />
              <span>Resume Studio</span>
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Interactive CLI Card */}
        <div className="no-print lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b1120] text-slate-200 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <TerminalIcon className="h-3 w-3 text-teal-400" />
                <span>tarun@portfolio:~</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-teal-400">
                <Sparkles className="h-3 w-3" /> interactive
              </span>
            </div>

            <div className="space-y-3 p-4 font-mono text-xs leading-relaxed">
              <div className="flex flex-wrap gap-1.5 pb-1">
                {['whoami', 'stack', 'projects', 'certs', 'contact', 'help'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300 transition-colors hover:border-teal-400/60 hover:text-teal-300 cursor-pointer"
                  >
                    {quick}
                  </button>
                ))}
              </div>

              <div className="min-h-[175px] max-h-[240px] space-y-2.5 overflow-y-auto pr-1">
                {history.length === 0 && (
                  <p className="text-slate-500">Terminal cleared. Type &quot;help&quot; or click a pill above.</p>
                )}
                {history.map((entry, idx) => (
                  <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                    <div className="flex items-center gap-2 text-teal-400">
                      <span>$</span>
                      <span className="text-slate-100">{entry.cmd}</span>
                    </div>
                    {entry.lines.map((line, lineIdx) => (
                      <p key={lineIdx} className="pl-4 text-slate-300 whitespace-pre-wrap">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-slate-800 pt-2.5"
              >
                <span className="text-teal-400">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="type a command (e.g. stack)..."
                  aria-label="Interactive portfolio terminal input"
                  className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
