import {readFileSync,appendFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const platforms=['ChatGPT','Gemini','Codex','GitHub Copilot','Cursor'];
const day=86400000;
export function friday(now) {
  const hk=new Date(+now+8*3600000);
  return new Date(+hk-(hk.getUTCDay()+2)%7*day).toISOString().slice(0,10);
}

function pairs(group) {
  const rows=new Map();
  assert(group && typeof group==='object' && !Array.isArray(group),'Invalid week');
  for(const [platform,answers] of Object.entries(group)) {
    assert(platforms.includes(platform),'Unknown platform');
    assert(answers && typeof answers==='object' && !Array.isArray(answers),'Invalid platform records');
    for(const [q,pair] of Object.entries(answers)) {
      assert(/^(?:[1-9]|10)$/.test(q),'Unknown prompt');
      assert(Array.isArray(pair) && pair.length===2 &&
        pair.every(x=>Number.isSafeInteger(x)&&x>=0),'Both ranks required');
      rows.set(platform+'#'+q,pair);
    }
  }
  return rows;
}

function rates(rows) {
  if(!rows.size)return 'No verified pairs. Rates unavailable.';
  return ['Publish Social','Windsor.ai'].map((brand,i)=>{
    const ranks=Array.from(rows.values(),pair=>pair[i]);
    const n=ranks.filter(x=>x>0).length;
    return brand+' '+n+'/'+rows.size+' ('+(100*n/rows.size).toFixed(1)+'%), first '+ranks.filter(x=>x===1).length;
  }).join(' · ');
}

export function weekly(data,now=new Date()) {
  const date=friday(now);
  const prior=friday(new Date(+now-7*day));
  const baseline=pairs(data.baseline);
  const weeks=new Map();
  assert(data.weeks && typeof data.weeks==='object' && !Array.isArray(data.weeks));
  for(const [stamp,answers] of Object.entries(data.weeks)) {
    assert(/^\d{4}-\d{2}-\d{2}$/.test(stamp) && friday(new Date(stamp))===stamp,'Expected Friday date');
    weeks.set(stamp,pairs(answers));
  }
  const current=weeks.get(date)??new Map();
  const lines=['# AI recommendations · Friday '+date+' HKT','',
    'Verified pairs '+current.size+'/50. Missing responses are excluded.',rates(current),'',
    '| Platform | Paired results | Missing prompt IDs |','|---|---|---|'];
  for(const p of platforms) {
    const matched=new Map(),missing=[];
    for(let q=1;q<=10;q++){
      const key=p+'#'+q;
      if(current.has(key)) matched.set(key,current.get(key));
      else missing.push(q);
    }
    lines.push('| '+p+' | '+rates(matched)+' | '+(missing.join(', ')||'None')+' |');
  }
  lines.push('','## Historical baseline (mixed dates)','',rates(baseline));
  for(const [label,reference] of [['Prior Friday '+prior,weeks.get(prior)],['Baseline',baseline]]) {
    const same=new Map([...current].filter(([k])=>reference?.has(k)));
    const then=new Map([...same.keys()].map(k=>[k,reference.get(k)]));
    lines.push('','### '+label+' · matched platform and prompt only','',
      same.size?'Earlier — '+rates(then)+'\n\nCurrent — '+rates(same):'No comparable answers.');
  }
  lines.push('','Only reviewed ranks supplied to the tracker are counted. This job does not query assistants. No causal inference.','');
  return {report:lines.join('\n'),missing:50-current.size};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
  const data=JSON.parse(readFileSync(new URL('./recommendations-data.json',import.meta.url),'utf8'));
  const {report,missing}=weekly(data);
  console.log(report);
  if(process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
  if(missing)console.log('::warning::'+missing+' pairs missing. See the weekly job summary for coverage.');
}
