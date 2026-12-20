import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React 19, Vite &amp; Tailwind CSS.
        </p>
        <p className="font-mono">
          Inspired by{' '}
          <a
            href="https://www.theodinproject.com/lessons/node-path-getting-hired-building-your-personal-website"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] hover:underline"
          >
            The Odin Project
          </a>{' '}
          · Press <kbd className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5">⌘K</kbd> anytime
        </p>
      </div>
    </footer>
  );
}
