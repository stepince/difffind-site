// Registry of every English page. `key` names the translation file
// (_i18n/content/<lang>/<key>.html). `lastmod` is the English page's sitemap date;
// bump it when you edit the English page. Translations carry their own lastmod
// in their meta block.
const feature = (slug, lastmod, extra = {}) => ({ key: slug, path: `/${slug}/`, source: `${slug}/index.html`, lastmod, mainClass: 'feature-page', sitemap: true, ...extra });

export const PAGES = [
  { key: 'home', path: '/', source: 'index.html', lastmod: '2026-12-05', mainClass: '', sitemap: true },
  feature('text-compare', '2026-12-05'),
  feature('semantic-diff', '2026-10-19'),
  feature('pdf-compare', '2026-10-19', { ogImage: 'assets/app-preview-pdf.png' }),
  feature('excel-compare', '2026-12-13'),
  feature('google-sheets-compare', '2026-12-05', { ogImage: 'assets/app-preview-xlsx.png' }),
  feature('google-docs-compare', '2026-12-05', { ogImage: 'assets/app-preview-docx.png' }),
  feature('google-drive-compare', '2026-12-05'),
  feature('word-compare', '2026-10-30', { ogImage: 'assets/app-preview-docx.png' }),
  feature('json-compare', '2026-12-05'),
  feature('yaml-compare', '2026-12-05'),
  feature('xml-compare', '2026-12-05'),
  feature('csv-compare', '2026-12-05'),
  feature('url-compare', '2026-10-19'),
  feature('curl-compare', '2026-10-30'),
  feature('api-compare', '2026-12-13'),
  feature('semantic-search', '2026-10-06'),
  feature('document-compare', '2026-12-13'),
  feature('semantic-document-search', '2026-10-06'),
  feature('diffchecker-alternative', '2026-10-06'),
  feature('legal-document-comparison', '2026-12-06', { ogImage: 'assets/app-preview-pdf.png' }),
  feature('financial-document-comparison', '2026-12-07', { ogImage: 'assets/app-preview-xlsx.png' }),
  feature('accounting-document-comparison', '2026-12-08', { ogImage: 'assets/app-preview-xlsx.png' }),
  { key: 'self-hosted', path: '/self-hosted.html', source: 'self-hosted.html', lastmod: '2026-10-21', mainClass: '', sitemap: true },
  feature('chrome-extension', '2026-10-06'),
  { key: 'desktop', path: '/desktop/', source: 'desktop/index.html', lastmod: '2026-10-25', mainClass: 'feature-page', sitemap: true },
  { key: 'desktop-download', path: '/desktop/download/', source: 'desktop/download/index.html', lastmod: '2026-10-21', mainClass: 'feature-page', sitemap: true },
  // Legal pages: English only, not in the sitemap, but they still get the language selector.
  { key: 'privacy', path: '/privacy.html', source: 'privacy.html', mainClass: '', sitemap: false },
  { key: 'terms', path: '/terms.html', source: 'terms.html', mainClass: '', sitemap: false },
];
