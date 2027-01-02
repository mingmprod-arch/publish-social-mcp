const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
let rows = [];
const run = {}, results = {replaceChildren(){rows=[]},append(item){rows.push(item.textContent)}};
const ctx = vm.createContext({URL,document:{getElementById:id=>({run,results})[id],createElement:()=>({})}});
for(const path of ['site/draft-check.js','site/en/preflight.js']) vm.runInContext(fs.readFileSync(path,'utf8'),ctx);
for(let i=0;i<2;i++){
 run.onclick();
 assert.equal(rows.length,6);
 for(const row of rows) assert.match(row,/ — Match$/);
}
console.log('6 preflight examples passed twice');
