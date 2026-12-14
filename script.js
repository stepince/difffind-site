/*!
 * Copyright (c) 2026 Stephen Ince
 * Licensed under custom license. See LICENSE file.
 */
// Change this URL when the app moves to a custom domain.
const APP_URL = 'https://app.difffind.com';
// Named target so every "Open DiffFind" / API-docs link reuses one tab
// instead of piling up a new app.difffind.com window on every click.
// No rel="noopener"/"noreferrer" here on purpose: either one forces the
// browser to open an unrelated browsing context every time, which defeats
// named-target reuse entirely. Safe to omit since app.difffind.com is our
// own trusted domain.
const APP_WINDOW_TARGET = 'difffind-app';
// data-app-input="file" (or url/curl/gdrive/plain) opens the app with that input
// type preselected via ?inputType=... — used by the PDF/Excel pages.
document.querySelectorAll('[data-app-link]').forEach(link => {
  const inputType = link.dataset.appInput;
  link.href = inputType ? `${APP_URL}/?inputType=${encodeURIComponent(inputType)}` : `${APP_URL}/`;
  link.target = APP_WINDOW_TARGET;
});
document.querySelectorAll('[data-api-link]').forEach(link => { link.href = `${APP_URL}/openapi.json`; link.target = APP_WINDOW_TARGET; });
// Desktop installers are distributed through GitHub Releases. Flip `available`
// to true per asset once that file is published in the release; until then the
// download page shows "Coming Soon" instead of a link that would 404.
// `tag: null` follows the repo's latest release; set e.g. 'v0.1.0' to pin one.
const DESKTOP_RELEASE = {
  repo: 'https://github.com/support-difffind/difffind-support',
  tag: null,
  assets: {
    'mac-arm64': { file: 'DiffFind-mac-arm64.dmg', available: false },
    'windows-x64': { file: 'DiffFind-windows-x64.exe', available: false },
  },
};
const releaseBase = `${DESKTOP_RELEASE.repo}/releases/${DESKTOP_RELEASE.tag ? `download/${DESKTOP_RELEASE.tag}` : 'latest/download'}`;
document.querySelectorAll('[data-download]').forEach(link => {
  const asset = DESKTOP_RELEASE.assets[link.dataset.download];
  if (!asset || !asset.available) return;
  link.href = `${releaseBase}/${asset.file}`;
  link.removeAttribute('aria-disabled');
  link.removeAttribute('tabindex');
  link.textContent = link.dataset.label;
  const status = link.parentElement.querySelector('[data-download-status]');
  if (status) status.remove();
});
document.querySelectorAll('[data-release-link]').forEach(link => {
  if (Object.values(DESKTOP_RELEASE.assets).some(a => a.available)) { link.href = `${DESKTOP_RELEASE.repo}/releases`; link.hidden = false; }
});
document.querySelector('#year').textContent = new Date().getFullYear();

// Ping the app so it's already awake (Fly.io auto-stops on idle) by the
// time a visitor clicks through. no-cors: we don't read the response,
// just need the request to reach the server and wake the machine.
function pingAppWakeup() {
  fetch(`${APP_URL}/health`, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
}
pingAppWakeup();
setInterval(pingAppWakeup, 60000);

// Cycle the hero preview between screenshots.
const previewSlides = document.querySelectorAll('.preview-media .preview-screenshot');
if (previewSlides.length > 1) {
  let activeSlide = 0;
  setInterval(() => {
    previewSlides[activeSlide].classList.remove('is-active');
    activeSlide = (activeSlide + 1) % previewSlides.length;
    previewSlides[activeSlide].classList.add('is-active');
  }, 5000);
}

// Close the lightweight Features menu with Escape or an outside click.
document.querySelectorAll('.feature-menu').forEach(menu => {
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
});

// Quick text diff: hands the two texts to the app in the URL *fragment*
// (never sent to any server, stripped by the app as soon as it reads it) and
// navigates this tab to the app, which fills in and runs the comparison.
// Format: #handoff=gz.<base64url of gzip(JSON)> or #handoff=raw.<base64url of JSON>.
const isLocalSite = ['localhost', '127.0.0.1'].includes(location.hostname);
// On a local dev server, hand off to a local copy of the app (port 3222).
const HANDOFF_APP_URL = isLocalSite ? 'http://localhost:3222' : APP_URL;
const toBase64Url = bytes => {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
async function encodeHandoff(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  if (typeof CompressionStream === 'function') {
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));
    return `gz.${toBase64Url(new Uint8Array(await new Response(stream).arrayBuffer()))}`;
  }
  return `raw.${toBase64Url(bytes)}`;
}

const quickForm = document.querySelector('#quickDiff');
if (quickForm) {
  const MAX_FRAGMENT_CHARS = 60000; // stays under the smallest browser URL limits
  const beforeEl = document.querySelector('#quickBefore');
  const afterEl = document.querySelector('#quickAfter');
  const statusEl = document.querySelector('#quickStatus');

  // Localized pages supply their own wording through data-* attributes;
  // the English defaults below apply when none are set.
  const text = {
    open: quickForm.dataset.openLabel ?? 'Open DiffFind',
    empty: quickForm.dataset.msgEmpty ?? 'Paste some text into Before and/or After first.',
    tooLarge: quickForm.dataset.msgTooLarge ?? 'That much text is too large to carry over. Paste it directly in the app.',
    failed: quickForm.dataset.msgFailed ?? 'Could not prepare your text.',
  };
  const setStatus = (message, withAppLink) => {
    statusEl.textContent = message;
    if (withAppLink) {
      statusEl.append(' ');
      const link = document.createElement('a');
      link.href = `${HANDOFF_APP_URL}/`;
      link.textContent = text.open;
      statusEl.append(link);
    }
  };
  quickForm.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus('');
    const before = beforeEl.value;
    const after = afterEl.value;
    if (!before.trim() && !after.trim()) {
      setStatus(text.empty);
      return;
    }
    try {
      const encoded = await encodeHandoff({ v: 1, before, after });
      if (encoded.length > MAX_FRAGMENT_CHARS) {
        setStatus(text.tooLarge, true);
        return;
      }
      window.location.assign(`${HANDOFF_APP_URL}/#handoff=${encoded}`);
    } catch (err) {
      setStatus(text.failed, true);
    }
  });

  // Fit the text boxes to the window: CSS sizes them as 100dvh minus
  // --qd-offset (everything above the boxes plus the form's own chrome), so
  // resizing the window is handled natively by the browser with no script
  // lag. JS only measures that offset, and re-measures whenever something
  // that affects it changes size (fonts loading, header/banner wrapping, a
  // status message appearing). ResizeObserver callbacks run before paint, so
  // there is no visible jump. Phones keep a fixed CSS height (the on-screen
  // keyboard would otherwise shrink the boxes while typing).
  const measureQuickOffset = () => {
    const top = quickForm.getBoundingClientRect().top + window.scrollY;
    const chrome = quickForm.offsetHeight - beforeEl.offsetHeight;
    quickForm.style.setProperty('--qd-offset', `${Math.ceil(top + chrome + 16)}px`);
  };
  measureQuickOffset();
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(measureQuickOffset);
    ['.header','.hero-head', '.quick-diff-head', '.quick-diff-actions', '.quick-note']
      .map(selector => document.querySelector(selector))
      .filter(Boolean)
      .forEach(element => observer.observe(element));
  }
  window.addEventListener('load', measureQuickOffset);

  // Open a plain-text file into either box. Read in the browser only; nothing is uploaded until Find difference.
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const fileText = {
    binary: quickForm.dataset.msgFileBinary ?? "That doesn't look like a plain text file.",
    big: quickForm.dataset.msgFileBig ?? 'That file is too large (5 MB maximum).',
    read: quickForm.dataset.msgFileRead ?? 'Could not read that file.',
  };
  const loadTextFile = async (file, box) => {
    setStatus('');
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setStatus(fileText.big);
      return;
    }
    try {
      const content = await file.text();
      if (content.includes('\u0000')) {
        setStatus(fileText.binary);
        return;
      }
      box.value = content;
      box.scrollTop = 0;
    } catch (err) {
      setStatus(fileText.read);
    }
  };
  quickForm.querySelectorAll('.quick-open').forEach(button => {
    const input = document.getElementById(button.dataset.fileInput);
    if (!input) return;
    button.addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      await loadTextFile(input.files[0], document.getElementById(input.dataset.target));
      input.value = '';
    });
  });
  [beforeEl, afterEl].forEach(box => {
    box.addEventListener('dragover', event => {
      if (event.dataTransfer && Array.from(event.dataTransfer.types).includes('Files')) event.preventDefault();
    });
    box.addEventListener('drop', event => {
      const file = event.dataTransfer && event.dataTransfer.files[0];
      if (!file) return;
      event.preventDefault();
      loadTextFile(file, box);
    });
  });

  document.querySelector('#quickExample').addEventListener('click', () => {
    // Feature pages carry their own example in data-example-before/after.
    beforeEl.value = quickForm.dataset.exampleBefore ?? 'Payment is due within 30 days of the invoice date.\nLate payments accrue interest at 1% per month.\nEither party may terminate with 60 days notice.';
    afterEl.value = quickForm.dataset.exampleAfter ?? 'Payment is due within 15 days of the invoice date.\nLate payments accrue interest at 2% per month.\nEither party may terminate with 30 days written notice.';
    setStatus('');
  });
  document.querySelector('#quickClear').addEventListener('click', () => {
    beforeEl.value = '';
    afterEl.value = '';
    setStatus('');
    beforeEl.focus();
  });
}

// Measure document position, not scroll position: scrolling must never resize
// the editors. Observe only the content above the form to avoid resize loops.
if (quickForm) {
  const updateQuickFormTop = () => {
    const top = quickForm.getBoundingClientRect().top + window.scrollY;
    quickForm.style.setProperty('--quick-form-top', `${Math.ceil(top)}px`);
  };
  updateQuickFormTop();
  window.addEventListener('resize', updateQuickFormTop);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(updateQuickFormTop);
    document.querySelectorAll('.header, .hero-head').forEach(el => observer.observe(el));
  }
  if (document.fonts) document.fonts.ready.then(updateQuickFormTop);
}

// Example files: a button with data-handoff-before/after (site-relative file URLs) fetches the two sample files and hands them
// to the app in the URL fragment (same mechanism as the quick text diff, v2 payload). Nothing is uploaded to a server and
// no CORS is involved.
const MAX_FILE_FRAGMENT_CHARS = 400000; // the app accepts up to 500000; the fragment is never sent to a server
const fileToPayload = async url => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return { name: url.split('/').pop(), data: toBase64Url(new Uint8Array(await response.arrayBuffer())) };
};
const exampleFilesButton = document.querySelector('[data-handoff-before]');
if (exampleFilesButton) {
  const label = exampleFilesButton.textContent;
  exampleFilesButton.addEventListener('click', async () => {
    exampleFilesButton.disabled = true;
    exampleFilesButton.textContent = exampleFilesButton.dataset.loadingLabel ?? 'Loading example…';
    try {
      const [before, after] = await Promise.all([
        fileToPayload(exampleFilesButton.dataset.handoffBefore),
        fileToPayload(exampleFilesButton.dataset.handoffAfter),
      ]);
      const encoded = await encodeHandoff({ v: 2, files: { before, after } });
      if (encoded.length > MAX_FILE_FRAGMENT_CHARS) throw new Error('example too large');
      window.location.assign(`${HANDOFF_APP_URL}/#handoff=${encoded}`);
    } catch (err) {
      exampleFilesButton.disabled = false;
      exampleFilesButton.textContent = label;
      exampleFilesButton.title = 'Could not load the example. Use Try DiffFind and choose your own files.';
    }
  });
}

// PDF feature page: a quick-compare card like the XML page's. "Load example" shows page-1 previews of the two sample PDFs;
// "Find difference" then hands those files to the app (same fragment mechanism as above). With nothing loaded it just opens
// the app's file picker.
const pdfQuick = document.querySelector('#pdfQuick');
if (pdfQuick) {
  const slots = { before: document.querySelector('#pdfSlotBefore .pdf-slot-body'), after: document.querySelector('#pdfSlotAfter .pdf-slot-body') };
  const empty = { before: slots.before.innerHTML, after: slots.after.innerHTML };
  const statusEl = document.querySelector('#pdfStatus');
  const findButton = document.querySelector('#pdfFind');
  const findLabel = findButton.innerHTML;
  let loaded = false;
  const render = (which, url) => {
    const name = url.split('/').pop();
    slots[which].replaceChildren();
    const frame = document.createElement('iframe');
    frame.src = `${url}#toolbar=0&navpanes=0&view=FitH`;
    frame.title = (pdfQuick.dataset.msgAlt ?? 'Preview of {name}').replace('{name}', name);
    frame.loading = 'lazy';
    const caption = document.createElement('a');
    caption.className = 'pdf-slot-name';
    caption.href = url;
    caption.target = '_blank';
    caption.rel = 'noopener';
    caption.textContent = name;
    slots[which].append(frame, caption);
  };
  document.querySelector('#pdfLoadExample').addEventListener('click', () => {
    render('before', pdfQuick.dataset.exampleBefore);
    render('after', pdfQuick.dataset.exampleAfter);
    loaded = true;
    statusEl.textContent = '';
  });
  document.querySelector('#pdfClear').addEventListener('click', () => {
    slots.before.innerHTML = empty.before;
    slots.after.innerHTML = empty.after;
    loaded = false;
    statusEl.textContent = '';
  });
  pdfQuick.addEventListener('submit', async event => {
    if (!loaded) return; // native GET to the app with inputType=file
    event.preventDefault();
    findButton.disabled = true;
    findButton.textContent = pdfQuick.dataset.msgLoading ?? 'Loading example…';
    try {
      const [before, after] = await Promise.all([fileToPayload(pdfQuick.dataset.exampleBefore), fileToPayload(pdfQuick.dataset.exampleAfter)]);
      const encoded = await encodeHandoff({ v: 2, files: { before, after } });
      if (encoded.length > MAX_FILE_FRAGMENT_CHARS) throw new Error('example too large');
      window.location.assign(`${HANDOFF_APP_URL}/#handoff=${encoded}`);
    } catch (err) {
      findButton.disabled = false;
      findButton.innerHTML = findLabel;
      statusEl.textContent = pdfQuick.dataset.msgError ?? 'Could not load the example. Clear it and choose your own files in the app.';
    }
  });
}

// "Featured on" badge strip: the page lists each directory link once. To loop the strip without a gap, build a second,
// purely visual copy here. The copy has no links, is hidden from assistive technology, and is skipped entirely when
// the visitor prefers reduced motion (the strip then stays a static, wrapped list).
document.querySelectorAll('.submitstorm-badges-track').forEach(track => {
  if (track.classList.contains('is-looping') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [...track.children].forEach(item => {
    const copy = document.createElement('span');
    copy.className = 'submitstorm-clone';
    copy.setAttribute('aria-hidden', 'true');
    copy.innerHTML = item.innerHTML;
    copy.querySelectorAll('img').forEach(img => img.setAttribute('alt', ''));
    track.append(copy);
  });
  track.classList.add('is-looping');
});
