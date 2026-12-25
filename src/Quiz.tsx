import { useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { questions, type Entry } from "./game.ts";

export function Quiz({
  pool,
  character,
  exit,
}: {
  pool: Entry[];
  character: boolean;
  exit: () => void;
}) {
  const [round, setRound] = useState(() => questions(pool));
  const [index, setIndex] = useState(0);
  const [missed, setMissed] = useState<Entry[]>([]);
  const [tried, setTried] = useState<Entry[]>([]);
  const [revealed, setRevealed] = useState(false);
  const current = round[index];
  const solved = current && (revealed || tried.includes(current.answer));
  function pick(choice?: Entry) {
    if (solved) return;
    if (choice !== current.answer && !tried.length)
      setMissed([...missed, current.answer]);
    if (choice) setTried([...tried, choice]);
    else setRevealed(true);
  }
  function next() {
    setIndex(index + 1);
    setTried([]);
    setRevealed(false);
  }
  return (
    <>
      <button onClick={exit}>
        <ArrowLeft />
        Torna alla scelta
      </button>
      <section className="panel quiz">
        {!current ? (
          <>
            <h1>Quiz finito!</h1>
            <p>
              Al primo tentativo hai indovinato {round.length - missed.length}{" "}
              risposte su {round.length}.
            </p>
            {!!missed.length && (
              <>
                <h2>Da ripassare</h2>
                <div className="study">
                  {missed.map((e) => (
                    <div key={e.id}>
                      <span lang="zh-Hans">{e.glyph}</span>
                      {e.label}
                    </div>
                  ))}
                </div>
              </>
            )}
            <button
              className="primary"
              onClick={() => {
                setRound(questions(pool));
                setIndex(0);
                setMissed([]);
              }}
            >
              Gioca ancora
            </button>
          </>
        ) : (
          <>
            <b>
              Quiz {character ? "carattere" : "significato"} · {index + 1}/
              {round.length}
            </b>
            <h2 aria-live="polite">
              {character
                ? "Quale carattere abbini a"
                : "Quale significato abbini a"}{" "}
              <strong>
                {character ? (
                  current.answer.label
                ) : (
                  <span lang="zh-Hans">{current.answer.glyph}</span>
                )}
              </strong>
              ?
            </h2>
            <div className="options">
              {current.options.map((e) => {
                const correct = solved && e === current.answer;
                const wrong = tried.includes(e) && !correct;
                return (
                  <button
                    key={e.id}
                    className={correct ? "correct" : wrong ? "wrong" : ""}
                    disabled={solved || wrong}
                    onClick={() => pick(e)}
                  >
                    {character ? (
                      <span lang="zh-Hans">{e.glyph}</span>
                    ) : (
                      e.label
                    )}
                    {correct ? (
                      <Check aria-label="Corretta" />
                    ) : wrong ? (
                      <X aria-label="Errata" />
                    ) : null}
                  </button>
                );
              })}
            </div>
            <div role="status">
              {solved ? (
                <>
                  {revealed ? "Soluzione" : "Esatto!"} ·{" "}
                  <span lang="zh-Hans">{current.answer.glyph}</span> —{" "}
                  {current.answer.label}
                </>
              ) : tried.length ? (
                "Riprova! Restano " +
                (current.options.length - tried.length) +
                " opzioni."
              ) : (
                "Scegli una risposta."
              )}
            </div>
            {solved && current.answer.example && (
              <details className="example" key={current.answer.id}>
                <summary>
                  Come si usa <span lang="zh-Hans">{current.answer.glyph}</span>
                  ?
                </summary>
                <div>
                  <span lang="zh-Hans">
                    {current.answer.example.split(" — ")[0]}
                  </span>{" "}
                  vuol dire «{current.answer.example.split(" — ")[1]}».
                </div>
              </details>
            )}
            {solved ? (
              <button className="primary" onClick={next}>
                {index + 1 === round.length
                  ? "Vedi risultati"
                  : "Prossima domanda"}
              </button>
            ) : (
              <button className="solution" onClick={() => pick()}>
                Mostra soluzione
              </button>
            )}
          </>
        )}
      </section>
    </>
  );
}
