import parts from "../content/parts.json";
const drawings = import.meta.glob<string[]>("../content/strokes/*.json", {
  eager: true,
  import: "strokes",
});
export function Composition({ glyph }: { glyph: string }) {
  const entry = parts[glyph as keyof typeof parts];
  if (!entry) return null;
  const strokes = drawings[`../content/strokes/${glyph}.json`];
  const [first, second = Infinity] = entry.sizes;
  const group = (i: number) => (i < first ? 0 : i < first + second ? 1 : 2);
  const explanation = entry.text.split(/(\p{Script=Han})/gu);
  return (
    <section className="composition" aria-label="Composizione del carattere">
      <h3>
        Come si forma <span lang="zh-Hans">{glyph}</span>?
      </h3>
      <div aria-hidden="true" className="pieces">
        {Array.from({ length: entry.sizes.length + 2 }, (_, i) => {
          const whole = i === entry.sizes.length + 1;
          return (
            <div key={i}>
              {i > 0 && (whole ? "=" : "+")}
              <svg viewBox="0 0 1024 1024">
                <g transform="translate(0 900) scale(1 -1)">
                  {strokes.map((d, k) => (
                    <path
                      key={k}
                      d={d}
                      fill={
                        whole || i === group(k)
                          ? ["#087368", "#bd422d", "#65439b"][group(k)]
                          : "#e3e5df"
                      }
                    />
                  ))}
                </g>
              </svg>
            </div>
          );
        })}
      </div>
      <p>
        {explanation.map((part, i) =>
          i % 2 ? (
            <span key={i} lang="zh-Hans">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </p>
    </section>
  );
}
