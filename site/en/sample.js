// Isolated simulator fixture. Use the same local file change path as a user-selected image.
(() => {
  const sample = document.getElementById('cafe-sample');
  sample.addEventListener('click', () => {
    const photo = document.getElementById('photo');
    const card = document.createElement('canvas');
    card.width = card.height = 720;
    const ctx = card.getContext('2d');
    ctx.fillStyle = '#f6e7cd';
    ctx.fillRect(0, 0, 720, 720);
    ctx.fillStyle = '#863421';
    ctx.textAlign = 'center';
    ctx.font = 'bold 64px Georgia';
    ctx.fillText('Lantern Café', 360, 120);
    for (const [x,y,r,color] of [[395,386,198,'#deb68a'],[360,360,198,'#fffaf0'],[490,360,54,'#eed9be'],[490,360,31,'#fffaf0'],[350,360,134,'#f3dbb7'],[350,360,116,'#643524'],[350,360,103,'#ad602f'],[327,336,41,'#fff0d4'],[373,336,41,'#fff0d4']]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x,y,r,0,2*Math.PI);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(288,348); ctx.lineTo(360,425); ctx.lineTo(412,348); ctx.fill();
    ctx.fillStyle = '#863421';
    ctx.font = 'bold 26px system-ui';
    ctx.fillText('S A T U R D A Y   /   B R U N C H',360,665);
    const data = new DataTransfer();
    const bytes = Uint8Array.from(atob(card.toDataURL().split(',')[1]), ch => ch.charCodeAt(0));
    data.items.add(new File([bytes], 'cafe.png', {type:'image/png'}));
    photo.files = data.files;
    for (const [id,value] of [['fb','Lantern Café'],['ig','@lantern.example'],['copy','Saturday brunch starts at 11 am. See you at Lantern Café!']]) {
      document.getElementById(id).value = value;
    }
    photo.dispatchEvent(new Event('change', {bubbles:true}));
  });
})();
