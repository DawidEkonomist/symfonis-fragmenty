import { test } from 'node:test';
import assert from 'node:assert/strict';
import { norm, lev1, pasujeSlowo, dopasuj } from './dopasuj.js';

const TEMATY = [
  { t: 'Cena strony', s: ['cena', 'koszt', 'ile kosztuje', 'cennik'] },
  { t: 'Faktura', s: ['faktur', 'rachunek', 'paragon'] },
  { t: 'Termin', s: ['termin', 'kiedy gotowe', 'ile dni'] },
];

test('polskie znaki i wielkość liter nie mają znaczenia', () => {
  assert.equal(norm('Ile KOSZTUJE stróna? Łódź'), 'ile kosztuje strona? lodz');
});

test('jedna literówka: zamiana, brak, nadmiar, przestawienie', () => {
  assert.ok(lev1('faktura', 'faktira'));   // zamiana
  assert.ok(lev1('faktura', 'faktra'));    // brak
  assert.ok(lev1('faktura', 'fakttura'));  // nadmiar
  assert.ok(lev1('faktura', 'fakutra'));   // przestawione litery
  assert.ok(!lev1('faktura', 'fkatrua'));  // dwie pomyłki to już za dużo
});

test('krótkich słów nie poprawiam', () => {
  assert.ok(!pasujeSlowo('kat', 'kot'));
  assert.ok(pasujeSlowo('stronę'.normalize('NFD').replace(/[̀-ͯ]/g, ''), 'stron'));
});

test('pytanie trafia do właściwego tematu mimo literówek', () => {
  assert.equal(dopasuj('Ile kosztóje strona?', TEMATY).t, 'Cena strony');
  assert.equal(dopasuj('czy wystawiasz fakutre', TEMATY).t, 'Faktura');
  assert.equal(dopasuj('kiedy gotwe bedzie', TEMATY).t, 'Termin');
  assert.equal(dopasuj('lubię koty', TEMATY), null);
});
