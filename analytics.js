/*! DiffFind marketing site — Google Analytics 4 (G-GHMLV8SGP1) with Google Consent Mode v2.
 * Analytics storage is denied until the visitor accepts. Only page views of the
 * marketing site are measured; the URL fragment (used for app handoff) and any
 * query string are never sent. No user IDs, filenames, or document text are sent. */
(function () {
  if (window.__difffindGa) return;
  window.__difffindGa = true;
  var ID = 'G-GHMLV8SGP1', KEY = 'difffind.analyticsConsent';
  var dnt = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var saved = dnt ? 'denied' : read();
  gtag('consent', 'default', {
    analytics_storage: saved === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    wait_for_update: 500
  });
  gtag('js', new Date());
  gtag('config', ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? document.referrer.split(/[?#]/)[0] : ''
  });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);


  // CTA clicks: sends only the button's fixed label (data-cta) and the page path.
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-cta]') : null;
    if (!el) return;
    gtag('event', 'cta_click', { cta_label: el.getAttribute('data-cta'), page_path: location.pathname });
  });

  function set(v) {
    write(v);
    gtag('consent', 'update', { analytics_storage: v });
  }

  var TEXT = {
    en: ['We use Google Analytics to count page views on this marketing site. No document content is ever sent.', 'Accept', 'Decline', 'Analytics settings', '/privacy.html', 'Privacy'],
    es: ['Usamos Google Analytics para contar las visitas de esta web. Nunca se envía contenido de documentos.', 'Aceptar', 'Rechazar', 'Ajustes de analítica', '/privacy.html', 'Privacidad (en inglés)'],
    pt: ['Usamos o Google Analytics para contar visualizações de página neste site. Nenhum conteúdo de documentos é enviado.', 'Aceitar', 'Recusar', 'Configurações de análise', '/privacy.html', 'Privacidade (em inglês)']
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var t = TEXT[lang] || TEXT.en;

  function banner() {
    if (document.getElementById('consent-banner')) return;
    var d = document.createElement('div');
    d.id = 'consent-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Analytics consent');
    var p = document.createElement('p');
    p.appendChild(document.createTextNode(t[0] + ' '));
    var a = document.createElement('a');
    a.href = t[4]; a.textContent = t[5];
    p.appendChild(a);
    var b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'btn primary'; b1.textContent = t[1];
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'btn secondary'; b2.textContent = t[2];
    b1.onclick = function () { set('granted'); d.remove(); };
    b2.onclick = function () { set('denied'); d.remove(); };
    d.appendChild(p); d.appendChild(b1); d.appendChild(b2);
    document.body.appendChild(d);
  }

  function init() {
    if (!dnt && saved === null) banner();
    var link = document.getElementById('analytics-settings');
    if (link) {
      link.textContent = t[3];
      link.addEventListener('click', function (e) { e.preventDefault(); banner(); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
