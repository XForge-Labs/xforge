import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

const TIERS = [
  {
    name: 'XForge Basic',
    price: '$0',
    period: 'forever',
    description: 'Essential local utilities, XForge Hub community access, documentation, and XForge ID.',
    features: [
      'XForge Basic desktop utilities',
      'XForge Hub community & forums',
      'Public SDK & documentation',
      'Passkeys & 2FA security'
    ]
  },
  {
    name: 'XForge Pro',
    price: 'Planned',
    period: 'per month',
    description: 'Encrypted cloud sync across devices, advanced workflow customization, and priority channels.',
    features: [
      'Encrypted XForge Cloud sync',
      'Multi-profile workflow customization',
      'Signed marketplace extensions & AI insights',
      'Beta & priority release channels'
    ]
  }
];

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Pricing"
        title="Two clear tiers: Basic and Pro."
        description="Community participation, core utilities, and developer documentation are free in Basic. Paid Pro billing remains disabled until authorized."
      />
      <div className="mx-auto grid max-w-4xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
        {TIERS.map((tier) => (
          <div key={tier.name} className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-7">
            <h2 className="text-lg font-semibold text-[var(--fg-strong)]">{tier.name}</h2>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-[var(--fg-strong)]">{tier.price}</span>
              <span className="text-xs text-[var(--fg-muted)]">{tier.period}</span>
            </div>
            <p className="mt-3 text-sm text-[var(--fg-secondary)]">{tier.description}</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-xs text-[var(--fg-secondary)]">
              {tier.features.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
            <Link
              href="/auth/get-started"
              className="mt-6 rounded-full border border-[var(--border)] py-2.5 text-center text-xs font-medium text-[var(--fg-strong)] hover:bg-[var(--surface)]"
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
