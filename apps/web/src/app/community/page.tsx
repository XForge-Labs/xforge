'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

const CATEGORIES = [
  {
    id: 'All',
    description: 'Browse every active XForge Hub topic or open a new discussion on GitHub.',
    topics: [
      { title: 'Welcome to XForge Hub', tag: 'Announcements', summary: 'Independent platform overview, Basic & Pro tiers, and community guidelines.' },
      { title: 'Share XForge Basic & Pro Configurations', tag: 'General', summary: 'Discuss local diagnostics, workspace profiles, and user-controlled setups.' },
      { title: 'XForge SDK & Webhook Integration Questions', tag: 'Developers', summary: 'Ask questions about scoped OAuth tokens and API endpoints.' }
    ]
  },
  {
    id: 'Announcements',
    description: 'Official XForge releases, changelogs, and ecosystem updates.',
    topics: [
      { title: 'Welcome to XForge Hub', tag: 'Announcements', summary: 'Independent platform overview, Basic & Pro tiers, and community guidelines.' }
    ]
  },
  {
    id: 'General',
    description: 'Introductions, multi-game technology discussions, and workflow tips.',
    topics: [
      { title: 'Share XForge Basic & Pro Configurations', tag: 'General', summary: 'Discuss local diagnostics, workspace profiles, and user-controlled setups.' }
    ]
  },
  {
    id: 'Developers',
    description: 'XForge SDK, REST APIs, and modular tooling architecture.',
    topics: [
      { title: 'XForge SDK & Webhook Integration Questions', tag: 'Developers', summary: 'Ask questions about scoped OAuth tokens and API endpoints.' }
    ]
  },
  {
    id: 'Support',
    description: 'Troubleshooting, checksum verification, and feature requests.',
    topics: [
      { title: 'How to Verify SHA-256 Release Checksums', tag: 'Support', summary: 'Step-by-step verification before running any XForge installer.' }
    ]
  }
];

export default function CommunityPage() {
  const [activeId, setActiveId] = useState('All');
  const current = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];

  return (
    <div>
      <PageHeader
        eyebrow="XForge Hub"
        title="One unified community."
        description="Discuss XForge Basic, XForge Pro, software architecture, and workflows in one neutral hub—no mandatory automation required."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div>
            <h2 className="text-base font-semibold text-[var(--fg-strong)]">GitHub Community Discussions</h2>
            <p className="mt-1 text-xs text-[var(--fg-secondary)]">
              Public threads, bug reports, and feature requests live in XForge-Labs/xforge-community.
            </p>
          </div>
          <a
            href="https://github.com/XForge-Labs/xforge-community/discussions"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-[var(--accent-fg)]"
          >
            Open Discussions
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                activeId === cat.id
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)] border-transparent'
                  : 'border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg-strong)]'
              }`}
            >
              {cat.id}
            </button>
          ))}
        </div>

        <p className="text-sm text-[var(--fg-secondary)]">{current.description}</p>

        <div className="grid gap-4 md:grid-cols-2">
          {current.topics.map((topic) => (
            <a
              key={topic.title}
              href="https://github.com/XForge-Labs/xforge-community/discussions"
              target="_blank"
              rel="noreferrer"
              className="xf-card rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:bg-[var(--surface)]"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--fg-muted)]">
                {topic.tag}
              </span>
              <h3 className="mt-1.5 text-base font-semibold text-[var(--fg-strong)]">{topic.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">{topic.summary}</p>
            </a>
          ))}
        </div>

        <div className="text-xs text-[var(--fg-muted)]">
          Malware, credential theft, unauthorized account access, and harassment are strictly prohibited.{' '}
          <Link href="/legal/community-guidelines" className="underline text-[var(--fg-strong)]">
            Community Guidelines
          </Link>
        </div>
      </div>
    </div>
  );
}
