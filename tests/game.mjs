import test from "node:test";
import assert from "node:assert/strict";
import data from "../content/collections/primi-100.json" with { type: "json" };
import { choose, deal, questions, compatible } from "../src/game.ts";
test("100 caratteri unici con famiglia e significato", () => {
  assert.equal(data.entries.length, 100);
  assert.equal(new Set(data.entries.map((e) => e.id)).size, 100);
  for (const e of data.entries) {
    assert.equal(
      e.id,
      "U+" + e.glyph.codePointAt(0).toString(16).toUpperCase(),
    );
    assert(data.families.some((f) => f.id === e.familyId));
    assert(e.label.trim());
  }
});
test("ogni famiglia offre 4, 6 e 8 coppie distinte", () => {
  for (const f of data.families)
    for (const n of [4, 6, 8]) {
      const deck = choose(
        data.entries.filter((e) => e.familyId === f.id),
        n,
      );
      assert.equal(new Set(deck.map((e) => e.label)).size, n);
      const cards = deal(deck);
      assert.equal(cards.length, n * 2);
      for (const e of deck)
        assert.equal(cards.filter((c) => c.entry.glyph === e.glyph).length, 2);
    }
});
test("吗 e 呢 non compaiono insieme", () => {
  assert.equal(
    choose(
      data.entries.filter((e) => ["吗", "呢"].includes(e.glyph)),
      2,
    ).length,
    1,
  );
});
test("Quiz con 10 domande diverse e 6 opzioni senza risposte doppie", () => {
  for (const family of data.families) {
    const pool = data.entries.filter((e) => e.familyId === family.id);
    const round = questions(pool);
    assert.equal(new Set(round.map((q) => q.answer)).size, 10);
    for (const { answer, options } of round) {
      assert.equal(options.length, 6);
      assert.equal(new Set(options.map((e) => e.label)).size, 6);
      assert.equal(new Set(options.map((e) => e.glyph)).size, 6);
      assert.deepEqual(
        options.filter((e) => !compatible(e, answer)),
        [answer],
      );
    }
  }
});
test("100 etichette distinte e nessun termine grammaticale", () => {
  assert.equal(new Set(data.entries.map((e) => e.label)).size, 100);
  for (const e of data.entries)
    assert.doesNotMatch(e.label, /particella|plurale|contatore/i);
});
test("Memory Plus presenta una tessera per lato per ogni voce", () => {
  const cards = deal(data.entries, true);
  for (const e of data.entries)
    assert.deepEqual(
      cards
        .filter((c) => c.entry === e)
        .map((c) => c.word)
        .sort(),
      [false, true],
    );
});
test("esclusioni simmetriche e mazzi sufficienti anche nel caso peggiore", () => {
  for (const pair of data.avoidTogether) {
    const [a, b] = [...pair].map((g) =>
      data.entries.find((e) => e.glyph === g),
    );
    assert(!compatible(a, b) && !compatible(b, a));
  }
  for (const f of data.families) {
    const pool = data.entries.filter((e) => e.familyId === f.id);
    for (let i = 1; i < 1024; i++) {
      const subset = pool.filter((_, k) => i & (1 << k));
      if (
        subset.length >= 8 ||
        subset.some((a, k) =>
          subset.slice(k + 1).some((b) => !compatible(a, b)),
        )
      )
        continue;
      assert(
        pool.some((a) => subset.every((b) => compatible(a, b))),
        f.id,
      );
    }
  }
});
import parts from "../content/parts.json" with { type: "json" };
import { readFileSync } from "node:fs";
test("schede per tutte le forme composte, con gruppi di tratti non vuoti", () => {
  assert.equal(Object.keys(parts).length, 92);
  for (const { glyph } of data.entries) {
    const entry = parts[glyph];
    if ("人口水木女手日心".includes(glyph)) {
      assert.equal(entry, undefined);
      continue;
    }
    const { strokes } = JSON.parse(
      readFileSync(
        new URL("../content/strokes/" + glyph + ".json", import.meta.url),
      ),
    );
    assert(entry.text.length > 20);
    assert(
      entry.sizes.length >= 1 &&
        entry.sizes.every((n) => Number.isInteger(n) && n > 0),
    );
    assert(entry.sizes.reduce((a, b) => a + b) < strokes.length);
  }
  assert.deepEqual(parts["代"].sizes, [2]);
  assert.match(parts["代"].text, /亻.*弋/);
});
