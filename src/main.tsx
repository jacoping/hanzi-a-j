import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CircleHelp,
  Check,
  Play,
  Shuffle,
  ArrowLeft,
  RotateCcw,
  X,
  Trophy,
  Layers,
} from "lucide-react";
import data from "../content/collections/primi-100.json";
import { choose, deal, type Entry } from "./game.ts";
import "@fontsource-variable/nunito";
import "@fontsource/noto-sans-sc/400.css";
import "./style.css";

const key = "hanzi:" + data.id + ":v1";
function read() {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return data.entries.filter((e) => Array.isArray(ids) && ids.includes(e.id));
  } catch {
    return [];
  }
}
function Glyph({ value }: { value: string }) {
  return <span lang="zh-Hans">{value}</span>;
}
function Study({ entries }: { entries: Entry[] }) {
  return (
    <div className="study">
      {entries.map((e) => (
        <div key={e.id}>
          <Glyph value={e.glyph} />
          {e.meanings[0]}
        </div>
      ))}
    </div>
  );
}
function App() {
  const [families, setFamilies] = useState(["persone"]);
  const [size, setSize] = useState(4);
  const [deck, setDeck] = useState(() =>
    choose(
      data.entries.filter((e) => e.familyId === "persone"),
      4,
    ),
  );
  const [cards, setCards] = useState<ReturnType<typeof deal>>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [won, setWon] = useState<string[]>([]);
  const [errors, setErrors] = useState<Entry[]>([]);
  const [moves, setMoves] = useState(0);
  const [review, setReview] = useState(read);
  const [warning, warn] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [help, setHelp] = useState(false);
  const complete = cards.length > 0 && won.length * 2 === cards.length;
  function save(entries: Entry[]) {
    setReview(entries);
    try {
      localStorage.setItem(key, JSON.stringify(entries.map((e) => e.id)));
      warn(false);
    } catch {
      warn(true);
    }
  }
  function refresh(ids = families, n = size) {
    setFamilies(ids);
    setSize(n);
    setDeck(
      choose(
        data.entries.filter((e) => ids.includes(e.familyId)),
        n,
      ),
    );
  }
  function start(entries: Entry[]) {
    dialog.current?.close();
    setCards(deal(entries));
    setOpen([]);
    setWon([]);
    setErrors([]);
    setMoves(0);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    if (open.length !== 2) return;
    const timer = setTimeout(() => setOpen([]), 1150);
    return () => clearTimeout(timer);
  }, [open]);
  function flip(i: number) {
    const e = cards[i].entry;
    if (open.length === 2 || open.includes(i) || won.includes(e.id)) return;
    if (!open.length) {
      setOpen([i]);
      return;
    }
    setMoves(moves + 1);
    const other = cards[open[0]].entry;
    if (other === e) {
      setWon([...won, e.id]);
      setOpen([]);
      if (!errors.includes(e)) save(review.filter((x) => x !== e));
    } else {
      setOpen([...open, i]);
      setErrors([...new Set([...errors, e, other])]);
      save([...new Set([...review, e, other])]);
    }
  }
  return (
    <>
      <header>
        <strong>
          <Glyph value="字" /> Hanzi A-J
        </strong>
        <button
          onClick={() => {
            setHelp(false);
            dialog.current?.showModal();
          }}
        >
          <BookOpen />
          Ripasso ({review.length})
        </button>
        <button
          aria-label="Come si gioca"
          onClick={() => {
            setHelp(true);
            dialog.current?.showModal();
          }}
        >
          <CircleHelp />
        </button>
      </header>
      <main>
        {!cards.length ? (
          <>
            <section className="hero">
              <b>
                <Layers />
                {data.title}
              </b>
              <h1>Memory Hanzi</h1>
              <p>Abbina ogni carattere al suo significato in italiano.</p>
            </section>
            <div className="columns">
              <section>
                <h2>
                  <i>1</i>Scegli le famiglie
                </h2>
                <p>Puoi mescolarne più di una.</p>
                <div className="families">
                  {data.families.map((f, i) => {
                    const active = families.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        aria-pressed={active}
                        disabled={active && families.length === 1}
                        onClick={() =>
                          refresh(
                            active
                              ? families.filter((id) => id !== f.id)
                              : [...families, f.id],
                          )
                        }
                      >
                        <Glyph value={f.forms[0]} />
                        {
                          [
                            "Persone",
                            "Parole",
                            "Acqua",
                            "Legno",
                            "Famiglia",
                            "Mani",
                            "Sole",
                            "Piante",
                            "Cuore",
                            "Casa",
                          ][i]
                        }
                        {active && <Check />}
                      </button>
                    );
                  })}
                </div>
              </section>
              <section className="panel">
                <h2>
                  <i>2</i>Quante coppie?
                </h2>
                <div className="sizes">
                  {[4, 6, 8].map((n) => (
                    <button
                      aria-pressed={size === n}
                      key={n}
                      onClick={() => refresh(families, n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                <div className="row">
                  Esplora le carte
                  <button onClick={() => refresh()}>
                    <Shuffle />
                    Cambia
                  </button>
                </div>
                <Study entries={deck} />
                <button className="primary" onClick={() => start(deck)}>
                  <Play fill="currentColor" />
                  Gioca
                </button>
              </section>
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setCards([]);
                setOpen([]);
              }}
            >
              <ArrowLeft />
              Torna alla scelta
            </button>
            {complete ? (
              <section className="panel finish">
                <Trophy size={54} />
                <h1>Ce l’hai fatta!</h1>
                <p>
                  {won.length} coppie in {moves} mosse.
                </p>
                {errors.length > 0 && (
                  <>
                    <h2>Da ripassare</h2>
                    <Study entries={errors} />
                    <button className="primary" onClick={() => start(errors)}>
                      Riprova queste coppie
                    </button>
                  </>
                )}
                <button
                  onClick={() => start([...new Set(cards.map((c) => c.entry))])}
                >
                  <RotateCcw />
                  Gioca ancora
                </button>
              </section>
            ) : (
              <>
                <h2 aria-live="polite">
                  {won.length} di {cards.length / 2} coppie · {moves} mosse{" "}
                  {open.length === 2 ? "· Riprova!" : ""}
                </h2>
                <div className="board">
                  {cards.map(({ entry: e, face }, i) => {
                    const done = won.includes(e.id),
                      shown = done || open.includes(i);
                    return (
                      <button
                        key={i}
                        aria-disabled={shown || open.length === 2}
                        aria-label={
                          shown
                            ? (face ? e.glyph : e.meanings[0]) +
                              (done ? ", abbinata" : ", scoperta")
                            : "Carta " + (i + 1) + ", coperta"
                        }
                        className={done ? "done" : shown ? "shown" : "back"}
                        onClick={() => flip(i)}
                      >
                        {done && <Check />}
                        {shown ? (
                          face ? (
                            <Glyph value={e.glyph} />
                          ) : (
                            e.meanings[0]
                          )
                        ) : (
                          "?"
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}
        {warning && (
          <p role="alert">Ripasso disponibile solo per questa sessione.</p>
        )}
      </main>
      <dialog ref={dialog}>
        <button aria-label="Chiudi" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {help ? (
          <>
            <h2>Come si gioca</h2>
            <p>
              Studia le carte, poi premi Gioca. Scopri due carte alla volta.
              Trova un carattere e la parola italiana corrispondente. Se sbagli,
              le carte si coprono di nuovo. Puoi provare senza limiti di tempo!
            </p>
          </>
        ) : (
          <>
            <h2>Ripasso</h2>
            <p>
              Qui trovi le coppie sbagliate su questo dispositivo finché non le
              abbini senza errori in una nuova partita.
            </p>
            {review.length ? (
              <>
                <Study entries={review} />
                <button
                  className="primary"
                  onClick={() => start(choose(review, 8))}
                >
                  Ripassa fino a 8 coppie
                </button>
                <button onClick={() => save([])}>Azzera ripasso</button>
              </>
            ) : (
              <p>Nessuna coppia da ripassare.</p>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")!).render(<App />);
