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
    var r = rng(seed), W = 440, H = 340, S = 2;
    var cv = document.createElement('canvas'); cv.width = W * S; cv.height = H * S;
    var c = cv.getContext('2d'); c.scale(S, S);
    // smooth 1-D noise for organic variation
    var nz = []; for (var q = 0; q < 64; q++) nz.push(r());
    function noise(t) { var i = Math.floor(t) & 63, f = t - Math.floor(t), u = f * f * (3 - 2 * f); return nz[i] * (1 - u) + nz[(i + 1) & 63] * u; }

    var twigs = [];
    function grow(x, y, ang, len, depth, bend) {
      var pts = [], step = 1.2, n = Math.round(len / step);
      for (var i = 0; i <= n; i++) {
        pts.push([x, y, ang]);
        x += Math.cos(ang) * step; y += Math.sin(ang) * step;
        ang += bend + (noise(i * 0.05 + depth * 9 + twigs.length) - 0.5) * 0.004;
      }
      twigs.push({ pts: pts, depth: depth });
      if (depth < 2) {
        var k = depth ? 5 : 8;
        for (var j = 0; j < k; j++) {
          var t = 0.1 + (j + 0.3 + r() * 0.4) / k * 0.8, p = pts[Math.floor(t * n)], side = j % 2 ? 1 : -1;
          var cl = len * (depth ? 0.4 : 0.48) * (1 - t * 0.6) * (0.85 + r() * 0.3);
          grow(p[0], p[1], p[2] + side * (0.6 + r() * 0.25), cl, depth + 1, bend * 0.7 + 0.0012);
        }
      }
    }
    grow(-20, 4, 0.34, 460, 0, 0.0008);

    // flat, tapered needle; colour from a natural fir palette, lighter when facing up (light from above)
    function needle(x, y, a, l, wdt, light, alpha) {
      var ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l + l * 0.1;
      var nx = -Math.sin(a) * wdt / 2, ny = Math.cos(a) * wdt / 2;
      var mx = x + Math.cos(a) * l * 0.45, my = y + Math.sin(a) * l * 0.45;
      var h = 138 + r() * 22, s = 38 + r() * 18, L = 13 + light * 20 + r() * 7;
      var g = c.createLinearGradient(x, y, ex, ey);
      g.addColorStop(0, 'hsla(' + h + ',' + s + '%,' + (L * 0.7) + '%,' + alpha + ')');
      g.addColorStop(1, 'hsla(' + (h - 6) + ',' + (s + 6) + '%,' + (L + 6) + '%,' + alpha + ')');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(x + nx * 0.6, y + ny * 0.6);
      c.quadraticCurveTo(mx + nx, my + ny, ex, ey);
      c.quadraticCurveTo(mx - nx, my - ny, x - nx * 0.6, y - ny * 0.6);
      c.closePath(); c.fill();
    }
    function layer(front) {
      twigs.forEach(function (tw) {
        var base = [30, 22, 15][tw.depth] * (front ? 0.8 : 1), n = tw.pts.length;
        for (var i = 0; i < n; i += front ? 1 : 1) {
          var p = tw.pts[i], t = i / n;
          var L0 = base * Math.min(1, 0.3 + t * 3.2) * (t > 0.8 ? 1 - (t - 0.8) * 3 : 1);
          for (var s = -1; s <= 1; s += 2) {
            var a = p[2] + s * (0.95 + r() * 0.5) - 0.12, l = L0 * (0.8 + r() * 0.4);
            var up = Math.sin(a) < -0.2 ? 1 : Math.sin(a) < 0.3 ? 0.55 : 0.2;   // upward needles catch more light
            needle(p[0], p[1], a, l, front ? 1.6 : 2, front ? up : up * 0.45, front ? 0.95 : 0.9);
          }
        }
      });
    }
    // draw a pass on its own canvas, then blur it once (per-shape blur is far too slow)
    function blurred(fn, px) {
      var off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height;
      var main = c; c = off.getContext('2d'); c.scale(S, S); fn(); c = main;
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'blur(' + px * S + 'px)'; c.drawImage(off, 0, 0); c.restore();
    }
    blurred(function () { layer(false); }, 0.7);
    // twigs: reddish-brown bark, mostly hidden by needles
    twigs.forEach(function (tw) {
      var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#5a3a24'); g.addColorStop(1, '#3d2617');
      c.strokeStyle = g; c.lineCap = 'round'; c.lineWidth = [3.6, 2, 1.2][tw.depth];
      c.beginPath(); tw.pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke();
    });
    layer(true);

    // snow: irregular lumps resting on top of the twigs, each a cluster of soft overlapping blobs
    var clumps = [];
    twigs.forEach(function (tw, ti) {
      var n = tw.pts.length, gap = [26, 22, 18][tw.depth], scale = [1, 0.8, 0.55][tw.depth];
      if (tw.depth === 2 && r() < 0.5) return;
      for (var i = Math.floor(n * 0.12 + r() * gap); i < n * 0.85; i += Math.round(gap / 1.2 + r() * gap)) {
        if (r() < 0.3 || Math.abs(Math.sin(tw.pts[i][2])) > 0.55) continue;   // snow only settles on flatter parts
        var p = tw.pts[i], len = (16 + r() * 18) * scale, ht = (2.2 + r() * 3) * scale, blobs = [];
        for (var k = 0; k < 12; k++) {
          var u = k / 11 - 0.5, d = u * len, j = tw.pts[Math.max(0, Math.min(n - 1, i + Math.round(d / 1.2)))];
          var rad = ht * (1 - Math.abs(u) * 1.3) + 1.6 + r() * 1.5;
          blobs.push([j[0] + (r() - 0.5) * 2, j[1] - [7, 5, 3.5][tw.depth] - rad * 0.55 + (r() - 0.5) * 1.5, rad]);
        }
        clumps.push(blobs);
      }
    });
    function snowPass(shadow) {
      clumps.forEach(function (bl) {
        // one path per lump and one top-lit gradient, so the blobs merge into a single soft mound
        var top = 1e9, bot = -1e9;
        bl.forEach(function (b) { top = Math.min(top, b[1] - b[2]); bot = Math.max(bot, b[1] + b[2]); });
        c.beginPath();
        bl.forEach(function (b) { c.moveTo(b[0] + b[2] * 1.15, b[1]); c.arc(b[0], b[1], b[2] * 1.15, 0, 6.283); });
        if (shadow) { c.save(); c.translate(0.5, 2.4); c.fillStyle = 'rgba(40,70,110,0.34)'; c.fill(); c.restore(); return; }
        var g = c.createLinearGradient(0, top, 0, bot);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#f4f8fc'); g.addColorStop(1, '#cbd8e8');
        c.fillStyle = g; c.fill();
      });
    }
    blurred(function () { snowPass(true); }, 1.2); snowPass(false);
    // frost on needle tips and a few sparkles
    for (q = 0; q < 320; q++) {
      var tw = twigs[Math.floor(r() * twigs.length)], p = tw.pts[Math.floor(r() * tw.pts.length)];
      c.fillStyle = 'rgba(255,255,255,' + (0.35 + r() * 0.5) + ')';
      c.beginPath(); c.arc(p[0] + (r() - 0.5) * 34, p[1] - r() * 14, 0.5 + r() * 0.8, 0, 6.283); c.fill();
    }
    // two glass baubles with reflections
    var hang = twigs.filter(function (t) { return t.depth === 1; });
    [[hang[1], '#b3261e', '#5e0f0a'], [hang[Math.min(5, hang.length - 1)], '#d9a441', '#7a5410']].forEach(function (h, i) {
      if (!h[0]) return;
      var p = h[0].pts[Math.floor(h[0].pts.length * 0.78)], x = p[0], y = p[1] + 3, R = i ? 9.5 : 11.5, cy = y + 13 + R;
      c.strokeStyle = 'rgba(230,215,170,.9)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x, y - 3); c.lineTo(x, y + 10); c.stroke();
      var cap = c.createLinearGradient(x - 3, 0, x + 3, 0); cap.addColorStop(0, '#9c8452'); cap.addColorStop(0.5, '#f1dfa8'); cap.addColorStop(1, '#8a7346');
      c.fillStyle = cap; c.fillRect(x - 3.2, y + 9, 6.4, 4.5);
      var g = c.createRadialGradient(x - R * 0.35, cy - R * 0.4, 0.5, x, cy, R * 1.05);
      g.addColorStop(0, '#fff'); g.addColorStop(0.12, h[1]); g.addColorStop(0.75, h[1]); g.addColorStop(1, h[2]);
      c.fillStyle = g; c.beginPath(); c.arc(x, cy, R, 0, 6.283); c.fill();
      c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x + R * 0.35, cy + R * 0.45, R * 0.22, R * 0.12, -0.6, 0, 6.283); c.fill();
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
