// PIVO 2026 – gedeelde app-schil: titelbalk, onderbalk en tekstgrootte.
// Elke pagina zet <body data-title="…" data-subtitle="…"> en laadt dit script onderaan.
(function () {
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    orders: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    course: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    planning: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    counter: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    text: '<path d="M4 18 9 6l5 12M5.8 14h6.4"/><path d="M15 18l3-7 3 7M15.9 16h4.2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  const svg = name =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  window.pivoIcon = svg;

  const NAV = [
    { href: 'tools.html', label: 'Home', icon: 'home' },
    { href: 'staande-orders.html', label: 'Protocollen', icon: 'orders' },
    { href: 'PIVO-Cursus-Samenvatting.html', label: 'Cursus', icon: 'course' },
    { href: 'planning.html', label: 'Planning', icon: 'planning' },
    { href: 'teller.html', label: 'Teller', icon: 'counter' }
  ];

  const page = location.pathname.split('/').pop() || 'tools.html';
  const body = document.body;

  // ── Onderbalk ──
  document.querySelectorAll('.bottom-nav').forEach(n => n.remove());
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.setAttribute('aria-label', 'Hoofdmenu');
  nav.innerHTML = NAV.map(n =>
    `<a href="${n.href}"${n.href === page ? ' class="active" aria-current="page"' : ''}>` +
    `<span class="pill">${svg(n.icon)}</span>${n.label}</a>`).join('');
  body.appendChild(nav);

  // ── Titelbalk ──
  const bar = document.createElement('header');
  bar.className = 'appbar';
  bar.innerHTML =
    `<button class="appbar-btn back" hidden aria-label="Terug">${svg('back')}<span>Terug</span></button>` +
    `<div class="appbar-title"></div>` +
    (window.toggleSidebar ? `<button class="appbar-btn toc" aria-label="Hoofdstukken">${svg('menu')}</button>` : '') +
    `<button class="appbar-btn font" aria-label="Tekstgrootte">${svg('text')}</button>`;
  (document.getElementById('main') || body).prepend(bar);

  const titleEl = bar.querySelector('.appbar-title');
  window.pivoSetTitle = (title, subtitle) => {
    titleEl.innerHTML = '';
    titleEl.append(title || '');
    if (subtitle) {
      const s = document.createElement('small');
      s.textContent = subtitle;
      titleEl.append(s);
    }
  };
  pivoSetTitle(body.dataset.title || document.title, body.dataset.subtitle);

  const backBtn = bar.querySelector('.back');
  window.pivoSetBack = handler => {
    backBtn.hidden = !handler;
    backBtn.onclick = handler || null;
  };

  const toc = bar.querySelector('.toc');
  if (toc) toc.onclick = () => window.toggleSidebar();

  // ── Tekstgrootte: één knop die door 4 standen loopt ──
  const SIZES = [0, 1, 2, -1];
  const applyFont = v => { document.documentElement.style.fontSize = (16 + v * 1.5) + 'px'; };
  let font = 0;
  try { font = parseInt(localStorage.getItem('pivo_font') || '0', 10) || 0; } catch (e) {}
  if (!SIZES.includes(font)) font = 0;
  applyFont(font);
  bar.querySelector('.font').onclick = () => {
    font = SIZES[(SIZES.indexOf(font) + 1) % SIZES.length];
    try { localStorage.setItem('pivo_font', font); } catch (e) {}
    applyFont(font);
  };

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
