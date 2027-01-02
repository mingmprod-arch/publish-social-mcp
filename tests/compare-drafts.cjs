const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('site/en/compare-drafts.html','utf8');
assert.ok(html.includes("connect-src 'none'"));
const nodes=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],{value:'example',removeAttribute(){},decode:async()=>{}}]));
const {photo,review,status,first,second,copy}=nodes;
let count=0;
vm.runInNewContext(fs.readFileSync('site/en/compare-drafts.js','utf8'),{document:{getElementById:id=>nodes[id]},URL:{createObjectURL:()=>String(++count),revokeObjectURL(){}}});
(async()=>{
assert.ok(review.disabled);
photo.files=[{size:100,type:'image/jpeg'}];
await photo.onchange();
assert.equal(first.src,second.src);assert.equal(first.hidden,false);
for(const key of ['fb','ig','copy','photo']){
 review.onclick();assert.match(status.textContent,/Reviewed locally/);
 if(key==='photo')await photo.onchange();else nodes[key].oninput();
 assert.match(status.textContent,/Review required/);
}
copy.value='🌷'.repeat(2201);copy.oninput();assert.ok(review.disabled);
copy.value='hello';copy.oninput();first.decode=async()=>{throw Error()};
await photo.onchange();assert.ok(first.hidden&&second.hidden&&review.disabled);
nodes.clear.onclick();assert.equal(copy.value,'');console.log('pair tests passed');
})().catch(e=>{console.error(e);process.exitCode=1});
