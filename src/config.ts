export const SITE_CONFIG = {
  name: 'oddbox.fun',
  shortName: 'oddbox',
  tagline: 'Interactive web toys, weird experiments & digital playgrounds',
  subtitle: 'Click any box to play. No ads, no logins, no rules.',
  footerNote: 'Made with curiosity, Web Audio synths & far too many Samsung camera rings.',
  creator: 'Oddbox Labs',
};

/**
 * Affiliate link settings (Amazon Associates or another tech affiliate program).
 * Replace `amazonTag` with your real tracking ID (e.g. 'mysite-20') once approved.
 * Leave empty until then — links still work cleanly with no broken tag parameter.
 */
export const AFFILIATE_CONFIG = {
  enabled: true,
  amazonDomain: 'www.amazon.com', // Change to e.g. 'www.amazon.in' or 'www.amazon.co.uk'
  amazonTag: '', // e.g. 'oddboxfun-20'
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
