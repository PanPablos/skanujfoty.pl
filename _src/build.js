// Generator strony, bez zależności. Uruchom: node _src/build.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const L = require('./layout');

const ROOT = path.join(__dirname, '..');
const services = require('./services');
const articles = require('./articles');
const hash = (f) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const version = { css: hash('style.css'), js: hash('script.js') };

const HOME = ['Strona główna', '/'];
const GUIDE = ['Poradnik', '/poradnik/'];
const PUBLISHED = '2026-12-30';
const plDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const pageHero = (p, extra = '') => `    <div class="page-hero">
      ${L.heroPicture()}
      <div class="page-hero-inner">
        ${L.breadcrumbs(p)}
        <h1>${p.h1}</h1>
        <p class="lead">${p.lead}</p>
        ${extra}
      </div>
    </div>`;

const ctaBand = `    <section class="cta-band">
      <h2>Opisz, co masz, a przygotuję wycenę</h2>
      <p>Wystarczy przybliżona liczba zdjęć i kilka słów o ich stanie.</p>
      ${L.ctaButtons()}
    </section>`;

// Nagłówki h2 artykułu dostają id i trafiają do spisu treści
function withToc(html) {
  const toc = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
    const id = L.strip(t).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    toc.push(`<li><a href="#${id}">${t.replace(/^\d+\.\s*/, '')}</a></li>`);
    return `<h2 id="${id}">${t}</h2>`;
  });
  return `<nav class="toc" aria-label="Spis treści"><p>Spis treści</p><ol>${toc.join('')}</ol></nav>\n${out}`;
}

for (const s of services) {
  s.modified = s.modified || PUBLISHED;
  s.crumbs = [HOME, [s.card, s.path]];
  s.body = `${pageHero(s, L.ctaButtons())}
    <div class="prose">${s.content}
    </div>
    <section class="page-section">
      <div class="section-head"><h2>Pytania i odpowiedzi</h2></div>
      ${L.faqList(s.faq)}
    </section>
    <section class="page-section">
      <div class="section-head"><h2>Pozostałe usługi</h2></div>
      ${L.linkCards(services.filter((x) => x !== s))}
    </section>
${ctaBand}`;
}
articles.forEach((a, i) => {
  a.published = a.published || PUBLISHED;
  a.modified = a.modified || a.published;
  a.crumbs = [HOME, GUIDE, [a.card, a.path]];
  const related = [1, 2, 3].map((n) => articles[(i + n) % articles.length]);
  a.body = `    <article>
${pageHero(a, `<p class="article-meta">Paweł Chrobok, <time datetime="${a.modified}">${plDate(a.modified)}</time></p>`)}
    <div class="prose">
${withToc(a.content)}
    </div>
    </article>
    <section class="page-section">
      <div class="section-head"><h2>Czytaj dalej</h2></div>
      ${L.linkCards(related)}
    </section>
${ctaBand}`;
});

const guide = {
  path: '/poradnik/', modified: PUBLISHED, collection: true, crumbs: [HOME, GUIDE],
  title: 'Poradnik: skanowanie i przechowywanie zdjęć | skanujfoty.pl',
  description: 'Praktyczne poradniki o starych zdjęciach: jak je zapakować, zeskanować, przechowywać i uporządkować. Konkretne wskazówki, tabele i kalkulator DPI.',
  h1: 'Poradnik: stare zdjęcia bez tajemnic',
  lead: 'Jak zapakować, zeskanować, przechować i uporządkować rodzinne fotografie.',
};
guide.body = `${pageHero(guide)}
    <section class="page-section">
      ${L.linkCards(articles, 'h2')}
    </section>
${ctaBand}`;

const policy = {
  path: '/polityka-prywatnosci.html', modified: PUBLISHED, noindex: true,
  title: 'Polityka prywatności i pliki cookie | skanujfoty.pl',
  description: 'Polityka prywatności i informacja o plikach cookie serwisu skanujfoty.pl.',
  body: `    <div class="policy-container">
    <a href="/" class="back-btn">&laquo; Powrót na stronę główną</a>
    <h1>Polityka prywatności i pliki cookies</h1>
${fs.readFileSync(path.join(__dirname, 'policy.html'), 'utf8')}    </div>`,
};
const notFound = {
  path: '/404.html', modified: PUBLISHED, noindex: true, is404: true,
  title: 'Nie znaleziono strony | skanujfoty.pl',
  description: 'Strona o tym adresie nie istnieje.',
  body: `    <section class="page-section">
      <div class="section-head"><h1>Nie ma takiej strony</h1></div>
      <p class="guide-intro">Adres mógł się zmienić albo zawiera literówkę. Może szukasz jednej z tych stron?</p>
      ${L.linkCards(services, 'h2')}
      <p class="section-more"><a class="btn" href="/">Strona główna</a></p>
    </section>`,
};

const pages = [require('./home')({ services, articles }), ...services, guide, ...articles, policy, notFound];
const outputs = new Map();
for (const p of pages) {
  const file = p.path.endsWith('/') ? p.path.slice(1) + 'index.html' : p.path.slice(1);
  outputs.set(file, { p, html: L.render(p, { services, articles, version }) });
}

/* --- Kontrola jakości: błąd przerywa budowanie --- */
const errors = [];
const seen = {};
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [file, { p, html }] of outputs) {
  const fail = (m) => errors.push(`${file}: ${m}`);
  for (const k of ['title', 'description']) {
    if (seen[p[k]]) fail(`powtórzony ${k}`);
    seen[p[k]] = true;
  }
  if (p.title.length > 65) fail(`title ma ${p.title.length} znaków`);
  if (!p.noindex && (p.description.length < 110 || p.description.length > 160)) fail(`description ma ${p.description.length} znaków`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail('musi być dokładnie jeden h1');
  const all = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(all).size !== all.length) fail('powtórzone id');
  const refs = [...html.matchAll(/(?:href|src)="([/#][^"]*)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) refs.push(...m[1].split(', ').map((x) => x.split(' ')[0]));
  for (const ref of refs) {
    const [url, anchor] = ref.split('?')[0].split('#');
    const target = url ? (url.endsWith('/') ? url.slice(1) + 'index.html' : url.slice(1)) : file;
    if (!outputs.has(target) && !fs.existsSync(path.join(ROOT, target))) fail(`martwy link ${ref}`);
    else if (anchor && !ids(outputs.get(target).html).has(anchor)) fail(`brak kotwicy ${ref}`);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

for (const [file, { html }] of outputs) {
  fs.mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, file), html);
}
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url>\n    <loc>${L.SITE}${p.path}</loc>\n    <lastmod>${p.modified}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
console.log(`Zbudowano ${outputs.size} stron.`);
