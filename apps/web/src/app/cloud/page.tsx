'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

const CLOUD_SECTIONS = [
  'Overview',
  'My Products',
  'Software Tools',
  'Configurations',
  'Workflows',
  'AI Assistant',
  'Studio',
  'Marketplace',
  'Community',
  'Downloads',
  'Devices',
  'Notifications',
  'Subscription',
  'Billing',
  'Support',
  'Settings',
  'Privacy and Security',
  'Legal and Consent History'
] as const;

type CloudSection = (typeof CLOUD_SECTIONS)[number];

export default function CloudDashboardPage() {
  const [active, setActive] = useState<CloudSection>('Overview');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)]">XForge Cloud</p>
          <h1 className="mt-1 text-2xl font-semibold text-[var(--fg-strong)]">Central Workspace</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-medium">
            Admin Console
          </Link>
          <Link
            href="/downloads"
            className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-[var(--accent-fg)]"
          >
            Downloads
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {CLOUD_SECTIONS.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setActive(sec)}
              className={`whitespace-nowrap rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                active === sec
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'text-[var(--fg-secondary)] hover:bg-[var(--surface)]'
              }`}
            >
              {sec}
            </button>
          ))}
        </aside>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--fg-muted)]">
            XForge Cloud · {active}
          </p>
          <h2 className="mt-2 text-xl font-semibold text-[var(--fg-strong)]">{active}</h2>

          {active === 'Overview' && (
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs text-[var(--fg-muted)]">Active Plan</p>
                <p className="mt-1 text-lg font-semibold text-[var(--fg-strong)]">XForge Basic (Free)</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs text-[var(--fg-muted)]">Consent Status</p>
                <p className="mt-1 text-lg font-semibold text-[var(--fg-strong)]">v1.0-draft Logged</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="text-xs text-[var(--fg-muted)]">Automation Mode</p>
                <p className="mt-1 text-lg font-semibold text-[var(--fg-strong)]">Optional (Off)</p>
              </div>
            </div>
          )}

          {active === 'My Products' && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {PRODUCTS.slice(0, 6).map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-3.5 hover:bg-[var(--surface)]"
                >
                  <img src={p.icon} alt={p.name} className="h-9 w-9" />
                  <div>
                    <p className="text-sm font-medium text-[var(--fg-strong)]">{p.name}</p>
                    <p className="text-xs text-[var(--fg-muted)]">{p.tier}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {active === 'Privacy and Security' && (
            <div className="mt-6 space-y-4 text-xs text-[var(--fg-secondary)]">
              <div className="flex items-center justify-between rounded-xl border border-[var(--border)] p-4">
                <div>
                  <p className="font-semibold text-[var(--fg-strong)]">Two-Factor Authentication (TOTP)</p>
                  <p className="mt-0.5">Backed by `/api/v1/auth/2fa/setup` and recovery codes.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTwoFactorEnabled((v) => !v)}
                  className="rounded-full border border-[var(--border)] px-4 py-1.5 font-medium text-[var(--fg-strong)]"
                >
                  {twoFactorEnabled ? 'Enabled (Preview)' : 'Enable 2FA'}
                </button>
              </div>
              <p>Data export (`GET /api/v1/auth/export`) and account deletion (`DELETE /api/v1/auth/account`) are ready in `apps/api`.</p>
            </div>
          )}

          {active !== 'Overview' && active !== 'My Products' && active !== 'Privacy and Security' && (
            <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)]">
              The <strong>{active}</strong> workspace connects directly to the NestJS API (`/api/v1/*`) once
              PostgreSQL and Redis are running via <code>docker-compose.yml</code>. All user-controlled settings,
              feature flags, and consent records remain explicit and opt-in.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
