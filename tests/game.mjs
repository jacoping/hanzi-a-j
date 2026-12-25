import test from "node:test";
import assert from "node:assert/strict";
import data from "../content/collections/primi-100.json" with { type: "json" };
import { choose, deal } from "../src/game.ts";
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
        assert.deepEqual(
          cards
            .filter((c) => c.entry === e)
            .map((c) => c.face)
            .sort(),
          [false, true],
        );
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
