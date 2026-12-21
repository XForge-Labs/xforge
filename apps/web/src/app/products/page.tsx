import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { PRODUCTS } from '@/data/products';

export default function ProductsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Product Tiers"
        title="Two focused tiers. Built on one monochrome architecture."
        description="Choose XForge Basic for free essential utilities and community access, or XForge Pro for advanced customization and cloud synchronization."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
        {PRODUCTS.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="xf-card rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-8 hover:bg-[var(--surface)]"
          >
            <div className="flex items-center justify-between">
              <img src={product.icon} alt={product.name} className="h-12 w-12" />
              <span className="rounded-full border border-[var(--border)] px-3 py-0.5 text-xs font-medium text-[var(--fg-muted)]">
                {product.tier}
              </span>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-[var(--fg-strong)]">{product.name}</h2>
            <p className="mt-1.5 text-sm font-medium text-[var(--fg-secondary)]">{product.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">{product.summary}</p>
            <p className="mt-5 text-xs font-medium text-[var(--fg-strong)]">Inspect permissions &amp; specs →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
