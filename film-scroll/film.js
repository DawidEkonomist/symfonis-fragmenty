// Film, który odtwarza się przy przewijaniu: klatki rysowane na <canvas>.
// Wycinek ze strony hotelu (symfonis.pl/realizacje/hotel), uproszczony do jednego modułu.

/** Kolejność wczytywania klatek: najpierw co 8., potem co 4., co 2. i reszta.
    Film da się przewijać od pierwszej sekundy, a z każdą porcją robi się płynniejszy. */
export function kolejnoscWczytywania(n) {
  const kolejnosc = [], dodane = new Set();
  for (const krok of [8, 4, 2, 1]) for (let i = 0; i < n; i += krok) if (!dodane.has(i)) { dodane.add(i); kolejnosc.push(i); }
  return kolejnosc;
}

/** Łagodne doganianie przewinięcia. Wzór zależy od czasu klatki (dt), więc tempo jest to samo przy 60 i 120 Hz. */
export function dogon(teraz, cel, dt, sila = 0.82) {
  const krok = 1 - Math.pow(sila, dt / 16.7);
  const nowe = teraz + (cel - teraz) * krok;
  return Math.abs(cel - nowe) < 0.0004 ? cel : nowe;
}

/** Najbliższa wczytana klatka (zanim dojdą wszystkie, pokazuję sąsiednią zamiast pustego ekranu). */
export function najblizsza(obrazy, i) {
  for (let d = 0; d < obrazy.length; d++) for (const j of [i - d, i + d]) if (obrazy[j]) return j;
  return -1;
}

/** Obraz na cały ekran jak `object-fit: cover`, z lekkim przybliżeniem i przezroczystością. */
export function kadr(ctx, img, alfa = 1, zoom = 1.02) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom, w = img.naturalWidth * s, h = img.naturalHeight * s;
  ctx.globalAlpha = alfa; ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); ctx.globalAlpha = 1;
}

/** Podpina film do przewijania sekcji. `zrodla` to adresy klatek (np. WebP), `sekcja` to wysoki element, przez który się przewija. */
export function filmNaPrzewijanie(plotno, sekcja, zrodla) {
  const ctx = plotno.getContext('2d', { alpha: false }), obrazy = new Array(zrodla.length).fill(null);
  const postep = () => { const r = sekcja.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
  let pTeraz = postep(), biegnie = false, ostatnio = 0;

  function rysuj(p) {
    const f = p * (zrodla.length - 1), a = Math.floor(f), t = f - a;
    const ia = najblizsza(obrazy, a), ib = najblizsza(obrazy, Math.min(zrodla.length - 1, a + 1));
    if (ia < 0) return;
    kadr(ctx, obrazy[ia]);
    if (ib !== ia && t > 0.02) kadr(ctx, obrazy[ib], t);   // przenikanie między sąsiednimi klatkami: płynnie nawet przy 24 kl./s
  }
  function klatka(czas) {
    const dt = ostatnio ? Math.min(64, czas - ostatnio) : 16.7; ostatnio = czas;
    pTeraz = dogon(pTeraz, postep(), dt);
    rysuj(pTeraz);
    biegnie = pTeraz !== postep();
    if (biegnie) requestAnimationFrame(klatka); else ostatnio = 0;
  }
  const ruszaj = () => { if (!biegnie) { biegnie = true; requestAnimationFrame(klatka); } };
  const rozmiar = () => { const d = Math.min(devicePixelRatio || 1, 2); plotno.width = innerWidth * d; plotno.height = innerHeight * d; biegnie = false; ruszaj(); };

  addEventListener('scroll', ruszaj, { passive: true });
  addEventListener('resize', rozmiar);
  rozmiar();
  for (const i of kolejnoscWczytywania(zrodla.length)) {
    const img = new Image(); img.decoding = 'async'; img.src = zrodla[i];
    img.decode().then(() => { obrazy[i] = img; biegnie = false; ruszaj(); }, () => {});   // rozkodowane z góry: przewijanie nie czeka
  }
}
