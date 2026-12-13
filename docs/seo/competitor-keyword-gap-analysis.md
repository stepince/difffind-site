# Competitor keyword gap analysis: Diffchecker vs DiffFind

Status: **analysis and proposal only. No production SEO page has been modified for this work.**
Prepared: 2026-12-13. Source of truth for DiffFind: this repository (working tree, which also contains the uncommitted title rewrite from the previous task; see section 7).

## How to read this document

- **Observed** means the text appears in the fetched HTML (title, meta description, H1/H2/H3, FAQ JSON-LD, nav anchor, image alt).
- **Inferred** means my reading of the likely target query. It is a hypothesis, not data.
- **No search volume, ranking, or difficulty figures are included.** None were available from the sources used, and none were invented. Priorities below are judgment calls based on intent fit, product support, and effort. Validate them in Search Console and a keyword tool before committing the large items.
- Competitor-branded keywords ("diffchecker", "diffchecker pro/desktop/legal") are excluded from the optimization strategy. The one existing page that names the competitor (`/diffchecker-alternative/`) is left as is.
- "Publicly crawlable" does not mean "indexed or ranking". Nothing here claims Diffchecker ranks for anything.

---

## 1. Competitor page inventory (Phase 1 and 2)

Method: `robots.txt` and `sitemap.xml` were read first. robots.txt disallows only `/login?next=` variants (plus a user agent `SiteMonitor`); nothing I fetched is excluded. 25 English URLs were fetched once each (about 1.5 s apart), no authenticated content. The sitemap has 101 URLs: 25 English plus 76 copies of the core pages in 9 other languages (fr, es, pt, it, de, hi, zh-Hans, zh-Hant, jp, ko; `/login/` and `/signup/` skipped). All 25 returned 200, self-canonical, no robots meta (indexable), and no `noindex`.

### 1a. Tool pages (the keyword-bearing pages)

| URL | Title (observed) | Meta description (observed, abridged) | H1 | Schema |
|---|---|---|---|---|
| `/` | Compare text and find differences online or offline - Diffchecker | Compare text, files, and code (e.g. json, xml) to find differences ... for free ... desktop app for private, offline diffs | Compare text | FAQPage, Organization |
| `/image-compare/` | Compare images to find differences online or offline - Diffchecker | Compare images (jpg, png, webp, gif, heic) ... | Compare Images | FAQPage, WebApplication |
| `/word-pdf-compare/` | Compare PDFs & Word documents online or offline - Diffchecker | Redlining for PDFs and Word documents. Compare files (doc, docx, pdf, pptx) ... | Compare PDF and Word Documents | FAQPage, WebApplication |
| `/excel-compare/` | Compare Excel & other spreadsheets online or offline - Diffchecker | Compare Excel files and other spreadsheets ... xlsx, xls, csv, tsv | Compare Excel files and other spreadsheets | FAQPage, WebApplication |
| `/folder-compare/` | Compare folders online - Diffchecker | Compare two folders to find added, removed and changed files ... | none in static HTML (29 words; client-rendered) | WebApplication |

Pattern: `Compare <thing> online or offline - Brand` plus a plain-language "no sign-up / no file size limits / encrypted / offline on Desktop" block. Each tool page runs 1,300 to 1,800 words with a FAQ of 6 to 7 questions marked up as FAQPage.

### 1b. Product, commercial and developer pages

| URL | Observed target (title) | Note |
|---|---|---|
| `/desktop/` | Offline file comparison for Windows & Mac - Desktop | also Linux; "offline", "confidential documents" |
| `/download-trial/` | Download ... Desktop on Windows, Mac, or Linux | download intent, 76 words |
| `/pro-features/` | Web and desktop file comparison - Pro | includes "Explain comparisons with AI" and "Merge" |
| `/mcp/` | Desktop MCP - Compare files from Claude and Codex | 3,700 words; AI-assistant integration intent |
| `/diffchecker-legal/` | Offline document redlining for legal workflows | "redline PDFs and Word", iManage |
| `/enterprise/` | Enterprise grade security for teams | SSO, certification |
| `/pricing/` | Pricing - Plans & Features | commercial |
| `/cli/` | CLI | 161 words, generic meta description |
| `/public-api/` | Document Comparison API & File Diff API | the only API page with a keyworded title; description is the generic homepage one |
| `/docs/getting-started/` | API Documentation: Getting Started | programmatic compare text, PDF, images, Excel |
| `/docs/text/` | Text Comparison API | JSON / HTML / Markdown / unified patch output |
| `/docs/document/` , `/plaintext/` , `/richtext/` , `/redline/` | Document Compare APIs; Document Comparison API (Plain Text PDF Diff); Document Rich Text API; Document Redline API | "DOCX redlines with Word tracked changes" |
| `/docs/image/` , `/docs/excel/` | Image Comparison API; Excel Comparison API | |
| `/contact/`, `/terms/`, `/privacy-policy/` | utility | meta description reuses the homepage text on these three |

### 1c. Observed structural facts worth copying (the idea, not the words)

- Dedicated tool pages per file type, each with how-to steps, a "what people compare" section by role, supported formats, a "getting a cleaner comparison" troubleshooting section, and a FAQ.
- Developer docs split by capability (text, document plain/rich/redline, image, excel), each with its own title and description.
- Duplicates the whole core set into 9 languages.
- Weak spots (observed): generic homepage meta description reused on `/contact/`, `/cli/`, `/terms/`, `/privacy-policy/`, `/public-api/`; `/folder-compare/` has no crawlable body text; 76 of 101 sitemap URLs are translations.

---

## 2. Extracted keyword inventory

Competitor-branded terms excluded. Obs = observed in page text; Inf = inferred.

| Cluster | Terms (observed unless marked) | Pages |
|---|---|---|
| Text / code diff | compare text, find differences, text diff tool, compare two text files online, compare code, json / xml diff (in meta), syntax-highlighted comparison, side-by-side view, unified view, ignore rules, merge changes, real-time editor, share a comparison as a link, comment inline, export as PDF, "no sign-up", "no file size limits" | `/` |
| Developer use cases | compare config files before a deploy, diff API responses, compare log output, review a code snippet outside a pull request | `/` H3/H4 |
| Image | compare images (jpg, png, webp, gif, heic), pixel by pixel, slider/fade/flicker/subtract views, OCR text in images | `/image-compare/` |
| Document | compare PDF and Word, document redlining, redline, rich text view, plain text view, compare PDF against Word, password-protected PDF, scanned PDF OCR, moved sections, formatting changes, presentations (pptx) | `/word-pdf-compare/` |
| Spreadsheet | compare Excel files, compare spreadsheets, cell by cell, sheet by sheet, xlsx / xls / csv / tsv, formulas vs values, inserted or deleted rows, trailing spaces and casing, Excel redline | `/excel-compare/` |
| Folder | compare folders, added/removed/changed files | `/folder-compare/` |
| Offline / desktop | offline file comparison, Windows and Mac (and Linux), private offline diffs | `/desktop/`, `/download-trial/` |
| Legal | document redlining for legal, contract / agreement comparison | `/diffchecker-legal/` |
| API / automation | document comparison API, file diff API, text comparison API, image comparison API, Excel comparison API, DOCX redline API, diff output as JSON / HTML / Markdown / unified patch, CLI | `/public-api/`, `/docs/*`, `/cli/` |
| AI-assistant | compare files from Claude and Codex, MCP server, "explain comparisons with AI" | `/mcp/`, `/pro-features/` |
| Trust | encrypted in transit, ISO 27001 certified, "what happens to the text I compare?" (FAQ) | all tool pages |
| Long-tail (Inf, from FAQ questions) | "is text compare free", "can I compare a PDF against a Word document", "compare two images of different sizes", "does it compare formulas or just values", "what if rows were inserted or deleted", "can I ignore formatting differences" | tool-page FAQs |

---

## 3. DiffFind capability baseline (what we can honestly target)

From the repo (home "Supported formats", `llms.txt`, page content):

- **Supported:** plain text, JSON, YAML, XML, CSV, PDF, Excel (XLS/XLSX), Word (DOCX), Google Docs / Sheets / Drive by sharing link, URLs, cURL commands, API requests and responses; deterministic lexical diff by character / word / sentence / line / paragraph; optional AI semantic analysis; Semantic Find (search by meaning); REST API, OpenAPI spec (`app.difffind.com/openapi.json`) and "agent-ready functions"; Chrome launcher; Desktop app (macOS, Windows).
- **Not supported per the site, so not targeted:** image comparison, folder comparison, PowerPoint comparison (`financial-document-comparison` mentions presentations once; treat as unconfirmed), OCR, Linux desktop.
- **Unconfirmed by the marketing site and needs a product owner's yes before any page claims it:** ignore whitespace / case, side-by-side vs unified views, merge / edit differences, export or share a comparison, syntax highlighting, handling of password-protected or scanned PDFs, cross-format PDF-vs-Word compare, true offline operation (AI features presumably need a provider), a documented public "comparison API" for external developers, an MCP server.

Rule applied: where a Diffchecker keyword depends on an unconfirmed capability, the matrix marks it **Needs product confirmation** rather than recommending copy.

---

## 4. DiffFind page metrics (current working tree)

27 indexable English pages; word counts are visible body text. FAQ = FAQPage schema present.

| Group | Pages (words) | FAQ? |
|---|---|---|
| Thin tool pages (<= ~470 words) | text-compare 364, csv-compare 347, excel-compare 384, pdf-compare 463, document-compare 467, api-compare 351, semantic-search 588, semantic-document-search 402, diffchecker-alternative 431, desktop 256, desktop/download 259 | **No** on text, csv, excel, pdf, document, api, desktop, search pages |
| Medium (590 to 810) | json 732, yaml 679, word 742, url 810, google-docs 590, google-sheets 745, google-drive 701, semantic-diff 751, chrome-extension 719 | Yes |
| Long | curl 1,014, legal 1,644, accounting 1,928, financial 2,138, home 1,683 | Yes |


Observations:

- The pages that map to Diffchecker's core tool pages (text, PDF, Word/PDF, Excel) are DiffFind's **thinnest pages without FAQ markup**. Diffchecker's equivalents are 3 to 5 times longer with 6 to 7 FAQ items each. This is the largest on-page gap.
- Descriptions: all <= 160 characters. Titles: all <= 60. (Verified; fixes from earlier "meta description too long" commits hold.)
- `legal`, `financial`, `accounting` pages have only 5 to 7 inbound internal links because they are not in the site navigation; every other feature page has 26. They are linked from related-tool blocks only.
- Image alt text is present on every `<img>` of every feature page; the homepage has 61 images and 36 non-empty alts. I did not inspect whether the other 25 are decorative. Low priority; check before editing.
- Translations exist for 13 of 27 pages (es, pt-br). Diffchecker serves its core pages in 9 additional languages.

---

## 5. Keyword gap matrix

Coverage: Fully / Partially / Missing / N/A. Priority is my judgment (P0 high, P1 medium, P2 low); no volume data was used.

| Competitor URL | Target keyword (obs/inf) | DiffFind URL | Coverage | Recommended action | Priority |
|---|---|---|---|---|---|
| `/` | compare text / text diff / "compare two text files online" (obs) | `/text-compare/` | Partially. Title/H1 covered. Page is 364 words, no FAQ, no use-case or "how to" depth | Expand with how-to steps, use cases by role, FAQ + FAQPage schema | P0 |
| `/` | compare code / "code diff" / source code (obs/inf) | `/text-compare/` (0 mentions of code) | Missing | Add a code/config/log section and FAQ answer to `/text-compare/`. Do **not** claim syntax highlighting without confirmation. Consider a standalone page only if Search Console shows distinct demand | P1 |
| `/` | compare config files, diff API responses, logs (obs) | `/yaml-compare/`, `/json-compare/`, `/api-compare/` | Fully (config, API) / Missing (logs) | Add one "compare log output" use case to text-compare. No new page | P2 |
| `/` | ignore whitespace / case / rules (obs) | none (0 mentions) | Missing | **Needs product confirmation.** If supported, add to text-compare and FAQ | P1 |
| `/` | side-by-side / unified diff view (obs) | none (1 mention) | Missing | **Needs product confirmation**, then mention on text, PDF, Word pages | P1 |
| `/` | merge changes, share a comparison link, export as PDF, comment (obs) | none | Missing | **Needs product confirmation.** Do not advertise until verified in the app | P2 |
| `/` | "no sign-up", "free" (obs) | `/text-compare/` ("Free" in H1/title) | Partially | Add "no sign-up" only if true. Confirm | P2 |
| `/word-pdf-compare/` | compare PDF documents / PDF redline (obs) | `/pdf-compare/` | Partially. Title and H1 good; 463 words; no FAQ | Expand; add FAQ (free? scanned PDFs? moved sections? formatting?) with confirmed answers | P0 |
| `/word-pdf-compare/` | compare Word documents / Word redline / tracked changes (obs) | `/word-compare/` | Partially. 742 words, FAQ present; "redline" absent from title/H1 | Add "redline" naturally to H2/FAQ; do not overpromise tracked-changes output | P1 |
| `/word-pdf-compare/` | compare PDF against Word (cross-format) (obs, FAQ) | `/document-compare/` (loads "PDFs, Word, Excel or text") | Partially. Not stated as a PDF-vs-Word capability | **Needs product confirmation**, then add as FAQ to document-compare and pdf-compare | P1 |
| `/word-pdf-compare/` | document comparison / compare two documents (inf) | `/document-compare/`, `/` | Fully (see cannibalization 6a) | No new page; disambiguate home vs document-compare | P1 |
| `/word-pdf-compare/` | compare presentations (pptx) (obs) | none confirmed | Not applicable until confirmed | Verify product support; otherwise ignore | P2 |
| `/word-pdf-compare/` | scanned PDF / OCR / password-protected PDF (obs) | accounting/financial/legal mention "scanned" | Partially | **Needs product confirmation**, then FAQ on pdf-compare | P2 |
| `/excel-compare/` | compare Excel files / spreadsheets, cell by cell (obs) | `/excel-compare/` | Partially. Title good; 384 words; no FAQ; "spreadsheet" is only in H2 | Expand: cell-by-cell wording, FAQ (formulas vs values? inserted rows? ignore formatting?) after confirming answers; add "compare spreadsheets" naturally | P0 |
| `/excel-compare/` | CSV / TSV compare (obs) | `/csv-compare/` | Partially. No "TSV", 347 words, no FAQ | Add TSV/delimited wording only if supported; add FAQ | P1 |
| `/excel-compare/` | Excel redline, sorted-row compare (obs) | none | Missing | **Needs product confirmation** | P2 |
| `/image-compare/` | compare images / image diff (obs) | none | Not applicable | **Do not build.** DiffFind does not compare images | N/A |
| `/folder-compare/` | compare folders / directories (obs) | none | Not applicable | **Do not build.** Not a DiffFind capability | N/A |
| `/desktop/`, `/download-trial/` | offline file comparison, Windows & Mac (obs) | `/desktop/`, `/desktop/download/` | Partially. "locally"/"on your computer" used; "offline" absent; both pages ~256 words | Add "offline" only if it is true for non-AI comparisons; add FAQ. Linux N/A | P1 |
| `/diffchecker-legal/` | legal document redlining / contract comparison (obs) | `/legal-document-comparison/` | Fully (1,644 words, FAQ) | Raise internal links (nav-adjacent hub) | P1 |
| `/public-api/`, `/docs/*` | document comparison API, file diff API, text comparison API (obs) | `/api-compare/` targets a different intent (comparing APIs) | **Missing** | New developer landing page for DiffFind's own REST API / OpenAPI / agent functions, if a public API is intended for external use (see 6b) | P0 |
| `/docs/text/` | text comparison API, output formats (obs) | none | Missing | Fold into the API landing page as a section | P1 |
| `/docs/document/redline/` | DOCX redline API (obs) | none | Not applicable until confirmed | **Needs product confirmation** | P2 |
| `/cli/` | diff CLI (obs) | `/curl-compare/` partially | Partially | Mention cURL / API automation on the API page; no CLI claim | P2 |
| `/mcp/` | compare files from Claude / AI assistant (obs) | none. Home mentions "agent-ready functions" | Missing | **Needs product confirmation** (is there an MCP server or documented tool schema?). If yes, a section on the API page first; standalone page only if justified | P1 |
| `/pro-features/` | explain comparisons with AI (obs) | home, semantic-diff, document-compare | Fully, and DiffFind's core differentiator | Keep. Note Diffchecker now markets AI explanation too; keep DiffFind's "meaning, not just words" and evidence-checked AI | P1 |
| `/enterprise/`, `/pricing/` | SSO, enterprise security, pricing | none | Not applicable | No product basis on the marketing site | N/A |
| (none) | Google Drive / Docs / Sheets compare | `/google-drive-compare/`, `/google-docs-compare/`, `/google-sheets-compare/` | Fully; **Diffchecker has no equivalent pages in its sitemap** | Protect and cross-link; do not weaken titles | P1 |
| (none) | compare URLs / cURL / API responses | `/url-compare/`, `/curl-compare/`, `/api-compare/` | Fully; Diffchecker has no equivalent | Protect | P2 |
| (none) | JSON / YAML / XML compare | `/json-compare/`, `/yaml-compare/`, `/xml-compare/` | Fully; Diffchecker only names "json, xml" in a meta description | Protect | P2 |
| (none) | semantic diff, semantic search, AI diff | `/semantic-diff/`, `/semantic-search/`, `/semantic-document-search/` | Fully; Diffchecker has none | Protect; see 6c cannibalization | P1 |
| All localized pages | same keywords in fr/de/it/pt/es/ja/ko/zh/hi (obs) | `/es/`, `/pt-br/` (13 pages each) | Partially: 2 languages, 13 of 27 pages | Follow `_i18n/README.md` (next languages; translate remaining optional pages). Large effort | P2 |

Summary of the 31 rows: 8 fully covered (5 of them capabilities where Diffchecker has no pages), 11 partially covered (including localization), 8 missing (most need product confirmation), 5 not applicable (3 permanently, 2 until a capability is confirmed).

---

## 6. Prioritized recommendations

### 6a. Cannibalization and overlap (all inferred; confirm in Search Console)

1. **Home vs `/document-compare/`**: both aim at "compare documents with AI". Their titles are now different but H1s and descriptions overlap. Suggested split: home = brand/category ("AI document and text comparison"), document-compare = how to compare two documents of any type. Low risk, medium reward.
2. **`/semantic-search/` vs `/semantic-document-search/`**: near-identical intent ("AI search by meaning"). Highest cannibalization risk of the set. Keep both URLs (do not remove indexed paths); differentiate by scenario (general text vs finding a clause across document versions), cross-link, and re-check after a few weeks. A merge with a 301 is possible only if both stall, and GitHub Pages cannot do server 301s, so avoid.
3. **`/url-compare/`, `/curl-compare/`, `/api-compare/`**: all mention "API responses". Moderate. Keep separate inputs/intents; give `/api-compare/` the "request vs response, any payload format" angle and let cURL own "cURL commands".
4. **`/google-drive-compare/` vs docs/sheets**: Drive page also lists Sheets and Docs. Acceptable: Drive owns "without downloading / any file type".
5. **`/text-compare/` vs `/diffchecker-alternative/` vs home** on "free online diff": the alternative page should stay comparison-framed, not a second text-compare.

### 6b. Priority list

**P0 (highest value, supported capabilities, mostly on-page):**

1. `/text-compare/`: expand to a real tool page (how-to steps, who uses it, FAQ + FAQPage schema, code/config/log wording). Largest keyword surface in the competitor set.
2. `/pdf-compare/`, `/excel-compare/`: same expansion pattern with confirmed FAQ answers. "Compare spreadsheets", "cell by cell", "redline PDF" wording where true.
3. **New page, conditional:** "Document comparison API" developer landing page (suggested path `/comparison-api/`). Distinct intent from `/api-compare/` (using an API to compare files vs comparing API responses). Build only if the product owner confirms the REST API / OpenAPI is meant for public use. Content: endpoints supported, auth, output formats, link to the OpenAPI spec. Without that confirmation, don't publish.

**P1:**

4. Confirm in the product: ignore whitespace/case, side-by-side/unified, export/share, PDF-vs-Word cross-format, scanned/password PDFs, "offline" behaviour of Desktop, MCP/agent tooling. Each confirmed capability becomes a sentence, an FAQ answer, or a section; each unconfirmed one stays off the site.
5. `/word-compare/`: add "redline" and tracked-changes language that is accurate to what the product outputs.
6. Cross-link legal/financial/accounting from pdf-compare, word-compare, excel-compare, document-compare and the home "Explore" strip (they have only 5 to 7 inbound links).
7. `/desktop/` and `/desktop/download/`: add FAQ and "offline/local" wording after the offline question is answered.
8. Resolve semantic-search overlap (6a.2).

**P2:** log-compare use case, TSV, CSV FAQ, image alt audit on the homepage, additional locales, `/csv-compare/`, `/document-compare/` FAQ, presentation compare (only if supported).

**Not recommended:** image compare, folder compare, enterprise/SSO/pricing pages, Linux, anything depending on unconfirmed capabilities, any page whose only purpose is a keyword variant (doorway risk): for example separate pages for "compare code", "compare logs", "compare config" before demand is verified.

---

## 7. Proposed changes to existing pages (not yet applied)

| Page | Change | Dependency |
|---|---|---|
| `/text-compare/` | +~600 words: steps, use cases (writers, devs, ops), what you can compare (prose, code, config, logs), FAQ x6 with FAQPage JSON-LD | Confirm answers on limits, privacy, free, ignore options |
| `/pdf-compare/` | +FAQ x5, "redline" and "side-by-side" wording, scanned-PDF answer | Confirm PDF behaviours |
| `/excel-compare/` | +FAQ x5, "spreadsheet / cell by cell / sheet by sheet" wording | Confirm formulas, inserted rows, formatting |
| `/csv-compare/`, `/document-compare/`, `/api-compare/` | +FAQ x4 each | Product confirmation as relevant |
| `/word-compare/` | "redline" in an H2 and FAQ | Confirm tracked-changes handling |
| `/desktop/`, `/desktop/download/` | FAQ, "offline" wording if accurate | Confirm offline behaviour |
| `/legal-…`, `/financial-…`, `/accounting-…` | Add inbound links from format pages and home | None |
| `/semantic-search/`, `/semantic-document-search/` | Differentiate intro, titles stay unique, cross-link | None |
| Translations | When English FAQs ship, update the 12 es + 12 pt-br tool pages' structure (validator will fail until structures match) | `npm run i18n` flow |

Title/meta description changes are deliberately **not** proposed beyond the earlier title rewrite. The earlier rewrite shortened some titles and dropped "with AI" from `/url-compare/`, `/word-compare/`, `/xml-compare/` and dropped "AI" from several others. The H1 and body still carry those terms, but if any of those pages ranked on "... with AI" queries, that is a documented risk to watch (compare in Search Console after deploy). A one-line revert per page is available.

## 8. Proposed new landing pages

| Page | Intent | Build? |
|---|---|---|
| `/comparison-api/` (name to be agreed) | "document comparison API", "file diff API", "text comparison API" (Diffchecker has 8+ pages here) | **Yes, if** the REST API is public and documented. Distinct from `/api-compare/` |
| MCP / AI-assistant page | "compare files from Claude" | Only after confirming an MCP server or tool schema exists. Otherwise a section on the API page |
| Code compare | "compare code online" | Not yet. Start as a section on `/text-compare/`; promote only on evidence |
| Image / folder compare | n/a | No, unsupported |

## 9. Technical SEO validation report (Phase 5)

### Baseline, before any change in this phase

| Check | Result | How verified |
|---|---|---|
| Live robots.txt permits crawling | `User-agent: *` / `Allow: /` / sitemap declared | fetched `https://difffind.com/robots.txt` |
| Sitemap URLs return success | **53 of 53 return 200**, 0 redirects | fetched each URL once, 0.3 s spacing |
| Live sitemap equals repo sitemap | identical (53 URLs) | diff of `<loc>` sets |
| Intended indexable set | 27 English + 13 es + 13 pt-br = 53; noindex only on `privacy.html`, `terms.html` (intentional); `/semantic-find/` is a meta-refresh stub with canonical to `/semantic-search/` and is not in the sitemap | repo inspection |
| Canonicals, hreflang (reciprocal, x-default), sitemap vs page agreement, internal links and anchors, app links, no language redirects | pass | `npm test` (25 tests plus `_i18n/validate.mjs`) passes on the working tree |
| Metadata in crawlable HTML | titles, descriptions, canonical, hreflang, JSON-LD are static in the HTML (no JS needed) | build output inspection |
| Single `<title>`, unique titles, brand once | 56/56 built pages | scripted check on `dist/` |
| Analytics does not block render | `analytics.js` is loaded with `defer` | page head inspection |
| Duplicate or conflicting metadata | none found (one title, one canonical per page) | scripted check |
| Existing indexed paths unchanged | yes, no path changes in the working tree | `git status` |

### Caveats

- The live site still shows the **old titles**; the title rewrite is uncommitted and undeployed. Phase 5 after-checks should be run on the build that includes both.
- "Indexed" status was not checked (needs Search Console).
- `/semantic-find/` relies on a client meta refresh. It works for users, but a server redirect is not available on GitHub Pages. Left as is.
- Competitor data is a single fetch of the English pages on 2026-12-13. Page text can change.

### Checks to repeat after implementing any approved change

`npm test`; build and compare `dist/` against a baseline for canonical/robots/hreflang/analytics/redirect lines; confirm sitemap `lastmod` bumps in `_i18n/pages.mjs`; confirm every new FAQ JSON-LD parses; recheck HTTP 200 and sitemap inclusion for any new URL; re-run the 56-page title uniqueness check.

## 10. Expected keyword-coverage improvements

Qualitative only. No traffic or ranking forecasts are made because no volume data exists.

- After P0/P1 on-page work (assuming product confirmations come back positive): coverage of Diffchecker's text, PDF/Word, spreadsheet and desktop clusters moves from "partial, thin" to "full, with FAQ depth". Roughly 9 of the 11 partial rows in the matrix become full.
- The API landing page opens a cluster DiffFind does not currently address (about 6 competitor pages' worth of intent), subject to confirmation.
- Differentiator clusters where Diffchecker has no pages (Google Drive/Docs/Sheets, URL/cURL/API response, JSON/YAML/XML, semantic diff and search) are already covered and only need protection and cross-links.
- Parity is **not** achievable and not recommended for image, folder, enterprise/pricing and Linux.

## 11. Decisions needed before implementation

1. Which of the "unconfirmed" capabilities in section 3 does the product support? (This controls most FAQ and wording work.)
2. Is DiffFind's REST API intended as a public product with documentation? (This controls `/comparison-api/`.)
3. Is there an MCP server or a documented tool schema for AI assistants?
4. Should the earlier shortened titles that dropped "with AI" be kept, pending Search Console data?
5. Approve scope: P0 only, P0 + P1, or the whole list?
