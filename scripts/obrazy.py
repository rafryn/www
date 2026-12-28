#!/usr/bin/env python3
"""Automatyczna obróbka zdjęć strony (uruchamiana w GitHub Actions, plik .github/workflows/strona.yml).

Dwa tryby:

  python3 scripts/obrazy.py repo [assets/img]
      Zdjęcia wgrane do repozytorium: zmniejsza większe niż 2000 px (dłuższy bok),
      obraca zgodnie z orientacją z aparatu i usuwa metadane (m.in. lokalizację GPS).
      Zmienia pliki na miejscu – workflow zapisuje je potem w repozytorium.

  python3 scripts/obrazy.py strona _site [.cache/obrazy]
      Zbudowana strona: obok każdego zdjęcia tworzy wersje WebP o szerokości 480, 960
      i 1600 px (nazwa-480.webp itd., nigdy większe od oryginału) oraz zmniejsza zapasowy
      JPG/PNG do 1280 px. Gotowe pliki trzyma w pamięci podręcznej (cache), więc kolejne
      budowy przetwarzają tylko nowe zdjęcia.

Pomijane: logo/ i partnerzy/ (pliki PNG z przezroczystością, małe).
Wymaga: Pillow (pip install pillow).
"""
import hashlib
import os
import shutil
import sys

from PIL import Image, ImageOps

SZEROKOSCI = (480, 960, 1600)   # muszą się zgadzać z _includes/obraz.html
MAKS_REPO = 2000                # dłuższy bok zdjęcia trzymanego w repozytorium
MAKS_ZAPASOWE = 1280            # szerokość zapasowego JPG/PNG na stronie (WebP obsługuje ~99% przeglądarek)
POMIN = ("/logo/", "/partnerzy/")
ROZSZERZENIA = (".jpg", ".jpeg", ".png")
WERSJA = "1"                    # zmiana unieważnia pamięć podręczną
LIMIT_MB = 1024                 # GitHub Pages: opublikowana strona do 1 GB
PROG_OSTRZEZENIA_MB = 700


def zdjecia(katalog):
    for d, podkatalogi, pliki in os.walk(katalog):
        podkatalogi.sort()
        sciezka_d = d.replace(os.sep, "/") + "/"
        if any(p in sciezka_d for p in POMIN):
            continue
        for f in sorted(pliki):
            if f.lower().endswith(ROZSZERZENIA) and not f.startswith("."):
                yield os.path.join(d, f)


def otworz(sciezka):
    im = Image.open(sciezka)
    im.load()
    return im


def tryb_obrazu(im, png):
    """RGB dla zdjęć, RGBA tylko gdy PNG ma przezroczystość."""
    if png and (im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)):
        return im.convert("RGBA")
    return im.convert("RGB") if im.mode != "RGB" else im


def zapisz(im, sciezka, png, jakosc):
    if png:
        im.save(sciezka, "PNG", optimize=True)
    else:
        im.save(sciezka, "JPEG", quality=jakosc, optimize=True, progressive=True)


def ma_metadane(im):
    """EXIF (aparat, data, lokalizacja GPS) – usuwamy przy ponownym zapisie."""
    return bool(im.getexif()) or bool(im.info.get("exif"))


def repo(katalog="assets/img"):
    zmienione = 0
    for p in zdjecia(katalog):
        try:
            im = otworz(p)
        except Exception as e:  # uszkodzony plik nie może zatrzymać publikacji
            print(f"UWAGA: nie da się otworzyć {p}: {e}")
            continue
        png = im.format == "PNG"
        za_duze = max(im.size) > MAKS_REPO
        metadane = ma_metadane(im)
        if not (za_duze or metadane):
            continue
        przed = os.path.getsize(p)
        nowy = tryb_obrazu(ImageOps.exif_transpose(im), png)
        if za_duze:
            nowy.thumbnail((MAKS_REPO, MAKS_REPO), Image.LANCZOS)
        tymczasowy = p + ".tmp"
        zapisz(nowy, tymczasowy, png, 85 if za_duze else 90)
        os.replace(tymczasowy, p)
        zmienione += 1
        powod = ", ".join(x for x, b in (("zmniejszone", za_duze), ("usunięte metadane/GPS", metadane)) if b)
        print(f"{p}: {im.size[0]}×{im.size[1]} → {nowy.size[0]}×{nowy.size[1]}, "
              f"{przed // 1024} KB → {os.path.getsize(p) // 1024} KB ({powod})")
    print(f"Zdjęcia w repozytorium: zmienione {zmienione}.")


def strona(site, cache=None):
    katalog = os.path.join(site, "assets", "img")
    nowe = z_cache = 0
    bajty_przed = bajty_po = 0
    zajete = set()
    for p in zdjecia(katalog):
        baza, rozsz = os.path.splitext(p)
        if baza in zajete:
            print(f"UWAGA: {p} – istnieje już zdjęcie o tej samej nazwie z innym rozszerzeniem, pomijam WebP.")
            continue
        zajete.add(baza)
        png = rozsz.lower() == ".png"
        with open(p, "rb") as f:
            dane = f.read()
        klucz = hashlib.sha1(dane + WERSJA.encode()).hexdigest()
        bajty_przed += len(dane)
        wyjscia = {f"{w}.webp": f"{baza}-{w}.webp" for w in SZEROKOSCI}
        kat_cache = os.path.join(cache, klucz) if cache else None

        if kat_cache and all(os.path.exists(os.path.join(kat_cache, n)) for n in wyjscia):
            for n, cel in wyjscia.items():
                shutil.copyfile(os.path.join(kat_cache, n), cel)
            zapasowy = os.path.join(kat_cache, "zapasowy" + rozsz.lower())
            if os.path.exists(zapasowy):
                shutil.copyfile(zapasowy, p)
            z_cache += 1
        else:
            try:
                im = otworz(p)
            except Exception as e:
                print(f"UWAGA: nie da się otworzyć {p}: {e}")
                continue
            obraz = tryb_obrazu(ImageOps.exif_transpose(im), png)
            if kat_cache:
                os.makedirs(kat_cache, exist_ok=True)
            for w in SZEROKOSCI:
                cel = wyjscia[f"{w}.webp"]
                szer = min(w, obraz.width)
                wersja = obraz if szer == obraz.width else obraz.resize(
                    (szer, max(1, round(obraz.height * szer / obraz.width))), Image.LANCZOS)
                wersja.save(cel, "WEBP", quality=80, method=6)
                if kat_cache:
                    shutil.copyfile(cel, os.path.join(kat_cache, f"{w}.webp"))
            # zapasowy JPG/PNG (dla starszych przeglądarek) – bez metadanych i nie większy niż potrzeba
            if obraz.width > MAKS_ZAPASOWE or ma_metadane(im):
                zapas = obraz
                if obraz.width > MAKS_ZAPASOWE:
                    zapas = obraz.resize((MAKS_ZAPASOWE, round(obraz.height * MAKS_ZAPASOWE / obraz.width)), Image.LANCZOS)
                zapisz(zapas, p, png, 80)
                if kat_cache:
                    shutil.copyfile(p, os.path.join(kat_cache, "zapasowy" + rozsz.lower()))
            nowe += 1
        bajty_po += os.path.getsize(p) + sum(os.path.getsize(c) for c in wyjscia.values())
    print(f"WebP: nowe {nowe}, z pamięci podręcznej {z_cache}. "
          f"Zdjęcia na stronie: {bajty_przed / 1048576:.1f} MB oryginałów → {bajty_po / 1048576:.1f} MB razem z WebP.")
    raport_rozmiaru(site, nowe + z_cache)


def raport_rozmiaru(site, liczba_zdjec):
    """Rozmiar całej strony względem limitu GitHub Pages (1 GB) – w podsumowaniu budowy w zakładce Actions."""
    razem = sum(os.path.getsize(os.path.join(d, f)) for d, _, pliki in os.walk(site) for f in pliki)
    mb = razem / 1048576
    procent = 100 * mb / LIMIT_MB
    tekst = (f"Rozmiar strony: {mb:.0f} MB z {LIMIT_MB} MB limitu GitHub Pages ({procent:.0f}%). "
             f"Zdjęć z wersjami WebP: {liczba_zdjec}.")
    print(tekst)
    if mb > PROG_OSTRZEZENIA_MB:
        print(f"::warning title=Strona zbliża się do limitu 1 GB::{tekst} Zobacz docs/PANEL-TRESCI.md, punkt 5.")
    podsumowanie = os.environ.get("GITHUB_STEP_SUMMARY")
    if podsumowanie:
        with open(podsumowanie, "a", encoding="utf-8") as f:
            f.write(f"### Zdjęcia i rozmiar strony\n\n{tekst}\n")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("repo", "strona"):
        print(__doc__)
        sys.exit(2)
    if sys.argv[1] == "repo":
        repo(*sys.argv[2:3])
    else:
        if len(sys.argv) < 3:
            print("Podaj katalog zbudowanej strony, np. _site")
            sys.exit(2)
        strona(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
