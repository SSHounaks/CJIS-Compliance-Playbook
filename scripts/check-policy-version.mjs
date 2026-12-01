#!/usr/bin/env node
/**
 * Detect a new CJIS Security Policy release.
 *
 * A stale compliance reference is worse than no reference, and nothing about
 * this site would visibly break if the FBI published v6.2 tomorrow. This
 * fetches the resource centre, looks for a policy PDF link newer than the one
 * we ship, and fails if it finds one.
 *
 * Run: bun run check-version
 * In CI it runs on a schedule and opens nothing automatically; a failed run is
 * the signal.
 */

const CURRENT = { version: '6.1', published: '20260625' };
const RESOURCE_CENTRE = 'https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center';

const LINK = /cjis[_-]security[_-]policy[_-]v(\d+)-(\d+)[_-](\d{8})\.pdf/gi;

function newer(major, minor, stamp) {
  const [cMajor, cMinor] = CURRENT.version.split('.').map(Number);
  if (major !== cMajor) return major > cMajor;
  if (minor !== cMinor) return minor > cMinor;
  return stamp > CURRENT.published;
}

let html;
try {
  const res = await fetch(RESOURCE_CENTRE, {
    headers: { 'User-Agent': 'cjis-compliance-playbook version check' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) {
    console.log(`Could not read the resource centre: HTTP ${res.status}.`);
    console.log('Not treating an unreachable page as a new release.');
    process.exit(0);
  }
  html = await res.text();
} catch (e) {
  // A network failure is not evidence of anything. Do not fail the build on it.
  console.log(`Could not reach the resource centre: ${e.message}`);
  process.exit(0);
}

const found = new Map();
for (const m of html.matchAll(LINK)) {
  found.set(`${m[1]}.${m[2]}-${m[3]}`, {
    major: Number(m[1]),
    minor: Number(m[2]),
    stamp: m[3],
    href: m[0],
  });
}

if (found.size === 0) {
  console.log('No policy PDF link matched the expected filename pattern.');
  console.log('That may mean the page changed shape rather than the policy changing.');
  process.exit(0);
}

console.log(`Shipping v${CURRENT.version} (${CURRENT.published}).`);
console.log(`Found on the resource centre: ${[...found.keys()].join(', ')}`);

const newReleases = [...found.values()].filter((f) => newer(f.major, f.minor, f.stamp));

if (newReleases.length === 0) {
  console.log('Up to date.');
  process.exit(0);
}

console.log('');
for (const r of newReleases) {
  console.log(`::error::A newer policy exists: v${r.major}.${r.minor} dated ${r.stamp} (${r.href})`);
}
console.log('');
console.log('To update: replace public/source/cjis-security-policy-v6.1.pdf, re-run the');
console.log('extraction in ~/cjis-study, and regenerate priorities.json, locator.json,');
console.log('graph.json, glossary.json and marking-discrepancies.json. Then diff them:');
console.log('the control rows that changed status are what readers most need told.');
process.exit(1);
