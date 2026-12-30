# Strona UKS Copernicus Toruń – Akademia Michała Kwiatkowskiego

Wersja testowa: https://rafryn.github.io/www/

## Treści zmieniasz w panelu – bez programisty
Panel treści **Pages CMS** (https://app.pagescms.org/github/rafryn/www): albumy galerii, osiągnięcia, dyscypliny,
trenerzy, strona Michała Kwiatkowskiego i aktualności.

- Pierwsze uruchomienie i dostęp dla osób z Zarządu: `docs/PANEL-TRESCI.md`
- Dodawanie albumu ze zdjęciami (ok. 10 minut): `docs/JAK-DODAC-ALBUM.md`
- Dodawanie aktualności: `docs/JAK-DODAC-WPIS.md`
- Lista brakujących treści i zdjęć (TODO): `docs/DO-UZUPELNIENIA.md`

## Co gdzie jest
| Co zmieniasz | Gdzie |
|---|---|
| Albumy galerii | panel → *Galeria – albumy* (pliki w `_albumy/`) |
| Osiągnięcia (O klubie) | panel → *Osiągnięcia* (`_osiagniecia/`) |
| Opisy dyscyplin: szosa, tor, przełaj i MTB | panel → *Dyscypliny* (`_dyscypliny/`) |
| Trenerzy | panel → *Trenerzy* (`_data/trenerzy.yml`) |
| Strona Michała Kwiatkowskiego | panel → *Michał Kwiatkowski* (`_data/kwiatkowski.yml`) |
| Aktualności | panel → *Aktualności* (`_posts/`) |
| Ochrona małoletnich: osoby do kontaktu, uchwała | panel → *Ochrona małoletnich* (`_data/ochrona.yml`) |
| Standardy ochrony małoletnich: treść | `ochrona-maloletnich/standardy/index.md` (pełna), `ochrona-maloletnich/index.html` (dla dzieci), `ochrona-maloletnich/formularze/index.html` |
| Prywatność (RODO) | `prywatnosc/index.md`, skrót na dole `zapisy/index.html` |
| Dane kontaktowe, włączenie/wyłączenie wersji testowej | `_config.yml` |
| Pozycje w menu | `_data/menu.yml` |
| Partnerzy i logotypy | `_data/partnerzy.yml` |
| Katalog dla sponsorów (przycisk „Pobierz katalog”) | `assets/pdf/copernicus-oferta-marketingowa.pdf` – nowy katalog wgraj pod tą samą nazwą i popraw rozmiar w napisie przycisku (`partnerzy/index.html`). Z Illustratora eksportuj PDF bez opcji „Zachowaj możliwości edycji w programie Illustrator” (ang. *Preserve Illustrator Editing Capabilities*) i ze zdjęciami ok. 150 ppi – inaczej plik ma ok. 200 MB zamiast ok. 7 MB |
| Nazwy dyscyplin w galerii (filtr) | `_data/kategorie.yml` |
| Podstrony | `index.html`, `o-klubie/`, `michal-kwiatkowski/`, `galeria/`, `aktualnosci/`, `partnerzy/`, `zapisy/` |
| Wygląd albumu, osiągnięcia, dyscypliny | `_layouts/album.html`, `osiagniecie.html`, `dyscyplina.html` |
| Kolory i wygląd | `assets/css/style.css` (na górze pliku) |
| Czcionki | `assets/fonts` – na naszej stronie, bez serwerów Google |
| Powiększanie zdjęć, menu na telefonie, filtr galerii | `assets/js/strona.js` |
| Zdjęcia | `assets/img` |
| Konfiguracja panelu treści | `.pages.yml` |
| Budowa strony, WebP, zmniejszanie zdjęć | `.github/workflows/strona.yml`, `scripts/obrazy.py` |

## Jak to działa
Strona jest statyczna (Jekyll na GitHub Pages) – bez serwera, bazy danych i wtyczek do aktualizowania.
Każdy zapis w panelu to zmiana w repozytorium z pełną historią (można ją cofnąć). Po zmianie
GitHub Actions w 2–3 minuty:
1. zmniejsza zdjęcia większe niż 2000 px i usuwa z nich metadane (także lokalizację GPS),
2. buduje stronę i tworzy wersje WebP zdjęć (480, 960 i 1600 px) – telefon pobiera mniejsze pliki,
3. publikuje stronę.

Krok 2 i 3 działają po przełączeniu *Settings → Pages → Source* na **GitHub Actions**
(instrukcja w `docs/PANEL-TRESCI.md`). Do tego czasu GitHub buduje stronę jak dotychczas, ze zwykłymi JPG.
