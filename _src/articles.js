// Artykuły poradnika
module.exports = [
  {
    path: '/poradnik/jak-zapakowac-zdjecia-do-wysylki/', icon: 'box', card: 'Jak zapakować zdjęcia do wysyłki', article: true,
    teaser: 'Sześć zasad, dzięki którym odbitki i albumy dotrą bez zagięć i wilgoci.',
    title: 'Jak zapakować zdjęcia do wysyłki? Instrukcja krok po kroku',
    description: 'Jak bezpiecznie wysłać stare zdjęcia i albumy kurierem lub Paczkomatem: przekładki, sztywna tektura, ochrona przed wilgocią i lista kontrolna przed nadaniem.',
    h1: 'Jak bezpiecznie zapakować zdjęcia do wysyłki',
    lead: 'Najważniejsze są trzy rzeczy: sztywna osłona, ochrona przed wilgocią i brak luzu w paczce. Wszystko, czego potrzebujesz, masz prawdopodobnie w domu.',
    content: `
<h2>Co przygotować</h2>
<ul>
  <li>czyste kartki papieru lub bibułę,</li>
  <li>dwa kawałki sztywnej tektury, większe od zdjęć,</li>
  <li>torebkę strunową lub folię stretch,</li>
  <li>karton i coś do wypełnienia: zmięty papier albo folię bąbelkową.</li>
</ul>

<h2>Pakowanie odbitek krok po kroku</h2>
<ol>
  <li><strong>Przełóż zdjęcia papierem.</strong> Czysta kartka między warstwami chroni przed sklejeniem i zarysowaniem. Nie używaj gazet, bo farba drukarska brudzi.</li>
  <li><strong>Ułóż je w małych stosach</strong> według formatu, żeby mniejsze zdjęcia nie odciskały się na większych.</li>
  <li><strong>Usztywnij.</strong> Włóż stos między dwie tektury wystające poza krawędzie zdjęć. Gumkę lub taśmę zakładaj tylko na tekturę, nigdy na odbitki.</li>
  <li><strong>Zabezpiecz przed wilgocią.</strong> Całość włóż do torebki strunowej lub owiń folią.</li>
  <li><strong>Wypełnij karton.</strong> Potrząśnij nim delikatnie. Jeśli coś się przesuwa, dołóż papieru.</li>
  <li><strong>Oznacz paczkę</strong> napisem „OSTROŻNIE, ZDJĘCIA”.</li>
</ol>

<h2>Jak zapakować album</h2>
<p>Albumu nie rozbieraj. Luźne zdjęcia przełóż do koperty i zapisz, z której są strony. Album owiń folią bąbelkową tak, żeby się nie otwierał, a potem włóż do kartonu niewiele większego od niego. Jeśli wysyłasz kilka albumów, oddziel je tekturą. Więcej o samej usłudze: <a href="/skanowanie-albumow/">skanowanie albumów</a>.</p>

<h2>Zdjęcia uszkodzone</h2>
<p>Rozdarte i kruche odbitki włóż do osobnej koperty z tekturą i podpisz ją. Nie sklejaj ich taśmą, bo utrudni to późniejszą <a href="/renowacja-starych-zdjec/">renowację</a>.</p>

<h2>Lista kontrolna przed nadaniem</h2>
<ul>
  <li>Zdjęcia są policzone, a cenniejsze sfotografowane telefonem na pamiątkę stanu przed wysyłką.</li>
  <li>W środku jest kartka z imieniem, telefonem i adresem zwrotnym.</li>
  <li>Karton jest suchy, sztywny i dobrze zaklejony.</li>
  <li>Masz numer do śledzenia przesyłki.</li>
</ul>
<p>Jeśli wysyłasz coś wyjątkowo cennego, sprawdź u przewoźnika zasady ubezpieczenia i zadeklarowania wartości. Dużą kolekcję możesz też podzielić na dwie paczki nadane w różne dni.</p>`,
  },
  {
    path: '/poradnik/jaka-rozdzielczosc-skanowania-zdjec/', icon: 'calculator', card: 'Jaka rozdzielczość (DPI) do skanowania zdjęć', article: true,
    teaser: '300, 600 czy 1200 DPI? Tabela, kalkulator i proste zasady wyboru.',
    title: 'Jaka rozdzielczość skanowania zdjęć? 300, 600 czy 1200 DPI',
    description: 'W jakiej rozdzielczości skanować stare zdjęcia? Kiedy wystarczy 300 DPI, dlaczego 600 DPI to dobry standard i kiedy sięgnąć po 1200 DPI. Tabela i kalkulator.',
    h1: 'W jakiej rozdzielczości skanować zdjęcia',
    lead: 'Dla większości papierowych odbitek najlepszym wyborem jest 600 DPI. 300 DPI wystarczy do wydruku w tym samym rozmiarze, a 1200 DPI ma sens głównie przy bardzo małych zdjęciach.',
    content: `
<h2>Co oznacza DPI</h2>
<p>DPI, a ściślej PPI, to liczba punktów, które skaner zapisuje na jednym calu (2,54 cm) zdjęcia. Im więcej punktów, tym większy plik i tym bardziej można powiększyć obraz.</p>

<h2>Porównanie dla odbitki 10 × 15 cm</h2>
<div class="table-wrap"><table>
  <caption>Wymiary skanu i maksymalny wydruk w jakości 300 DPI</caption>
  <thead><tr><th scope="col">Rozdzielczość</th><th scope="col">Wymiary skanu</th><th scope="col">Megapiksele</th><th scope="col">Wydruk do</th></tr></thead>
  <tbody>
    <tr><td>300 DPI</td><td>1181 × 1772 px</td><td>2,1</td><td>10 × 15 cm</td></tr>
    <tr><td>600 DPI</td><td>2362 × 3543 px</td><td>8,4</td><td>20 × 30 cm</td></tr>
    <tr><td>1200 DPI</td><td>4724 × 7087 px</td><td>33,5</td><td>40 × 60 cm</td></tr>
  </tbody>
</table></div>

<h2>Kalkulator rozdzielczości skanu</h2>
<form class="form-card" id="dpi-calc">
  <div class="calc-row">
    <div class="field"><label for="calc-w">Szerokość (cm)</label><input id="calc-w" name="w" type="number" inputmode="decimal" min="1" step="0.1" value="9"></div>
    <div class="field"><label for="calc-h">Wysokość (cm)</label><input id="calc-h" name="h" type="number" inputmode="decimal" min="1" step="0.1" value="13"></div>
    <div class="field"><label for="calc-dpi">DPI</label><select id="calc-dpi" name="dpi"><option>300</option><option selected>600</option><option>1200</option></select></div>
  </div>
  <output class="calc-result" id="calc-result" for="calc-w calc-h calc-dpi"></output>
</form>

<h2>Którą rozdzielczość wybrać</h2>
<ul>
  <li><strong>300 DPI:</strong> gdy zdjęcie ma być tylko oglądane na ekranie lub wydrukowane w tym samym rozmiarze.</li>
  <li><strong>600 DPI:</strong> do archiwum. Daje zapas na powiększenie, kadrowanie i retusz.</li>
  <li><strong>1200 DPI:</strong> przy zdjęciach legitymacyjnych i miniaturach, które chcesz powiększyć.</li>
</ul>

<h2>Dlaczego więcej nie zawsze znaczy lepiej</h2>
<p>Papierowa odbitka ma ograniczoną ilość szczegółów. Powyżej pewnej granicy skaner nie odkrywa nowych, tylko dokładniej zapisuje fakturę papieru i kurz. Plik rośnie czterokrotnie przy każdym podwojeniu DPI, a obraz nie staje się ostrzejszy.</p>
<p>Uważaj też na rozdzielczość „interpolowaną” w opisach skanerów. To cyfrowe powiększenie, nie rzeczywiste szczegóły. Liczy się rozdzielczość optyczna.</p>

<h2>A co z formatem pliku</h2>
<p><strong>JPG</strong> z niską kompresją jest wygodny do oglądania i wysyłania. <strong>TIFF</strong> zapisuje obraz bezstratnie, więc lepiej nadaje się do dalszej obróbki, ale zajmuje znacznie więcej miejsca. Jeśli zlecasz <a href="/skanowanie-zdjec/">skanowanie zdjęć</a> i potrzebujesz konkretnego formatu, powiedz o tym przy wycenie.</p>`,
  },
  {
    path: '/poradnik/telefon-skaner-czy-usluga/', icon: 'images', card: 'Telefon, skaner czy usługa', article: true,
    teaser: 'Trzy sposoby digitalizacji zdjęć. Kiedy zrobić to samemu, a kiedy zlecić.',
    title: 'Jak zdigitalizować stare zdjęcia? Telefon, skaner czy usługa',
    description: 'Jak przenieść stare zdjęcia na komputer? Porównanie aplikacji w telefonie, domowego skanera i profesjonalnej usługi pod względem jakości, czasu i wygody.',
    h1: 'Jak zdigitalizować stare zdjęcia: telefon, skaner czy usługa',
    lead: 'Do szybkiego wysłania jednego zdjęcia wystarczy telefon. Do trwałego archiwum potrzebny jest skaner, własny lub cudzy. Oto uczciwe porównanie trzech metod.',
    content: `
<h2>Porównanie w skrócie</h2>
<div class="table-wrap"><table>
  <thead><tr><th scope="col">Metoda</th><th scope="col">Jakość</th><th scope="col">Twój czas</th><th scope="col">Najlepsza do</th></tr></thead>
  <tbody>
    <tr><td>Telefon</td><td>Zależy od światła</td><td>Krótki na zdjęcie</td><td>Kilku zdjęć „na już”</td></tr>
    <tr><td>Skaner domowy</td><td>Dobra i powtarzalna</td><td>Najdłuższy</td><td>Małych zbiorów i osób, które lubią dłubać</td></tr>
    <tr><td>Usługa</td><td>Dobra, z obróbką</td><td>Tylko pakowanie</td><td>Dużych zbiorów i cennych pamiątek</td></tr>
  </tbody>
</table></div>

<h2>Telefon</h2>
<p>To najszybsza metoda. Problemem są odblaski na błyszczącym papierze, zniekształcenia perspektywy i nierówne światło. Jeśli ją wybierasz:</p>
<ul>
  <li>połóż zdjęcie płasko przy oknie, ale nie w pełnym słońcu,</li>
  <li>wyłącz lampę błyskową,</li>
  <li>trzymaj telefon równolegle do odbitki,</li>
  <li>skorzystaj z aplikacji do skanowania zdjęć, która usuwa odblaski i prostuje krawędzie.</li>
</ul>

<h2>Skaner domowy</h2>
<p>Płaski skaner daje równe oświetlenie i brak zniekształceń. Ustaw 600 DPI, przetrzyj szybę ściereczką z mikrofibry i skanuj w kolorze, także zdjęcia czarno-białe, żeby zachować ich odcień. Unikaj skanerów z podajnikiem do starych odbitek, bo mogą je zagiąć.</p>
<p>Policz jednak czas. Ułożenie, skan, wykadrowanie i nazwanie pliku to zwykle kilka minut. Załóżmy trzy minuty na zdjęcie: przy 300 zdjęciach daje to 15 godzin.</p>

<h2>Usługa</h2>
<p>Pakujesz zdjęcia, wysyłasz i dostajesz gotowe pliki. Przed wyborem firmy zapytaj:</p>
<ul>
  <li>w jakiej rozdzielczości skanuje i czy podaje ją wprost,</li>
  <li>czy zdjęcia są układane ręcznie, czy przechodzą przez podajnik,</li>
  <li>czy kadrowanie i korekta są w cenie,</li>
  <li>kto płaci za odesłanie oryginałów,</li>
  <li>jak przekazywane są pliki.</li>
</ul>
<p>U mnie odpowiedzi brzmią: od 600 DPI, ręcznie, tak, ja, przez szyfrowany link lub na pendrivie. Zobacz <a href="/skanowanie-zdjec/">szczegóły skanowania zdjęć</a>.</p>

<h2>Można łączyć metody</h2>
<p>Dobrym rozwiązaniem jest zrobienie telefonem szybkiego przeglądu całej kolekcji, wybranie z rodziną tego, co najważniejsze, i zlecenie dokładnego skanowania wybranych zdjęć.</p>`,
  },
  {
    path: '/poradnik/jak-przechowywac-stare-zdjecia/', icon: 'shield-halved', card: 'Jak przechowywać stare zdjęcia', article: true,
    teaser: 'Temperatura, wilgotność, koperty i miejsca w domu, których lepiej unikać.',
    title: 'Jak przechowywać stare zdjęcia, żeby nie niszczały? Poradnik',
    description: 'Jak przechowywać stare fotografie w domu: właściwa temperatura i wilgotność, bezkwasowe koperty i pudełka, czego unikać i jak bezpiecznie opisać odbitki.',
    h1: 'Jak przechowywać stare zdjęcia, żeby nie niszczały',
    lead: 'Chłodno, sucho i ciemno. Szafa w pokoju jest dla zdjęć znacznie lepsza niż piwnica, strych czy garaż.',
    content: `
<h2>Co niszczy fotografie</h2>
<ul>
  <li><strong>Światło,</strong> a zwłaszcza słońce, powoduje blaknięcie. Szczególnie wrażliwe są odbitki kolorowe.</li>
  <li><strong>Wilgoć</strong> skleja zdjęcia i sprzyja pleśni.</li>
  <li><strong>Ciepło</strong> przyspiesza reakcje chemiczne w papierze i barwnikach.</li>
  <li><strong>Kwaśny papier, kleje i niektóre tworzywa</strong> powodują żółknięcie i plamy.</li>
  <li><strong>Palce</strong> zostawiają tłuszcz i sól, które z czasem stają się widocznymi śladami.</li>
</ul>

<h2>Najlepsze miejsce w domu</h2>
<p>Wybierz szafę przy ścianie wewnętrznej, z dala od kaloryfera, kuchni i łazienki. Dobre warunki to stabilna temperatura pokojowa lub niższa oraz wilgotność względna mniej więcej 30–50%. Równie ważne jak same wartości jest to, żeby się gwałtownie nie zmieniały. Dlatego odpadają strych, piwnica i garaż.</p>

<h2>W czym trzymać odbitki</h2>
<ul>
  <li><strong>Pudełka i koperty bezkwasowe,</strong> najlepiej oznaczone jako zgodne z testem PAT (Photographic Activity Test).</li>
  <li><strong>Koszulki z polipropylenu, polietylenu lub poliestru.</strong> Unikaj miękkiego PCW, które wydziela szkodliwe substancje.</li>
  <li><strong>Albumy z narożnikami</strong> zamiast stron samoprzylepnych.</li>
</ul>
<p>Nie używaj gumek recepturek, spinaczy ani taśmy klejącej.</p>

<h2>Jak podpisywać zdjęcia</h2>
<p>Pisz miękkim ołówkiem na odwrocie, przy krawędzi, bez dociskania. Długopis odciska się na obrazie, a tusz może przebić. Na papierze powlekanym tworzywem ołówek słabo się trzyma. Wtedy lepiej podpisać kopertę.</p>

<h2>Zdjęcia zalane lub sklejone</h2>
<p>Nie odrywaj sklejonych odbitek na sucho. Jeśli zdjęcia właśnie zamokły, rozłóż te, które dają się rozdzielić, obrazem do góry na czystym ręczniku papierowym i pozwól im wyschnąć na powietrzu, bez suszarki. Przy cennych pamiątkach najpierw skontaktuj się z konserwatorem fotografii.</p>

<h2>Kopia cyfrowa jako zabezpieczenie</h2>
<p>Dobre przechowywanie spowalnia starzenie, ale go nie zatrzymuje. Nie chroni też przed pożarem ani zalaniem. Dlatego warto mieć <a href="/skanowanie-zdjec/">skany zdjęć</a> i trzymać je w więcej niż jednym miejscu. O tym, jak to zrobić, przeczytasz w poradniku <a href="/poradnik/jak-uporzadkowac-rodzinne-archiwum-zdjec/">jak uporządkować rodzinne archiwum</a>.</p>`,
  },
  {
    path: '/poradnik/jak-uporzadkowac-rodzinne-archiwum-zdjec/', icon: 'layer-group', card: 'Jak uporządkować rodzinne archiwum zdjęć', article: true,
    teaser: 'Selekcja, datowanie, nazwy plików i kopie zapasowe według zasady 3-2-1.',
    title: 'Jak uporządkować stare zdjęcia rodzinne? Prosty system',
    description: 'Jak uporządkować rodzinne zdjęcia przed skanowaniem i po nim: selekcja, ustalanie dat i osób, nazwy plików i folderów oraz kopie zapasowe 3-2-1.',
    h1: 'Jak uporządkować rodzinne archiwum zdjęć',
    lead: 'Zacznij od podziału na dekady lub wydarzenia, dopiero potem zajmij się szczegółami. I nie odkładaj rozmowy ze starszymi krewnymi, bo tylko oni znają część nazwisk.',
    content: `
<h2>1. Zbierz wszystko w jednym miejscu</h2>
<p>Przejrzyj szuflady, albumy i pudełka u rodziny. Zanim coś przełożysz, zrób telefonem zdjęcie pierwotnego układu. Kolejność w pudełku bywa jedyną wskazówką co do daty.</p>

<h2>2. Podziel zdjęcia na grupy</h2>
<p>Najłatwiej dzielić według dekad, wydarzeń albo gałęzi rodziny. Wybierz jeden sposób i się go trzymaj. Duplikaty i nieudane ujęcia odłóż osobno. Nie musisz ich wyrzucać, ale nie ma potrzeby ich skanować.</p>

<h2>3. Ustal daty i osoby</h2>
<ul>
  <li>Sprawdź odwrotną stronę: pieczątki zakładów, dopiski, oznaczenia papieru.</li>
  <li>Szukaj wskazówek w kadrze: ubrań, samochodów, szyldów, wieku dzieci.</li>
  <li>Pokaż zdjęcia starszym krewnym i nagraj rozmowę telefonem.</li>
  <li>Gdy nie masz pewności, zapisz „ok. 1965”, a nie dokładną datę.</li>
</ul>

<h2>4. Nazywaj pliki tak, żeby same się układały</h2>
<p>Zacznij nazwę od roku. Komputer ustawi wtedy pliki chronologicznie:</p>
<ul>
  <li><strong>Folder:</strong> 1978-06_slub-rodzicow</li>
  <li><strong>Plik:</strong> 1978-06_slub-rodzicow_001.jpg</li>
  <li><strong>Data przybliżona:</strong> 1960-1969_wakacje_014.jpg</li>
</ul>
<p>Nazwiska i opisy możesz dodać w metadanych zdjęcia. Pozwala na to większość programów do katalogowania.</p>

<h2>5. Zrób kopie według zasady 3-2-1</h2>
<ul>
  <li><strong>3</strong> kopie każdego pliku,</li>
  <li><strong>2</strong> różne nośniki, na przykład dysk komputera i dysk zewnętrzny,</li>
  <li><strong>1</strong> kopia poza domem: w chmurze lub u krewnych.</li>
</ul>
<p>Pendrive jest wygodny do przekazania plików, ale nie powinien być jedyną kopią. Raz w roku sprawdź, czy pliki się otwierają.</p>

<h2>6. Podziel się archiwum</h2>
<p>Udostępnij folder rodzinie. Ktoś rozpozna osobę, której nie znasz, a dodatkowe kopie u bliskich są najlepszym ubezpieczeniem. Jeśli dopiero planujesz digitalizację, zobacz <a href="/skanowanie-zdjec/">skanowanie zdjęć</a> i <a href="/skanowanie-albumow/">skanowanie albumów</a>.</p>`,
  },
];
