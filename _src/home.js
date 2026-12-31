// Strona główna
const L = require('./layout');
const { icon } = L;
const reviews = require('./reviews.json');

const faq = [
  ['Ile kosztuje skanowanie zdjęć?', 'Każde zlecenie wyceniam indywidualnie. Cena zależy od liczby zdjęć lub stron albumu, ich stanu i ewentualnej renowacji. Podaj te informacje w <a href="/#wycena">formularzu</a> albo zadzwoń: 664&nbsp;663&nbsp;603.'],
  ['Jak wysłać zdjęcia i czy to bezpieczne?', 'Zdjęcia wysyłasz kurierem lub Paczkomatem. Skorzystaj z <a href="/poradnik/jak-zapakowac-zdjecia-do-wysylki/">poradnika pakowania</a> krok po kroku. Po zakończeniu pracy odsyłam oryginały na mój koszt, zapakowane z najwyższą starannością. Dotychczas żadna przesyłka nie uległa uszkodzeniu.'],
  ['Jak długo trwa realizacja?', 'Zależy od liczby zdjęć. Standardowe zlecenie, czyli od kilkudziesięciu do kilkuset zdjęć, zamykam w kilka dni roboczych. Przy większych archiwach ustalamy termin indywidualnie przed rozpoczęciem pracy.'],
  ['W jakiej rozdzielczości skanujesz zdjęcia?', 'Skanuję w 600 DPI i więcej, dobierając rozdzielczość do wielkości odbitki. Co to oznacza w praktyce, wyjaśniam w poradniku o <a href="/poradnik/jaka-rozdzielczosc-skanowania-zdjec/">rozdzielczości skanowania</a>.'],
  ['Czy poprawiasz zniszczone zdjęcia?', 'W standardzie każdy skan przechodzi kadrowanie, poziomowanie i korektę kontrastu. Głębszą <a href="/renowacja-starych-zdjec/">renowację</a>, czyli retusz rys, uzupełnienie ubytków i odbudowę brakujących fragmentów, wykonuję jako usługę dodatkową.'],
  ['Jak otrzymam gotowe pliki?', 'Przez szyfrowany link do pobrania z chmury. Na życzenie mogę też nagrać skany na pendrive i odesłać razem z oryginałami.'],
  ['Czy muszę wyjmować zdjęcia z albumu?', 'Nie. Album możesz wysłać w całości. Zobacz, jak wygląda <a href="/skanowanie-albumow/">skanowanie albumów</a>.'],
];

const steps = [
  ['phone', 'Kontakt i wycena', 'Napisz lub zadzwoń i opisz, co chcesz zdigitalizować: ile masz zdjęć lub albumów i w jakim są stanie. Przygotuję indywidualną wycenę i ustalimy szczegóły.'],
  ['box', 'Wysyłka materiałów do mnie', 'Pakujesz zdjęcia według prostych wskazówek i nadajesz przesyłkę kurierem lub Paczkomatem. Koszt wysyłki do mnie leży po Twojej stronie.'],
  ['file-image', 'Skanowanie i obróbka', 'Każde zdjęcie układam ręcznie na skanerze i dobieram optymalną rozdzielczość. Potem kadruję, poziomuję i koryguję kontrast, żeby wydobyć ze skanu to, co najlepsze.'],
  ['cloud-arrow-down', 'Odbiór cyfrowych kopii', 'Pliki w wysokiej rozdzielczości otrzymujesz przez bezpieczny, szyfrowany link. Na życzenie mogę też nagrać je na pendrive.'],
  ['truck', 'Zwrot oryginałów', 'Oryginalne zdjęcia pakuję z najwyższą starannością i odsyłam kurierem na mój koszt. Wracają w takim stanie, w jakim je otrzymałem.'],
];

const rules = [
  ['layer-group', 'Przekładaj zdjęcia', 'Między warstwy zdjęć wkładaj czyste kartki papieru lub bibułę. Zapobiega to sklejaniu się i zarysowaniu fotografii.'],
  ['shield-halved', 'Usztywnij paczkę', 'Umieść zdjęcia między dwiema sztywnymi tekturami, na przykład z pudełka po butach. Przesyłka nie zegnie się w transporcie.'],
  ['droplet-slash', 'Chroń przed wilgocią', 'Całość włóż do torebki strunowej lub owiń folią stretch.'],
  ['feather', 'Wypełnij puste miejsca', 'Wolną przestrzeń w kartonie wypełnij zmiętym papierem lub folią bąbelkową, żeby nic się nie przesuwało.'],
  ['book-open', 'Albumy wysyłaj w całości', 'Nie trzeba wyciągać zdjęć. Owiń album folią bąbelkową i zabezpiecz, żeby się nie otwierał.'],
  ['tag', 'Oznacz przesyłkę', 'Naklej kartkę z napisem „OSTROŻNIE, ZDJĘCIA”. To sygnał, że zawartość jest delikatna.'],
];

const sparks = [[6, 18, 3.2, 0], [14, 62, 3.8, .6], [23, 35, 3.4, 1.4], [33, 74, 4.1, .2], [42, 12, 3.6, 2.1], [51, 58, 3.9, .9], [60, 29, 3.3, 1.7], [69, 80, 4.2, .4], [78, 45, 3.5, 2.6], [87, 15, 3.7, 1.1], [93, 66, 4, .7], [97, 38, 3.4, 2.3]];

const reviewCard = (r) => `          <li class="testimonial-card">
            <div class="testimonial-stars" role="img" aria-label="Ocena: ${r.stars} na 5">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
            <p class="testimonial-text">${r.text}</p>
            <div class="testimonial-author">
              <div class="testimonial-avatar" aria-hidden="true">${r.name.split(' ').map((n) => n[0]).join('')}</div>
              <div><div class="testimonial-name">${r.name}</div><div class="testimonial-source">Opinia: ${r.source}</div></div>
            </div>
          </li>`;

module.exports = ({ services, articles }) => ({
  path: '/', modified: '2026-12-30',
  title: 'Digitalizacja i skanowanie zdjęć – cała Polska | skanujfoty.pl',
  description: 'Skanowanie starych zdjęć, albumów i dokumentów w 600 DPI i więcej. Wysyłasz paczkę z dowolnego miejsca w Polsce, oryginały odsyłam na mój koszt.',
  service: 'Digitalizacja zdjęć', catalog: services, faq,
  body: `    <section id="hero">
      ${L.heroPicture()}
      <div class="glows" aria-hidden="true">
        <div class="scan-beam"></div>
${sparks.map(([l, t, d, w]) => `        <span style="left:${l}%;top:${t}%;animation-duration:${d}s;animation-delay:${w}s"></span>`).join('\n')}
      </div>
      <div class="hero-content">
        <h1 class="hero-title">Skanowanie <br>i digitalizacja zdjęć</h1>
        <p class="hero-tagline">Bezcenne wspomnienia w cyfrowej jakości</p>
        <p class="hero-desc">Zabezpiecz historię swojej rodziny przed upływem czasu. Nazywam się Paweł Chrobok i ręcznie skanuję stare zdjęcia, albumy i dokumenty z całej Polski.</p>
        ${L.ctaButtons()}
        <ul class="hero-facts">
          <li>600 DPI i więcej</li>
          <li>Kadrowanie i korekta w standardzie</li>
          <li>Zwrot oryginałów na mój koszt</li>
        </ul>
      </div>
    </section>

    <section id="uslugi">
      <div class="section-head reveal">
        <h2>Co mogę dla Ciebie zeskanować</h2>
      </div>
      ${L.linkCards(services)}
    </section>

    <section id="o-mnie">
      <div class="about-container reveal">
        ${L.picture({ name: 'hero', widths: [480, 896], w: 896, h: 1200, sizes: '(max-width: 992px) 420px, 500px', alt: 'Skanowanie czarno-białych odbitek na skanerze płaskim w pracowni fotograficznej', cls: 'about-photo-img' })}
        <div class="glow-card">
          <div class="glow-card-inner about-text">
            <h2>Pasja do fotografii. <span>Indywidualne podejście.</span></h2>
            <p>Nazywam się Paweł Chrobok. Zajmuję się digitalizacją fotografii i stawiam na jakość, a nie na masową produkcję. Każdemu zdjęciu poświęcam czas, żeby cyfrowa kopia oddawała duszę oryginału.</p>
            <ul>
              <li><strong>Rzemieślnicza precyzja:</strong> Twoje pamiątki nie lądują na taśmie produkcyjnej. Skanuję je pojedynczo, z szacunkiem, na jaki zasługują.</li>
              <li><strong>Dbałość o materiał:</strong> Zanim fotografia trafi na skaner, oczyszczam ją z powierzchownego pyłu.</li>
              <li><strong>Korekta obrazu:</strong> Kadruję i subtelnie poprawiam kontrast, przywracając blask nawet mocno wyblakłym zdjęciom.</li>
              <li><strong>Dyskrecja:</strong> Twoje zdjęcia to prywatna historia. Gwarantuję poufność na każdym etapie.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="opinie">
      <div class="section-head reveal">
        <h2>Opinie klientów</h2>
      </div>
      <div class="marquee" id="testimonials-marquee" tabindex="0" role="region" aria-label="Opinie klientów, lista przewijana">
        <ul class="marquee-content">
${reviews.map(reviewCard).join('\n')}
        </ul>
      </div>
    </section>

    <section id="jak-to-dziala">
      <div class="section-head reveal">
        <h2>Jak działa skanowanie wysyłkowe?</h2>
      </div>
      <ol class="timeline">
${steps.map(([i, h, t], n) => `        <li class="timeline-step reveal">
          <div class="timeline-icon">${icon(i)}</div>
          <div class="timeline-body">
            <span class="timeline-tag">Krok ${n + 1}</span>
            <h3>${h}</h3>
            <p>${t}</p>
          </div>
        </li>`).join('\n')}
      </ol>
    </section>

    <section id="wycena">
      <div class="quote">
        <div class="quote-text">
          <h2>Ile kosztuje skanowanie zdjęć?</h2>
          <p>Każde zlecenie wyceniam indywidualnie, zanim cokolwiek wyślesz. Na cenę wpływają:</p>
          <ul>
            <li><strong>liczba</strong> zdjęć, stron albumu lub dokumentów,</li>
            <li><strong>stan materiału,</strong> na przykład sklejone lub kruche odbitki,</li>
            <li><strong>renowacja,</strong> jeśli chcesz naprawić uszkodzone zdjęcia,</li>
            <li><strong>pendrive,</strong> jeśli wolisz go od linku do pobrania.</li>
          </ul>
          <p>Kadrowanie, poziomowanie i korekta kontrastu są w standardzie. Odesłanie oryginałów także.</p>
        </div>
        <form class="form-card" id="quote-form">
          <div class="field">
            <label for="q-material">Co chcesz zdigitalizować?</label>
            <select id="q-material" name="material" required>
              <option>Pojedyncze zdjęcia</option>
              <option>Album ze zdjęciami</option>
              <option>Dokumenty lub listy</option>
              <option>Zdjęcie do renowacji</option>
              <option>Kilka rodzajów / coś innego</option>
            </select>
          </div>
          <div class="field">
            <label for="q-ilosc">Ile mniej więcej?</label>
            <input id="q-ilosc" name="ilosc" type="text" placeholder="np. 200 zdjęć, 2 albumy" required>
          </div>
          <div class="field">
            <label for="q-stan">W jakim są stanie?</label>
            <select id="q-stan" name="stan">
              <option>Dobry</option>
              <option>Wyblakłe lub zakurzone</option>
              <option>Część jest uszkodzona</option>
              <option>Nie wiem / różnie</option>
            </select>
          </div>
          <div class="field">
            <label for="q-uwagi">Uwagi (opcjonalnie)</label>
            <textarea id="q-uwagi" name="uwagi" rows="3"></textarea>
          </div>
          <div class="form-actions">
            <button class="btn btn-primary" type="submit" value="email">${icon('envelope')} Przygotuj e-mail</button>
            <button class="btn" type="submit" value="sms">${icon('comment-sms')} Przygotuj SMS</button>
          </div>
          <p class="form-note">Otworzy się Twój program pocztowy lub aplikacja SMS z gotową treścią. Możesz ją zmienić przed wysłaniem.</p>
          <p class="form-note" id="quote-status" role="status" hidden>Nic się nie otworzyło? Napisz bezpośrednio na <a href="mailto:${L.EMAIL}">${L.EMAIL}</a> lub zadzwoń: <a href="tel:${L.PHONE}">${L.PHONE_TXT}</a>.</p>
        </form>
      </div>
    </section>

    <section id="faq">
      <div class="section-head reveal">
        <h2>Najczęściej zadawane pytania</h2>
      </div>
      ${L.faqList(faq)}
    </section>

    <section id="poradnik">
      <div class="guide-block">
        <div class="section-head reveal">
          <h2>Jak zapakować zdjęcia do wysyłki?</h2>
        </div>
        <p class="guide-intro">Kilka prostych zasad wystarczy, żeby Twoje pamiątki dotarły w idealnym stanie.</p>
        <div class="guide-grid">
${rules.map(([i, h, t], n) => `          <div class="guide-card">
            ${icon(i)}
            <span class="guide-tag">Zasada ${n + 1}</span>
            <h3>${h}</h3>
            <p>${t}</p>
          </div>`).join('\n')}
        </div>
        <div class="guide-note"><strong>Nie masz kartonu ani folii bąbelkowej?</strong> Napisz do mnie, a pomogę Ci dobrać rozwiązanie z materiałów dostępnych w domu. <a href="#kontakt">Zapytaj o szczegóły</a>.</div>
        <div class="section-head section-more"><h2>Poradnik</h2></div>
        ${L.linkCards(articles.slice(0, 4))}
        <p class="section-more"><a href="/poradnik/" class="btn">Wszystkie poradniki ${icon('arrow-right')}</a></p>
      </div>
    </section>

    <section id="kontakt">
      <div class="contact-wrapper reveal">
        <h2>Kontakt</h2>
        <div class="contact-grid">
          <div class="info-box box-primary">
            ${icon('phone')}
            <h3><a href="tel:${L.PHONE}">+48 ${L.PHONE_TXT}</a></h3>
            <p>Zadzwoń, żeby omówić wycenę Twojego archiwum.</p>
            <div class="address-tag">${icon('truck')} Obsługa wysyłkowa na terenie całej Polski</div>
          </div>
          <div class="info-box">
            ${icon('envelope')}
            <h3><a href="mailto:${L.EMAIL}">${L.EMAIL}</a></h3>
            <p>Masz szczegółowe pytania? Napisz przed wysłaniem materiałów.</p>
          </div>
        </div>
      </div>
    </section>`,
});
