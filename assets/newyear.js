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
    '.ny-branch{position:absolute;top:-8px;width:clamp(140px,27vw,400px);height:auto;filter:drop-shadow(0 6px 10px rgba(0,10,30,.45))}' +
    '.ny-branch.l{left:-14px}.ny-branch.r{right:-14px;transform:scaleX(-1)}' +
    '.ny-swag{position:absolute;left:0;top:0;width:100%;overflow:visible}' +
    '.ny-bulb{animation:ny-tw2 2.4s ease-in-out infinite}' +
    '@keyframes ny-tw2{0%,100%{opacity:1}50%{opacity:.4}}' +
    'footer{position:relative}footer .ny-branch{width:clamp(110px,18vw,260px)}' +
    '.hero .nav,.hero .lang{z-index:3}' +
    '@media (max-width:720px){.ny-branch{width:36vw}.ny-branch.r{top:-10px}}' +
    '@media (prefers-reduced-motion: reduce){.ny-bulb{animation:none}}';
  document.head.appendChild(dcss);

  // Draws one snowy fir branch on a canvas and returns it as an <img> (drawn once, cached by seed).
  var branchCache = {};
  function branchURL(seed) {
    if (branchCache[seed]) return branchCache[seed];
    var r = rng(seed), W = 420, H = 340, S = 2;
    var cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
    var c = cv.getContext('2d'); c.scale(S, S); c.lineCap = 'round';
    var twigs = [];
    function grow(x, y, ang, len, depth, bend) {
      var pts = [], step = 1.5, n = Math.round(len / step);
      for (var i = 0; i <= n; i++) {
        pts.push([x, y, ang]);
        x += Math.cos(ang) * step; y += Math.sin(ang) * step; ang += bend;
      }
      var tw = { pts: pts, depth: depth, len: len };
      twigs.push(tw);
      if (depth < 2) {
        var k = depth ? 4 : 7, side = r() < 0.5 ? 1 : -1;
        for (var j = 0; j < k; j++) {
          var t = 0.12 + (j + r() * 0.5) / (k + 0.5) * 0.78, p = pts[Math.floor(t * n)];
          var cl = len * (depth ? 0.42 : 0.5) * (1 - t * 0.55) * (0.8 + r() * 0.35);
          grow(p[0], p[1], p[2] + side * (0.55 + r() * 0.3), cl, depth + 1, bend * 0.6 + 0.0015);
          side = -side;
        }
      }
    }
    grow(-16, 6, 0.36, 420, 0, 0.0009);
    var greensBack = ['#0f3320', '#133b26', '#174630', '#0d2b1b'];
    var greensFront = ['#1f5a3a', '#256845', '#2d7650', '#357f58', '#2a6b49'];
    function needles(front) {
      twigs.forEach(function (tw) {
        var base = [24, 17, 12][tw.depth] * (front ? 0.72 : 1), n = tw.pts.length;
        for (var i = 0; i < n; i += front ? 2 : 1) {
          var p = tw.pts[i], t = i / n, L = base * Math.min(1, 0.35 + t * 3) * (t > 0.75 ? 1 - (t - 0.75) * 2.4 : 1);
          for (var s = -1; s <= 1; s += 2) {
            var a = p[2] + s * (0.85 + r() * 0.45), l = L * (0.8 + r() * 0.4);
            var ex = p[0] + Math.cos(a) * l, ey = p[1] + Math.sin(a) * l + l * 0.12;
            c.strokeStyle = (front ? greensFront : greensBack)[Math.floor(r() * 4)];
            c.lineWidth = front ? 1.25 : 1.6;
            c.beginPath(); c.moveTo(p[0], p[1]);
            c.quadraticCurveTo(p[0] + Math.cos(a) * l * 0.6, p[1] + Math.sin(a) * l * 0.6, ex, ey); c.stroke();
          }
        }
      });
    }
    needles(false);
    twigs.forEach(function (tw) {
      c.strokeStyle = '#4a3324'; c.lineWidth = [3.4, 2, 1.2][tw.depth];
      c.beginPath(); tw.pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke();
    });
    needles(true);
    // fluffy snow lumps resting on the upper side of twigs
    c.fillStyle = '#fff'; c.shadowColor = 'rgba(90,120,170,.55)'; c.shadowBlur = 3; c.shadowOffsetY = 1.5;
    twigs.forEach(function (tw) {
      if (tw.depth === 2 && r() < 0.5) return;
      var n = tw.pts.length, gap = tw.depth ? 26 : 22;
      for (var i = Math.round(gap * 0.6); i < n * 0.88; i += gap + Math.round(r() * gap)) {
        var p = tw.pts[i], a = p[2], up = Math.sin(a - Math.PI / 2) < 0 ? a - Math.PI / 2 : a + Math.PI / 2;
        var off = [7, 5, 3.5][tw.depth], cx = p[0] + Math.cos(up) * off, cy = p[1] + Math.sin(up) * off;
        var sz = [1, 0.8, 0.6][tw.depth] * (0.8 + r() * 0.5), blobs = 3 + Math.floor(r() * 3);
        for (var b = 0; b < blobs; b++) {
          var u = (b / (blobs - 1) - 0.5) * 2, rad = (4.2 - Math.abs(u) * 1.8) * sz * 1.1;
          c.beginPath();
          c.arc(cx + Math.cos(a) * u * 7 * sz, cy + Math.sin(a) * u * 7 * sz - (1 - Math.abs(u)) * 1.5, rad, 0, 6.283); c.fill();
        }
      }
    });
    // frosted needle tips
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    for (var q = 0; q < 240; q++) {
      var tw = twigs[Math.floor(r() * twigs.length)], p = tw.pts[Math.floor(r() * tw.pts.length)];
      c.globalAlpha = 0.5 + r() * 0.5; c.beginPath();
      c.arc(p[0] + (r() - 0.5) * 30, p[1] - r() * 12, 0.6 + r() * 0.9, 0, 6.283); c.fill();
    }
    c.globalAlpha = 1;
    // baubles hanging from the tips of two twigs
    var hang = twigs.filter(function (t) { return t.depth === 1; });
    [[hang[1], '#c0392b', '#7a1d14'], [hang[Math.min(4, hang.length - 1)], '#e0ad44', '#8a5f12']].forEach(function (h, i) {
      if (!h[0]) return;
      var p = h[0].pts[Math.floor(h[0].pts.length * 0.8)], x = p[0], y = p[1] + 4, R = i ? 9 : 11;
      c.strokeStyle = '#e7d3a0'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(x, y - 4); c.lineTo(x, y + 10); c.stroke();
      c.fillStyle = '#d8c08a'; c.fillRect(x - 3, y + 8, 6, 4);
      var g = c.createRadialGradient(x - R * 0.35, y + 12 + R * 0.6, 1, x, y + 12 + R, R);
      g.addColorStop(0, '#fff'); g.addColorStop(0.18, h[1]); g.addColorStop(1, h[2]);
      c.fillStyle = g; c.beginPath(); c.arc(x, y + 12 + R, R, 0, 6.283); c.fill();
    });
    return (branchCache[seed] = cv.toDataURL('image/png'));
  }
  function branch(seed, side) {
    var img = document.createElement('img');
    img.className = 'ny-branch ' + side; img.alt = ''; img.src = branchURL(seed);
    return img;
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
