// Czat, który rozumie literówki: dopasowanie pytania klienta do tematu.
// Wycinek z czatu na symfonis.pl (58 tematów, działa w przeglądarce, bez bibliotek i bez serwera).

/** Małe litery, bez polskich znaków: „Ile KOSZTUJE stróna?” → „ile kosztuje strona?”. */
export const norm = (t) => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Tekst pocięty na słowa (po normalizacji). */
export const slowa = (t) => norm(t).split(/[^a-z0-9-]+/).filter(Boolean);

/** Czy a i b różnią się najwyżej jedną literą: zamiana, brak, nadmiar albo dwie przestawione (fakutra → faktura). */
export function lev1(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, r = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++r > 1) return false;
    if (a.length === b.length && a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; continue; }
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return r + (a.length - i) + (b.length - j) <= 1;
}

/** Słowo pasuje do wzorca, gdy od niego się zaczyna (strona, stronę, stron…)
    albo, dla wzorców od 5 liter, ma najwyżej jedną literówkę. Krótkich słów nie poprawiam: kot ≠ kat. */
export const pasujeSlowo = (x, s) => x.startsWith(s) || (s.length >= 5 && x.length >= s.length - 1 &&
  [s.length - 1, s.length, s.length + 1].some((n) => lev1(x.slice(0, n), s)));

/** Fraza kilku słów musi wystąpić w tej samej kolejności, każde słowo z tolerancją literówki. */
export function pasujeFraza(w, fraza) {
  const k = fraza.split(' ');
  for (let i = 0; i + k.length <= w.length; i++) if (k.every((s, j) => pasujeSlowo(w[i + j], s))) return true;
  return false;
}

/** Najlepszy temat albo null. Punkt za każde pasujące słowo, 2 za frazę, waga tematu `w` mnoży wynik. */
export function dopasuj(tekst, tematy) {
  const w = slowa(tekst);
  let naj = null, wynik = 0;
  for (const t of tematy) {
    let p = 0;
    for (const s of t.s) p += s.includes(' ') ? (pasujeFraza(w, s) ? 2 : 0) : (w.some((x) => pasujeSlowo(x, s)) ? 1 : 0);
    p *= t.w || 1;
    if (p > wynik) { wynik = p; naj = t; }
  }
  return naj;
}
