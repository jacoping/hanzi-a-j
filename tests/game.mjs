import test from "node:test";
import assert from "node:assert/strict";
import data from "../content/collections/primi-100.json" with { type: "json" };
import { choose, deal, questions } from "../src/game.ts";
test("100 caratteri unici con famiglia e significato", () => {
  assert.equal(data.entries.length, 100);
  assert.equal(new Set(data.entries.map((e) => e.id)).size, 100);
  for (const e of data.entries) {
    assert.equal(
      e.id,
      "U+" + e.glyph.codePointAt(0).toString(16).toUpperCase(),
    );
    assert(data.families.some((f) => f.id === e.familyId));
    assert(e.meanings[0].trim());
  }
});
test("ogni famiglia offre 4, 6 e 8 coppie distinte", () => {
  for (const f of data.families)
    for (const n of [4, 6, 8]) {
      const deck = choose(
        data.entries.filter((e) => e.familyId === f.id),
        n,
      );
      assert.equal(new Set(deck.map((e) => e.meanings[0])).size, n);
      const cards = deal(deck);
      assert.equal(cards.length, n * 2);
      for (const e of deck)
        assert.equal(cards.filter((c) => c.glyph === e.glyph).length, 2);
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
      assert.equal(new Set(options.map((e) => e.meanings[0])).size, 6);
      assert.equal(new Set(options.map((e) => e.glyph)).size, 6);
      assert.deepEqual(
        options.filter((e) =>
          e.meanings.some((m) => answer.meanings.includes(m)),
        ),
        [answer],
      );
    }
  }
});
