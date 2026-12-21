import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://oddblox-fun.vercel.app';

const catalogRaw = fs.readFileSync(path.join(ROOT, 'src', 'toys', 'catalog.ts'), 'utf8');
const entryRegex = /\{\s*id:\s*'([^']+)',\s*title:\s*(?:'([^']+)'|"([^"]+)"),\s*subtitle:\s*(?:'([^']+)'|"([^"]+)"),\s*category:\s*'([^']+)'/g;

const toys = [];
let match;
while ((match = entryRegex.exec(catalogRaw)) !== null) {
  toys.push({
    id: match[1],
    title: match[2] || match[3],
    subtitle: match[4] || match[5],
    category: match[6],
  });
}

if (!toys.length) {
  throw new Error('SEO generator found 0 toys in src/toys/catalog.ts');
}

const legalPages = [
  {
    id: 'about',
    title: 'About — oddblox.fun',
    description: 'Learn about oddblox.fun, a free playground of 36 interactive web toys, mini-games, and the Build a Samsung Phone parody lab.',
  },
  {
    id: 'privacy',
    title: 'Privacy Policy — oddblox.fun',
    description: 'Privacy policy covering local browser storage, third-party advertising cookies, and affiliate disclosures on oddblox.fun.',
  },
  {
    id: 'terms',
    title: 'Terms of Service — oddblox.fun',
    description: 'Terms of service and parody disclaimer for oddblox.fun.',
  },
  {
    id: 'contact',
    title: 'Contact — oddblox.fun',
    description: 'How to contact oddblox.fun for feedback, bug reports, or new toy ideas.',
  },
];

const escHtml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const baseHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function writeRouteHtml(slug, title, description, schemaObj) {
  const url = `${SITE_URL}/${slug}`;
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escHtml(description)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(schemaObj)}</script>`
  );
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main style="max-width:720px;margin:40px auto;padding:20px;font-family:system-ui,sans-serif"><h1>${escHtml(title)}</h1><p>${escHtml(description)}</p><p><a href="${SITE_URL}/">Browse all ${toys.length} interactive toys on oddblox.fun</a></p></main></noscript>`
  );

  const dir = path.join(DIST, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

for (const toy of toys) {
  const title =
    toy.id === 'build-a-samsung'
      ? 'Build a Samsung Phone — Galaxy Builder & Unpacked Keynote | oddblox.fun'
      : toy.id === 'phone-drop-test'
      ? 'Samsung Phone Drop Test Simulator — Carpet to Lava | oddblox.fun'
      : `${toy.title} — Play Free Online | oddblox.fun`;
  const description = `${toy.subtitle} Play ${toy.title} free right in your browser on oddblox.fun — no logins or downloads.`;
  writeRouteHtml(toy.id, title, description, {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: toy.title,
    url: `${SITE_URL}/${toy.id}`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any (Browser)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description,
    isPartOf: { '@type': 'WebSite', name: 'oddblox.fun', url: `${SITE_URL}/` },
  });
}

for (const page of legalPages) {
  writeRouteHtml(page.id, page.title, page.description, {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    url: `${SITE_URL}/${page.id}`,
    description: page.description,
  });
}

const today = new Date().toISOString().split('T')[0];
const urls = [
  { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
  ...toys.map((t) => ({
    loc: `${SITE_URL}/${t.id}`,
    priority: t.id === 'build-a-samsung' ? '0.95' : '0.8',
    changefreq: 'monthly',
  })),
  ...legalPages.map((p) => ({
    loc: `${SITE_URL}/${p.id}`,
    priority: '0.3',
    changefreq: 'yearly',
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');
console.log(`Generated SEO HTML for ${toys.length} toys + ${legalPages.length} legal pages and dist/sitemap.xml (${urls.length} URLs).`);
