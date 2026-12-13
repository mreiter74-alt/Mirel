/* Temporary New Year decoration: garland, snow and a short greeting.
   Shows until 7 January 2027 inclusive, then does nothing. To remove early,
   delete this file and its <script> tag on the four pages. */
(function () {
  var now = new Date();
  if (now >= new Date(2027, 0, 8)) return;
  var art = document.querySelector('.hero-art');
  var header = document.querySelector('.hero');
  if (!art || !header) return;
  var after = now >= new Date(2027, 0, 1);
  var T = {
    en: [after ? 'Happy New Year 2027!' : 'Happy holidays and best wishes for 2027!', 'We wish you happiness, health and success.', 'The Mirel Pro Solutions team'],
    de: [after ? 'Frohes neues Jahr 2027!' : 'Frohe Festtage und einen guten Rutsch ins Jahr 2027!', 'Wir wünschen Ihnen Glück, Gesundheit und Erfolg.', 'Ihr Team von Mirel Pro Solutions'],
    ru: [after ? 'С Новым 2027 годом!' : 'С наступающим 2027 годом!', 'Желаем вам счастья, здоровья и успехов.', 'Команда Mirel Pro Solutions'],
    uz: [after ? 'Yangi 2027-yil muborak!' : 'Kirib kelayotgan 2027-yil bilan tabriklaymiz!', 'Sizga baxt, sihat-salomatlik va omad tilaymiz.', 'Mirel Pro Solutions jamoasi']
  };
  var t = T[(document.documentElement.lang || 'en').slice(0, 2)] || T.en;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '.ny-garland{position:absolute;left:0;right:0;top:0;height:26px;pointer-events:none;z-index:1;display:flex;justify-content:space-around;' +
    'background:radial-gradient(120% 26px at 50% -14px,transparent 60%,rgba(20,40,30,.75) 62%,rgba(20,40,30,.75) 66%,transparent 68%) 0 0/8.333% 26px repeat-x}' +
    '.ny-garland i{width:9px;height:12px;margin-top:12px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:ny-tw 1.6s ease-in-out infinite alternate}' +
    '.ny-garland i:nth-child(4n+1){--c:#ff4d4d}.ny-garland i:nth-child(4n+2){--c:#ffd24d;animation-delay:.4s}.ny-garland i:nth-child(4n+3){--c:#5dff8b;animation-delay:.8s}.ny-garland i:nth-child(4n){--c:#5db8ff;animation-delay:1.2s}' +
    '@keyframes ny-tw{from{opacity:1}to{opacity:.35;box-shadow:none}}' +
    '.ny-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
    '.ny-greet{background:#16224a;color:#fff;text-align:center;padding:14px 20px;font-size:clamp(15px,1.6vw,18px);line-height:1.45}' +
    '.ny-greet b{color:#f2c86b;font-size:1.15em;margin-right:.35em}.ny-greet span{opacity:.75;white-space:nowrap}' +
    '@media (prefers-reduced-motion: reduce){.ny-garland i{animation:none}}';
  document.head.appendChild(css);

  var g = document.createElement('div');
  g.className = 'ny-garland'; g.setAttribute('aria-hidden', 'true');
  for (var i = 0; i < 12; i++) g.appendChild(document.createElement('i'));
  art.appendChild(g);

  var p = document.createElement('p');
  p.className = 'ny-greet'; p.style.margin = '0';
  p.innerHTML = '❄️ <b></b> <em></em> <span></span> ❄️';
  p.querySelector('b').textContent = t[0];
  p.querySelector('em').textContent = t[1];
  p.querySelector('em').style.fontStyle = 'normal';
  p.querySelector('span').textContent = '— ' + t[2];
  header.insertAdjacentElement('afterend', p);

  if (still) return;
  var c = document.createElement('canvas');
  c.className = 'ny-snow'; c.setAttribute('aria-hidden', 'true');
  art.appendChild(c);
  var ctx = c.getContext('2d'), W = 0, H = 0, flakes = [], run = true, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = art.clientWidth; H = art.clientHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, W / 14));
    while (flakes.length < n) flakes.push(flake(true));
    flakes.length = n;
  }
  function flake(any) {
    return { x: Math.random() * W, y: any ? Math.random() * H : -6, r: 1 + Math.random() * 2.4,
             v: 0.35 + Math.random() * 0.8, s: Math.random() * 6.28, d: 0.4 + Math.random() * 0.8 };
  }
  function frame() {
    if (!run) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.s += 0.01; f.x += Math.sin(f.s) * f.d * 0.4;
      if (f.y > H + 4) flakes[i] = flake(false);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      var vis = e[0].isIntersecting;
      if (vis && !run) { run = true; requestAnimationFrame(frame); } else if (!vis) run = false;
    }).observe(art);
  }
  requestAnimationFrame(frame);
})();
