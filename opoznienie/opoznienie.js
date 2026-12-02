// Pomiar opóźnienia danych z giełdy: mediana (p50) i 99. percentyl z ostatnich 60 sekund.
// Wycinek z FX Desk, mojego narzędzia do nauki analizy rynku. Tylko mierzy: żadnych sygnałów ani zleceń.

/** Percentyl metodą najbliższej rangi. Pusta lista daje null (brak danych to nie zero). */
export function percentyl(wartosci, p) {
  if (!wartosci.length) return null;
  const s = [...wartosci].sort((a, b) => a - b);
  const i = Math.ceil((p / 100) * s.length) - 1;
  return s[Math.min(s.length - 1, Math.max(0, i))];
}

/** Przesuwane okno próbek: stare wypadają same, a limit sztuk pilnuje pamięci przy bardzo szybkim rynku. */
export class OknoProbek {
  constructor(sekundy = 60, maks = 6000) { this.ms = sekundy * 1000; this.maks = maks; this.probki = []; }

  dodaj(wartosc, teraz = Date.now()) {
    this.probki.push({ t: teraz, v: wartosc });
    while (this.probki.length && (this.probki[0].t < teraz - this.ms || this.probki.length > this.maks)) this.probki.shift();
  }

  podsumuj(teraz = Date.now()) {
    const v = this.probki.filter((x) => x.t >= teraz - this.ms).map((x) => x.v);
    return { p50: percentyl(v, 50), p99: percentyl(v, 99), n: v.length };
  }
}

/** Opóźnienie jednej wiadomości: zegar komputera w chwili odbioru minus czas zdarzenia na giełdzie (pole E w Binance).
    Wynik zależy też od tego, jak dokładnie chodzi zegar komputera, dlatego obok pokazuję liczbę próbek. */
export const opoznienie = (wiadomosc, odbior = Date.now()) => (Number.isFinite(wiadomosc.E) ? odbior - wiadomosc.E : null);

/* Przykład:
   const okno = new OknoProbek();
   ws.onmessage = (e) => { const d = JSON.parse(e.data), ms = opoznienie(d); if (ms != null) okno.dodaj(ms); };
   setInterval(() => console.log(okno.podsumuj()), 1000);   // { p50: 41, p99: 187, n: 2312 } */
