export const SITE_CONFIG = {
  name: 'oddblox.fun',
  shortName: 'oddblox',
  siteUrl: 'https://oddblox-fun.vercel.app', // Update if you connect a custom domain later
  tagline: 'Interactive web toys, weird experiments & digital playgrounds',
  subtitle: 'Click any box to play. No logins, no rules.',
  footerNote: 'Made with curiosity, Web Audio synths & far too many Samsung camera rings.',
  creator: 'Oddblox Labs',
  contactEmail: '', // Optional: add a public business email (e.g. 'hello@yourdomain.com')
  githubUrl: 'https://github.com/dajashan81cli/oddblox-fun',
  supportUrl: '', // Optional: paste your free Ko-fi or Buy Me a Coffee URL to show a tip button
};

/**
 * Affiliate link settings (Amazon Associates or another tech affiliate program).
 * Replace `amazonTag` with your real tracking ID (e.g. 'mysite-20') once approved.
 * Leave empty until then — links still work cleanly with no broken tag parameter.
 */
export const AFFILIATE_CONFIG = {
  enabled: true,
  amazonDomain: 'www.amazon.com', // Change to e.g. 'www.amazon.in' or 'www.amazon.co.uk'
  amazonTag: '', // e.g. 'oddbloxfun-20'
  disclosure:
    'Affiliate link · As an Amazon Associate, we may earn from qualifying purchases. Fan parody — not affiliated with Samsung Electronics.',
};

export function buildAffiliateUrl(query: string): string {
  const params = new URLSearchParams({ k: query });
  if (AFFILIATE_CONFIG.amazonTag.trim()) {
    params.set('tag', AFFILIATE_CONFIG.amazonTag.trim());
  }
  return `https://${AFFILIATE_CONFIG.amazonDomain}/s?${params.toString()}`;
}

/**
 * Display ad settings (Adsterra Native Banner).
 * Set `enabled: false` to hide ads cleanly anytime.
 */
export const ADS_CONFIG = {
  enabled: true,
  scriptSrc: 'https://bauval.org/21/7c4cf79ff0ce0c90ebe4e94af3939b50',
  containerId: 'container-7c4cf79ff0ce0c90ebe4e94af3939b50',
};

/**
 * Future Google AdSense settings (for once you attach a custom domain).
 */
export const ADSENSE_CONFIG = {
  enabled: false,
  client: '', // e.g. 'ca-pub-XXXXXXXXXXXXXXXX'
};
