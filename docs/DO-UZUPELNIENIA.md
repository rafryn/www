# Do uzupełnienia – brakujące treści i zdjęcia

Stan na 28 grudnia 2026. Na stronie testowej braki są widoczne jako **TODO** (pomarańczowa ramka
albo szara plansza ze zdjęciem) lub jako tekst w **[nawiasach]**. Po uzupełnieniu w panelu
(https://app.pagescms.org/github/rafryn/www) wyczyść pole **Braki do uzupełnienia** – ramka TODO zniknie.

## 1. Teksty i dane

### Najważniejsze osiągnięcia (panel → Osiągnięcia)
| Osiągnięcie | Czego brakuje |
|---|---|
| Maria Okrucińska – mistrzyni świata juniorek ITT, Montreal 2026 | dokładny dzień startu (jest „wrzesień 2026”), zdjęcie, autor zdjęcia |
| Dominik Ratajczak – mistrz świata juniorów na torze | rok, miejsce, konkurencja, opis 2–3 zdania, link do wyników, zdjęcie, autor |
| Michał Gałka, Kacper Walkowiak – mistrzowie Europy juniorów na torze | rok, miejsce, konkurencja, opis 2–3 zdania, link do wyników, zdjęcie, autor |
| Jan Jackowiak – brąz MŚ juniorów, Kigali 2025 | konkurencja, dokładna data, 1–2 zdania o wyścigu, zdjęcie w lepszej rozdzielczości (obecne ma 400×275 px), autor |
| Mikołaj Legieć, Amelia Szymańska – srebro ME U19, sztafeta, Lublana 2026 | zdjęcie z dekoracji, autor |
| Magdalena Polańska – srebro EYOF Skopje 2025, ITT | zdjęcie z dekoracji, autor |
| Legieć, Juszczak, Mizuro, Banachewicz – mistrzowie Polski juniorów, jazda drużynowa 2026 | zdjęcie drużyny, autor |
| Mikołaj Legieć – wicemistrz Polski juniorów ITT 2026 | zdjęcie z dekoracji, autor |
| Amelia Szymańska, Maria Okrucińska – wicemistrzynie Polski juniorek, jazda dwójek 2026 | zdjęcie z dekoracji, autor |

Opisy, daty i miejsca 6 osiągnięć z 2025–2026 są uzupełnione na podstawie artykułów podanych
przez Zarząd (Flashscore/PAP, naszosie.pl, LZS, PKOl) – warto je przeczytać przed publikacją.

### Dyscypliny (panel → Dyscypliny)
- Szosa, Tor, Przełaj i MTB: **2–3 zdania o treningach** – dla kogo, gdzie trenujemy, jaki sprzęt jest potrzebny.
- Tor oraz Przełaj i MTB: **brak albumów ze zdjęciami** – strona pokazuje planszę TODO, dopóki nie
  powstanie album z tą dyscypliną.

### Galeria (panel → Galeria – albumy)
- „Mistrzostwa świata w kolarstwie szosowym, Kigali 2025” i „Mistrzostwa Torunia szkół podstawowych”:
  **autor zdjęć** i **dokładna data** (potem odznacz „Data do sprawdzenia”).

### Michał Kwiatkowski (panel → Michał Kwiatkowski)
- Duże zdjęcie, 3 zdjęcia do galerii i ich autorzy – najlepiej od Michała lub jego zespołu,
  z pisemną zgodą na publikację.

### Pozostałe braki z wcześniejszej wersji strony
| Gdzie | Co |
|---|---|
| Strona główna → Kategorie szkoleniowe | wiek dla kategorii Młodzik, Junior młodszy, Junior – `[wiek]` w `index.html` |
| Zapisy → Częste pytania | 4 odpowiedzi `[Odpowiedź klubu]` w `zapisy/index.html` |
| Partnerzy → Porozmawiajmy o współpracy | przycisk `[Pobierz katalog (PDF)]` – brak pliku katalogu |
| Aktualności → Mistrzostwa Torunia szkół podstawowych | treść `[Dopisz: …]` i data |
| Aktualności → Jan Jackowiak z brązem MŚ juniorów | treść `[Dopisz szczegóły: …]` i data |
| Aktualności → Pracujemy nad nową stroną klubu | wpis wspomina formularz zapisów (zostawiony bez zmian, zgodnie z decyzją) |

## 2. Pliki zastępcze TODO- (15 plików)

Każdy plik to szara plansza z napisem TODO w docelowych proporcjach. Podmień w panelu w miejscu
z kolumny „Gdzie na stronie” (pole zdjęcia → wgraj prawdziwe zdjęcie → Zapisz), potem plik TODO
można usunąć z biblioteki *Zdjęcia*.

| Plik | Jakie zdjęcie | Format | Gdzie na stronie (i w panelu) |
|---|---|---|---|
| `assets/img/trenerzy/TODO-piotr-wojciechowski.jpg` | portret Piotra Wojciechowskiego, w stylu pozostałych trenerów | pion 4:5, min. 640×800 px | O klubie → Trenerzy (panel → Trenerzy) |
| `assets/img/osiagniecia/TODO-okrucinska-ms-2026.jpg` | Maria Okrucińska, MŚ Montreal 2026 – dekoracja lub tęczowa koszulka | poziom 4:3, min. 1600×1200 px | O klubie → Najważniejsze osiągnięcia + strona osiągnięcia (panel → Osiągnięcia) |
| `assets/img/osiagniecia/TODO-ratajczak-ms-juniorow-tor.jpg` | Dominik Ratajczak, MŚ juniorów na torze – dekoracja | poziom 4:3, min. 1600×1200 px | jw. + strona Tor |
| `assets/img/osiagniecia/TODO-galka-walkowiak-me-juniorow-tor.jpg` | Michał Gałka i Kacper Walkowiak, ME juniorów na torze – dekoracja | poziom 4:3, min. 1600×1200 px | jw. + strona Tor |
| `assets/img/osiagniecia/TODO-legiec-szymanska-me-2026.jpg` | sztafeta U19 z Mikołajem Legieciem i Amelią Szymańską, ME Lublana 2026 – dekoracja | poziom 4:3, min. 1600×1200 px | O klubie → osiągnięcia + strona osiągnięcia + strona Szosa |
| `assets/img/osiagniecia/TODO-polanska-eyof-2025.jpg` | Magdalena Polańska, EYOF Skopje 2025 – dekoracja | poziom 4:3, min. 1600×1200 px | jw. |
| `assets/img/osiagniecia/TODO-legiec-mp-druzynowa-2026.jpg` | drużyna juniorów (Legieć, Juszczak, Mizuro, Banachewicz), MP 2026 | poziom 4:3, min. 1600×1200 px | jw. |
| `assets/img/osiagniecia/TODO-legiec-mp-jazda-na-czas-2026.jpg` | Mikołaj Legieć, MP juniorów ITT 2026 – dekoracja | poziom 4:3, min. 1600×1200 px | jw. |
| `assets/img/osiagniecia/TODO-szymanska-okrucinska-mp-dwojki-2026.jpg` | Amelia Szymańska i Maria Okrucińska, MP 2026 jazda dwójek – dekoracja | poziom 4:3, min. 1600×1200 px | jw. |
| `assets/img/kwiatkowski/TODO-kwiatkowski-glowne.jpg` | duże zdjęcie Michała Kwiatkowskiego | poziom, min. 2000×800 px | Michał Kwiatkowski – zdjęcie pod tytułem (panel → Michał Kwiatkowski → Duże zdjęcie) |
| `assets/img/kwiatkowski/TODO-kwiatkowski-galeria-1.jpg` | Michał Kwiatkowski – zdjęcie do galerii | poziom 3:2, min. 1500×1000 px | Michał Kwiatkowski → Galeria (panel → Michał Kwiatkowski → Galeria) |
| `assets/img/kwiatkowski/TODO-kwiatkowski-galeria-2.jpg` | jw. | poziom 3:2, min. 1500×1000 px | jw. |
| `assets/img/kwiatkowski/TODO-kwiatkowski-galeria-3.jpg` | jw. | poziom 3:2, min. 1500×1000 px | jw. |
| `assets/img/dyscypliny/TODO-galeria-tor.jpg` | znika sam po dodaniu albumu z dyscypliną Tor | – | strona Tor → Zdjęcia |
| `assets/img/dyscypliny/TODO-galeria-przelaj-mtb.jpg` | znika sam po dodaniu albumu z dyscypliną Przełaj i MTB | – | strona Przełaj i MTB → Zdjęcia |

## 3. Do decyzji Zarządu – kolejne medale z tych samych artykułów

Artykuły podane przez Zarząd wymieniają też medale, których nie ma na liście osiągnięć.
Można je dodać w panelu (Osiągnięcia → nowy wpis) – po sprawdzeniu:
- MP dwójek i drużyn, Godziesze Wielkie, 12–13 września 2026 (artykuł LZS):
  brąz Mikołaja Legiecia i Igora Juszczaka w jeździe dwójek juniorów;
  brąz drużyny juniorek (Maria Okrucińska, Amelia Szymańska, Maja Tułacz, Laura Chinc);
  srebro drużyny juniorów młodszych (Stanisław Jackowiak, Maciej Kukowski, Oskar Prusinowski, Aleksander Sobecki);
  srebro drużyny młodziczek UKS Copernicus Toruń (Agata Kalinowska, Bianka Kwaśniak, Kalina Stańczak, Julia Sztangierska).
- ME Lublana 2026: naszosie.pl wymienia relację „srebro Jana Jackowiaka” w wyścigu orlików.
- Mikołaj Legieć, 2026: wygrany etap Trophée Centre Morbihan (Puchar Narodów) i etap VeloBank Ślęża Tour Dolny Śląsk.
