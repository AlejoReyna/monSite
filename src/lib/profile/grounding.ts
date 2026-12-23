import type { Language } from "@/lib/language";
import { IDENTITY } from "./cv";

/**
 * Figures the chatbot may state: only those the CV, the project list or the visitor gave it.
 *
 * The prompt asks the model to admit what it does not know; this is the check that does not
 * depend on the model. It covers amounts of money, percentages, years of experience or age,
 * head and volume counts, and calendar years. It cannot catch an invention without a figure
 * («he led the team»), nor a true figure applied to the wrong thing.
 */

/** Lowercase without accents, so «Cuánto» and «cuanto» are the same word. */
export const fold = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// "once" is missing on purpose: in English it is not eleven.
const NUMBER_WORDS: Record<string, number> = {
  dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, doce: 12, quince: 15,
  veinte: 20, treinta: 30, cuarenta: 40, cincuenta: 50, cien: 100, mil: 1000,
  two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fifteen: 15,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100, thousand: 1000,
};

// No lookbehind anywhere in this file: client components import its neighbours, and Safari before 16.4 rejects it.
const START = "(?:^|[^\\w.,])";
const NUMBER = `(\\d+(?:[.,]\\d+)*|${Object.keys(NUMBER_WORDS).join("|")})(?:\\s?(k|mil|thousand|million|millon(?:es)?)\\b)?`;
const COUNTED = "(?:people|persons?|personas?|developers?|desarrollador(?:es)?|devs?|engineers?|ingenieros?|users?|usuarios?"
  + "|customers?|clients?|clientes?|employees?|empleados?|transactions?|transacciones|requests?|peticiones|downloads?|descargas"
  + "|endpoints?|microservices?|microservicios?|blockchains?|countries|paises)";

type Kind = "money" | "percent" | "years" | "count" | "calendar";
const SHAPES: Array<[Kind, RegExp]> = [
  ["money", new RegExp(`(?:\\$|\\b(?:usd|mxn|eur)\\b)\\s?${NUMBER}`, "g")],
  ["money", new RegExp(`${START}${NUMBER}\\s?(?:usd|mxn|eur|pesos?|dolar(?:es)?|dollars?|euros?)\\b`, "g")],
  ["percent", new RegExp(`${START}${NUMBER}\\s?(?:%|per ?cent\\b|por ciento\\b)`, "g")],
  ["years", new RegExp(`${START}${NUMBER}\\+?[\\s-](?:anos?|years?|yrs?)\\b`, "g")],
  ["count", new RegExp(`${START}${NUMBER}\\+?(?:\\s[a-z-]+)?\\s${COUNTED}\\b`, "g")],
  ["count", new RegExp(`\\b(?:team|equipo) (?:of|de) ${NUMBER}(?![\\w%])`, "g")],
  ["calendar", /(?:^|[^\w.,$])((?:19|20)\d{2})(?![\w%]|[.,]\d)/g],
];

function amount(digits: string, multiplier?: string): number {
  // 5,000 and 5.000 are thousands; 57.5 and 57,5 are decimals.
  const value = NUMBER_WORDS[digits]
    ?? Number(/^\d{1,3}(?:[.,]\d{3})+$/.test(digits) ? digits.replace(/[.,]/g, "") : digits.replace(",", "."));
  if (!multiplier) return value;
  return value * (multiplier.startsWith("mill") ? 1_000_000 : 1000);
}

function figures(text: string): Array<{ kind: Kind; value: number }> {
  const folded = fold(text);
  return SHAPES.flatMap(([kind, shape]) => [...folded.matchAll(shape)].flatMap(([, digits, multiplier]) => {
    const value = amount(digits, multiplier);
    if (kind === "percent" && value === 100) return []; // «100% remoto» is a way of speaking
    if (kind === "years" && value < 2) return [];
    // «en 2024 los usuarios…» is a date, and the calendar shape already reads it.
    if (kind === "count" && /^(?:19|20)\d{2}$/.test(digits)) return [];
    return [{ kind, value }];
  }));
}

/** The only future years in the CV are his graduation and the expiry of his certificates, never a start date. */
const FUTURE_YEAR_TOPIC = /gradu|titul|carrera|degree|universi|estudi|stud|vigen|valid|expir|venc|certif/;

const UNKNOWN: Record<Language, string> = {
  en: `I don't know that number; better ask the real Alexis at ${IDENTITY.email}.`,
  es: `Ese número no me lo sé; mejor pregúntaselo al Alexis real en ${IDENTITY.email}.`,
};

/** The language of the sentence being replaced, which may not be the one the site is showing. */
function languageOf(sentence: string, fallback: Language): Language {
  const words = sentence.toLowerCase();
  const es = (words.match(/[¿¡ñáéíóú]|\b(?:el|la|los|las|de|en|con|una|y|que|por)\b/g) ?? []).length;
  const en = (words.match(/\b(?:the|of|in|with|and|to|for|is|was|i|he|his)\b/g) ?? []).length;
  if (es === en) return fallback;
  return es > en ? "es" : "en";
}

/** Finished sentences and the rest. A full stop needs a space after it, so 57.5% and alexisrs.dev stay whole. */
function splitSentences(text: string): { finished: string[]; rest: string } {
  const finished: string[] = [];
  let from = 0;
  for (const end of text.matchAll(/[.!?…]["'”»)\]]*\s|\n/g)) {
    const to = end.index + end[0].length;
    finished.push(text.slice(from, to));
    from = to;
  }
  return { finished, rest: text.slice(from) };
}

export type FigureGate = {
  /** Text that is safe to show now; an unfinished sentence waits for its end. */
  push(delta: string): string;
  /** Whatever was still waiting when the reply ended. */
  flush(): string;
  /** How many sentences were withheld. */
  withheld(): number;
};

/**
 * Lets a reply through sentence by sentence. The first sentence with a figure that is not in
 * `evidence` becomes a plain "I don't have it"; any later one is dropped. A withheld sentence is
 * never shown, not even for an instant, which is why the stream advances by sentences.
 *
 * In `evidence` a figure counts only for what it measures: $5 does not support «5 years». A number
 * from `visitor` counts for anything, because the bot has to repeat it to turn it down.
 */
export function createFigureGate(evidence: string, visitor: string, lang: Language): FigureGate {
  const said = new Set([...fold(visitor).matchAll(new RegExp(`${START}${NUMBER}(?!\\w)`, "g"))]
    .map(([, digits, multiplier]) => amount(digits, multiplier)));
  const known = new Set<string>();
  for (const { kind, value } of figures(evidence)) {
    known.add(`${kind}:${value}`);
    // «With two other developers» also makes a team of three.
    if (kind === "count" && value < 10) known.add(`${kind}:${value + 1}`);
  }
  const thisYear = new Date().getFullYear();
  let waiting = "";
  let withheld = 0;
  const supported = (sentence: string) => figures(sentence).every(({ kind, value }) => said.has(value)
    || (known.has(`${kind}:${value}`) && (kind !== "calendar" || value <= thisYear || FUTURE_YEAR_TOPIC.test(fold(sentence)))));
  const settle = (sentence: string) => {
    if (supported(sentence)) return sentence;
    withheld += 1;
    const [ending] = sentence.match(/\s*$/) ?? [""];
    return withheld === 1 ? UNKNOWN[languageOf(sentence, lang)] + ending : "";
  };
  return {
    push(delta) {
      const { finished, rest } = splitSentences(waiting + delta);
      waiting = rest;
      return finished.map(settle).join("");
    },
    flush() {
      const last = waiting && settle(waiting);
      waiting = "";
      return last;
    },
    withheld: () => withheld,
  };
}
