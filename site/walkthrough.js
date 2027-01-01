'use strict';
const byId = id => document.getElementById(id);
const caption = byId('caption'), platform = byId('platform');
const translations = [...document.querySelectorAll('[data-en]')].map(node => [node, node.textContent]);
const sample = [caption.value, 'Print your own postcard at our studio this Saturday.'];
const messages = {
  draft: ['未預覽', 'Preview pending'],
  changed: ['內容已改，請重新預覽', 'Draft changed. Preview again.'],
  invalid: ['請填寫文案，留意字數上限', 'Enter a caption within the character limit.'],
  review: ['請核對帳戶、文字同圖片', 'Check the account, caption and artwork.'],
  approved: ['模擬確認完成 · 冇發帖', 'Review complete. Nothing was posted.'],
  revise: ['已退回，修改後再預覽', 'Returned for edits. Preview again when ready.']
};
let language = 0, stage = 'draft', snapshot = null;
function drawSample() {
  const ig = platform.value === 'ig';
  byId('target').textContent = ig ? 'Instagram Pro · @sample_studio' : 'Facebook Page · Sample Studio';
  byId('media').textContent = ['示範插圖 · 最多 ', 'Sample artwork · Limit '][language] + (ig ? '2,200' : '5,000') + [' 字', ' characters'][language];
  byId('status').textContent = messages[stage][language];
  byId('approve').disabled = stage !== 'review';
  byId('revise').disabled = !snapshot;
  byId('copy').textContent = snapshot ? snapshot.caption : '';
}
function discardSample(reason) {
  snapshot = null;
  stage = reason;
  drawSample();
}
platform.onchange = caption.oninput = () => discardSample('changed');
byId('preview').onclick = () => {
  if (!caption.value.trim() || Array.from(caption.value).length > (platform.value === 'ig' ? 2200 : 5000)) {
    discardSample('invalid');
    caption.focus();
    return;
  }
  snapshot = {caption: caption.value, platform: platform.value};
  stage = 'review';
  drawSample();
  byId('approve').focus();
};
byId('approve').onclick = () => {
  if (stage !== 'review') return;
  if (snapshot.caption !== caption.value || snapshot.platform !== platform.value) return discardSample('changed');
  stage = 'approved';
  drawSample();
};
byId('revise').onclick = () => {
  discardSample('revise');
  caption.focus();
};
byId('reset').onclick = () => {
  platform.value = 'fb';
  caption.value = sample[language];
  discardSample('draft');
};
byId('locale').onclick = () => {
  const useSample = caption.value === sample[language];
  language = 1 - language;
  document.documentElement.lang = language ? 'en' : 'zh-HK';
  byId('locale').textContent = language ? '繁中' : 'English';
  for (const [node, zh] of translations) node.textContent = language ? node.dataset.en : zh;
  if (useSample) {
    caption.value = sample[language];
    discardSample('draft');
  } else drawSample();
};
drawSample();
