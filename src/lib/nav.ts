import { getCollection } from 'astro:content';
import outline from '@/data/outline.json';
import { familyCounts, priorityTotals as totals } from '@/lib/enforcement';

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

      const fc = group.part === 'family' ? familyCounts(item.ref) : undefined;
      const counts = fc && fc.total > 0 ? fc : undefined;

      return {
        ...item,
        moduleId: match?.id,
        enforcement: match?.data.enforcement,
        counts,
      };
    }),
  }));
}

/** Re-exported so callers have one import for navigation and counts. */
export const priorityTotals = totals;
