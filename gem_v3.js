window.GEM_V3_TABLE=[0.614,0.568,0.509,0.444,0.377,0.306,0.241,0.179,0.136,0.133,0.204,0.41,0.66,0.84,0.938,0.981,1.0,0.997,0.985,0.963,0.932,0.873,0.793,0.701,0.605,0.506,0.392,0.275,0.179,0.108,0.056,0.012,0.003,0.09,0.336,0.623,0.824,0.914,0.951,0.96,0.957,0.951,0.935,0.901,0.864,0.83,0.796,0.762,0.731,0.704,0.679,0.651];window.GEM_V3_SLEEP=12;
/* THE OCEAN'S HIDDEN GEM - Gem v3 swims over the whole page (Daddy + Son 12/27/2026).
   She stays on the screen while the page scrolls, swims in every direction, breathes bubbles, and sleeps in her shell house. Tap the house: sleep / wake up. */
(function () {
  'use strict';
  if (window.__gemV3) return; window.__gemV3 = 1;
  var C = window.GEM_V3_TABLE, base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var FW = 240, FH = 400, COLS = 8, N = C.length, FPS = 12, PIV = 0.22, NECK = 0.375, ROWS = 52;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // devices with animations switched off: she starts asleep; one tap on the shell wakes her, and the device remembers that
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  var css = document.createElement('style');
  css.textContent = '.gv3{position:fixed;pointer-events:none;user-select:none;-webkit-user-select:none}' +
    '.gv3-house{right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:41}' +
    '.gv3-house img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}' +
    '.gv3-btn{pointer-events:auto;cursor:pointer;background:none;border:0;padding:0;border-radius:50%;z-index:46;-webkit-tap-highlight-color:transparent}' +
    '.gv3-btn:focus-visible{outline:2px solid #8fe6ff}' +
    '@media print{.gv3{display:none}}';
  document.head.appendChild(css);
  function el(t, c, z) { var e = document.createElement(t); e.className = 'gv3 ' + (c || ''); if (z) e.style.zIndex = z; document.body.appendChild(e); return e; }
  var back = el('div', 'gv3-house'), air = el('canvas', '', 42), gem = el('canvas', '', 43), front = el('div', 'gv3-house'), btn = el('button', 'gv3-house gv3-btn');
  front.style.zIndex = 44; air.style.left = air.style.top = gem.style.left = gem.style.top = '0'; gem.style.willChange = 'transform';
  [back, air, gem, front].forEach(function (e) { e.setAttribute('aria-hidden', 'true'); });
  btn.type = 'button'; btn.setAttribute('aria-label', "Gem's shell house: tap to let Gem sleep or wake up"); btn.style.zIndex = 46;
  back.innerHTML = '<img alt="" src="' + base + 'gem_house_back.webp">'; front.innerHTML = '<img alt="" src="' + base + 'gem_house_front.webp">';
  var ctx = air.getContext('2d'), W, H, L, HS, home, dpr, box, K = 1;
  var gl = gem.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;

  function size() {
    W = document.documentElement.clientWidth || innerWidth; H = innerHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(165, Math.min(270, Math.min(H * 0.30, W * 0.50)));          // whole Gem, ears to tail tip
    HS = W < 600 ? 86 : Math.max(92, Math.min(150, L * 0.56));
    [back, front, btn].forEach(function (e) { e.style.width = e.style.height = HS + 'px'; });
    var m = back.getBoundingClientRect(); home = { x: m.left + HS * 0.43, y: m.top + HS * 0.475 };
    K = Math.min(1.5, dpr); air.width = W * K; air.height = H * K; air.style.width = W + 'px'; air.style.height = H + 'px';
    box = Math.ceil(L * 2.1); gem.width = gem.height = Math.round(box * dpr); gem.style.width = gem.style.height = box + 'px';
    gl.viewport(0, 0, gem.width, gem.height);
  }

  // ---- drawing: one soft ribbon mesh, bell stiff, tail bends behind it ----
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec4 a;uniform float b;varying vec2 v;void main(){v=a.zw;gl_Position=vec4(a.x/b*2.,-a.y/b*2.,0.,1.);}'));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec4 f;uniform float m,o;uniform vec2 z;void main(){vec2 u=clamp(v,vec2(.004),vec2(.996))*z;gl_FragColor=mix(texture2D(s,f.xy+u),texture2D(s,f.zw+u),m)*o;}'));
  gl.linkProgram(P); gl.useProgram(P);
  var U = {}; ['b', 's', 'f', 'm', 'o', 'z'].forEach(function (k) { U[k] = gl.getUniformLocation(P, k); });
  var V = new Float32Array((ROWS + 1) * 8); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a');
  var loc = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  var rows = Math.ceil(N / COLS), ready = false, img = new Image();
  img.onload = function () {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
    ready = true;
  };
  img.src = base + 'gem_v3.webp';
  gem.addEventListener('webglcontextlost', function () { ready = false; gem.style.display = 'none'; });

  size();
  var R = Math.random, S = { x: W * 0.72, y: H * 0.55, a: -0.5, av: 0, v: 0, v1: 0, v2: 0, f: 0, sc: 1, tuck: 0, mode: 'swim', until: 0, gx: 0, gy: 0, gt: -1, stay: false, br: 1 };
  var TX = [], TY = [], TH = []; for (var i = 0; i <= ROWS; i++) TH.push(S.a);
  var tip = { x: 0, y: 0 }, neck = { x: 0, y: 0 }, bub = [], next = 0, zz = 0, c0 = 0;
  function rnd(a, b) { return a + (b - a) * R(); }
  function goal(t) {
    var m = L * 0.33, k, x, y, e, q, best = -1;                          // the next spot lies ahead of her, never behind: no spinning on the spot
    for (k = 0; k < 40; k++) { x = rnd(m, Math.max(m + 1, W - m)); y = rnd(m * 0.9, Math.max(m + 1, H - m * 1.1)); e = Math.atan2(x - S.x, S.y - y) - S.a; q = Math.hypot(x - S.x, y - S.y) * (0.12 + Math.pow(0.5 + 0.5 * Math.cos(e), 1.6)); if (q > best) { best = q; S.gx = x; S.gy = y; } }
    S.gt = t + rnd(24, 36);
  }
  function wake(t) { S.mode = 'swim'; S.until = t + rnd(55, 90); S.gt = -1; S.a = -0.35; S.stay = false; goal(t); S.gy = Math.min(S.gy, H * 0.45); }
  function sleep(t) { S.mode = 'sleep'; S.until = t + rnd(22, 36); }
  btn.addEventListener('click', function () { var t = clock; if (S.mode === 'swim') { S.mode = 'home'; S.stay = true; } else { wake(t); try { localStorage.setItem('gemv3', 'swim'); } catch (e) { } } });

  // scrolling pushes the water a little: she is nudged, then swims on
  var sy0 = window.pageYOffset, push = 0;
  addEventListener('scroll', function () { var y = window.pageYOffset; push += Math.max(-120, Math.min(120, sy0 - y)) * 0.35; push = Math.max(-L, Math.min(L, push)); sy0 = y; }, { passive: true });
  addEventListener('resize', function () { size(); S.x = Math.min(S.x, W); S.y = Math.min(S.y, H); S.gt = -1; if (S.mode === 'sleep') { S.x = home.x; S.y = home.y; } });

  function puff(x, y, r, vx, vy) { if (bub.length < 46) bub.push({ x: x, y: y, r: r, vx: vx, vy: vy, t: 0, l: rnd(2.6, 4.6), p: R() * 6.28 }); }
  function swim(t, dt) {
    var n = N, fr = S.f % n, c = C[Math.floor(fr)], dc = Math.max(0, c - c0); c0 = c;
    var dx = S.gx - S.x, dy = S.gy - S.y, d = Math.hypot(dx, dy);
    if (S.mode === 'swim') {
      if (t > S.until) { S.mode = 'home'; S.stay = false; }
      if (d < L * 0.45 || t > S.gt) { goal(t); dx = S.gx - S.x; dy = S.gy - S.y; d = Math.hypot(dx, dy); }
    }
    var hd = Math.hypot(home.x - S.x, home.y - S.y), near = L * 0.62;
    if (S.mode === 'home') { dx = home.x - S.x; dy = home.y - S.y; d = hd; } else S.hp = null;
    if (S.mode === 'sleep') {
      if (t > S.until && !S.stay) wake(t);
      S.v = S.v1 = S.v2 = 0; S.x += (home.x - S.x) * Math.min(1, dt * 1.2); S.y += (home.y - S.y) * Math.min(1, dt * 1.2);
      S.a += Math.atan2(Math.sin(-0.42 - S.a), Math.cos(-0.42 - S.a)) * Math.min(1, dt * 0.8);
      if (t > zz) { zz = t + 1.5; if (bub.length < 46) bub.push({ x: home.x - HS * 0.05, y: home.y - HS * 0.38, r: rnd(9, 14), vx: rnd(-5, 7), vy: -13, t: 0, l: 3.4, p: R() * 6, z: 1 }); }
    } else {
      var go;
      if (S.mode === 'home') {                                                   // Daddy 22:04: bedtime = she swims home in 5-10 s, no jerk, no pull
        var G = S.hp || (S.hp = { x: S.x, y: S.y, u: 0, pv: 1, T: Math.max(5, Math.min(10, 4 + 6 * hd / (2.2 * L))), ax: Math.sin(S.a) * hd * 0.8, ay: -Math.cos(S.a) * hd * 0.8, by: Math.max(L * 0.2, hd * 0.35), av: S.av });
        G.pv = G.pv * Math.pow(0.976, dt * 60) + dc * 3.1; G.u = Math.min(1, G.u + dt / G.T * (0.5 + 0.5 * G.pv));
        var u1 = G.u * G.u * (3 - 2 * G.u), v1 = 1 - u1, nx = (1 + 2 * u1) * v1 * v1 * G.x + u1 * v1 * v1 * G.ax + u1 * u1 * (3 - 2 * u1) * home.x, ny = (1 + 2 * u1) * v1 * v1 * G.y + u1 * v1 * v1 * G.ay + u1 * u1 * (3 - 2 * u1) * home.y - u1 * u1 * v1 * G.by;
        var mx = nx - S.x, my = ny - S.y, k1 = Math.max(0, Math.min(1, (G.u - 0.5) / 0.22)), d1 = (Math.hypot(mx, my) > 0.02 ? Math.atan2(mx, -my) : S.a) - S.a, d2 = -0.25 - S.a;
        d1 = Math.atan2(Math.sin(d1), Math.cos(d1)) * (1 - k1) + Math.atan2(Math.sin(d2), Math.cos(d2)) * k1; G.av += (Math.max(-1.1, Math.min(1.1, d1 * 1.6)) - G.av) * Math.min(1, dt * 3); S.a += G.av * dt; S.av = 0;
        go = Math.hypot(mx, my) / Math.max(dt, 0.001); S.x = nx; S.y = ny; S.v = S.v2 = 0; if (G.u >= 1) sleep(t);
      } else {
      var want = Math.atan2(dx, -dy);
      want += 0.42 * Math.sin(t * 0.37) + 0.2 * Math.sin(t * 0.21 + 1.3);  // long soft curves
      var dA = Math.atan2(Math.sin(want - S.a), Math.cos(want - S.a)), wm = Math.min(0.6, 0.03 + S.v / (0.55 * L)), w = Math.max(-wm, Math.min(wm, dA * 0.6));
      S.av += (w - S.av) * Math.min(1, dt * 2.5); S.a += S.av * dt;
      S.v += L * 0.78 * dc ; S.v *= Math.pow(0.976, dt * 60);   // Daddy 12/27: the old v1 swim - a clear push on every squeeze, then the water slows her
      S.v2 = S.v;
      go = S.v2;
      S.x += Math.sin(S.a) * go * dt; S.y -= Math.cos(S.a) * go * dt;
      }
      if (S.mode === 'swim') {                                                   // soft glass at the edges of the screen
        var m = L * 0.24, k = Math.min(1, dt * 2.2);
        if (S.x < m) S.x += (m - S.x) * k; if (S.x > W - m) S.x += (W - m - S.x) * k;
        if (S.y < m) S.y += (m - S.y) * k; if (S.y > H - m) S.y += (H - m - S.y) * k;
      }
      var q = push * Math.min(1, dt * 5); S.y += q; push -= q;
      if (t > next) {                                                            // oxygen: small bubbles leave the tail and rise
        next = t + (c > 0.6 ? rnd(0.10, 0.26) : rnd(0.35, 0.9)); var u = R(), bx = neck.x + (tip.x - neck.x) * (0.35 + 0.65 * u), by = neck.y + (tip.y - neck.y) * (0.35 + 0.65 * u);
        puff(bx + rnd(-1, 1) * L * 0.045, by + rnd(-1, 1) * L * 0.03, L * rnd(0.006, 0.021), -Math.sin(S.a) * go * 0.25 + rnd(-4, 4), Math.cos(S.a) * go * 0.25);
      }
    }
    var sleepy = S.mode === 'sleep', ns = sleepy ? 0.56 : S.mode === 'home' ? 0.56 + 0.44 * Math.max(0, Math.min(1, (hd - HS * 0.12) / (L * 0.42))) : Math.min(1, 0.56 + Math.max(0, hd - HS * 0.35) / (L * 0.5));
    S.sc += (ns - S.sc) * Math.min(1, dt * (sleepy ? 1 : 1.4));
    var tk = sleepy ? 1 : S.mode === 'home' ? Math.max(0, Math.min(1, 1 - (hd - HS * 0.1) / (L * 0.35))) : Math.max(0, 1 - hd / (HS * 0.8));
    S.tuck += (tk - S.tuck) * Math.min(1, dt * 1.3);
    S.br += ((sleepy ? 0.80 + 0.08 * Math.sin(t * 1.3) : 1) - S.br) * Math.min(1, dt * 1.5);
    if (sleepy && !(c > 0.9 && c > C[(Math.floor(fr) + n - 2) % n])) S.f += dt * FPS * 0.7; else if (sleepy) S.f = S.f; else S.f += dt * FPS;
    // tail: every piece follows the path of the piece before it, like a ribbon drawn through water; a turn of the head never sweeps it sideways
    var Hh = L * S.sc, seg = Hh / ROWS, nk = Math.floor(NECK * ROWS), dn = (NECK - PIV) * Hh, x0 = S.x - Math.sin(S.a) * dn, y0 = S.y + Math.cos(S.a) * dn, keep = Math.exp(-dt * 0.22), i;
    for (i = 0; i <= nk; i++) TH[i] = S.a;
    if (!TX.length || Math.hypot(x0 - TX[nk], y0 - TY[nk]) > L * 0.8) { for (i = nk; i <= ROWS; i++) { TX[i] = x0 - Math.sin(S.a) * seg * (i - nk); TY[i] = y0 + Math.cos(S.a) * seg * (i - nk); } }
    TX[nk] = x0; TY[nk] = y0;
    for (i = nk + 1; i <= ROWS; i++) {
      var g = Math.atan2(TX[i - 1] - TX[i], TY[i] - TY[i - 1]), m2 = 0.04 + 0.11 * Math.min(1, (i - nk) / 13), e2 = g - TH[i - 1]; e2 = Math.atan2(Math.sin(e2), Math.cos(e2)) * keep; e2 = Math.max(-m2, Math.min(m2, e2));
      TH[i] = TH[i - 1] + e2; TX[i] = TX[i - 1] - Math.sin(TH[i]) * seg; TY[i] = TY[i - 1] + Math.cos(TH[i]) * seg;
    }
  }
  var EYE = window.GEM_V3_SLEEP || 0;
  function draw(t) {
    var Hh = L * S.sc, Ww = Hh * FW / FH, x = 0, y = 0, i, s, th, ds = Hh / ROWS, pr = Math.round(PIV * ROWS), px = [], py = [];
    var br = S.mode === 'sleep' ? 1 + 0.018 * Math.sin(t * 1.3) : 1;
    x = Math.sin(S.a) * PIV * Hh; y = -Math.cos(S.a) * PIV * Hh;
    for (i = 0; i <= ROWS; i++) {
      s = i / ROWS; th = TH[i]; var d = Math.max(0, (s - NECK) / (1 - NECK));
      var wv = Hh * 0.030 * Math.pow(d, 1.3) * (Math.sin(6.283 * (0.21 * t - 0.8 * d)) + 0.35 * Math.sin(6.283 * (0.34 * t - 1.35 * d) + 1)) * (1 - S.tuck), nx = Math.cos(th), ny = Math.sin(th), w = Ww / 2 * br * (1 - 0.35 * S.tuck * d);
      var cx = x + nx * wv, cy = y + ny * wv, o = i * 8;
      V[o] = cx - nx * w; V[o + 1] = cy - ny * w; V[o + 2] = 0; V[o + 3] = s; V[o + 4] = cx + nx * w; V[o + 5] = cy + ny * w; V[o + 6] = 1; V[o + 7] = s;
      if (i === Math.round(NECK * ROWS)) neck = { x: S.x + cx, y: S.y + cy }; if (i === ROWS - 2) tip = { x: S.x + cx, y: S.y + cy };
      var st = ds * (d > 0 ? 1 - 0.72 * S.tuck : 1); x -= Math.sin(th) * st; y += Math.cos(th) * st;
    }
    gem.style.transform = 'translate3d(' + (S.x - box / 2).toFixed(2) + 'px,' + (S.y - box / 2).toFixed(2) + 'px,0)';
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bufferData(gl.ARRAY_BUFFER, V, gl.DYNAMIC_DRAW);
    var f = S.f % N, a = Math.floor(f), b = (a + 1) % N, m = f - a; if (S.mode === 'sleep') { a = b = EYE; m = 0; }
    gl.uniform1f(U.b, box); gl.uniform1f(U.m, m); gl.uniform1f(U.o, S.br); gl.uniform2f(U.z, 1 / COLS, 1 / rows);
    gl.uniform4f(U.f, (a % COLS) / COLS, Math.floor(a / COLS) / rows, (b % COLS) / COLS, Math.floor(b / COLS) / rows);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, (ROWS + 1) * 2);
  }
  function bubbles(t, dt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, air.width, air.height); ctx.setTransform(K, 0, 0, K, 0, 0);
    for (var i = bub.length - 1; i >= 0; i--) {
      var b = bub[i]; b.t += dt; if (b.t > b.l || b.y < -20) { bub.splice(i, 1); continue; }
      if (!b.z) { b.vy += (-26 - b.r * 5 - b.vy) * Math.min(1, dt * 0.9); b.vx *= Math.pow(0.4, dt); }
      b.x += (b.vx + 7 * Math.sin(t * 2.4 + b.p)) * dt; b.y += b.vy * dt;
      var k = b.t / b.l, al = Math.min(1, b.t * 4) * Math.min(1, (1 - k) * 2.5), r = b.r * (1 + 0.45 * k);
      if (b.z) { ctx.globalAlpha = al * 0.75; ctx.fillStyle = '#d9f6ff'; ctx.font = 'italic 700 ' + r.toFixed(1) + 'px Georgia,serif'; ctx.fillText('z', b.x, b.y); continue; }
      ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, 6.2832); ctx.fillStyle = 'rgba(150,225,255,.16)'; ctx.fill(); ctx.lineWidth = Math.max(0.7, r * 0.2); ctx.strokeStyle = 'rgba(205,245,255,.8)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(b.x - r * 0.35, b.y - r * 0.38, Math.max(0.5, r * 0.24), 0, 6.2832); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  var clock = 0, last = 0;
  S.until = 75; goal(0);
  if (still) { S.mode = 'sleep'; S.stay = true; S.x = home.x; S.y = home.y; S.sc = 0.56; S.tuck = 1; S.a = -0.42; }
  function tick(dt) { var k = Math.max(1, Math.ceil(dt / 0.034)); for (var i = 0; i < k; i++) { clock += dt / k; swim(clock, dt / k); } }
  function frame(n) {
    requestAnimationFrame(frame); if (!ready || document.hidden) { last = n; return; }
    var dt = Math.min(0.1, (n - last) / 1000 || 0); last = n; tick(dt); draw(clock); bubbles(clock, dt);
  }
  window.__gemV3test = function (sec, mode) { if (mode) { S.mode = mode; S.stay = true; } for (var i = 0; i < sec * 30; i++) { tick(1 / 30); draw(clock); bubbles(clock, 1 / 30); } return JSON.stringify({ x: S.x | 0, y: S.y | 0, a: +S.a.toFixed(2), v: S.v2 | 0, L: L | 0, mode: S.mode, sc: +S.sc.toFixed(2), bub: bub.length, ready: ready, err: gl.getError() }); };
  requestAnimationFrame(frame);
})();
