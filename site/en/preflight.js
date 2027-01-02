const examples = [
 ['Facebook Page · text only',false,'Opening Saturday','',true],
 ['Facebook Page · blank caption',false,' ','',false],
 ['Instagram · missing photo',true,'花店開幕','',false],
 ['Instagram · plain JPEG address',true,'花店開幕','https://example.org/shop.jpg',true],
 ['Instagram · URL with query',true,'花店開幕','https://example.org/shop.jpg?v=2',false],
 ['Instagram · 2,201 characters',true,'🌷'.repeat(2201),'https://example.org/shop.jpg',false]
];
const results = document.getElementById('results');
document.getElementById('run').onclick = () => {
 results.replaceChildren();
 for (const [name,ig,text,url,expected] of examples) {
  const issue = draftIssue(ig,text,url);
  const item = document.createElement('li');
  item.textContent = [name,expected?'Expected accept':'Expected block',issue||'Accepted',(!issue===expected)?'Match':'Mismatch'].join(' — ');
  results.append(item);
 }
};
