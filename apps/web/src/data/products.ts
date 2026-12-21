export interface ProductSpec {
  slug: string;
  name: string;
  tagline: string;
  category: 'Core Tier' | 'Pro Tier';
  tier: string;
  summary: string;
  icon: string;
  capabilities: string[];
  permissions: string[];
  limitations: string[];
}

export const PRODUCTS: ProductSpec[] = [
  {
    slug: 'basic',
    name: 'XForge Basic',
    tagline: 'Essential utilities and community access, free for everyone.',
    category: 'Core Tier',
    tier: 'Free',
    summary:
      'Lightweight, user-controlled utilities, diagnostics, local workspace profiles, and full access to XForge Hub and documentation—with zero mandatory automation.',
    icon: '/brand/products/xforge-basic.svg',
    capabilities: [
      'System & network latency diagnostics',
      'Local workspace profile presets',
      'Full XForge Hub community & forum access',
      'Verified releases with SHA-256 checksums'
    ],
    permissions: ['Local configuration directory read/write', 'Optional manual update check'],
    limitations: [
      'Single-device local profiles (no encrypted cloud sync)',
      'Does not bypass anti-cheat or publisher controls'
    ]
  },
  {
    slug: 'pro',
    name: 'XForge Pro',
    tagline: 'Advanced customization, cloud sync, and modular workflows.',
    category: 'Pro Tier',
    tier: 'Pro',
    summary:
      'Multi-profile workflow customization, encrypted XForge Cloud sync, AI-assisted analysis, signed marketplace extensions, and priority release channels.',
    icon: '/brand/products/xforge-pro.svg',
    capabilities: [
      'Multi-profile configuration & workflow editor',
      'Encrypted cross-device XForge Cloud sync',
      'Signed community extensions & SDK integrations',
      'Priority beta & stable release channels'
    ],
    permissions: ['Scoped plugin execution permissions', 'Encrypted local keychain & session storage'],
    limitations: [
      'All optional tools remain user-triggered and subject to third-party terms',
      'No warranty against third-party account enforcement'
    ]
  }
];
