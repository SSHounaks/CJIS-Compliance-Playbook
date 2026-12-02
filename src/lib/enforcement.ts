import priorities from '@/data/priorities.json';
import { SITE } from '@/lib/site';

/**
 * Whether a control binds, and how many do.
 *
 * Single source of truth. The same rule was written out in three places and
 * the counts it produces were additionally hardcoded into page copy, so a
 * future revision of priorities.json would have silently left the prose
 * saying something the data no longer supported.
 */

export interface PriorityRow {
  id: string;
  name: string;
  enhancements: string;
  priority: string;
  existing: boolean;
}

export const ROWS = priorities as PriorityRow[];

export const ZERO_CYCLE_END = Date.parse(`${SITE.zeroCycle.end}T00:00:00Z`);

/** The moment this build was produced, used as the default "now". */
export const BUILT_AT = Date.parse(
  // Astro has no build-time clock helper, and Date.now() at module scope runs
  // once per build, which is exactly what we want here.
  new Date().toISOString(),
);

/** True once the zero-cycle has closed and Priority 2 to 4 are sanctionable. */
export function zeroCycleEnded(asOf: number = BUILT_AT): boolean {
  return asOf >= ZERO_CYCLE_END;
}

/**
 * A control binds if it is a v5.9 carryover or Priority 1.
 *
 * After the zero-cycle closes on 2027-09-30 that distinction disappears and
 * every row is sanctionable, so the test is deliberately date-aware rather
 * than frozen at the rule that happens to apply today.
 */
export function isInForce(r: PriorityRow, asOf: number = BUILT_AT): boolean {
  if (zeroCycleEnded(asOf)) return true;
  return r.existing || r.priority === 'P1';
}

export interface Totals {
  total: number;
  inForce: number;
  zeroCycle: number;
  p1: number;
  ended: boolean;
}

export function priorityTotals(asOf: number = BUILT_AT): Totals {
  const inForce = ROWS.filter((r) => isInForce(r, asOf));
  return {
    total: ROWS.length,
    inForce: inForce.length,
    zeroCycle: ROWS.length - inForce.length,
    p1: ROWS.filter((r) => r.priority === 'P1').length,
    ended: zeroCycleEnded(asOf),
  };
}

/** Per-family counts, for the navigation rail and the register. */
export function familyCounts(code: string, asOf: number = BUILT_AT) {
  const own = ROWS.filter((r) => r.id.startsWith(`${code}-`));
  return { total: own.length, inForce: own.filter((r) => isInForce(r, asOf)).length };
}
