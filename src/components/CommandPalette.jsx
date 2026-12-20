import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo(() => {
    const base = [
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Jump to Projects',
        hint: '#projects',
        icon: ArrowRight,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-stack',
        group: 'Navigate',
        label: 'Jump to Tech Stack & Philosophy',
        hint: '#stack',
        icon: ArrowRight,
        run: () => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-journey',
        group: 'Navigate',
        label: 'Jump to Journey & Resume',
        hint: '#journey',
        icon: ArrowRight,
        run: () => {
          document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: ArrowRight,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Obsidian Dark Mode',
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        id: 'action-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: onCopyEmail,
      },
      {
        id: 'action-print',
        group: 'Actions',
        label: 'Print / Save Portfolio as PDF',
        hint: 'PDF',
        icon: Printer,
        run: () => window.print(),
      },
      {
        id: 'action-resume-studio',
        group: 'Links',
        label: 'Open Live Resume Studio App',
        hint: 'External',
        icon: FileText,
        run: () => window.open(PROFILE.resumeStudioUrl, '_blank', 'noopener,noreferrer'),
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        group: 'Project Deep Dives',
        label: `${project.title} — ${project.subtitle}`,
        hint: project.category,
        icon: FolderGit2,
        run: () => onSelectProject(project),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [query, theme, onToggleTheme, onCopyEmail, onSelectProject]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          actions.length ? (prev - 1 + actions.length) % actions.length : 0,
        );
      } else if (e.key === 'Enter' && actions[activeIndex]) {
        e.preventDefault();
        actions[activeIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, actions, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, jump to sections, or run an action..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {actions.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
              No matching commands or projects.
            </p>
          ) : (
            actions.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="ml-3 shrink-0 rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>↑↓ to navigate · Enter to run</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
