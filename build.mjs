import { mkdir, cp, rm, readFile, writeFile } from 'node:fs/promises';
import { minify as minifyHtml } from 'html-minifier-terser';
import { minify as minifyJs } from 'terser';
import { localizedOutputs } from './_i18n/lib.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

// Same flags perfload's own build uses. Comments starting "<!--!" survive
// removeComments (html-minifier-terser's convention for must-keep
// comments, e.g. the license header) — see index.html/privacy.html/terms.html.
const HTML_MINIFY_OPTIONS = {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
};

for (const file of ['index.html', 'privacy.html', 'terms.html', 'about/index.html', 'self-hosted.html', 'semantic-diff/index.html', 'semantic-search/index.html', 'semantic-find/index.html', 'text-compare/index.html', 'pdf-compare/index.html', 'excel-compare/index.html', 'google-sheets-compare/index.html', 'google-docs-compare/index.html', 'google-drive-compare/index.html', 'word-compare/index.html', 'json-compare/index.html', 'yaml-compare/index.html', 'xml-compare/index.html', 'csv-compare/index.html', 'url-compare/index.html', 'curl-compare/index.html', 'api-compare/index.html', 'document-compare/index.html', 'semantic-document-search/index.html', 'diffchecker-alternative/index.html', 'legal-document-comparison/index.html', 'financial-document-comparison/index.html', 'accounting-document-comparison/index.html', 'chrome-extension/index.html', 'desktop/index.html', 'desktop/download/index.html', ...localizedOutputs()]) {
  const source = await readFile(file, 'utf8');
  const minified = await minifyHtml(source, HTML_MINIFY_OPTIONS);
  await mkdir(`dist/${file.slice(0, file.lastIndexOf('/') + 1)}`, { recursive: true });
  await writeFile(`dist/${file}`, minified);
}

{
  const source = await readFile('script.js', 'utf8');
  // terser's default `comments: 'some'` keeps /*! ... */ blocks (the
  // license header) and drops everything else — matches the HTML pages'
  // removeComments behavior above.
  const result = await minifyJs(source);
  await writeFile('dist/script.js', result.code);
}

{
  const result = await minifyJs(await readFile('analytics.js', 'utf8'));
  await writeFile('dist/analytics.js', result.code);
}

// Already hand-minified to one line — passed through as-is rather than
// pulling in a CSS minifier for a file that's already compact.
await cp('styles.css', 'dist/styles.css');
await cp('assets', 'dist/assets', { recursive: true });
await cp('robots.txt', 'dist/robots.txt');
await cp('llms.txt', 'dist/llms.txt');
await cp('favicon.ico', 'dist/favicon.ico');
await cp('sitemap.xml', 'dist/sitemap.xml');
// IndexNow ownership key: must be served at the site root as <key>.txt
await cp('426b9da4c128402783383caa54679d03.txt', 'dist/426b9da4c128402783383caa54679d03.txt');

console.log('Built static website in dist/');
