# Panel treści – Pages CMS

Panel pozwala zmieniać treści strony w przeglądarce, bez programisty i bez znajomości kodu:

| W panelu | Na stronie |
|---|---|
| Galeria – albumy | Galeria, strony dyscyplin, podpisy zdjęć w osiągnięciach |
| Osiągnięcia | O klubie → Najważniejsze osiągnięcia + strona każdego osiągnięcia |
| Dyscypliny | O klubie → Czego uczymy + strony Szosa / Tor / Przełaj i MTB |
| Trenerzy | O klubie → Trenerzy |
| Michał Kwiatkowski | strona Michał Kwiatkowski + zapowiedź na O klubie |
| Aktualności | Aktualności i strona główna |

Koszt: 0 zł (darmowa wersja Pages CMS i GitHub). Opłat wymagałoby dopiero trzymanie zdjęć
w zewnętrznej chmurze, której nie używamy.

## 1. Jednorazowe uruchomienie (administrator, ok. 15 minut)

1. **Scal zmiany do gałęzi `main`** (pull request na GitHubie → *Merge*). Panel i automatyczna
   obróbka zdjęć działają na `main`.
2. **Włącz publikację przez GitHub Actions:** repozytorium na GitHubie → *Settings* → *Pages* →
   *Build and deployment* → *Source*: **GitHub Actions**.
   Potem *Actions* → *Strona* → *Run workflow*, żeby od razu opublikować stronę w nowym trybie.
   Po 2–3 minutach sprawdź, czy strona działa. Od teraz zdjęcia są w formacie WebP.
3. **Połącz panel:** wejdź na https://app.pagescms.org → *Sign in with GitHub* → zainstaluj
   aplikację Pages CMS i daj jej dostęp **tylko do repozytorium `www`**.
4. Otwórz repozytorium w panelu. Po lewej zobaczysz: *Galeria – albumy*, *Osiągnięcia*, *Dyscypliny*,
   *Trenerzy*, *Michał Kwiatkowski*, *Aktualności* oraz *Zdjęcia*.

## 2. Dostęp dla innych osób

- **Z kontem GitHub (zalecane dla stałych redaktorów):** GitHub → *Settings* → *Collaborators* →
  *Add people* → rola *Write*. Ta osoba loguje się na app.pagescms.org przez *Sign in with GitHub*.
- Każda zmiana jest podpisana nazwą osoby i ma historię – pomyłkę da się cofnąć
  (GitHub → *Commits* albo historia pliku w panelu).
- Gdy ktoś kończy współpracę, usuń go z *Collaborators*.

## 3. Jak to działa po zapisaniu

1. *Zapisz* w panelu = zmiana w repozytorium.
2. GitHub Actions (2–3 minuty): zmniejsza zdjęcia większe niż 2000 px, usuwa z nich metadane
   z lokalizacją GPS, tworzy wersje WebP 480/960/1600 px i publikuje stronę.
3. Postęp widać w zakładce *Actions* (zielony znaczek = opublikowane, czerwony = błąd –
   strona zostaje w poprzedniej wersji, nic się nie psuje).

## 4. Zasady – RODO i bezpieczeństwo

- **Repozytorium jest publiczne.** Każde wgrane zdjęcie jest dostępne publicznie – także po
  usunięciu ze strony (zostaje w historii zmian). Wgrywaj tylko zdjęcia, na które klub ma
  zgodę rodziców na publikację wizerunku dziecka.
- **Wyłącz lokalizację w aparacie telefonu**, którym robisz zdjęcia klubowe:
  iPhone – *Ustawienia → Prywatność i ochrona → Usługi lokalizacji → Aparat → Nigdy*;
  Android – *Aparat → Ustawienia → Tagi lokalizacji* (wyłącz). Automat usuwa GPS ze zdjęć na
  stronie, ale oryginał trafia do historii repozytorium.
- Prośba rodzica o usunięcie zdjęcia: usuń je z albumu w panelu (zniknie ze strony po 3 minutach)
  i zgłoś administratorowi – usunięcie z historii repozytorium wymaga osobnej operacji.
- Nie wpisuj danych osobowych poza imieniem, nazwiskiem i wynikiem zawodnika.

## 5. Limity – do wiadomości Zarządu

| Limit | Wartość | Co to znaczy dla klubu |
|---|---|---|
| Rozmiar jednego zdjęcia w panelu | 5 MB | Zdjęcie z telefonu zwykle ma 2–5 MB. Większe (np. z aparatu) najpierw zmniejsz. |
| Formaty | JPG, PNG, WebP | Zdjęcia HEIC z iPhone'a: przy wysyłce z telefonu iPhone zwykle sam zamienia je na JPG; na komputerze najpierw wyeksportuj do JPG. |
| Opublikowana strona (GitHub Pages) | 1 GB | Jedno zdjęcie po obróbce zajmuje ok. 0,4–0,6 MB, czyli miejsca jest na ok. 1 700–2 500 zdjęć. Zalecenie: do 30 najlepszych zdjęć w albumie. |
| Budowy strony | bez limitu (GitHub Actions dla publicznego repozytorium jest bezpłatny) | Każdy zapis to osobna budowa (2–3 minuty). Zapisuj album, gdy jest gotowy, a nie po każdym zdjęciu. |

Rozmiar strony widać w podsumowaniu każdej budowy (*Actions* → *Strona* → ostatnie uruchomienie →
„Zdjęcia i rozmiar strony”). Powyżej 700 MB pojawi się tam ostrzeżenie. Wtedy
rozważcie przeniesienie na Cloudflare Pages (też bezpłatne, bez limitu 1 GB) albo trzymanie
starszych albumów poza stroną.
