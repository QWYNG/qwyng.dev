// 記事内の画像をクリックで拡大する。リンク付きの画像は対象外
const dialog = document.createElement('dialog');
dialog.className = 'zoom';
dialog.setAttribute('aria-label', '拡大画像');
const large = document.createElement('img');
dialog.append(large);
document.body.append(dialog);
dialog.addEventListener('click', () => dialog.close());

for (const img of document.querySelectorAll('.prose img')) {
  if (img.closest('a')) continue;
  img.classList.add('zoomable');
  img.addEventListener('click', () => {
    large.srcset = img.srcset;
    large.sizes = '100vw';
    large.src = img.src;
    large.alt = img.alt;
    dialog.showModal();
  });
}
