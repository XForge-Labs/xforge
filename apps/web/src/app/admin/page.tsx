'use client';

import { useState } from 'react';
import Link from 'next/link';

const ADMIN_SECTIONS = [
  'User management',
  'Product management',
  'Community moderation',
  'Marketplace moderation',
  'Creator management',
  'Release management',
  'Download management',
  'Subscription management',
  'Billing',
  'Support tickets',
  'Legal document management',
  'Consent records',
  'Copyright complaints',
  'Publisher complaints',
  'Security events',
  'Audit logs',
  'Feature flags',
  'Analytics',
  'Platform configuration'
] as const;

export default function AdminPlatformPage() {
  const [active, setActive] = useState<(typeof ADMIN_SECTIONS)[number]>('Feature flags');
  const [flags, setFlags] = useState([
    { key: 'hub_dynamic_categories', label: 'Dynamic Game Categories in Hub', enabled: true },
    { key: 'marketplace_auto_scan', label: 'Pre-Publish Marketplace Security Scan', enabled: true },
    { key: 'labs_beta_features', label: 'XForge Labs Beta Rollout', enabled: false },
    { key: 'third_party_integrations', label: 'Optional Third-Party Integrations', enabled: true }
  ]);

  const toggleFlag = (key: string) => {
    setFlags((prev) => prev.map((f) => (f.key === key ? { ...f, enabled: !f.enabled } : f)));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)]">
            XForge Administration · RBAC Protected
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[var(--fg-strong)]">Platform Governance Console</h1>
        </div>
        <Link href="/cloud" className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-medium">
          Back to Cloud
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[250px_1fr]">
        <aside className="flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {ADMIN_SECTIONS.map((sec) => (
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
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--fg-muted)]">Admin · {active}</p>
          <h2 className="mt-2 text-xl font-semibold text-[var(--fg-strong)]">{active}</h2>

          {active === 'Feature flags' ? (
            <div className="mt-6 space-y-3">
              {flags.map((f) => (
                <div
                  key={f.key}
                  className="flex items-center justify-between rounded-xl border border-[var(--border)] p-4 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[var(--fg-strong)]">{f.label}</p>
                    <p className="font-mono text-[var(--fg-muted)]">{f.key}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFlag(f.key)}
                    className={`rounded-full px-4 py-1.5 font-medium ${
                      f.enabled
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'border border-[var(--border)] text-[var(--fg-secondary)]'
                    }`}
                  >
                    {f.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-[var(--fg-secondary)]">
              <strong>{active}</strong> is backed by `@Roles(&apos;ADMIN&apos;, &apos;FOUNDER&apos;, &apos;MODERATOR&apos;)`
              endpoints in <code>apps/api/src/admin/admin.controller.ts</code> and{' '}
              <code>ecosystem.controller.ts</code>, including immediate integration/resource disablement for security,
              legal, or copyright takedown compliance.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
