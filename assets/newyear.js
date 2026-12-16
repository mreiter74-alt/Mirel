/* Temporary New Year decoration: snowy fir branches, garlands, snow and a short greeting.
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

  /* ---- Snowy fir branches and draped garlands (hero corners + footer) ---- */
  var NS = 'http://www.w3.org/2000/svg';
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  var dcss = document.createElement('style');
  dcss.textContent =
    '.ny-layer{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}' +
    '.ny-branch{position:absolute;top:0;width:clamp(130px,19vw,300px);filter:drop-shadow(0 8px 10px rgba(0,10,30,.45))}' +
    '.ny-branch.l{left:0}.ny-branch.r{right:0;transform:scaleX(-1)}' +
    '.ny-branch img{display:block;width:100%;height:auto}.ny-branch svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}' +
    '.ny-swag{position:absolute;left:0;top:0;width:100%;overflow:visible}' +
    '.ny-bulb{animation:ny-tw2 2.4s ease-in-out infinite}' +
    '@keyframes ny-tw2{0%,100%{opacity:1}50%{opacity:.4}}' +
    'footer{position:relative}footer .ny-branch{width:clamp(110px,14vw,230px)}' +
    '.hero .nav,.hero .lang{z-index:3}' +
    '@media (max-width:720px){.ny-branch{width:34vw}}' +
    '@media (prefers-reduced-motion: reduce){.ny-bulb{animation:none}}';
  document.head.appendChild(dcss);

  // A short real fir sprig (public domain photo, Wikimedia Commons "Fir branch.jpg", cut out, snow added)
  // with a small string of round glowing lights draped over it.
  function branch(seed, side) {
    var box = document.createElement('div'); box.className = 'ny-branch ' + side;
    var img = document.createElement('img'); img.alt = ''; img.decoding = 'async'; img.src = '/assets/fir-branch.webp';
    box.appendChild(img);
    var svg = el('svg', { viewBox: '0 0 430 307', 'aria-hidden': 'true' }, box);
    var defs = el('defs', {}, svg);
    var cols = ['#ffd36b', '#ff4d4d', '#fff4d6', '#ffb13b', '#ff6b6b', '#fff4d6', '#ffd36b'];
    cols.forEach(function (c, i) {
      var gr = el('radialGradient', { id: 'nyg' + side + i }, defs);
      el('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': '1' }, gr);
      el('stop', { offset: '.28', 'stop-color': c, 'stop-opacity': '1' }, gr);
      el('stop', { offset: '.55', 'stop-color': c, 'stop-opacity': '.35' }, gr);
      el('stop', { offset: '1', 'stop-color': c, 'stop-opacity': '0' }, gr);
    });
    // wire: two soft sags across the twigs
    var P = [[6, 58], [95, 150], [200, 104], [300, 62], [392, 128]];
    el('path', { d: 'M' + P[0] + ' Q' + P[1] + ' ' + P[2] + ' Q' + P[3] + ' ' + P[4], fill: 'none', stroke: '#2a2a1c', 'stroke-width': '2.2', opacity: '.85' }, svg);
    function q(a, c, b, t) { var u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; }
    var pts = [[0, .22], [0, .55], [0, .85], [1, .18], [1, .48], [1, .76], [1, .99]];
    pts.forEach(function (p, i) {
      var xy = p[0] ? q(P[2], P[3], P[4], p[1]) : q(P[0], P[1], P[2], p[1]);
      var g = el('g', { 'class': 'ny-bulb', style: 'animation-delay:' + (i * 0.37 % 2.4).toFixed(2) + 's' }, svg);
      el('circle', { cx: xy[0], cy: xy[1] + 10, r: 30, fill: 'url(#nyg' + side + i + ')' }, g);
      el('circle', { cx: xy[0], cy: xy[1] + 10, r: 8.5, fill: cols[i] }, g);
      el('circle', { cx: xy[0] - 2.6, cy: xy[1] + 7.4, r: 2.6, fill: '#fff', opacity: '.9' }, g);
      el('rect', { x: xy[0] - 3, y: xy[1] - 0.5, width: 6, height: 4.2, rx: 0.8, fill: '#3a3a2a' }, g);
    });
    return box;
  }

  function swag(width, sag) {
    var h = sag + 22, svg = el('svg', { 'class': 'ny-swag', width: width, height: h, viewBox: '0 0 ' + width + ' ' + h, 'aria-hidden': 'true' });
    var f = el('filter', { id: 'ny-glow', x: '-2', y: '-2', width: '5', height: '5' }, el('defs', {}, svg));
    el('feGaussianBlur', { stdDeviation: '2.6' }, f);
    var swags = Math.max(2, Math.round(width / 280)), seg = width / swags, d = 'M0 2';
    for (var i = 0; i < swags; i++) d += 'Q' + (seg * i + seg / 2) + ' ' + (2 + sag * 2) + ' ' + (seg * (i + 1)) + ' 2';
    el('path', { d: d, stroke: '#14251b', 'stroke-width': 1.6, fill: 'none', opacity: 0.9 }, svg);
    var colors = ['#ffcf5a', '#ff4d4d', '#5dffb0', '#5db8ff', '#ffcf5a', '#ff8ad8'], per = Math.max(6, Math.round(seg / 34)), k = 0;
    for (i = 0; i < swags; i++) for (var j = 1; j < per; j++) {
      var t = j / per, x = seg * (i + t), y = 2 + sag * 4 * t * (1 - t), c = colors[k % colors.length];
      el('rect', { x: x - 2, y: y - 1, width: 4, height: 4, rx: 1, fill: '#2a2a2a' }, svg);
      var g = el('g', { 'class': 'ny-bulb' }, svg);
      g.style.animationDelay = (-(k * 0.41) % 2.4).toFixed(2) + 's';
      el('ellipse', { cx: x, cy: y + 8, rx: 6, ry: 7, fill: c, opacity: 0.85, filter: 'url(#ny-glow)' }, g);
      el('ellipse', { cx: x, cy: y + 8, rx: 3.2, ry: 4.6, fill: c }, g);
      k++;
    }
    return svg;
  }

  function decorate(host, seed) {
    if (!host) return;
    var layer = document.createElement('div');
    layer.className = 'ny-layer'; layer.setAttribute('aria-hidden', 'true');
    var sw = document.createElement('div');
    layer.appendChild(sw);
    layer.appendChild(branch(seed, 'l'));
    layer.appendChild(branch(seed + 17, 'r'));
    host.appendChild(layer);
    function fit() {
      var w = layer.clientWidth;
      sw.innerHTML = '';
      if (w) sw.appendChild(swag(w, Math.max(10, Math.min(22, w * 0.017))));
    }
    fit();
    var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 150); });
  }
  decorate(art, 3);
  decorate(document.querySelector('footer'), 29);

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
