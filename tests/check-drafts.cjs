const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
for(const page of ['review','try']){
 const d={},ctx=vm.createContext({document:{getElementById:id=>d[id]},URL});
 const html=fs.readFileSync('site/'+page+'.html','utf8');
 for(const [,id] of html.matchAll(/id="([\w-]+)"/g)) d[id]={value:'',addEventListener(){}};
 for(const [,script] of html.matchAll(/<script src="([\w.-]+)"/g))vm.runInContext(fs.readFileSync('site/'+script,'utf8'),ctx);
 const jpg='https://example.org/a.jpg';
 for(const [ig,text,image,ok] of [[false,'OK','',true],[false,' ','',false],[false,'a'.repeat(5001),'',false],[true,'OK','',false],[true,'🌷'.repeat(2200),jpg,true],[true,'🌷'.repeat(2201),jpg,false],[true,'OK',jpg+'?x',false],[true,'OK',jpg+'.PNG',false],[true,'OK',jpg.toUpperCase(),false],[true,'OK','https://u:p@example.org/a.jpg',false]]){
  d.caption.value=text;
  if(page==='review'){
   d.platform.value=ig?'Instagram Professional':'Facebook Page';d.account.value='Sample';d.media.value=image;
   d.who.checked=d.what.checked=true;d.what.onchange();assert.equal(!d.next.disabled,ok);
   d.draft.oninput();assert(d.next.disabled&&!d.who.checked);
  }else{
   d.channel.value=ig?'ig':'fb';d.image.value=image;ctx.renderPreview();assert.equal(!d.copy.disabled,ok);
  }
 }
 console.log(page,'10 cases passed');
}
