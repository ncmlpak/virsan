// Mobile menu button and text-size button
(() => {
  const bar = document.querySelector('.bar'), nav = bar.querySelector('nav'), lang = document.getElementById('lang');
  const make = id => Object.assign(document.createElement('button'), { id, type: 'button' });
  const size = make('sizeBtn'), menu = make('menuBtn'), tools = document.createElement('div');
  tools.className = 'tools';
  tools.append(size, lang, menu);
  bar.insertBefore(tools, nav);

  const root = document.documentElement;
  function labels() {
    const ur = root.lang === 'ur';
    const open = nav.classList.contains('open');
    menu.textContent = open ? '✕' : '☰';
    menu.setAttribute('aria-label', open ? (ur ? 'مینیو بند کریں' : 'Close menu') : (ur ? 'مینیو' : 'Menu'));
    const big = root.classList.contains('big');
    size.textContent = big ? 'A−' : 'A+';
    size.setAttribute('aria-label', big ? 'Smaller text' : 'Larger text');
    menu.setAttribute('aria-expanded', nav.classList.contains('open'));
  }
  menu.addEventListener('click', () => { nav.classList.toggle('open'); labels(); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); labels(); } });
  size.addEventListener('click', () => {
    const big = root.classList.toggle('big');
    try { localStorage.setItem('big', big ? '1' : ''); } catch (e) {}
    labels();
  });
  try { if (localStorage.getItem('big')) root.classList.add('big'); } catch (e) {}
  new MutationObserver(labels).observe(root, { attributes: true, attributeFilter: ['lang'] });
  labels();
})();
