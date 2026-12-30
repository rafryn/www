# Jak dodać aktualność (ok. 10 minut)

## Sposób 1 – panel treści (zalecany)
1. Wejdź na **https://app.pagescms.org/github/rafryn/www** → **Aktualności** → dodaj nowy wpis.
2. Wpisz tytuł, wybierz kategorię, dodaj zdjęcie i jego opis („co widać na zdjęciu”), napisz treść.
   Pierwszy akapit pokaże się jako zapowiedź na liście aktualności.
3. Przy pierwszym zapisie panel pokaże **nazwę pliku**, np. `2026-12-29-tytul-wpisu.md`.
   Data na początku nazwy to data wpisu na stronie – dla relacji sprzed kilku dni zmień ją
   na właściwą (format RRRR-MM-DD).
4. **Zapisz** – wpis będzie na stronie po 2–3 minutach.

Instrukcja pierwszego uruchomienia panelu: `docs/PANEL-TRESCI.md`.

## Sposób 2 – przez Claude
Wklej w rozmowie z Claude tytuł, tekst i zdjęcie. Claude przygotuje wpis jako propozycję zmian, a Ty klikasz **Merge** na GitHubie.

## Sposób 3 – samodzielnie na GitHubie
1. **Zdjęcie:** wejdź do folderu `assets/img` → **Add file → Upload files** → wgraj zdjęcie.
   Nazwa bez spacji i polskich znaków, np. `mistrzostwa-polski-2026.jpg`. Najlepiej ok. 1400 px szerokości.
2. **Wpis:** wejdź do folderu `_posts` → **Add file → Create new file**.
   Nazwa pliku: `RRRR-MM-DD-tytul-bez-polskich-znakow.md`, np. `2026-12-05-mikolajkowy-trening.md`.
3. Wklej wzór i podmień treść:

```
---
layout: post
title: "Tytuł wpisu"
kategoria: Szosa
zdjecie: /assets/img/nazwa-zdjecia.jpg
zdjecie_opis: "Krótki opis, co widać na zdjęciu"
---
Pierwszy akapit – to on pokaże się jako zapowiedź na liście aktualności.

Kolejne akapity oddzielaj pustą linią.

**Pogrubienie** i [link](https://adres.pl) działają tak jak tutaj.
```

4. Kliknij **Commit changes**. Wpis pojawi się na stronie po 1–2 minutach.

## Kategorie (wpisuj dokładnie tak)
Szosa · Tor · Przełaj · Szkoły · Z życia klubu · Partnerzy

## Zasady
- Zdjęcia dzieci tylko ze zgodą rodziców na publikację wizerunku (wzór: *Ochrona małoletnich → Formularze*, formularz 4).
- Nie wpisuj danych osobowych poza imieniem i nazwiskiem zawodnika oraz wynikiem.
- Pomyłka? Każda zmiana ma historię – w zakładce **Commits** można ją cofnąć.
