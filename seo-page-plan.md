# DiffFind page plan (draft, nothing applied)

Written 2026-12-15. Based on page text sizes and overlap measured in the repo, plus Search Console
impressions for Dec 7-9 (top 10 pages only). Revisit after Dec 17-18, when we know whether
impressions came back.

Why: impressions fell from about 420 (Dec 7-9) to 6 (Dec 10-12) across the site, right after Google's
December spam update. A forum reply pointed to templated or scaled content. Not proven, but fewer
and stronger pages is a safe direction either way.

## Keep and strengthen (these earned impressions or have a distinct purpose)

| Page | Words | Notes |
|---|---|---|
| / | 1,536 | Main page |
| /url-compare/ | 803 | 81 impressions Dec 7-9; best keyword opportunity |
| /curl-compare/ | 1,015 | 66 impressions; add "cURL diff" and "cURL Compare" to the title |
| /document-compare/ | 628 | 69 impressions |
| /excel-compare/ | 601 | 40 impressions |
| /word-compare/ | 778 | 19 impressions |
| /semantic-diff/ | 745 | 22 impressions |
| /api-compare/ | 509 | 17 impressions |
| /pdf-compare/ | 430 | No FAQ yet |
| /diffchecker-alternative/ | 394 | Comparison page |
| /chrome-extension/, /desktop/ | 734 / 209 | Distinct products |

## Merge candidates (same purpose, 30-38% shared wording)

| Merge | Into |
|---|---|
| /financial-document-comparison/ (2,215 words) + /accounting-document-comparison/ (2,023) | One page covering both; keep /legal-document-comparison/ (1,692) separate |
| /google-docs-compare/ (563) + /google-sheets-compare/ (730) + /google-drive-compare/ (679) | One Google file comparison page, with a section for each |
| /semantic-search/ (562) + /semantic-document-search/ (352) | One semantic search page |
| /yaml-compare/ (667) + /csv-compare/ (302) | Keep /json-compare/ and /xml-compare/; give YAML and CSV real examples, or fold them into a "structured data" page |

Before merging, check how the site is hosted. Permanent redirects from the old addresses depend on that.

## Strengthen (thin or no FAQ)

- /csv-compare/ (302 words, no FAQ, no example)
- /text-compare/ (345 words, no FAQ)
- /pdf-compare/ (430 words, no FAQ)
- /semantic-search/ and /semantic-document-search/ (no FAQ)

Most pages already have a before-and-after example or app screenshot, so this is not a template-only
site. The pages I could not find an example section on are /csv-compare/, /text-compare/ and
/semantic-search/. For those: a real before-and-after example, an app screenshot, a use case that only
this format has.

## Translations (Spanish and Portuguese)

22 pages in each language, all added in early December. Suggested:
- Keep the translated home page and the pages that earn impressions in English (url, document, excel, word, pdf).
- Hold the rest back (remove them, or `noindex`) until the English pages recover.
- No new languages or translated pages for now.

## Do not do

- Do not delete everything at once.
- Do not add more near-identical pages.
- Do not buy links or use bulk directory submissions.

## Order of work

1. Dec 17-18: check Search Console. If impressions are back, stop here and just strengthen thin pages.
2. If not: merge the Google pages and the financial/accounting pages first, then hold back translations.
3. Re-check 3-4 weeks after each change, one change group at a time.

## Status (2026-12-16)

Done, not yet deployed: financial + accounting merged into /financial-document-comparison/; Google Docs + Sheets merged into /google-drive-compare/; semantic document search merged into /semantic-search/. Old URLs (English, /es/, /pt-br/) are meta-refresh stubs with canonicals pointing at the merged page, and are out of the sitemap. Not done: YAML/CSV, translation holdbacks.
