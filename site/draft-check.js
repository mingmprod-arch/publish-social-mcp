function draftIssue(ig, caption, image) {
  const limit = ig ? 2200 : 5000;
  if (!caption.trim()) return '請填文案 · Add a caption';
  if (Array.from(caption).length > limit) return '文案太長 · Maximum ' + limit;
  if (!image && !ig) return '';
  try {
    if (/^https:\/\/[a-zA-Z0-9.-]+\/[^\s?#]+\.jpe?g$/.test(image)
        && !image.includes('\\') && new URL(image).hostname) return '';
  } catch {}
  return '請用公開 HTTPS 圖片網址，以小寫 .jpg 或 .jpeg 結尾，唔加參數 · Use a plain HTTPS JPEG URL';
}
