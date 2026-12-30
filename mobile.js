// Mobile menu button
(() => {
  const bar = document.querySelector('.bar'), nav = bar.querySelector('nav'), lang = document.getElementById('lang');
  const make = id => Object.assign(document.createElement('button'), { id, type: 'button' });
  const menu = make('menuBtn'), tools = document.createElement('div');
  tools.className = 'tools';
  tools.append(lang, menu);
  bar.insertBefore(tools, nav);

  const root = document.documentElement;
  function labels() {
    const ur = root.lang === 'ur';
    const open = nav.classList.contains('open');
    menu.textContent = open ? '✕' : '☰';
    menu.setAttribute('aria-label', open ? (ur ? 'مینیو بند کریں' : 'Close menu') : (ur ? 'مینیو' : 'Menu'));
    menu.setAttribute('aria-expanded', nav.classList.contains('open'));
  }
  menu.addEventListener('click', () => { nav.classList.toggle('open'); labels(); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); labels(); } });
  new MutationObserver(labels).observe(root, { attributes: true, attributeFilter: ['lang'] });
  labels();
})();
