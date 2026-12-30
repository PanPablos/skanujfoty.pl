(function () {
  'use strict';

  var EMAIL = 'kontakt@skanujfoty.pl';
  var PHONE = '+48664663603';

  /* --- Menu mobilne --- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    };
    toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
  }

  /* --- Animacja pojawiania się sekcji --- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('active'); });
  }

  /* --- Opinie: druga kopia potrzebna tylko do płynnej pętli --- */
  var track = document.querySelector('.marquee-content');
  if (track) {
    var copy = track.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.parentNode.appendChild(copy);
  }

  /* --- Zapytanie o wycenę: składa gotową wiadomość e-mail lub SMS --- */
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = ['Dzień dobry,', 'proszę o wycenę digitalizacji.', ''];
      [['material', 'Materiał'], ['ilosc', 'Ilość'], ['stan', 'Stan'], ['uwagi', 'Uwagi']].forEach(function (f) {
        var value = String(data.get(f[0]) || '').trim();
        if (value) lines.push(f[1] + ': ' + value);
      });
      var body = encodeURIComponent(lines.join('\r\n'));
      var sms = e.submitter && e.submitter.value === 'sms';
      window.location.href = sms
        ? 'sms:' + PHONE + '?&body=' + body
        : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Zapytanie o wycenę digitalizacji') + '&body=' + body;
      document.getElementById('quote-status').hidden = false;
    });
  }

  /* --- Kalkulator rozdzielczości skanu --- */
  var calc = document.getElementById('dpi-calc');
  if (calc) {
    var pl = function (n, digits) { return n.toLocaleString('pl-PL', { maximumFractionDigits: digits }); };
    var update = function () {
      var w = parseFloat(calc.elements.w.value);
      var h = parseFloat(calc.elements.h.value);
      var dpi = parseFloat(calc.elements.dpi.value);
      var out = document.getElementById('calc-result');
      if (!(w > 0 && h > 0)) { out.textContent = 'Podaj wymiary odbitki w centymetrach.'; return; }
      var px = Math.round(w / 2.54 * dpi);
      var py = Math.round(h / 2.54 * dpi);
      out.textContent = 'Skan: ' + pl(px, 0) + ' × ' + pl(py, 0) + ' px (' + pl(px * py / 1e6, 1) +
        ' Mpx). Wydruk w 300 DPI: do ' + pl(px / 300 * 2.54, 1) + ' × ' + pl(py / 300 * 2.54, 1) + ' cm.';
    };
    calc.addEventListener('input', update);
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }

  /* --- Zgoda na cookies + Google Tag Manager (Consent Mode v2) --- */
  var GTM_ID = 'GTM-M4VHW3CL';
  var CONSENT_KEY = 'cookie-consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  function consentState(value) {
    return { ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value };
  }

  // localStorage bywa niedostępny (np. zablokowane dane witryn)
  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* baner pokaże się ponownie */ }
  }

  gtag('consent', 'default', consentState('denied'));
  var consent = readConsent();
  if (consent === 'accepted') gtag('consent', 'update', consentState('granted'));

  function loadGtm() {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }
  // Po załadowaniu strony, żeby nie opóźniać jej wyświetlenia
  if (document.readyState === 'complete') loadGtm();
  else window.addEventListener('load', loadGtm);

  var cookieBar = document.getElementById('cookie-bar');
  if (cookieBar) {
    var decide = function (value) {
      saveConsent(value);
      cookieBar.classList.remove('visible');
      gtag('consent', 'update', consentState(value === 'accepted' ? 'granted' : 'denied'));
    };
    document.getElementById('cookie-accept').addEventListener('click', function () { decide('accepted'); });
    document.getElementById('cookie-decline').addEventListener('click', function () { decide('declined'); });
    document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cookieBar.classList.add('visible');
        document.getElementById('cookie-decline').focus();
      });
    });
    if (consent !== 'accepted' && consent !== 'declined') {
      setTimeout(function () { cookieBar.classList.add('visible'); }, 800);
    }
  }
})();
