// Added to every story page: a link back to the shelf, read tracking and a
// private reflection box. Everything is kept in this browser's localStorage.
(function () {
  const key = location.pathname.split('/').pop().replace(/\.html$/, '');
  const get = k => { try { return localStorage.getItem('shelf:' + k); } catch (e) { return null; } };
  const set = (k, v) => {
    try {
      if (v) localStorage.setItem('shelf:' + k, v);
      else localStorage.removeItem('shelf:' + k);
      return true;
    } catch (e) { return false; }
  };

  const css = document.createElement('style');
  css.textContent = `
  .shelf-back{color:inherit;text-decoration:none;font:600 13px system-ui,sans-serif;white-space:nowrap;margin-right:12px;padding:5px 0;opacity:.8}
  .shelf-back:hover{opacity:1;text-decoration:underline}
  .bar .shelf-back+*{margin-right:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .bar button{white-space:nowrap;margin-left:12px}
  .shelf-box{position:relative;z-index:1;max-width:680px;margin:40px auto;padding:0 20px;font-family:system-ui,sans-serif;text-align:left}
  .shelf-box label{display:block;font-weight:700;font-size:18px;margin-bottom:6px}
  .shelf-box p{margin:0 0 12px;font-size:13.5px;opacity:.75}
  .shelf-box textarea{display:block;width:100%;box-sizing:border-box;min-height:160px;resize:vertical;padding:14px 16px;font:400 16px/1.6 system-ui,sans-serif;color:inherit;background:transparent;border:1px solid currentColor;border-radius:12px}
  .shelf-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:14px}
  .shelf-row button,.shelf-row a{font:600 14px system-ui,sans-serif;color:inherit;background:transparent;border:1px solid currentColor;border-radius:999px;padding:9px 18px;cursor:pointer;text-decoration:none}
  .shelf-row button[aria-pressed="true"]{text-decoration:none;background:#ffd98a;border-color:#e5bb63;color:#1c1608}`;
  document.head.appendChild(css);

  const home = () => {
    const a = document.createElement('a');
    a.href = '../index.html';
    return a;
  };

  const bar = document.querySelector('.bar');
  if (bar) {
    const back = home();
    back.className = 'shelf-back';
    back.textContent = '← Shelf';
    bar.prepend(back);
    // The title is readable on every bar, so borrow its colour.
    if (back.nextElementSibling) back.style.color = getComputedStyle(back.nextElementSibling).color;
  }

  const box = document.createElement('section');
  box.className = 'shelf-box';
  box.innerHTML =
    '<label for="shelf-note">Your reflections</label>' +
    '<p id="shelf-status" aria-live="polite">Saved only in this browser, on this device.</p>' +
    '<textarea id="shelf-note" placeholder="Which question stayed with you?"></textarea>' +
    '<div class="shelf-row"><button type="button" id="shelf-read"></button></div>';
  const end = home();
  end.textContent = '← Back to the shelf';
  box.querySelector('.shelf-row').appendChild(end);
  const footer = document.querySelector('footer');
  if (footer) footer.before(box); else document.body.appendChild(box);
  // Some pages end on a dark band while the body text stays dark. A light footer
  // gives that away. Elsewhere the box follows the body colour, including pages
  // that change theme while you scroll.
  if (footer) {
    const light = el => {
      const [r, g, b] = getComputedStyle(el).color.match(/[\d.]+/g).map(Number);
      return 0.299 * r + 0.587 * g + 0.114 * b > 120;
    };
    if (light(footer) && !light(document.body)) box.style.color = '#f3efe8';
  }

  const note = box.querySelector('textarea');
  note.value = get('note:' + key) || '';
  note.addEventListener('input', () => {
    box.querySelector('#shelf-status').textContent = set('note:' + key, note.value)
      ? 'Saved in this browser, on this device.'
      : 'This browser is not allowing saves. Copy your text before leaving.';
  });

  const read = box.querySelector('#shelf-read');
  const paint = () => {
    const done = !!get('read:' + key);
    read.textContent = done ? '✓ Read' : 'Mark as read';
    read.setAttribute('aria-pressed', done);
  };
  read.addEventListener('click', () => { set('read:' + key, get('read:' + key) ? '' : '1'); paint(); });
  paint();

  // Remember the place, for "Continue reading" on the home page.
  set('last', key);
  const height = () => document.documentElement.scrollHeight - innerHeight;
  if (location.hash === '#resume') {
    addEventListener('load', () => scrollTo(0, height() * (Number(get('pos:' + key)) || 0)));
  }
  let timer;
  const keep = () => { if (height() > 0) set('pos:' + key, String(scrollY / height())); };
  addEventListener('scroll', () => { clearTimeout(timer); timer = setTimeout(keep, 250); }, { passive: true });
})();
