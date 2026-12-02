# symfonis-fragmenty

Wycinki kodu z moich projektów: stron na [symfonis.pl](https://symfonis.pl) i FX Desk, mojego narzędzia do nauki analizy rynku. Całe projekty są prywatne. Tu pokazuję fragmenty, które da się zrozumieć i sprawdzić bez reszty.

Każdy fragment to jeden plik bez bibliotek i ma testy:

```
npm test        # albo: node --test   (Node 20+)
```

## Czat, który rozumie literówki

<img src="./obrazy/kod-literowki.svg" alt="Kod: dopasowanie słów z tolerancją jednej literówki" width="640">

Klient pisze „ile kosztóje strona” albo „fakutra”, a czat i tak trafia do dobrego tematu. Bez AI w chmurze i bez wysyłania pytań na serwer: wszystko liczy przeglądarka. Słowa od 5 liter mogą mieć jedną pomyłkę (zamiana, brak, nadmiar albo dwie przestawione litery). Krótkich nie poprawiam, żeby „kot” nie stał się „kat”.

[`literowki/dopasuj.js`](./literowki/dopasuj.js) · [testy](./literowki/dopasuj.test.js) · działa na [symfonis.pl](https://symfonis.pl)

## Film, który odtwarza się przy przewijaniu

<img src="./obrazy/kod-film.svg" alt="Kod: kolejność wczytywania klatek i płynne doganianie przewinięcia" width="640">

Strona hotelu to 181 klatek filmu rysowanych na `<canvas>`. Dwie sztuczki: klatki wczytują się w kolejności co 8., co 4., co 2., więc film działa od pierwszej sekundy. A ruch dogania przewinięcie z tą samą szybkością na ekranie 60 i 120 Hz.

[`film-scroll/film.js`](./film-scroll/film.js) · [testy](./film-scroll/film.test.js) · [demo](https://symfonis.pl/realizacje/hotel/)

## Opóźnienie danych z giełdy: p50 i p99

<img src="./obrazy/kod-opoznienie.svg" alt="Kod: percentyl i okno próbek z 60 sekund" width="640">

Ile milisekund mija od zdarzenia na giełdzie do chwili, gdy widzę je u siebie. Mediana mówi, jak jest zwykle, a 99. percentyl pokazuje najgorsze chwile, których nie widać w średniej. Okno 60 sekund z limitem próbek, żeby pamięć nie rosła. Narzędzie tylko mierzy: nie daje sygnałów i nie składa zleceń.

[`opoznienie/opoznienie.js`](./opoznienie/opoznienie.js) · [testy](./opoznienie/opoznienie.test.js)

## Animowany baner bez JavaScriptu

Baner z mojego profilu: terminal wpisuje polecenia i buduje stronę. Same CSS i SVG, czcionki wklejone w plik, bo GitHub nie wczyta do obrazka nic z zewnątrz. Przy włączonym „ograniczeniu ruchu” od razu pokazuje stan końcowy.

[`baner-svg/baner_svg.py`](./baner-svg/baner_svg.py) · [wynik](./baner-svg/baner-terminal.svg)

---

<sub>Autor: Dawid Stępniewski. Kod do wglądu i nauki. Jeśli chcesz użyć go u siebie, napisz.</sub>
