const copyCheck = document.querySelector('[data-copy-check]');
if (copyCheck && navigator.clipboard?.writeText) {
  copyCheck.hidden = false;
  copyCheck.addEventListener('click', async () => {
    const status = copyCheck.nextElementSibling;
    try {
      await navigator.clipboard.writeText(document.getElementById('check-first').textContent);
      status.textContent = 'Copied. Paste into your assistant.';
    } catch {
      status.textContent = 'Select and copy the text above.';
    }
  });
}
