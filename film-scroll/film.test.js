import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kolejnoscWczytywania, dogon, najblizsza } from './film.js';

test('najpierw co 8. klatka, potem gęściej, każda dokładnie raz', () => {
  const k = kolejnoscWczytywania(10);
  assert.deepEqual(k, [0, 8, 4, 2, 6, 1, 3, 5, 7, 9]);
  assert.equal(new Set(kolejnoscWczytywania(181)).size, 181);
});

test('to samo tempo przy 60 i 120 Hz', () => {
  const raz60 = dogon(0, 1, 16.7);
  const dwa120 = dogon(dogon(0, 1, 8.35), 1, 8.35);
  assert.ok(Math.abs(raz60 - dwa120) < 1e-9);
});

test('dochodzi do celu i się zatrzymuje', () => {
  let p = 0, n = 0;
  while (p !== 1 && n < 1000) { p = dogon(p, 1, 16.7); n++; }
  assert.equal(p, 1);
  assert.ok(n < 60, `kroków: ${n}`);   // niecała sekunda przy 60 Hz
});

test('brakującą klatkę zastępuje najbliższa wczytana', () => {
  assert.equal(najblizsza([null, 'a', null, null, 'b'], 3), 4);
  assert.equal(najblizsza([null, null], 0), -1);
});
