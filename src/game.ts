import data from "../content/collections/primi-100.json" with { type: "json" };
export type Entry = {
  id: string;
  glyph: string;
  label: string;
  example?: string;
  familyId: string;
};
export function shuffle<T>(input: T[]) {
  const a = input.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function compatible(a: Entry, b: Entry) {
  return (
    a.id !== b.id &&
    a.label !== b.label &&
    !data.avoidTogether.some(
      (pair) => pair.includes(a.glyph) && pair.includes(b.glyph),
    )
  );
}
export function choose(pool: Entry[], count: number) {
  const result: Entry[] = [];
  for (const e of shuffle(pool)) {
    if (result.every((other) => compatible(e, other))) result.push(e);
    if (result.length === count) break;
  }
  return result;
}
export function deal(entries: Entry[], plus = false) {
  return shuffle(
    entries.flatMap((entry) => [
      { entry, word: false },
      { entry, word: plus },
    ]),
  );
}
export const questionCount = 10;
export const optionCount = 6;
export function questions(pool: Entry[]) {
  return shuffle(pool)
    .slice(0, questionCount)
    .map((answer) => {
      const alternatives = pool.filter((e) => compatible(e, answer));
      const options = shuffle([
        answer,
        ...choose(alternatives, optionCount - 1),
      ]);
      return { answer, options };
    });
}
