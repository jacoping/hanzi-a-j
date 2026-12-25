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
  return shuffle([...entries, ...entries]);
}

export const questionCount = 10;
export const optionCount = 6;
export function questions(pool: Entry[]) {
  return shuffle(pool)
    .slice(0, questionCount)
    .map((answer) => {
      const alternatives = pool.filter(
        (e) => !e.meanings.some((m) => answer.meanings.includes(m)),
      );
      const options = shuffle([
        answer,
        ...choose(alternatives, optionCount - 1),
      ]);
      return { answer, options };
    });
}
