/* THE OCEAN'S HIDDEN GEM - the pearl sea turtle, Gem's friend (Daddy + Son 12/28/2026).
   She paddles slowly across the sea, a little up, a little down, leaves the picture and comes back. Fine bubbles from her nose. Gem's own files are not touched. */
(function () {
  'use strict';
  if (window.__gemTurtle) return; window.__gemTurtle = 1;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var FW = 300, FH = 205, COLS = 8, N = 48;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  if (still) return;
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), img = new Image();
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:40;will-change:transform';
  var W, H, L, B, D, x, y, p = 0, v = 0, w = 0, side = 1, ph = 0, hold = 1, rest = 0, ty, tl = 0, look = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() {
    W = document.documentElement.clientWidth; H = window.innerHeight; D = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(92, Math.min(190, W * 0.135)); B = Math.ceil(L * 1.3); cv.width = cv.height = Math.round(B * D); cv.style.width = cv.style.height = B + 'px';
  }
  function top() { return Math.max(0, H * 0.24 - (window.pageYOffset || 0)) + L * 0.55; }
  function aim() { ty = rnd(top(), Math.max(top() + 1, H - L * 0.6)); tl = rnd(14, 26); }
  function step(dt) {
    // Daddy 12/28: only the flippers move her - the open flipper sweeps back and she goes, then she slows down again
    var push = 0;
    if (hold > 0) hold -= dt; else { ph += dt / 2.8; if (ph >= 1) { ph = 0; hold = rnd(0.1, 0.5); } if (ph > 0.5 && ph < 0.95) push = Math.sin((ph - 0.5) / 0.45 * Math.PI); }
    v += (push * 0.19 + 0.003) * L * dt; v *= Math.exp(-dt / 1.3);
    look -= dt; tl -= dt;
    if (tl <= 0 || Math.abs(ty - y) < L * 0.12) aim();
    if (look <= 0) {   // Gem ahead: pass above or below her
      look = 0.5;
      var c = document.querySelectorAll('canvas.gv3'); for (var i = 0; i < c.length; i++) if (c[i].style.zIndex === '43') { var r = c[i].getBoundingClientRect(), gx = r.left + r.width / 2, gy = r.top + r.height / 2; if (r.width && Math.abs(gx - x) < L * 1.5 && Math.abs(gy - y) < L) { ty = y >= gy ? gy + L * 1.3 : gy - L * 1.3; if (ty > H - L * 0.5) ty = gy - L * 1.3; if (ty < top()) ty = gy + L * 1.3; tl = 8; } }
    }
    // Daddy 12/28 21:10: she swims up and down with her back always up - no circles, no spinning, no rolling over
    var t = top(), goal = Math.max(t, Math.min(H - L * 0.45, ty)), want = Math.max(-0.42, Math.min(0.42, (goal - y) / (L * 1.6)));
    w += ((want - p) * 0.5 - w) * Math.min(1, dt * 1.2); p += w * dt;
    x += side * Math.cos(p) * v * dt; y += Math.sin(p) * v * dt;
    if (y < t - L * 0.2) y += (t - L * 0.2 - y) * Math.min(1, dt);
    if (y > H - L * 0.3) y = H - L * 0.3;
    // out of the picture on one side, a short rest, then she comes back the other way at another depth
    if (side > 0 ? x > W + L * 0.62 : x < -L * 0.62) { rest += dt; if (rest > 3) { rest = 0; side = -side; p = 0; w = 0; aim(); y = ty; aim(); } }
  }
  function cell(i, a) { i = (i + N) % N; g.globalAlpha = a; g.drawImage(img, (i % COLS) * FW, Math.floor(i / COLS) * FH, FW, FH, -L / 2, -L * FH / FW / 2, L, L * FH / FW); }
  function draw() {
    var q = ((1 - ph) % 1) * N, i = Math.floor(q), k = q - i;
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, B, B); g.translate(B / 2, B / 2); g.scale(-side, 1); g.rotate(-p);
    cell(i, 1); if (k > 0.02) cell(i + 1, k); g.globalAlpha = 1;
    cv.style.transform = 'translate3d(' + (x - B / 2).toFixed(2) + 'px,' + (y - B / 2).toFixed(2) + 'px,0)';
  }
  // Daddy 12/28: a turtle breathes slowly - now and then two to four very fine bubbles leave her nose
  var air = 4;
  function puff() {
    var n = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) setTimeout(function () {
      var e = document.createElement('div'), d = rnd(1.6, 3.6) * (L < 120 ? 0.85 : 1), lx = L * 0.435, ly = -L * 0.2, c = Math.cos(p), s = Math.sin(p);
      if (!e.animate) return;
      e.setAttribute('aria-hidden', 'true');
      e.style.cssText = 'position:fixed;pointer-events:none;z-index:40;border-radius:50%;box-sizing:border-box;border:1px solid rgba(205,240,250,.75);background:rgba(170,225,240,.18);left:' + (x + side * (lx * c - ly * s) - d / 2) + 'px;top:' + (y + lx * s + ly * c - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px';
      document.body.appendChild(e);
      var a = rnd(-5, 5), h = rnd(38, 75), T = rnd(2600, 4200);
      e.animate([{ transform: 'translate(0,0)', opacity: 0 }, { transform: 'translate(' + a + 'px,' + -h * 0.25 + 'px)', opacity: 0.8, offset: 0.25 }, { transform: 'translate(' + -a + 'px,' + -h * 0.65 + 'px)', opacity: 0.6, offset: 0.65 }, { transform: 'translate(' + a * 0.6 + 'px,' + -h + 'px)', opacity: 0 }], { duration: T, easing: 'linear' }).onfinish = function () { e.remove(); };
    }, i * rnd(160, 340));
  }
  var last = 0;
  function run(t) { var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; air -= dt; if (air <= 0) { air = rnd(7, 12); puff(); } step(dt); draw(); requestAnimationFrame(run); }
  function start() {
    size(); x = -L * 0.2; y = Math.min(H * 0.62, H - L); v = L * 0.06; aim(); document.body.appendChild(cv);
    window.addEventListener('resize', function () { size(); aim(); }); requestAnimationFrame(run);
  }
  window.__turtleTest = function (sec) { for (var i = 0; i < sec * 30; i++) step(1 / 30); draw(); return [x / W, y / H, p, v / L, side].map(function (n) { return +n.toFixed(3); }); };
  window.__turtlePuff = puff;
  img.onload = start;
  function load() { setTimeout(function () { img.src = base + 'gem_rua.webp?v=2'; }, 600); }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
