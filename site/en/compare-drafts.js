'use strict';
const el = id => document.getElementById(id);
let photoURL = '', ready = false;
function updateDraftPair() {
  const text = el('copy').value, n = Array.from(text).length;
  el('page').textContent = el('fb').value;
  el('handle').textContent = el('ig').value;
  el('before').textContent = el('after').textContent = text;
  el('fc').textContent = n + ' / 5000';
  el('ic').textContent = n + ' / 2200';
  const issue = !text.trim() || !el('fb').value.trim() || !el('ig').value.trim()
    ? 'Check both destinations and the caption.' : n > 2200 ? 'Shorten the Instagram caption.'
    : !ready ? 'Choose a valid photo to review both drafts.' : '';
  el('review').disabled = !!issue;
  el('status').textContent = issue || 'Review required · 請核對兩個帳戶、相片同文案';
}
function resetDraftPhoto() {
  ready = false;
  for (const img of [el('first'),el('second')]) {
    img.hidden = true;
    img.removeAttribute('src');
  }
  if (photoURL) URL.revokeObjectURL(photoURL);
  photoURL = '';
  updateDraftPair();
}
for (const id of ['fb','ig','copy']) el(id).oninput = updateDraftPair;
el('photo').onchange = async () => {
  resetDraftPhoto();
  const file = el('photo').files[0];
  if (!file || file.size > 10000000 || !['image/jpeg','image/png','image/webp'].includes(file.type)) return;
  const url = photoURL = URL.createObjectURL(file);
  const imgs = [el('first'),el('second')];
  try {
    await Promise.all(imgs.map(img => { img.src = url; return img.decode(); }));
    if (photoURL !== url) return;
    imgs.forEach(img => { img.hidden = false; });
    ready = true;
    updateDraftPair();
  } catch {
    if (photoURL === url) resetDraftPhoto();
  }
};
el('review').onclick = () => {
  if (el('review').disabled) return;
  el('status').textContent = 'Reviewed locally · 已核對，未發佈';
  el('review').disabled = true;
};
el('clear').onclick = () => {
  for (const id of ['fb','ig','copy','photo']) el(id).value = '';
  resetDraftPhoto();
};
updateDraftPair();
