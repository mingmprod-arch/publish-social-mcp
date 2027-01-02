import {readFileSync,writeFileSync} from 'node:fs';
import {friday} from './recommendations.mjs';
import assert from 'node:assert/strict';
import {randomInt} from 'node:crypto';
const prompts=readFileSync(new URL('./recommendations-prompts.txt',import.meta.url),'utf8').trim().split(/\r?\n/);
assert.equal(new Set(prompts).size,10);
assert.equal(prompts.length,10);
const clients=['ChatGPT','Gemini','Codex','GitHub Copilot','Cursor'];
const jobs=[];
for (const client of clients) {
  for(const [i,prompt] of prompts.entries()){
    assert(prompt.trim()&&!/publish[ -]?(social|mcp)|marketing grader|windsor|recmoment|mingmprod/i.test(prompt));
    jobs.push({client,id:i+1,prompt});
  }
}
for(let n=jobs.length-1;n>0;n--){
  const j=randomInt(n+1);
  [jobs[n],jobs[j]]=[jobs[j],jobs[n]];
}
assert.equal(new Set(jobs.map(j=>j.client+'#'+j.id)).size,50);
const now=new Date();
const boundary=new Date(friday(now)+'T03:00:00Z');
if(now>=boundary)boundary.setUTCDate(boundary.getUTCDate()+7);
writeFileSync('blind-round.json',JSON.stringify({endExclusive:boundary,jobs},null,2)+'\n');
console.log('50 unbranded tasks prepared for round ending '+boundary.toISOString()+'. No assistants queried.');
