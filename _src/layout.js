// Wspólny szablon wszystkich stron: <head>, nagłówek, stopka, dane strukturalne.
const icons = require('./icons');

const SITE = 'https://skanujfoty.pl';
const PHONE = '+48664663603';
const PHONE_TXT = '664 663 603';
const EMAIL = 'kontakt@skanujfoty.pl';

const icon = (n, cls = '') => {
  if (!icons[n]) throw new Error('Brak ikony: ' + n);
  return `<svg class="icon${cls && ' ' + cls}" viewBox="${icons[n][0]}" aria-hidden="true"><path d="${icons[n][1]}"/></svg>`;
};
const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const picture = ({ name, widths, w, h, sizes, alt, cls, eager }) => {
  const set = (ext) => widths.map((x) => `/img/${name}-${x}.${ext} ${x}w`).join(', ');
  return `<picture>
        <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
        <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
        <img class="${cls}" src="/img/${name}.jpg" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      </picture>`;
};
const heroPicture = (alt = '') => picture({ name: 'hero-bg', widths: [768, 1376], w: 1376, h: 768, sizes: '100vw', alt, cls: 'hero-img', eager: true }) + '\n      <div class="hero-shade"></div>';

const ctaButtons = () => `<div class="hero-cta-row">
          <a href="/#wycena" class="btn btn-primary">Zapytaj o wycenę</a>
          <a href="tel:${PHONE}" class="btn">${icon('phone')} ${PHONE_TXT}</a>
        </div>`;

const faqList = (faq) => `<div class="faq-block reveal">
        <div class="faq-list">
${faq.map(([q, a]) => `          <details class="faq-item">
            <summary><span>${q}</span><span class="faq-icon">${icon('plus')}</span></summary>
            <div class="faq-answer"><p>${a}</p></div>
          </details>`).join('\n')}
        </div>
      </div>`;

const linkCards = (pages, tag = 'h3') => `<div class="link-grid">
${pages.map((p) => `        <a class="link-card" href="${p.path}">
          ${icon(p.icon)}
          <${tag}>${p.card}</${tag}>
          <p>${p.teaser}</p>
          <span class="more">${p.article ? 'Czytaj poradnik' : 'Zobacz szczegóły'} ${icon('arrow-right')}</span>
        </a>`).join('\n')}
      </div>`;

// Dane strukturalne: jeden spójny graf na stronę
function schema(p) {
  const url = SITE + p.path;
  const id = (x) => `${SITE}/#${x}`;
  const graph = [
    {
      '@type': 'Organization', '@id': id('organization'), name: 'skanujfoty.pl', url: SITE + '/',
      logo: { '@type': 'ImageObject', url: SITE + '/img/favicon-512.png', width: 512, height: 512 },
      image: SITE + '/og-image.png', telephone: PHONE, email: EMAIL,
      founder: { '@id': id('pawel-chrobok') }, areaServed: { '@type': 'Country', name: 'Polska' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: PHONE, email: EMAIL, areaServed: 'PL', availableLanguage: 'pl' },
    },
    { '@type': 'Person', '@id': id('pawel-chrobok'), name: 'Paweł Chrobok', url: SITE + '/#o-mnie', worksFor: { '@id': id('organization') } },
    { '@type': 'WebSite', '@id': id('website'), url: SITE + '/', name: 'skanujfoty.pl', inLanguage: 'pl-PL', publisher: { '@id': id('organization') } },
    {
      '@type': p.collection ? 'CollectionPage' : 'WebPage', '@id': url + '#webpage', url, name: p.title, description: p.description,
      inLanguage: 'pl-PL', isPartOf: { '@id': id('website') }, dateModified: p.modified,
      ...(p.crumbs && { breadcrumb: { '@id': url + '#breadcrumb' } }),
    },
  ];
  if (p.crumbs) graph.push({
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
    itemListElement: p.crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
  });
  if (p.service) graph.push({
    '@type': 'Service', '@id': url + '#service', name: p.service, serviceType: p.service, description: p.description, url,
    provider: { '@id': id('organization') }, areaServed: { '@type': 'Country', name: 'Polska' },
    ...(p.catalog && { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Usługi digitalizacji',
      itemListElement: p.catalog.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': SITE + s.path + '#service', name: s.service, url: SITE + s.path } })) } }),
  });
  if (p.article) graph.push({
    '@type': 'Article', '@id': url + '#article', headline: p.h1, description: p.description, inLanguage: 'pl-PL',
    image: [SITE + '/img/hero-bg.jpg'], datePublished: p.published, dateModified: p.modified,
    author: { '@id': id('pawel-chrobok') }, publisher: { '@id': id('organization') }, mainEntityOfPage: { '@id': url + '#webpage' },
  });
  if (p.faq) graph.push({
    '@type': 'FAQPage', '@id': url + '#faq',
    mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

const breadcrumbs = (p) => `<nav class="breadcrumbs" aria-label="Okruszki">
          <ol>
${p.crumbs.map(([n, href], i) => `            <li>${i === p.crumbs.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${href}">${n}</a>`}</li>`).join('\n')}
          </ol>
        </nav>`;

const NAV = [['/#uslugi', 'Usługi'], ['/#jak-to-dziala', 'Jak to działa'], ['/#o-mnie', 'O mnie'], ['/#opinie', 'Opinie'], ['/poradnik/', 'Poradnik'], ['/#faq', 'FAQ'], ['/#kontakt', 'Kontakt']];

function render(p, { services, articles, version }) {
  const url = SITE + p.path;
  const list = (pages) => pages.map((s) => `          <li><a href="${s.path}">${s.card}</a></li>`).join('\n');
  return `<!DOCTYPE html>
<!-- Plik generowany: edytuj _src/ i uruchom "node _src/build.js" -->
<html lang="pl">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.title}</title>
  <meta name="description" content="${esc(p.description)}">
  <meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
  <meta name="author" content="Paweł Chrobok">
  <meta name="theme-color" content="#050505">
${p.is404 ? '' : `  <link rel="canonical" href="${url}">\n`}
  <link rel="icon" href="/favicon.ico" sizes="16x16">
  <link rel="icon" type="image/svg+xml" href="/img/favicon.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="/img/favicon-192.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="${p.article ? 'article' : 'website'}">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:site_name" content="skanujfoty.pl">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:image" content="${SITE}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="skanujfoty.pl – profesjonalna digitalizacja zdjęć i albumów">
${p.article ? `  <meta property="article:published_time" content="${p.published}">\n  <meta property="article:modified_time" content="${p.modified}">\n` : ''}  <meta name="twitter:card" content="summary_large_image">

  <script>document.documentElement.classList.add('js')</script>
  <link rel="preload" href="/fonts/oswald-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css?v=${version.css}">
  <script src="/script.js?v=${version.js}" defer></script>
${p.noindex ? '' : `  <script type="application/ld+json">${schema(p)}</script>\n`}</head>

<body>
  <a class="skip-link" href="#tresc">Przejdź do treści</a>

  <header class="site-header">
    <a href="/" class="logo" aria-label="skanujfoty.pl – strona główna">skanuj<span class="glow">foty.pl</span></a>
    <nav class="nav-links" id="nav" aria-label="Główna nawigacja">
${NAV.map(([h, n]) => `      <a href="${h}"${h === p.path ? ' aria-current="page"' : ''}>${n}</a>`).join('\n')}
    </nav>
    <a href="tel:${PHONE}" class="header-phone" aria-label="Zadzwoń: ${PHONE_TXT}">${icon('phone')}<span>${PHONE_TXT}</span></a>
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Otwórz menu">${icon('bars', 'icon-open')}${icon('xmark', 'icon-close')}</button>
  </header>

  <main id="tresc">
${p.body}
  </main>

  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        <h2>skanujfoty.pl</h2>
        <p>Digitalizacja zdjęć, albumów i dokumentów. Paweł Chrobok. Obsługa wysyłkowa na terenie całej Polski.</p>
      </div>
      <div>
        <h2>Usługi</h2>
        <ul>
${list(services)}
        </ul>
      </div>
      <div>
        <h2>Poradnik</h2>
        <ul>
${list(articles)}
        </ul>
      </div>
      <div>
        <h2>Kontakt</h2>
        <ul>
          <li><a href="tel:${PHONE}">+48 ${PHONE_TXT}</a></li>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; <b>skanujfoty.pl</b> ${p.modified.slice(0, 4)}</span>
      <a href="/polityka-prywatnosci.html">Polityka prywatności</a>
      <button type="button" class="link-btn" data-cookie-settings>Ustawienia cookies</button>
    </div>
  </footer>

  <div id="cookie-bar" role="region" aria-label="Informacja o plikach cookie">
    <p>Ta strona używa plików cookie do analizy ruchu i optymalizacji. <a href="/polityka-prywatnosci.html">Więcej</a></p>
    <div class="cookie-actions">
      <button type="button" id="cookie-decline">Odrzuć</button>
      <button type="button" id="cookie-accept">Akceptuję</button>
    </div>
  </div>
</body>

</html>
`;
}

module.exports = { SITE, PHONE, PHONE_TXT, EMAIL, icon, strip, picture, heroPicture, ctaButtons, faqList, linkCards, breadcrumbs, render };
