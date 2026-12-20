import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  PROFILE,
  PROJECTS,
  STACK_PILLARS,
  PHILOSOPHY,
  TIMELINE,
  TERMINAL_COMMANDS,
} from '../src/data/portfolioData.js';

describe('Portfolio data integrity', () => {
  it('defines valid profile contact and links', () => {
    assert.ok(PROFILE.name.length > 0);
    assert.match(PROFILE.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.ok(PROFILE.githubUrl.startsWith('https://github.com/'));
    assert.ok(PROFILE.resumeStudioUrl.startsWith('https://'));
  });

  it('has unique project IDs and complete deep dives', () => {
    const ids = new Set();
    assert.ok(PROJECTS.length >= 5);

    for (const project of PROJECTS) {
      assert.ok(!ids.has(project.id), `Duplicate project id: ${project.id}`);
      ids.add(project.id);
      assert.ok(project.title && project.subtitle && project.summary);
      assert.ok(Array.isArray(project.stack) && project.stack.length > 0);
      assert.ok(project.deepDive?.why);
      assert.ok(
        Array.isArray(project.deepDive?.architecture) &&
          project.deepDive.architecture.length > 0,
      );
      assert.ok(project.deepDive?.quality);
      if (project.liveUrl) {
        assert.ok(project.liveUrl.startsWith('https://'));
      }
      if (project.repoUrl) {
        assert.ok(project.repoUrl.startsWith('https://'));
      }
    }
  });

  it('contains populated stack pillars, philosophy, timeline, and CLI commands', () => {
    assert.equal(STACK_PILLARS.length, 4);
    assert.equal(PHILOSOPHY.length, 3);
    assert.ok(TIMELINE.length >= 3);
    for (const cmd of ['help', 'whoami', 'stack', 'projects', 'certs', 'contact']) {
      assert.ok(Array.isArray(TERMINAL_COMMANDS[cmd]) && TERMINAL_COMMANDS[cmd].length > 0);
    }
  });
});
