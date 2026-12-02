import { test } from 'node:test';
import assert from 'node:assert/strict';
import { percentyl, OknoProbek, opoznienie } from './opoznienie.js';

const sto = Array.from({ length: 100 }, (_, i) => i + 1);

test('percentyl metodą najbliższej rangi', () => {
  assert.equal(percentyl(sto, 50), 50);
  assert.equal(percentyl(sto, 99), 99);
  assert.equal(percentyl(sto, 100), 100);
  assert.equal(percentyl([7], 99), 7);
  assert.equal(percentyl([], 50), null);
});

test('kolejność próbek nie ma znaczenia i lista wejściowa zostaje nietknięta', () => {
  const v = [30, 10, 20];
  assert.equal(percentyl(v, 50), 20);
  assert.deepEqual(v, [30, 10, 20]);
});

test('okno 60 s: stare próbki wypadają', () => {
  const o = new OknoProbek(60);
  o.dodaj(500, 0);
  for (let i = 1; i <= 10; i++) o.dodaj(i * 10, 61_000 + i);
  const s = o.podsumuj(61_010);
  assert.equal(s.n, 10);
  assert.equal(s.p99, 100);
});

test('limit sztuk chroni pamięć', () => {
  const o = new OknoProbek(60, 100);
  for (let i = 0; i < 1000; i++) o.dodaj(i, 1000);
  assert.equal(o.probki.length, 100);
});

test('opóźnienie = odbiór − czas zdarzenia, brak pola E daje null', () => {
  assert.equal(opoznienie({ E: 1_000 }, 1_042), 42);
  assert.equal(opoznienie({}, 1_042), null);
});
