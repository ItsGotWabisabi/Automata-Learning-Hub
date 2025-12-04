import { useState } from "react";
import exercises from "./exercises.json";
import { useRef } from "react";

/*Header start definitions for code*/

type DFA = {
  alphabet: string[];
  start: string;
  accept: string[];
  transitions: Record<string, Record<string, string>>;
};

/* MAIN APP STARTS HERE*/

function App() {
  /* NAVIGATION */
  const [showHome, setShowHome] = useState(true);
  const [showReviewMenu, setShowReviewMenu] = useState(false);

  const [showFoundations, setShowFoundations] = useState(false);
  const [showNFABasics, setShowNFABasics] = useState(false);
  const [showRegexBasics, setShowRegexBasics] = useState(false);
  const [showLanguageOps, setShowLanguageOps] = useState(false);
  const [showTheoryPractice, setShowTheoryPractice] = useState(false);

  /* EXERCISES */
  const [index, setIndex] = useState(0);
  const exercise = exercises[index];
  
  /* AUDIO (Correct + Wrong Sounds) */
  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const wrongSoundRef = useRef<HTMLAudioElement | null>(null);

  if (!correctSoundRef.current) {
    correctSoundRef.current = new Audio("/sounds/correct.mp3");
  }
  if (!wrongSoundRef.current) {
    wrongSoundRef.current = new Audio("/sounds/wrong.mp3");
  }

  /* PRACTICE */
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const [trace, setTrace] = useState<string[]>([]);
  const [showTrace, setShowTrace] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [alreadyCorrect, setAlreadyCorrect] = useState(false);

  /* REVIEW SLIDES */
  const [foundationSlide, setFoundationSlide] = useState(0);
  const foundationSlides = [
    { title: "Alphabet (Σ)", body: "A finite, non-empty set of symbols." },
    { title: "Strings", body: "A sequence of characters from Σ." },
    { title: "Empty String (ε)", body: "Length 0." },
    { title: "Length", body: "|010| = 3." },
    { title: "Concatenation", body: `"01" + "1" = "011"` },
    { title: "Kleene Star", body: "Σ* is all strings over Σ." },
    { title: "Kleene Plus", body: "Σ+ = Σ* minus ε." },
    { title: "Language", body: "A set of strings." },
    { title: "DFA Definition", body: "⟨Q, Σ, δ, q₀, F⟩" },
    { title: "Acceptance", body: "Final state ∈ F." }
  ];

  const [nfaSlide, setNfaSlide] = useState(0);
  const nfaSlides = [
    { title: "What Is an NFA?", body: "An NFA allows multiple transitions." },
    { title: "Epsilon Moves", body: "Transitions without consuming input." },
    { title: "Non-Determinism", body: "Multiple possible next states." },
    { title: "Acceptance", body: "If any branch accepts, input is accepted." }
  ];

  const [regexSlide, setRegexSlide] = useState(0);
  const regexSlides = [
    { title: "What Is a Regex?", body: "A symbolic description of a language." },
    { title: "Concatenation", body: "AB = A followed by B." },
    { title: "Union", body: "A|B = A OR B." },
    { title: "Kleene Star", body: "A* = zero or more." }
  ];

  /* THEORY PRACTICE */
  const theoryQuestions = [
    { q: "What does Σ represent?", a: "alphabet" },
    { q: "What does ε represent?", a: "empty string" },
    { q: "What is Σ*?", a: "all strings" },
    { q: "When does a DFA accept?", a: "final state in f" },
    { q: "Difference DFA vs NFA?", a: "nfa allows epsilon" },
    { q: "Meaning of A*?", a: "zero or more" },
    { q: "NFA accepts when?", a: "any branch accepts" },
    { q: "What is an epsilon transition?", a: "move without input" },
    { q: "Complement of DFA?", a: "swap accepts" },
    { q: "What does A|B mean?", a: "a or b" }
  ];

  const [theoryIndex, setTheoryIndex] = useState(0);
  const [theoryInput, setTheoryInput] = useState("");
  const [theoryFeedback, setTheoryFeedback] = useState("");

  /* SOUNDS */
  const correctSound = new Audio("/sounds/correct.mp3");
  const wrongSound = new Audio("/sounds/wrong.mp3");

  /* DFA TRACING SECTION */

  function checkDFA() {
    if (!exercise.dfa) {
      setResult("No DFA available for this exercise.");
      return;
    }

    const dfa = exercise.dfa as unknown as DFA;
    let state = dfa.start;

    for (const ch of input) {
  if (!dfa.alphabet.includes(ch)) {
    setResult("Invalid character: " + ch);
    return;
  }

  const transitions = dfa.transitions[state];

  if (!transitions) {
    wrongSound.play();
    setResult(`State '${state}' has no transitions defined.`);
    return;
  }

  const next = transitions[ch];

  if (!next) {
    wrongSound.play();
    setResult(`No transition from ${state} on '${ch}'`);
    return;
  }

  state = next;
}

    if (dfa.accept.includes(state)) {
      setResult("ACCEPTED ✔");
      if (!alreadyCorrect) {
        correctSound.play();
        setCorrectCount(correctCount + 1);
        setStreak(streak + 1);
        setAlreadyCorrect(true);
      }
    } else {
      wrongSound.play();
      setResult("REJECTED ✘");
      setStreak(0);
    }
  }

  /* DFA TRACING BUTTON */

  function traceDFA() {
    if (!exercise.dfa) {
      setShowTrace(true);
      setTrace(["No DFA available."]);
      return;
    }

    const dfa = exercise.dfa as unknown as DFA;
    let state = dfa.start;

    const steps = [`Start at: ${state}`];

    for (const ch of input) {
      if (!dfa.alphabet.includes(ch)) {
        steps.push(`Invalid character: '${ch}' (not in alphabet) → REJECT`);
        setTrace(steps);
        setShowTrace(true);
        return;
      }

      const next = dfa.transitions[state]?.[ch];

      if (!next) {
        steps.push(`No transition from ${state} on '${ch}' → REJECT`);
        setTrace(steps);
        setShowTrace(true);
        return;
      }

      steps.push(`${state} --${ch}--> ${next}`);
      state = next;
    }

    if (dfa.accept.includes(state)) {
      steps.push(`Final state ${state} is ACCEPTING ✔`);
    } else {
      steps.push(`Final state ${state} is REJECTING ✘`);
    }

    setTrace(steps);
    setShowTrace(true);
  }

  function reset() {
    setInput("");
    setResult("");
    setShowHint(false);
    setShowAnswer(false);
    setShowTrace(false);
    setTrace([]);
    setAlreadyCorrect(false);
  }
  /* REVIEW CEENTER SECTION */

  function renderReviewMenu() {
    return (
      <div style={styles.reviewMenu}>
        <h1>📘 Review Center</h1>

        <button style={styles.menuButton} onClick={() => setShowFoundations(true)}>
          Foundations Module
        </button>

        <button style={styles.menuButton} onClick={() => setShowNFABasics(true)}>
          NFA Basics
        </button>

        <button style={styles.menuButton} onClick={() => setShowRegexBasics(true)}>
          Regex Basics
        </button>

        <button style={styles.menuButton} onClick={() => setShowLanguageOps(true)}>
          Language Operations
        </button>

        <button
          style={styles.exitButton}
          onClick={() => {
            setShowReviewMenu(false);
            setShowHome(true);
          } }
        >
          ← Back Home
        </button>
      </div>
    );
  }

  /* THEORY PRACTICE SECTION */

  function renderTheoryPractice() {
    return (
      <div style={{ marginTop: 50, textAlign: "center" }}>
        <h1 style={{ color: "#5e35b1", fontSize: 40 }}>📝 Theory Practice</h1>

        <div style={styles.quizCard}>
          <h2>
            Question {theoryIndex + 1} / {theoryQuestions.length}
          </h2>

          <p style={{ fontSize: 22 }}>{theoryQuestions[theoryIndex].q}</p>

          <input
            style={styles.quizInput}
            value={theoryInput}
            onChange={(e) => setTheoryInput(e.target.value)}
            placeholder="Your answer..." />

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button
              style={styles.quizBtn}
              onClick={() => {
                if (theoryInput.trim().toLowerCase() ===
                  theoryQuestions[theoryIndex].a.toLowerCase()) {
                  setTheoryFeedback("Correct! ✔");
                } else {
                  setTheoryFeedback("Incorrect ✘");
                }
              } }
            >
              Check
            </button>

            <button
              style={styles.quizBtn}
              onClick={() => {
                setTheoryInput("");
                setTheoryFeedback("");
                setTheoryIndex((theoryIndex + 1) % theoryQuestions.length);
              } }
            >
              Next →
            </button>
          </div>

          {theoryFeedback && (
            <div
              style={{
                marginTop: 20,
                padding: 15,
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 18,
                background: theoryFeedback.includes("Correct")
                  ? "#e8f5e9"
                  : "#ffebee",
                color: theoryFeedback.includes("Correct")
                  ? "#2e7d32"
                  : "#c62828",
              }}
            >
              {theoryFeedback}
            </div>
          )}
        </div>

        <button
          style={styles.exitButton}
          onClick={() => {
            setShowTheoryPractice(false);
            setShowHome(true);
          } }
        >
          ← Back Home
        </button>
      </div>
    );
  }

  /* LANGUAGE OPERATIONS */

  const [dfaA, setDfaA] = useState<DFA | null>(null);
  const [dfaB, setDfaB] = useState<DFA | null>(null);
  const [operationResult, setOperationResult] = useState<DFA | null>(null);

  function deriveStates(dfa: DFA): string[] {
    return Object.keys(dfa.transitions);
  }

  function complementDFA(dfa: DFA): DFA {
    const states = deriveStates(dfa);
    const newAccept = states.filter((s) => !dfa.accept.includes(s));
    return { ...dfa, accept: newAccept };
  }

  function unionDFA(a: DFA, b: DFA): DFA {
    const statesA = deriveStates(a);
    const statesB = deriveStates(b);
    const alphabet = a.alphabet;

    const transitions: Record<string, Record<string, string>> = {};
    const productStates: string[] = [];

    for (const p of statesA)
      for (const q of statesB) {
        const pair = `${p},${q}`;
        productStates.push(pair);
        transitions[pair] = {};

        for (const sym of alphabet) {
          transitions[pair][sym] =
            `${a.transitions[p][sym]},${b.transitions[q][sym]}`;
        }
      }

    const accept = productStates.filter((pair) => {
      const [p, q] = pair.split(",");
      return a.accept.includes(p) || b.accept.includes(q);
    });

    return {
      alphabet,
      start: `${a.start},${b.start}`,
      accept,
      transitions
    };
  }

  function intersectionDFA(a: DFA, b: DFA): DFA {
    const statesA = deriveStates(a);
    const statesB = deriveStates(b);
    const alphabet = a.alphabet;

    const transitions: Record<string, Record<string, string>> = {};
    const productStates: string[] = [];

    for (const p of statesA)
      for (const q of statesB) {
        const pair = `${p},${q}`;
        productStates.push(pair);
        transitions[pair] = {};

        for (const sym of alphabet) {
          transitions[pair][sym] =
            `${a.transitions[p][sym]},${b.transitions[q][sym]}`;
        }
      }

    const accept = productStates.filter((pair) => {
      const [p, q] = pair.split(",");
      return a.accept.includes(p) && b.accept.includes(q);
    });

    return {
      alphabet,
      start: `${a.start},${b.start}`,
      accept,
      transitions
    };
  }

  const renderLanguageOps = () => (
    <div style={styles.reviewWrapper}>
      <h1>⚙️ Language Operations</h1>

      <select
        style={styles.menuButton}
        onChange={(e) => {
          const idx = Number(e.target.value);
          setDfaA(
            exercises[idx].dfa
              ? {
                  ...exercises[idx].dfa,
                  transitions: Object.fromEntries(
                    Object.entries(exercises[idx].dfa.transitions).filter(
                      ([, v]) => v !== undefined
                    )
                  ) as Record<string, Record<string, string>>
                }
              : null
          );
        }}
      >
        <option>Select DFA A</option>
        {exercises.map((_ex, i) => {
          return (
            <option key={i} value={i}>
              DFA #{i + 1}
            </option>
          );
        })}
      </select>

      <select
        style={styles.menuButton}
        onChange={(e) => {
          const idx = Number(e.target.value);
          setDfaB(
            exercises[idx].dfa
              ? {
                  ...exercises[idx].dfa,
                  transitions: Object.fromEntries(
                    Object.entries(exercises[idx].dfa.transitions).filter(
                      ([, v]) => v !== undefined
                    )
                  ) as Record<string, Record<string, string>>
                }
              : null
          );
        }}
      >
        <option>Select DFA B</option>
        {exercises.map((_ex, i) => (
          <option key={i} value={i}>
            DFA #{i + 1}
          </option>
        ))}
      </select>

      <button
        style={styles.navButton}
        disabled={!dfaA}
        onClick={() => setOperationResult(complementDFA(dfaA!))}
      >
        Complement of A
      </button>

      <button
        style={styles.navButton}
        disabled={!dfaA || !dfaB}
        onClick={() => setOperationResult(unionDFA(dfaA!, dfaB!))}
      >
        A ∪ B
      </button>

      <button
        style={styles.navButton}
        disabled={!dfaA || !dfaB}
        onClick={() => setOperationResult(intersectionDFA(dfaA!, dfaB!))}
      >
        A ∩ B
      </button>

      {operationResult && (
        <div style={styles.cardReview}>
          <h2>Resulting DFA</h2>
          <pre>{JSON.stringify(operationResult, null, 2)}</pre>
        </div>
      )}

      <button
        style={styles.exitButton}
        onClick={() => {
          setShowLanguageOps(false);
          setShowReviewMenu(true);
        }}
      >
        ← Back
      </button>
    </div>
  );

  /*PRACTICE MODE SECTION */

  function renderPractice() {
    return (
      <>
        <h1 style={styles.title}>
          {exercise.dfa ? "⚡ DFA Practice" : "🔍 NFA Concept Exercise"}
        </h1>

        <div style={styles.statsBox}>
  <div style={{ width: 100, textAlign: "center" }}>
    Correct: {correctCount}
  </div>

  <div style={{ width: 100, textAlign: "center" }}>
    Streak: {streak} 🔥
  </div>
</div>


        <div style={styles.card}>
          <h2>
            Exercise {index + 1} / {exercises.length}
          </h2>
          <p>{exercise.prompt}</p>

          <img src={exercise.image} style={{ width: 300, marginTop: 10 }} />

          {exercise.dfa && (
            <input
              style={styles.input}
              value={input}
              placeholder="Enter a string…"
              onChange={(e) => setInput(e.target.value)} />
          )}

          <div style={styles.buttonRow}>
            <button style={styles.hintButton} onClick={() => setShowHint(!showHint)}>
              Hint
            </button>

            {exercise.dfa && (
              <button style={styles.checkButton} onClick={checkDFA}>
                Check
              </button>
            )}

            <button style={styles.clearButton} onClick={reset}>
              Clear
            </button>

            <button
              style={styles.answerButton}
              onClick={() => setShowAnswer(!showAnswer)}
            >
              Answer
            </button>

            {exercise.dfa && (
              <button style={styles.traceButton} onClick={traceDFA}>
                Trace
              </button>
            )}
          </div>

          {result && <p style={styles.result}>{result}</p>}

          {showHint && (
            <div style={styles.infoBox}>
              <strong>Hint:</strong> {exercise.hint}
            </div>
          )}

          {showAnswer && (
            <div style={styles.infoBoxGreen}>
              <strong>Answer:</strong> {exercise.answer}
            </div>
          )}

          {showTrace && (
            <div style={styles.traceBox}>
              {trace.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div style={{ marginTop: 25 }}>
          <button
            style={styles.nextButton}
            onClick={() => {
              reset();
              setIndex((index - 1 + exercises.length) % exercises.length);
            } }
          >
            ← Previous
          </button>

          <button
            style={styles.nextButton}
            onClick={() => {
              reset();
              setIndex((index + 1) % exercises.length);
            } }
          >
            Next →
          </button>
        </div>

        <button
          style={{ ...styles.exitButton, marginTop: 15 }}
          onClick={() => {
            reset();
            setIndex(0);
            setShowHome(true);
          } }
        >
          ← Back Home
        </button>
      </>
    );
  }

  /* MAIN UI */

  return (
    <div style={styles.outer}>
      {/* HOME SCREEN */}
      {showHome && !showReviewMenu && (
        <div style={styles.homeContainer}>
          <h1 style={styles.homeTitle}>Automata Learning Hub</h1>
          <p style={styles.homeSubtitle}>Master DFAs, NFAs, Regex & More</p>

          <button style={styles.homeMenuButton} onClick={() => setShowHome(false)}>
            DFA / NFA Practice
          </button>

          <button
            style={styles.homeMenuButton}
            onClick={() => {
              setShowHome(false);
              setShowTheoryPractice(true);
            }}
          >
            Theory Practice
          </button>

          <button
            style={styles.homeMenuButton}
            onClick={() => {
              setShowHome(false);
              setShowReviewMenu(true);
            }}
          >
            Review Center
          </button>
        </div>
      )}

      {/* REVIEW MENU */}
      {showReviewMenu &&
        !showFoundations &&
        !showNFABasics &&
        !showRegexBasics &&
        !showLanguageOps &&
        !showTheoryPractice &&
        renderReviewMenu()}

      {/* REVIEW MODULES */}
      {showFoundations && (
        <div>
          <h1>📘 Foundations</h1>

          <div style={styles.cardReview}>
            <h2>{foundationSlides[foundationSlide].title}</h2>
            <pre>{foundationSlides[foundationSlide].body}</pre>
          </div>

          <div style={styles.slideNavRow}>
            <button
              style={styles.navButton}
              disabled={foundationSlide === 0}
              onClick={() => setFoundationSlide(foundationSlide - 1)}
            >
              ← Previous
            </button>

            {foundationSlide === foundationSlides.length - 1 ? (
              <button
                style={styles.exitButton}
                onClick={() => {
                  setShowFoundations(false);
                  setFoundationSlide(0);
                }}
              >
                Exit →
              </button>
            ) : (
              <button
                style={styles.navButton}
                onClick={() => setFoundationSlide(foundationSlide + 1)}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      )}

      {showNFABasics && (
        <div>
          <h1>🤖 NFA Basics</h1>

          <div style={styles.cardReview}>
            <h2>{nfaSlides[nfaSlide].title}</h2>
            <pre>{nfaSlides[nfaSlide].body}</pre>
          </div>

          <div style={styles.slideNavRow}>
            <button
              style={styles.navButton}
              disabled={nfaSlide === 0}
              onClick={() => setNfaSlide(nfaSlide - 1)}
            >
              ← Previous
            </button>

            {nfaSlide === nfaSlides.length - 1 ? (
              <button
                style={styles.exitButton}
                onClick={() => {
                  setShowNFABasics(false);
                  setNfaSlide(0);
                }}
              >
                Exit →
              </button>
            ) : (
              <button
                style={styles.navButton}
                onClick={() => setNfaSlide(nfaSlide + 1)}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      )}

      {showRegexBasics && (
        <div>
          <h1>🔤 Regex Basics</h1>

          <div style={styles.cardReview}>
            <h2>{regexSlides[regexSlide].title}</h2>
            <pre>{regexSlides[regexSlide].body}</pre>
          </div>

          <div style={styles.slideNavRow}>
            <button
              style={styles.navButton}
              disabled={regexSlide === 0}
              onClick={() => setRegexSlide(regexSlide - 1)}
            >
              ← Previous
            </button>

            {regexSlide === regexSlides.length - 1 ? (
              <button
                style={styles.exitButton}
                onClick={() => {
                  setShowRegexBasics(false);
                  setRegexSlide(0);
                }}
              >
                Exit →
              </button>
            ) : (
              <button
                style={styles.navButton}
                onClick={() => setRegexSlide(regexSlide + 1)}
              >
                Next →
              </button>
            )}
          </div>
        </div>
      )}

      {/* LANGUAGE OPS */}
      {showLanguageOps && renderLanguageOps()}

      {/* THEORY PRACTICE */}
      {showTheoryPractice && renderTheoryPractice()}

      {/* PRACTICE MODE */}
      {!showHome &&
        !showReviewMenu &&
        !showFoundations &&
        !showNFABasics &&
        !showRegexBasics &&
        !showLanguageOps &&
        !showTheoryPractice &&
        renderPractice()}
    </div>
  );
}

/* STYLES */

const styles = {
  outer: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e8dbff, #f4ecff)",
    padding: 40,
    textAlign: "center" as const
  },

  reviewWrapper: {
    marginTop: 80,
    maxWidth: 700,
    marginLeft: "auto",
    marginRight: "auto",
    background: "white",
    borderRadius: 16,
    padding: 32,
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
  },

  homeContainer: { marginTop: 120 },

  homeTitle: {
    fontSize: 48,
    color: "#4a148c",
    fontWeight: 800
  },

  homeSubtitle: {
    fontSize: 20,
    color: "#6a1b9a",
    marginBottom: 40
  },

  homeMenuButton: {
    width: 320,
    padding: "14px 30px",
    borderRadius: 12,
    margin: "12px auto",
    border: "none",
    background: "#7e57c2",
    color: "white",
    fontSize: 20,
    cursor: "pointer",
    fontWeight: 600
  },

  reviewMenu: {
  marginTop: 120,
  display: "flex",
  flexDirection: "column" as const,
  alignItems: "center",
  gap: 20
},


  menuButton: {
    width: 300,
    padding: "12px 25px",
    margin: "12px auto",
    borderRadius: 10,
    background: "#4caf50",
    border: "none",
    color: "white",
    fontSize: 20,
    cursor: "pointer",
    fontWeight: 600
  },

  exitButton: {
    background: "#9575cd",
    color: "white",
    borderRadius: 8,
    padding: "10px 20px",
    cursor: "pointer",
    border: "none",
    fontSize: 18
  },

  title: { fontSize: 34, color: "#4a148c" },

 statsBox: {
  background: "#ffffffaa",
  padding: "10px 25px",
  borderRadius: 12,
  display: "flex",
  justifyContent: "space-between",
  width: 250,         
  margin: "0 auto",  
  marginBottom: 20
},



  card: {
    width: 420,
    margin: "0 auto",
    background: "white",
    padding: 25,
    borderRadius: 14
  },

  input: {
    padding: 12,
    width: "80%",
    borderRadius: 8,
    border: "1px solid #bbb",
    marginTop: 15,
    fontSize: 16
  },

  buttonRow: {
    marginTop: 20,
    display: "flex",
    justifyContent: "center",
    gap: 10,
    flexWrap: "wrap" as const
  },

  hintButton: {
    background: "#ffa726",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer"
  },

  checkButton: {
    background: "#1e88e5",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer"
  },

  clearButton: {
    background: "#757575",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer"
  },

  answerButton: {
    background: "#43a047",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer"
  },

  traceButton: {
    background: "#6a1b9a",
    color: "white",
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer"
  },

  nextButton: {
    background: "#7e57c2",
    padding: "12px 30px",
    color: "white",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    margin: 5
  },

  result: {
    fontSize: 20,
    marginTop: 15,
    fontWeight: 600
  },

  infoBox: {
    background: "#fff3cd",
    padding: 12,
    borderRadius: 10,
    marginTop: 12
  },

  infoBoxGreen: {
    background: "#e8f5e9",
    padding: 12,
    borderRadius: 10,
    marginTop: 12
  },

  traceBox: {
    background: "#f3e5f5",
    padding: 18,
    borderRadius: 10,
    marginTop: 18,
    textAlign: "left" as const
  },

  cardReview: {
    background: "white",
    maxWidth: 600,
    margin: "20px auto",
    padding: 20,
    borderRadius: 12,
    whiteSpace: "pre-wrap" as const
  },

  slideNavRow: {
    display: "flex",
    justifyContent: "space-between",
    maxWidth: 600,
    margin: "20px auto"
  },

  navButton: {
    padding: "10px 20px",
    background: "#6a1b9a",
    color: "white",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 18
  },

  quizCard: {
    background: "white",
    maxWidth: 650,
    padding: 30,
    borderRadius: 16,
    margin: "0 auto",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)"
  },

  quizInput: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    border: "2px solid #d1c4e9",
    fontSize: 18
  },

  quizBtn: {
    flex: 1,
    padding: "12px 20px",
    borderRadius: 10,
    background: "#7e57c2",
    color: "white",
    border: "none",
    fontSize: 18,
    cursor: "pointer"
  }
};

/* EXPORT*/

export default App;

