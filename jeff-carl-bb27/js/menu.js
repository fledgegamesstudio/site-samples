// The phone menu is a plain <details>: it opens and closes with scripts off. This adds what a menu over the page needs:
// Escape closes it and gives the button the focus back; a tap outside, Tab past the last link or a chosen link closes it.
(() => {
  const menu = document.querySelector('details.menu');
  if (!menu) return;
  const button = menu.querySelector('summary');
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; button.focus(); }
  });
  menu.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
})();
