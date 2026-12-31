# skanujfoty.pl

Statyczna strona usługi digitalizacji zdjęć: https://skanujfoty.pl/

Pliki HTML i `sitemap.xml` są generowane. Nie edytuj ich ręcznie, tylko źródła w `_src/`:

| Plik | Zawartość |
| --- | --- |
| `_src/home.js` | strona główna |
| `_src/services.js` | podstrony usług |
| `_src/articles.js` | artykuły poradnika |
| `_src/reviews.json` | opinie klientów |
| `_src/policy.html` | polityka prywatności |
| `_src/layout.js` | wspólny szablon, meta tagi, dane strukturalne |

`style.css` i `script.js` edytuje się bezpośrednio. Po każdej zmianie (także CSS i JS) uruchom:

```bash
node _src/build.js
```

Skrypt nie ma zależności. Przerywa pracę, gdy znajdzie martwy link, powtórzony tytuł lub opis o złej długości.
Po zmianie treści podstrony ustaw jej `modified: 'RRRR-MM-DD'`, bo ta data trafia do mapy strony.
