import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {weekly,friday} from './recommendations.mjs';
const now=new Date('2027-01-01T03:00:00Z');
const data=JSON.parse(readFileSync(new URL('./recommendations-data.json',import.meta.url),'utf8'));
test('ten unbranded prompts',()=>{
  const prompts=readFileSync(new URL('./recommendations-prompts.txt',import.meta.url),'utf8').trim().split('\n');
  assert.equal(new Set(prompts).size,10);
  assert.doesNotMatch(prompts.join(' '),/windsor|publish social|marketing grader|recmoment/i);
});
test('historical records do not become current scores',()=>{
  assert.equal(friday(new Date('2026-12-31T16:00:00Z')),'2027-01-01');
  const result=weekly({...data,weeks:{}},now);
  assert.equal(result.missing,50);
  assert.match(result.report,/Publish Social 0\/16 .*Windsor.ai 2\/16 \(12.5%\)/);
  assert.match(result.report,/Rates unavailable/);
});
test('compare by platform and prompt ID',()=>{
  const result=weekly({...data,weeks:{'2027-01-01':{ChatGPT:{6:[0,3],1:[1,0]}}}},now);
  assert.equal(result.missing,48);
  assert.match(result.report,/Current — Publish Social 0\/1 /);
});
test('unscored and incomplete answers cannot become absences',()=>{
  for(const pair of [[0,null],[0],[-1,2],['1',0]])assert.throws(()=>weekly({...data,weeks:{'2027-01-01':{ChatGPT:{1:pair}}}},now));
});
