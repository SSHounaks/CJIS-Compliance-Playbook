import { getCollection } from 'astro:content';
import outline from '@/data/outline.json';
import priorities from '@/data/priorities.json';

type PriorityRow = { id: string; priority: string; existing: boolean };

export interface OutlineItem {
  ref: string;
  label: string;
  start: number;
  end: number;
  /** Set when a module has been written for this part of the document. */
  moduleId?: string;
  /** Enforcement summary, derived for families from the priority table. */
  enforcement?: string;
  /** In-force / total control counts, families only. */
  counts?: { inForce: number; total: number };
}

export interface OutlineGroup {
  group: string;
  part: string;
  items: OutlineItem[];
}

/** A control row binds today if it is a v5.9 carryover or Priority 1. */
const isInForce = (r: PriorityRow) => r.existing || r.priority === 'P1';

/**
 * The document outline, with written modules attached.
 *
 * The rail deliberately shows every part of the instrument, including parts
 * with no module yet. A reader should be able to see the shape of all 473
 * pages from any page, not just the pieces that happen to be written.
 */
export async function getOutline(): Promise<OutlineGroup[]> {
  const modules = await getCollection('modules');

  return (outline as OutlineGroup[]).map((group) => ({
    ...group,
    items: group.items.map((item): OutlineItem => {
      // Exact match on outlineRef. Inferring from `covers` silently failed for
      // refs like '1-2' that no section number starts with.
      const match = modules.find(
        (m) => m.data.outlineRef === item.ref || m.data.alsoCovers.includes(item.ref),
      );

      const rows = (priorities as PriorityRow[]).filter((r) => r.id.startsWith(`${item.ref}-`));
      const counts =
        group.part === 'family' && rows.length > 0
          ? { inForce: rows.filter(isInForce).length, total: rows.length }
          : undefined;

      return {
        ...item,
        moduleId: match?.id,
        enforcement: match?.data.enforcement,
        counts,
      };
    }),
  }));
}

/** Totals for the whole instrument, used on the overview. */
export function priorityTotals() {
  const rows = priorities as PriorityRow[];
  const inForce = rows.filter(isInForce);
  return {
    total: rows.length,
    inForce: inForce.length,
    zeroCycle: rows.length - inForce.length,
    p1: rows.filter((r) => r.priority === 'P1').length,
  };
}
