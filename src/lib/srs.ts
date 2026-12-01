/**
 * Spaced repetition over the quiz bank.
 *
 * An SM-2 variant adapted for binary grading: a quiz question is right or
 * wrong, there is no 0-5 self-rating, so the ease adjustment is derived from
 * the outcome instead of asked for.
 *
 * Everything lives in localStorage. There is no backend and no account, so
 * review state is per browser by design. The export/import on /review exists
 * because of that, not in spite of it.
 */

export const SRS_KEY = 'cjis-srs:v1';
export const SRS_VERSION = 1;

/** Cards introduced per session when nothing is due. Keeps a first sitting finite. */
export const NEW_PER_SESSION = 12;

export interface CardState {
  /** Easiness factor. SM-2 floors this at 1.3. */
  ease: number;
  /** Current interval in days. 0 means "still being learned". */
  interval: number;
  /** Consecutive correct answers. Reset by a lapse. */
  reps: number;
  /** Times this card has been forgotten after being learned. */
  lapses: number;
  /** Epoch ms when the card is next due. */
  due: number;
  /** Epoch ms of the last review. */
  last: number;
}

export type SrsStore = Record<string, CardState>;

const DAY = 86_400_000;
/** A lapsed card comes back inside the same sitting, not tomorrow. */
const RELEARN_MS = 10 * 60_000;

export function newCard(now: number): CardState {
  return { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now, last: 0 };
}

/**
 * Grade a card. `correct` is the only input, because that is the only signal a
 * multiple-choice question actually gives us.
 */
export function grade(card: CardState, correct: boolean, now: number): CardState {
  if (!correct) {
    return {
      ease: Math.max(1.3, card.ease - 0.25),
      interval: 0,
      reps: 0,
      lapses: card.lapses + (card.reps > 0 ? 1 : 0),
      due: now + RELEARN_MS,
      last: now,
    };
  }

  const reps = card.reps + 1;
  // The first two successes use fixed steps; SM-2 only multiplies from the third.
  const interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(card.interval * card.ease);

  return {
    ease: Math.min(2.8, card.ease + 0.1),
    interval,
    reps,
    lapses: card.lapses,
    due: now + interval * DAY,
    last: now,
  };
}

export function load(): SrsStore {
  try {
    const raw = localStorage.getItem(SRS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { v?: number; cards?: SrsStore };
    return parsed.v === SRS_VERSION && parsed.cards ? parsed.cards : {};
  } catch {
    return {};
  }
}

export function save(cards: SrsStore): void {
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify({ v: SRS_VERSION, cards }));
  } catch {
    // Storage disabled or full. Reviewing still works for this session.
  }
}

export interface Queue<T> {
  due: T[];
  fresh: T[];
  later: number;
}

/**
 * Split a card list into what to study now.
 *
 * Due cards are interleaved across modules rather than grouped. Blocking by
 * family makes answers feel easy for the wrong reason; the hard part of this
 * material is telling AU-11 from AU-12, and interleaving is what trains that.
 */
export function buildQueue<T extends { id: string; module: string }>(
  cards: T[],
  store: SrsStore,
  now: number,
  newLimit = NEW_PER_SESSION,
): Queue<T> {
  const due: T[] = [];
  const fresh: T[] = [];
  let later = 0;

  for (const c of cards) {
    const s = store[c.id];
    if (!s) fresh.push(c);
    else if (s.due <= now) due.push(c);
    else later++;
  }

  return { due: interleave(due), fresh: interleave(fresh).slice(0, newLimit), later };
}

/** Round-robin by module so consecutive cards rarely share one. */
export function interleave<T extends { module: string }>(items: T[]): T[] {
  const buckets = new Map<string, T[]>();
  for (const i of items) {
    if (!buckets.has(i.module)) buckets.set(i.module, []);
    buckets.get(i.module)!.push(i);
  }
  const lists = [...buckets.values()];
  const out: T[] = [];
  let n = 0;
  while (out.length < items.length) {
    const list = lists[n % lists.length];
    if (list.length > 0) out.push(list.shift()!);
    n++;
    if (n > items.length * lists.length + lists.length) break;
  }
  return out;
}

/** Cards due at or before `now`, for the badge in the navigation. */
export function dueCount(store: SrsStore, now: number): number {
  return Object.values(store).filter((s) => s.due <= now).length;
}

export interface Retention {
  seen: number;
  learning: number;
  young: number;
  mature: number;
}

/** Mature is the usual SRS threshold of a 21-day interval. */
export function retention(store: SrsStore): Retention {
  const v = Object.values(store);
  return {
    seen: v.length,
    learning: v.filter((s) => s.interval === 0).length,
    young: v.filter((s) => s.interval > 0 && s.interval < 21).length,
    mature: v.filter((s) => s.interval >= 21).length,
  };
}
