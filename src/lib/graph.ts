import graphData from '@/data/graph.json';

export interface GraphNode {
  name: string;
  adopted: boolean;
  out: string[];
  in: string[];
}

const graph = graphData as Record<string, GraphNode>;

export function node(id: string): GraphNode | undefined {
  return graph[id];
}

/** Family code of a control id, e.g. 'AC' for 'AC-2(5)'. */
export const familyOf = (id: string) => id.slice(0, 2);

const byNum = (a: string, b: string) =>
  a.slice(0, 2).localeCompare(b.slice(0, 2)) ||
  Number(a.split('-')[1]) - Number(b.split('-')[1]);

/**
 * How a family connects to the rest of the policy.
 *
 * The source prints `Related Controls:` under each control, which is the
 * forward direction only. The reverse is the more useful one in practice:
 * "who else depends on this" is the question an assessor asks, and the
 * document never answers it directly.
 */
export function familyEdges(family: string) {
  const own = Object.keys(graph).filter((id) => familyOf(id) === family);

  const outward = new Map<string, Set<string>>();
  const inward = new Map<string, Set<string>>();

  for (const id of own) {
    for (const dst of graph[id]?.out ?? []) {
      if (familyOf(dst) === family) continue;
      if (!outward.has(familyOf(dst))) outward.set(familyOf(dst), new Set());
      outward.get(familyOf(dst))!.add(dst);
    }
    for (const src of graph[id]?.in ?? []) {
      if (familyOf(src) === family) continue;
      if (!inward.has(familyOf(src))) inward.set(familyOf(src), new Set());
      inward.get(familyOf(src))!.add(src);
    }
  }

  const shape = (m: Map<string, Set<string>>) =>
    [...m.entries()]
      .map(([fam, ids]) => ({ family: fam, ids: [...ids].sort(byNum) }))
      .sort((a, b) => b.ids.length - a.ids.length || a.family.localeCompare(b.family));

  return {
    outward: shape(outward),
    inward: shape(inward),
    /** Controls in this family that nothing else points at. */
    orphans: own.filter((id) => (graph[id]?.in ?? []).length === 0).sort(byNum),
    /** The most depended-on controls in this family. */
    hubs: own
      .map((id) => ({ id, count: (graph[id]?.in ?? []).length }))
      .filter((h) => h.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3),
  };
}

/** Controls the policy cross-references but does not adopt. */
export function notAdopted(): string[] {
  return Object.keys(graph)
    .filter((id) => !graph[id].adopted)
    .sort(byNum);
}
