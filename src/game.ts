export type Entry = {
  id: string;
  glyph: string;
  meanings: string[];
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
export function choose(pool: Entry[], count: number) {
  const seen = new Set<string>();
  return shuffle(pool)
    .filter((e) => {
      if (seen.has(e.meanings[0])) return false;
      seen.add(e.meanings[0]);
      return true;
    })
    .slice(0, count);
}
export function deal(entries: Entry[]) {
  return shuffle(
    entries.flatMap((e) => [true, false].map((face) => ({ entry: e, face }))),
  );
}
