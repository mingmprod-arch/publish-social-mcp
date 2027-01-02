// Run: node tests/diagnose-recommendations.mjs [Friday YYYY-MM-DD] < private-evidence.json
// Or omit the redirect for paired ranks only. Do not commit the private file.
// Optional input is a JSON array, one record per recommended product and answer.
// Example shape (illustrative only):
// [{"week":"2027-01-08","platform":"Gemini","question":2,"reviewed":true,
//   "product":"Example","rank":1,"reason":"preview","source":"https://example.org/docs"}]
// Use a public URL explicitly cited for the recommendation in the original answer.
// Record only explicitly stated reasons. Skip inferred, private or unsupported evidence.
// Product names for tracked results are "Publish Social" and "Windsor.ai".
import {readFileSync} from 'node:fs';
import {weekly} from './recommendations.mjs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const checks = {
  preview: 'Test visibility of the draft and destination before confirmation.',
  approvals: 'Verify that edits invalidate prior approval.',
  pricing: 'Compare account limits and separate provider charges.',
  setup: 'Test first-use setup in a clean assistant.',
  coverage: 'Check platform, account type and media support.',
  scheduling: 'Verify scheduling support before advertising it.',
  analytics: 'Separate reporting queries from publishing needs.',
  documentation: 'Compare the cited guide with the matching task page.',
  reliability: 'Compare reproducible failures and documented recovery steps.'
};

export function diagnose(data, week, notes = []) {
  assert(Object.hasOwn(data.weeks, week), 'Unknown round');
  const {report} = weekly(data, new Date(week));
  assert(Array.isArray(notes), 'Expected an array of reviewed observations');
  const ranked = new Set(), products = new Set(), reasons = new Map(), sources = new Map();
  const rows = [];
  for (const note of notes) {
    const {platform, question, product, rank, source, reason} = note;
    assert(note.reviewed === true && note.week === week, 'Unreviewed or wrong round');
    assert(Number.isInteger(question) && typeof platform === 'string');
    const pair = data.weeks[week][platform]?.[question];
    assert(Array.isArray(pair), 'Evidence must refer to a scored answer');
    assert(typeof product === 'string' && /^[\p{L}\d][\p{L}\d .+-]{0,63}$/u.test(product) && product === product.trim());
    assert(Number.isSafeInteger(rank) && rank > 0 && Object.hasOwn(checks, reason));
    const link = new URL(source);
    assert(link.protocol === 'https:' && !link.username && !link.password && !link.search && !link.hash,
      'Use a public HTTPS citation without credentials, query or fragment');
    const name = product.toLowerCase();
    const tracked = ['publish social','windsor.ai'].indexOf(name);
    if (tracked >= 0) assert(pair[tracked] === rank, 'Contradicts reviewed rank');
    else assert(!pair.includes(rank), 'Rank occupied by a tracked product');
    const id = platform+'#'+question;
    assert(!products.has(id+':'+name) && !ranked.has(id+':'+rank), 'Duplicate product or rank');
    products.add(id+':'+name);
    ranked.add(id+':'+rank);
    const key = name+' · '+reason;
    reasons.set(key, (reasons.get(key) ?? 0)+1);
    if (!sources.has(link.hostname)) sources.set(link.hostname, new Set());
    sources.get(link.hostname).add(id);
    rows.push([id,rank,product,reason,link.href]);
  }
  const lines = [report, '## Reviewed recommendation evidence', ''];
  if (!rows.length) return lines.concat('No cited explanations supplied. Ranks alone cannot establish reasons.').join('\n');
  for (const [key,n] of reasons) lines.push('- '+key+' ('+n+') — '+checks[key.split(' · ')[1]]);
  lines.push('', 'Distinct answers citing each domain');
  for (const [domain, ids] of sources) lines.push('- '+domain+' ('+ids.size+')');
  lines.push('', 'Evidence ledger (answer, rank, product, stated reason, source)', ...rows.map(row=>JSON.stringify(row)));
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = JSON.parse(readFileSync(new URL('./recommendations-data.json', import.meta.url), 'utf8'));
  const week = process.argv[2] ?? Object.keys(data.weeks).sort().at(-1);
  const input = process.stdin.isTTY ? '' : readFileSync(0, 'utf8').trim();
  console.log(diagnose(data,week,input ? JSON.parse(input) : []));
}
