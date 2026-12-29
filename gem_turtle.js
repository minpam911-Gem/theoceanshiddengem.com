/* THE OCEAN'S HIDDEN GEM - the pearl sea turtle, Gem's friend (Daddy + Son 12/28/2026).
   She paddles slowly, glides, turns in every direction and now and then swims a full circle. Gem's own files are not touched. */
(function () {
  'use strict';
  if (window.__gemTurtle) return; window.__gemTurtle = 1;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var FW = 300, FH = 205, COLS = 8, N = 48, TAU = Math.PI * 2;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  if (still) return;
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), img = new Image();
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:40;will-change:transform';
  var W, H, L, B, D, x, y, th, v = 0, w = 0, f = 1, side = 1, roll = 1, from = 1, ph = 0, hold = 1, loop = 0, dir = 1, nextLoop = 25, tx, ty, tl = 0, far = null, look = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() {
    W = document.documentElement.clientWidth; H = window.innerHeight; D = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(92, Math.min(190, W * 0.135)); B = Math.ceil(L * 1.3); cv.width = cv.height = Math.round(B * D); cv.style.width = cv.style.height = B + 'px';
  }
  function top() { return Math.max(0, H * 0.24 - (window.pageYOffset || 0)) + L * 0.55; }
  function aim() { tx = rnd(L * 0.7, W - L * 0.7); ty = rnd(top(), Math.max(top() + 1, H - L * 0.6)); tl = rnd(9, 16); }
  function diff(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  function step(dt) {
    // paddle, then a long glide
    var push = 0;
    if (hold > 0) hold -= dt; else { ph += dt / 5; if (ph >= 1) { ph = 0; hold = rnd(0.8, 2.6); } if (ph > 0.4 && ph < 0.9) push = Math.sin((ph - 0.4) / 0.5 * Math.PI); }
    v += (push * 0.26 + 0.035) * L * dt; v *= Math.exp(-dt / 2.6);
    look -= dt; tl -= dt; nextLoop -= dt;
    if (look <= 0) {
      look = 0.5; far = null;
      var c = document.querySelectorAll('canvas.gv3'); for (var i = 0; i < c.length; i++) if (c[i].style.zIndex === '43') { var r = c[i].getBoundingClientRect(); if (r.width) far = [r.left + r.width / 2, r.top + r.height / 2]; }
    }
    var dx = tx - x, dy = ty - y, want;
    if (tl <= 0 || dx * dx + dy * dy < L * L * 0.5) aim();
    var t = top(), in0 = x > L * 0.9 && x < W - L * 0.9 && y > t + L * 0.3 && y < H - L * 0.9;
    if (!loop && nextLoop <= 0 && in0 && f === side) {
      // the circle needs room on the side she turns to
      var R = v / 0.42 + L * 0.1; dir = Math.random() < 0.5 ? 1 : -1;
      var cx = x - Math.sin(th) * R * dir, cy = y + Math.cos(th) * R * dir;
      if (cx > R + L * 0.5 && cx < W - R - L * 0.5 && cy > R + t && cy < H - R - L * 0.5) { loop = TAU; nextLoop = rnd(45, 80); } else nextLoop = 3;
    }
    if (loop > 0) { want = 0.42 * dir; loop -= Math.abs(w) * dt; if (loop <= 0) { loop = 0; aim(); } }
    else {
      want = Math.max(-0.34, Math.min(0.34, diff(Math.atan2(dy, dx) - th) * 0.6));
      if (far) { var ax = x - far[0], ay = y - far[1], q = Math.sqrt(ax * ax + ay * ay); if (q < L * 1.2) want = Math.max(-0.4, Math.min(0.4, diff(Math.atan2(ay, ax) - th))); }
    }
    w += (want - w) * Math.min(1, dt * 1.1); th = diff(th + w * dt);
    x += Math.cos(th) * v * dt; y += Math.sin(th) * v * dt;
    x = Math.max(L * 0.35, Math.min(W - L * 0.35, x)); y += (Math.max(t - L * 0.1, Math.min(H - L * 0.4, y)) - y) * Math.min(1, dt * 1.5);
    // her back stays up: when she has turned round she rolls over softly, never in the middle of a circle
    var c0 = Math.cos(th); if (!loop && roll >= 1 && c0 * side < -0.12) { from = f; side = -side; roll = 0; }
    if (roll < 1) { roll = Math.min(1, roll + dt / 1.5); var k = roll * roll * (3 - 2 * roll); f = from + (side - from) * k; if (roll >= 1) f = side; }
  }
  function cell(i, a) { i = (i + N) % N; g.globalAlpha = a; g.drawImage(img, (i % COLS) * FW, Math.floor(i / COLS) * FH, FW, FH, -L / 2, -L * FH / FW / 2, L, L * FH / FW); }
  function draw() {
    var s = Math.abs(f) < 0.22 ? (f < 0 ? -0.22 : 0.22) : f, q = ph * N, i = Math.floor(q), k = q - i;
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, B, B); g.translate(B / 2, B / 2); g.rotate(th); g.scale(-1, s);
    cell(i, 1); if (k > 0.02) cell(i + 1, k); g.globalAlpha = 1;
    cv.style.transform = 'translate3d(' + (x - B / 2).toFixed(2) + 'px,' + (y - B / 2).toFixed(2) + 'px,0)';
  }
  var last = 0;
  function run(t) { var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; step(dt); draw(); requestAnimationFrame(run); }
  function start() {
    size(); x = -L * 0.2; y = Math.min(H * 0.62, H - L); th = -0.05; v = L * 0.25; aim(); tx = W * 0.6; ty = H * 0.55; document.body.appendChild(cv);
    window.addEventListener('resize', function () { size(); aim(); }); requestAnimationFrame(run);
  }
  window.__turtleTest = function (sec) { for (var i = 0; i < sec * 30; i++) step(1 / 30); draw(); return [x / W, y / H, th, f, v / L, loop, side].map(function (n) { return +n.toFixed(3); }); };
  window.__turtleLoop = function () { nextLoop = 0; };
  img.onload = start;
  function load() { setTimeout(function () { img.src = base + 'gem_rua.webp'; }, 600); }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
