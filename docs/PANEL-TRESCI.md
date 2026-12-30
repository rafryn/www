# Panel treści – Pages CMS

Panel pozwala zmieniać treści strony w przeglądarce, bez programisty i bez znajomości kodu:

| W panelu | Na stronie |
|---|---|
| Galeria – albumy | Galeria, strony dyscyplin, podpisy zdjęć w osiągnięciach |
| Osiągnięcia | O klubie → Najważniejsze osiągnięcia + strona każdego osiągnięcia |
| Dyscypliny | O klubie → Czego uczymy + strony Szosa / Tor / Przełaj i MTB |
| Trenerzy | O klubie → Trenerzy |
| Michał Kwiatkowski | strona Michał Kwiatkowski + zapowiedź na O klubie |
| Ochrona małoletnich | osoby do kontaktu i numer uchwały na stronach Ochrona małoletnich |
| Aktualności | Aktualności i strona główna |

Adres panelu dla tej strony: **https://app.pagescms.org/github/rafryn/www**

Koszt: 0 zł. Pages CMS w wersji hostowanej jest bezpłatny (edycja, zdjęcia, zapraszanie osób).
Płatny plan Pro (29 USD miesięcznie za projekt) daje role z ograniczonymi uprawnieniami i zdjęcia
w zewnętrznej chmurze – klubowi nie jest potrzebny.

## 1. Jednorazowe uruchomienie (administrator, ok. 15 minut)

1. **Scal zmiany do gałęzi `main`** (pull request na GitHubie → *Merge*). Panel i automatyczna
   obróbka zdjęć działają na `main`.
2. **Włącz publikację przez GitHub Actions:** repozytorium na GitHubie → *Settings* → *Pages* →
   *Build and deployment* → *Source*: **GitHub Actions**.
   Potem *Actions* → *Strona* → *Run workflow*, żeby od razu opublikować stronę w nowym trybie.
   Po 2–3 minutach sprawdź, czy strona działa. Od teraz zdjęcia są w formacie WebP.
3. **Połącz panel:** wejdź na https://app.pagescms.org → *Sign in with GitHub* → zainstaluj
   aplikację Pages CMS i daj jej dostęp **tylko do repozytorium `www`**. Potem otwórz
   https://app.pagescms.org/github/rafryn/www.
4. Otwórz repozytorium w panelu. Po lewej zobaczysz: *Galeria – albumy*, *Osiągnięcia*, *Dyscypliny*,
   *Trenerzy*, *Michał Kwiatkowski*, *Aktualności* oraz *Zdjęcia*.

## 2. Dostęp dla innych osób

- **Bez konta GitHub (zalecane dla Zarządu i trenerów):** w panelu otwórz projekt →
  *Collaborators* → *Invite collaborator* → wpisz adres e-mail. Zaproszona osoba dostaje e-mail
  z linkiem i loguje się **tym samym adresem**. Może edytować treści i zdjęcia z listy powyżej,
  ale nie zmieni konfiguracji ani nie zaprosi innych. Zapraszać może tylko administrator
  (osoba z kontem GitHub i prawem zapisu do repozytorium).
- **Z kontem GitHub (administratorzy):** GitHub → *Settings* → *Collaborators* → *Add people* →
  rola *Write*; logowanie w panelu przez *Sign in with GitHub*.
- Przed zaproszeniem zespołu zaproś siebie na drugi adres e-mail i zrób próbną zmianę –
  zobaczysz panel oczami redaktora.
- Pracuj na gałęzi **main** (nazwa gałęzi jest widoczna w panelu) – tylko zmiany na main trafiają na stronę.
- Każda zmiana ma historię i da się ją cofnąć (GitHub → *Commits*). Zapisy osób zaproszonych e-mailem
  są w historii podpisane jako aplikacja Pages CMS – ich adres e-mail nie trafia do publicznej
  historii repozytorium. (Ustawienie `commit.identity: user` w `.pages.yml` podpisywałoby zmiany
  imieniem i e-mailem redaktora, ale e-mail byłby wtedy publiczny.)
- Dwie osoby edytują ten sam wpis? Panel pokaże obie wersje i poprosi o wybór – nic się nie nadpisze.
- Gdy ktoś kończy współpracę, usuń go z *Collaborators* w panelu (i z GitHuba, jeśli miał tam dostęp).

## 3. Jak to działa po zapisaniu

1. *Zapisz* w panelu = zmiana w repozytorium.
2. GitHub Actions (2–3 minuty): zmniejsza zdjęcia większe niż 2000 px, usuwa z nich metadane
   z lokalizacją GPS, tworzy wersje WebP 480/960/1600 px i publikuje stronę.
3. Postęp widać w zakładce *Actions* (zielony znaczek = opublikowane, czerwony = błąd –
   strona zostaje w poprzedniej wersji, nic się nie psuje).

## 4. Zasady – RODO i bezpieczeństwo

- **Repozytorium jest publiczne.** Każde wgrane zdjęcie jest dostępne publicznie – także po
  usunięciu ze strony (zostaje w historii zmian). Wgrywaj tylko zdjęcia, na które klub ma
  zgodę rodziców na publikację wizerunku dziecka (wzór: strona *Ochrona małoletnich → Formularze*, formularz 4).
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
