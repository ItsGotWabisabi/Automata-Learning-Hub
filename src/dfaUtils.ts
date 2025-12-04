// dfaUtils.ts
export type DFA = {
  alphabet: string[];
  start: string;
  accept: string[];
  transitions: Record<string, Record<string, string>>;
};

// DFA CHECK 
export function runDFA(dfa: DFA, input: string) {
  let state = dfa.start;

  for (const ch of input) {
    if (!dfa.alphabet.includes(ch)) {
      return { accepted: false, error: `Invalid character: ${ch}`, state };
    }
    state = dfa.transitions[state][ch];
  }

  return {
    accepted: dfa.accept.includes(state),
    state
  };
}

// DFA TRACE 
export function traceDFA(dfa: DFA, input: string) {
  let state = dfa.start;
  const steps: string[] = [`Start at: ${state}`];

  for (const ch of input) {
    const next = dfa.transitions[state][ch];
    steps.push(`${state} --${ch}--> ${next}`);
    state = next;
  }

  if (dfa.accept.includes(state)) {
    steps.push(`Final state ${state} is ACCEPTING ✔`);
  } else {
    steps.push(`Final state ${state} is REJECTING ✘`);
  }

  return steps;
}

// OPERATIONS 
export function deriveStates(dfa: DFA) {
  return Object.keys(dfa.transitions);
}

export function complementDFA(dfa: DFA): DFA {
  const states = deriveStates(dfa);
  const newAccept = states.filter(s => !dfa.accept.includes(s));
  return { ...dfa, accept: newAccept };
}

export function unionDFA(a: DFA, b: DFA): DFA {
  const statesA = deriveStates(a);
  const statesB = deriveStates(b);
  const alphabet = a.alphabet;
  const transitions: any = {};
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

  const accept = productStates.filter(pair => {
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

export function intersectionDFA(a: DFA, b: DFA): DFA {
  const statesA = deriveStates(a);
  const statesB = deriveStates(b);
  const alphabet = a.alphabet;
  const transitions: any = {};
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

  const accept = productStates.filter(pair => {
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
