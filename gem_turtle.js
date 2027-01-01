/* THE OCEAN'S HIDDEN GEM - the pearl sea turtle, Gem's friend (Daddy + Son 12/28/2026).
   She paddles slowly across the sea, a little up, a little down, leaves the picture and comes back. Fine bubbles from her nose. Gem's own files are not touched. */
(function () {
  'use strict';
  if (window.__gemTurtle) return; window.__gemTurtle = 1;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var FW = 308, FH = 210, BW = 300, CX = 146, CY = 104.5, COLS = 12, N = 96;   // cell, her body length and middle in the picture
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  if (still) return;
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), img = new Image();
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:40;will-change:transform';
  var W, H, L, B, D, x, y, p = 0, v = 0, w = 0, side = 1, ph = 0, rest = 0, ty, tl = 0, look = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() {
    W = document.documentElement.clientWidth; H = window.innerHeight; D = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(92, Math.min(190, W * 0.135)); B = Math.ceil(L * 1.62); cv.width = cv.height = Math.round(B * D); cv.style.width = cv.style.height = B + 'px';
  }
  function top() { return Math.max(0, H * 0.24 - (window.pageYOffset || 0)) + L * 0.55; }
  // Daddy 12/31 14:52: nobody bumps into anybody - she stays above Gem's shell house and the reef, and gives way to Gem and her tail
  function sea() { return window.GEM_SEA || null; }
  function low() { var S = sea(); return Math.max(top() + 1, Math.min(H - L * 0.62, S ? Math.max(H * 0.5, S.hy - L * 0.42) : H)); }
  function aim() { ty = rnd(top(), low()); tl = rnd(30, 50); }
  function near(ax, ay, S) {   // from a point to Gem: her bell and the whole tail behind it
    var dx = S.tx - S.x, dy = S.ty - S.y, q = Math.max(0, Math.min(1, ((ax - S.x) * dx + (ay - S.y) * dy) / (dx * dx + dy * dy || 1))), nx = S.x + dx * q, ny = S.y + dy * q;
    return { d: Math.hypot((ax - nx) * 0.8, ay - ny), y: ny, r: S.L * (0.30 - 0.12 * q) };
  }
  var beat = 3.6, slow = 1, dodge = 0, lull = 0, rate = 1, left = 2, vv = 0, way = 1, dash = rnd(18, 35), dart = -1, fr = 23;
  function step(dt) {
    // Daddy 12/28: only the flippers move her. Daddy 12/31: soft flippers - wings that press the water down and rise again, no reaching forward and back; the push comes on the way down
    var S = sea(), want = 1, go = 0, give = 0, hard = 0; look -= dt; tl -= dt;
    if (S && S.mode !== 'sleep') {
      var a = near(x + side * L * 0.75, y + Math.sin(p) * L * 0.6, S), b = near(x, y, S), m = a.d - a.r - L * 0.40, m2 = b.d - b.r - L * 0.66, c = Math.min(m, m2), n = m < m2 ? a : b;
      if (c < L * 1.7) { give = Math.min(1, 1.15 - c / (L * 1.7)); want = Math.max(0.45, c / (L * 1.7)); if (look <= 0) { dodge = y >= n.y ? 1 : -1; if (dodge > 0 && y > low() - L * 0.25) dodge = -1; if (dodge < 0 && y < top() + L * 0.25) dodge = 1; look = 5; } go = dodge; }
      if (m2 < 0) { go = y >= b.y ? 1 : -1; hard = 1; }
    }
    vv += (go * (hard ? 0.030 : 0.012) * L - vv) * Math.min(1, dt * 0.8); y += vv * dt;   // Daddy 1/1/2027 6:04: no more lift going up and down - she points her nose and swims there on her own flippers; the water only helps a breath
    slow += (want - slow) * Math.min(1, dt * 0.9);
    // Daddy 12/31 15:02: nobody can paddle for ever - two or three beats, then the legs lie back and she glides on her way for a few seconds
    if (lull > 0) lull -= dt; rate += ((lull > 0 ? 0.05 : 1) - rate) * Math.min(1, dt * 2.4);
    var was = ph; ph += dt / beat * (0.55 + 0.45 * slow) * rate; if (was < 0.78 && ph >= 0.78) { if (--left <= 0) { left = 2 + (Math.random() < 0.5 ? 1 : 0); lull = rnd(2.4, 4.2); } else lull = rnd(0.2, 0.5); }
    if (ph >= 1) { ph -= 1; beat = rnd(3.4, 4.2); way = -way; if (way < 0 && dash <= 0 && lull <= 0 && dart < 0 && !go && x > L && x < W - L) { dart = 0; } }
    // Daddy 1/1/2027 6:15: her front flippers beat high up and down, never dragged back; only when she darts ahead do they close flat behind her
    dash -= dt; if (dart >= 0) { ph = 0; dart += dt / 5.2; var q = dart < 0.22 ? dart / 0.22 : dart < 0.55 ? 0 : (dart - 0.55) / 0.45; q = q * q * (3 - 2 * q); fr = (73 + (dart < 0.22 ? 23 * q : 23 + 22.9 * Math.min(1, q))) % 96; if (dart < 0.30) v += Math.sin(dart / 0.30 * Math.PI) * 0.17 * L * dt; if (dart >= 1) { dart = -1; way = 1; dash = rnd(45, 80); fr = 23; } }
    else fr = 48 - way * 25 * Math.cos(Math.PI * ph);
    var push = ph > 0.06 && ph < 0.52 ? Math.sin((ph - 0.06) / 0.46 * Math.PI) : 0;
    v += (push * rate * 0.088 * (0.35 + 0.65 * slow) + 0.0040) * L * dt; v *= Math.exp(-dt / (3.8 + 3.2 * (1 - rate)));   // Daddy 1/1/2027 6:13: calm and even - every stroke adds a little, the water carries her on, no stop and go
      // legs lying back: less drag, a longer glide
    if (tl <= 0 || Math.abs(ty - y) < L * 0.12) aim();
    // Daddy 12/28 21:10: she swims up and down with her back always up - no circles, no spinning, no rolling over
    var t = top(), goal = Math.max(t, Math.min(low(), go ? y + go * L * 1.4 : ty)), lim = go ? 0.40 : 0.15, tilt = Math.max(-lim, Math.min(lim, (goal - y) / (L * (go ? 3.2 : 5))));   // Daddy 12/31 15:09: her body lies still like a boat on calm water - no rocking of head and tail, she rises and sinks on a long flat line
    w += ((tilt - p) * (go ? 0.42 : 0.16) - w) * Math.min(1, dt * 1.3); p += w * dt;
    x += side * Math.cos(p) * v * dt; y += Math.sin(p) * v * dt;
    if (y < t - L * 0.2) y += Math.min(L * 0.05, t - L * 0.2 - y) * Math.min(1, dt);
    if (y > low()) y += Math.max(-L * 0.05, low() - y) * Math.min(1, dt);
    // out of the picture on one side, a short rest, then she comes back the other way at another depth - when Gem is not waiting right there
    if (side > 0 ? x > W + L * 0.66 : x < -L * 0.66) { rest += dt; if (rest > 3 && !(S && Math.abs(S.x - x) < L * 2.2)) { rest = 0; side = -side; p = 0; w = 0; aim(); y = ty; aim(); } }
    window.TURTLE_SEA = { x: x, y: y, vx: side * Math.cos(p) * v, vy: Math.sin(p) * v, L: L, on: x > -L * 0.7 && x < W + L * 0.7 };
  }
  function cell(i, a) { i = (i + N) % N; var k = L / BW; g.globalAlpha = a; g.drawImage(img, (i % COLS) * FW, Math.floor(i / COLS) * FH, FW, FH, -CX * k, -CY * k, FW * k, FH * k); }
  function draw() {
    var i = Math.floor(fr);
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, B, B); g.translate(B / 2, B / 2); g.scale(-side, 1); g.rotate(-p);
    cell(i, 1);   // 96 pictures a beat: no blending, so a quick flipper leaves no shadow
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
  function load() { setTimeout(function () { img.src = base + 'gem_rua.webp?v=3'; }, 600); }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
