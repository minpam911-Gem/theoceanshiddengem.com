/* THE OCEAN'S HIDDEN GEM - the pearl sea turtle, Gem's friend (Daddy + Son 12/28/2026).
   She paddles slowly across the sea, a little up, a little down, leaves the picture and comes back. Fine bubbles from her nose. Gem's own files are not touched. */
(function () {
  'use strict';
  if (window.__gemTurtle) return; window.__gemTurtle = 1;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  if (still) return;
  var cv = document.createElement('canvas'), g = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }), img = new Image();
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:40;will-change:transform';
  if (!g) return;
  var W, H, L, B, D, x, y, p = 0, v = 0, w = 0, side = 1, rest = 0, ty, tl = 0, look = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() {
    W = document.documentElement.clientWidth; H = window.innerHeight; D = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(74, Math.min(152, W * 0.108, H * 0.2)); B = Math.ceil(L * 1.72); cv.width = cv.height = Math.round(B * D); cv.style.width = cv.style.height = B + 'px';
  }
  var tb = 0;
  function mark() {
    var q0 = document.querySelectorAll ? document.querySelectorAll('.t-scroll, .t-diamond') : [], i, r, o = window.pageYOffset || 0; tb = H * 0.24 + L * 0.13;
    for (i = 0; i < q0.length; i++) { r = q0[i].getBoundingClientRect(); if (r.height && r.bottom + o < H * 0.8) tb = Math.max(tb, r.bottom + o); }
  }
  function top() { if (!tb) mark(); return Math.max(L * 0.55, Math.min(tb - (window.pageYOffset || 0) + L * 0.50, H - L * 0.60)); }
  // Daddy 12/31 14:52: nobody bumps into anybody - she stays above Gem's shell house and the reef, and gives way to Gem and her tail
  function sea() { return window.GEM_SEA || null; }
  function low(X) { var S = sea(); if (X !== undefined && S && S.hx && Math.abs(X - S.hx) > L * 1.9) return Math.max(top() + 1, H - L * 0.62); return Math.max(top() + 1, Math.min(H - L * 0.62, S ? Math.max(H * 0.5, S.hy - L * 0.42) : H)); }
  // Daddy 1/1/2027 14:53: now and then she swims up, now and then down, now and then level. Each stretch flows into the next
  var mood = 0, moods = [];
  function aim(fresh) {
    mark(); var t = top(), lo = low(), b = lo - t; if (fresh || y === undefined) { ty = rnd(t, lo); mood = 0; tl = rnd(4, 9); return; }
    if (!moods.length) { moods = [-1, 0, 1, 0].sort(function () { return Math.random() - 0.5; }); if (moods[0] && moods[0] === mood) moods.push(moods.shift()); }
    mood = moods.shift(); if (mood < 0 && y < t + b * 0.28) mood = 1; else if (mood > 0 && y > lo - b * 0.28) mood = -1;
    ty = mood ? (mood < 0 ? rnd(t, Math.max(t, y - b * 0.4)) : rnd(Math.min(lo, y + b * 0.4), lo)) : y; tl = mood ? rnd(11, 18) : rnd(8, 13);
  }
  function near(ax, ay, S) {   // from a point to Gem: her bell and the whole tail behind it
    var dx = S.tx - S.x, dy = S.ty - S.y, q = Math.max(0, Math.min(1, ((ax - S.x) * dx + (ay - S.y) * dy) / (dx * dx + dy * dy || 1))), nx = S.x + dx * q, ny = S.y + dy * q;
    return { d: Math.hypot((ax - nx) * 0.8, ay - ny), y: ny, r: S.L * (0.30 - 0.12 * q) };
  }
  var tour = 0, toNext = 1, tdeep = 0, thigh = 0, tshell = 0, tsx = 0;
  function plan() {
    tour = 0; if (--toNext >= 0) return; toNext = 1 + Math.floor(Math.random() * 2); tour = 1;
    var S = sea(), m = document.querySelector && document.querySelector('.t-logo img'), r = m && m.getBoundingClientRect(), t = top(), lo = low();
    tdeep = r && r.bottom > H * 0.3 && r.bottom < H ? Math.max(H * 0.55, r.bottom + L * 0.42) : H * 0.70; tdeep = Math.max(lo, Math.min(H - L * 0.62, tdeep)) > lo ? Math.min(H - L * 0.62, Math.max(tdeep, t)) : tdeep; thigh = t + (tdeep - t) * rnd(0.05, 0.3);
    tsx = S && S.hx ? S.hx : W * 0.93; tshell = Math.max(t, Math.min(lo, Math.min((S ? S.hy : H * 0.9) - L * 1.1, t + (tdeep - t) * 0.42)));
  }
  function way(X) { var c = W * 0.5; return X < c ? thigh + (tdeep - thigh) * ss(W * 0.02, c - W * 0.06, X) : tdeep + (tshell - tdeep) * ss(c + W * 0.03, Math.max(c + W * 0.3, tsx - L * 0.3), X); }
  var seer = 0, duck = [0, 1], lastS = null, slow = 1, dodge = 0, rate = 1, vv = 0, tiltGoal = 0;
  // Daddy 1/1/2027 6:20: living flippers. One beat = raise (slow, easy) -> press down (the strong part) -> a breath. Every beat has its own height and time.
  var ph = 0.55, beat = 4.7, amp = 0.9, big = 0.9, left = 3, lull = 0, dash = rnd(20, 38), fold = 0, foldT = 0, clock = rnd(0, 50), turn = 0, hist = [], blink = 0, nextBlink = rnd(2, 4), calm = 0, lastW = 0, thrust = 0, turnFace = 0, tipX = 900, tipY = 600, wk = 0, ws = 0;
  function wave(q) {   // +1 wings high, -1 wings low
    // Daddy 1/1/2027 6:53: no stop and no snap at the top or the bottom - one unbroken round flow, the press a little quicker than the raise
    return -Math.cos(6.28318 * (q - 0.04 * (1 - Math.cos(6.28318 * q))));
  }
  function step(dt) {
    // Daddy 12/28: only the flippers move her. Daddy 12/31: soft flippers - wings that press the water down and rise again, no reaching forward and back; the push comes on the way down
    var S = sea(), want = 1, go = 0, give = 0, hard = 0; look -= dt; tl -= dt; if (tl <= 0 && !tour) aim();
    if (S && S.mode !== 'sleep') {
      var a = near(x + side * L * 0.75, y + Math.sin(p) * L * 0.6, S), b = near(x, y, S), m = a.d - a.r - L * 0.40, m2 = b.d - b.r - L * 0.66, c = Math.min(m, m2), n = m < m2 ? a : b;
      if (c < L * 1.7) { give = Math.min(1, 1.15 - c / (L * 1.7)); want = Math.max(0.45, c / (L * 1.7)); if (look <= 0) { dodge = y >= n.y ? 1 : -1; if (dodge > 0 && y > low() - L * 0.25) dodge = -1; if (dodge < 0 && y < top() + L * 0.25) dodge = 1; look = 5; } go = dodge; }
      if (m2 < 0) { go = y >= b.y ? 1 : -1; hard = 1; }
    }
    seer -= dt; if (seer <= 0) { seer = 0.4; var F = [], i, q, o, d; if (S && S.mode !== 'sleep') { var gx = lastS ? (S.x - lastS[0]) / Math.max(0.05, clock - lastS[2]) : 0, gy = lastS ? (S.y - lastS[1]) / Math.max(0.05, clock - lastS[2]) : 0; F.push([S.x, S.y, gx, gy, S.L * 0.27], [(S.x + S.tx) / 2, (S.y + S.ty) / 2, gx * 0.9, gy * 0.9, S.L * 0.20], [S.tx, S.ty, gx * 0.8, gy * 0.8, S.L * 0.12]); lastS = [S.x, S.y, clock]; }
      var O = window.BOAT_SEA; if (O && O.on) F.push([O.x - O.half, O.y, O.vx, O.vy, O.L * O.rad], [O.x, O.y, O.vx, O.vy, O.L * O.rad], [O.x + O.half, O.y, O.vx, O.vy, O.L * O.rad]);
      var bs = -1e9, pick = [0, 1], V = Math.max(v, L * 0.10), plans = [[0, 1], [-1, 1], [1, 1], [0, 0.35], [-1, 0.45], [1, 0.45]];
      for (i = 0; i < plans.length; i++) { var mn = 1e9, a1 = Math.sin(p), X = x, Y = y; for (q = 1; q <= 14; q++) { a1 += Math.max(-0.11, Math.min(0.11, (plans[i][0] ? plans[i][0] * 0.42 : p * 0.5) - a1)); X += side * V * plans[i][1]; Y += a1 * V * plans[i][1]; if (Y < top() - L * 0.1) Y = top() - L * 0.1; if (Y > low(X)) Y = low(X);
          for (o = 0; o < F.length; o++) for (var h = -1; h < 2; h++) { d = Math.hypot(X + h * L * 0.34 - F[o][0] - F[o][2] * q, Y - F[o][1] - F[o][3] * q) - F[o][4] - L * 0.34 + q * L * 0.012; if (d < mn) mn = d; } }
        mn = Math.min(mn, L * 0.1) - i * L * 0.004 + (plans[i][0] === duck[0] && plans[i][1] === duck[1] ? L * 0.05 : 0); if (mn > bs) { bs = mn; pick = plans[i]; } }
      duck = F.length ? pick : [0, 1]; }
    if (duck[0]) go = duck[0]; if (duck[1] < 1) want = Math.min(want, duck[1]);
    vv += (go * (hard ? 0.030 : 0) * L - vv) * Math.min(1, dt * 0.8); y += vv * dt;   // Daddy 1/1/2027 6:04: no more lift going up and down - she points her nose and swims there on her own flippers; the water only helps a breath
    slow += (want - slow) * Math.min(1, dt * 0.9);
    clock += dt; dash -= dt;
    // two to four beats, then the wings open and she rides on what she gained
    if (lull > 0) { lull -= dt; if (lull <= 0) { left = 3 + Math.floor(Math.random() * 3); big = rnd(0.82, 1); } }
    var A = fold > 0.02 || lull > 0 ? 0.10 : big * (0.72 + 0.28 * slow);
    amp += (A - amp) * Math.min(1, dt * (A > amp ? 0.6 : 0.7)); rate += ((lull > 0 || foldT > 0 ? 0 : 1) - rate) * Math.min(1, dt * (lull > 0 ? 5 : 1.8));
    var was = ph; ph += dt / beat * rate * (0.7 + 0.3 * slow);
    if (ph >= 1) { ph -= 1; if (lull <= 0 && foldT <= 0) { beat = rnd(4.3, 5.3); big = rnd(0.8, 1); if (--left <= 0) { lull = rnd(2.2, 3.8); if (dash <= 0 && !go && x > L && x < W - L) { foldT = 2.3; lull = 4.2; dash = rnd(50, 85); } } } }
    if (foldT > 0) { foldT -= dt; if (foldT > 1.5) v += 0.16 * L * dt; }   // the one strong dart: wings close flat behind her, then open again
    fold += ((foldT > 0 ? 1 : 0) - fold) * Math.min(1, dt * (foldT > 0 ? 2.1 : 0.9));
    var w1 = wave(ph) * amp, down = dt > 0 ? Math.max(0, (lastW - w1) / dt) : 0; lastW = w1; thrust += (down - thrust) * Math.min(1, dt * 6);
    v += (thrust * 0.172 * (0.5 + 0.5 * slow) + 0.0170) * L * dt; v *= Math.exp(-dt / (slow < 0.7 ? 1.5 : 2.5));   // the push is the real downward speed of her wings; then water only slows her
    // eyes and head: she looks where she goes, looks at Gem when Gem is near, blinks softly, rests her eyes in the glide
    var hd = Math.sin(clock * 0.43) * 0.030 + Math.sin(clock * 0.19 + 1) * 0.035 + (tiltGoal - p) * 0.55;
    if (S && Math.abs(S.x - x) < L * 2.6 && Math.abs(S.y - y) < L * 2 && (S.x - x) * side > 0) hd += Math.max(-0.10, Math.min(0.10, (S.y - y) / (L * 12)));
    turn += (hd - turn) * Math.min(1, dt * 0.9);
    nextBlink -= dt; if (nextBlink < 0) { blink += dt; if (blink > 0.62) { blink = 0; nextBlink = Math.random() < 0.18 ? 0.25 : rnd(3.2, 7.5); } }
    calm += ((lull > 1 ? 1 : 0) - calm) * Math.min(1, dt * 0.8);
    // Daddy 12/28 21:10: she swims up and down with her back always up - no circles, no spinning, no rolling over
    var t = top(), goal = Math.max(t, Math.min(low(tour ? x + side * L * 0.9 : undefined), go ? y + go * L * 1.4 : tour ? way(x + side * L * 0.9) : ty)), lim = go ? 0.42 : tour ? 0.36 : 0.32, tilt = Math.max(-lim, Math.min(lim, (goal - y) / (L * (go ? 2.6 : tour ? 1.1 : 1.7)))); tiltGoal = tilt;   // Daddy 12/31 15:09: her body lies still like a boat on calm water - no rocking of head and tail, she rises and sinks on a long flat line
    w += ((tilt - p) * (go ? 0.46 : tour ? 0.34 : 0.26) - w) * Math.min(1, dt * 1.3); p += w * dt;
    x += side * Math.cos(p) * v * dt; y += Math.sin(p) * v * dt;
    if (y < t - L * 0.2) y += Math.min(L * 0.05, t - L * 0.2 - y) * Math.min(1, dt);
    if (y > low(tour ? x : undefined)) y += Math.max(-L * 0.05, low(tour ? x : undefined) - y) * Math.min(1, dt);
    // out of the picture on one side, a short rest, then she comes back the other way at another depth - when Gem is not waiting right there
    if (side > 0 ? x > W + L * 0.66 : x < -L * 0.66) { rest += dt; if (rest > 3 && !(S && Math.abs(S.x - x) < L * 2.2)) { rest = 0; side = -side; p = 0; w = 0; aim(1); plan(); y = tour ? way(x) : ty; } }
    window.TURTLE_SEA = { x: x, y: y, vx: side * Math.cos(p) * v, vy: Math.sin(p) * v, L: L, on: x > -L * 0.7 && x < W + L * 0.7 };
  }
  // ---- her body: one picture of shell and head, two real wings (bent sheets in space), two hind feet; all of it drawn live
  var K = 685, CX = 667, CY = 385, pr, bufP, bufI, loc = {}, tex, ready = 0, MV = [], MI = [];
  var VS = 'attribute vec2 a;attribute vec4 t;varying vec4 q;uniform vec4 c;void main(){q=t;gl_Position=vec4((a.x*c.x-a.y*c.y)*c.w,-(a.x*c.y+a.y*c.x),0.,1.)*vec4(c.zz,1.,1.);}';
  var FS = 'precision mediump float;varying vec4 q;uniform sampler2D s;uniform vec3 e;void main(){if(q.w<-.5){gl_FragColor=vec4(0.,0.,0.,texture2D(s,q.xy,2.5).a*.42*(-1.-q.w));return;}vec4 k=texture2D(s,q.xy);if(q.w<.5){vec4 kb=texture2D(s,q.xy,e.z);k.rgb=mix(k.rgb,kb.rgb/max(kb.a,.15)*k.a,min(1.,e.z*.62));}if(q.w<.5)k*=1.-q.w*2.04;k.rgb*=q.z;float al=k.a;' +
    'if(q.w>.5){vec2 o=q.xy*vec2(1024.,512.)-vec2(83.,67.);float cs=cos(-.16),sn=sin(-.16);vec2 m=vec2(o.x*cs+o.y*sn,-o.x*sn+o.y*cs);float r=m.x/18.5;if(abs(r)<1.18){float b=max(0.,1.-r*r);' +
    'float lo=9.0*pow(b,.8),hi=-mix(-8.6,13.5,e.x)*pow(b,.62);float w=1.1;float ins=smoothstep(hi-w,hi+w,m.y)*(1.-smoothstep(lo-w,lo+w,m.y))*step(abs(r),1.);' +
    'vec2 i=m-vec2(-1.5+e.y,-.8);float d=length(i);vec3 c=mix(vec3(.05,.07,.13),vec3(.20,.30,.42),smoothstep(3.,10.,d)*.8);c=mix(c,vec3(.56,.66,.70),smoothstep(11.5,13.5,d));c+=vec3(.16,.26,.30)*smoothstep(1.,8.,i.y)*(1.-smoothstep(8.,11.,d));' +
    'c*=.55+.45*smoothstep(0.,6.,m.y-hi);c=mix(c,vec3(.95,1.,1.),1.-smoothstep(2.1,3.3,length(i-vec2(-3.4,-4.))));c=mix(c,vec3(.75,.9,.95),.7*(1.-smoothstep(.8,1.8,length(i-vec2(3.6,3.2)))));' +
    'k.rgb=mix(k.rgb,c*al,ins);float ln=(1.-smoothstep(.7,2.1,abs(m.y-hi)))*smoothstep(1.02,.9,abs(r));float l2=(1.-smoothstep(.3,1.3,abs(m.y-lo)))*smoothstep(1.,.85,abs(r))*.55;k.rgb=mix(k.rgb,vec3(.13,.19,.27)*al,max(ln,l2)*.9);' +
    'float cr=(1.-smoothstep(.4,1.5,abs(m.y-hi+4.2)))*(1.-smoothstep(.5,.95,abs(r)))*.35*e.x;k.rgb=mix(k.rgb,vec3(.33,.42,.45)*al,cr);}}gl_FragColor=vec4(k.rgb,al);}';
  function glStart() {
    function sh(t, c) { var o = g.createShader(t); g.shaderSource(o, c); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.warn(g.getShaderInfoLog(o)); return o; }
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.bindAttribLocation(pr, 0, 'a'); g.bindAttribLocation(pr, 1, 't'); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return; g.useProgram(pr);
    loc.c = g.getUniformLocation(pr, 'c'); loc.e = g.getUniformLocation(pr, 'e'); bufP = g.createBuffer(); bufI = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, bufP); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, bufI); g.enableVertexAttribArray(0); g.enableVertexAttribArray(1); g.vertexAttribPointer(0, 2, g.FLOAT, false, 24, 0); g.vertexAttribPointer(1, 4, g.FLOAT, false, 24, 8);
    tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, tex); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); ready = 1;
  }
  function pt(X, Y, tx, ty, l, e) { MV.push((X - CX) / K, (Y - CY) / K, tx / 1024, ty / 512, l, e || 0); return MV.length / 6 - 1; }
  function quad(a, b, c, d) { MI.push(a, b, c, b, d, c); }
  function ss(a, b, t) { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); }
  // screen directions (x right, y down, z to the viewer): her nose, her near side, her back
  var F = [-0.895, -0.125, 0.42], O = [0.43, 0.10, 0.895], U = [-0.13, -0.985, -0.05], NU = 26, NV = 8, MID = [24.0, 27.5, 34.4, 37.1, 36.0, 35.2, 33.2, 28.0, 19.8, 12.2, 9.5];   // MID: the middle line of the blade, so both faces share one outline to the very tip
  // Daddy 1/1/2027 6:42: a wing is one broad blade. It bows softly along its length and rows in an arc from the shoulder; it never twists like a fan, root and tip always show the same face
  function joint(far, u, q) {
    var lag = 0.125 * u * (0.55 + 0.45 * u), W1 = wave(q - lag) * amp, W0 = wave(q - lag - 0.03) * amp, vel = (W1 - W0) / 0.03, op = 1 - fold;   // the tip follows the shoulder
    var rec = ss(0, 6.5, vel), prs = ss(0, 8.5, -vel), hi = ss(0.05, 1, W1);
    var fl = (-0.24 - 0.30 * (1 - amp) + (W1 > 0 ? (far ? 1.08 : 1.10) : 0.98) * W1 * (0.55 + 0.45 * ss(0, 0.45, u))) * op + fold * -0.30;   // high above the shell, deep below the belly
    fl += (1 - amp) * 0.05 * Math.sin(clock * 1.25 - u * 1.4) - rec * 0.85 * u * u * op + (far ? 0.20 : 0.46) * prs * u * u * op - 0.16 * u * op * (1 - 0.5 * Math.abs(W1));   // elbow first on the way up; on the way down the water bows the tip up
    var sw = far ? -0.14 + 0.12 * u * u + rec * (0.42 + 0.20 * u) + prs * 0.50 + hi * 0.52 : 0.12 + 0.34 * u * u - 0.10 * W1 + rec * (0.20 + 0.52 * u) + prs * 0.20 + hi * 0.16;
    sw = (sw + 0.06 * (1 - amp)) * op + fold * (1.02 + 0.16 * u);
    var tw = Math.max(-0.5, Math.min(0.6, (0.034 * Math.min(0, vel) - 0.42 * rec) * (0.35 + 0.65 * u) * op + 0.10 - fold * 0.8));
    var o = far ? -1 : 1, cf = Math.cos(fl), sf = Math.sin(fl), cs = Math.cos(sw), sn = Math.sin(sw), r = { E: [], C: [], M: [], fl: fl }, k, c0, n0, h;
    for (k = 0; k < 3; k++) { h = cs * o * O[k] - sn * F[k]; r.E[k] = cf * h + sf * U[k]; c0 = cs * F[k] + sn * o * O[k]; n0 = -sf * h + cf * U[k]; r.C[k] = Math.cos(tw) * c0 + Math.sin(tw) * n0; r.M[k] = -Math.sin(tw) * c0 + Math.cos(tw) * n0; }
    if (far) { var bs = Math.pow(cf, 5) * (1 - ss(0.38, 0.86, W1)); r.E[0] -= 0.46 * bs; r.E[1] += 0.20 * bs; }   // the far wing passes under her chin with its tip in sight
    return r;
  }
  function wing(far, rx, ry, len, wid, dim) {
    var P = [], i, j, px = 0, py = 0, o = far ? -1 : 1, du = 1 / NU, q = ph;
    var mid = joint(far, 0.45, q), ml = Math.hypot(mid.E[0], mid.E[1]) || 1, mx = mid.E[0] / ml, my = mid.E[1] / ml, S = -mid.C[0] * my + mid.C[1] * mx, A = mid.C[0] * mx + mid.C[1] * my, M = mid.M;
// Daddy 1/1/2027 7:11: a paddle never disappears - passing her side the blade still shows its flesh, elbow and tip; its two faces melt into each other
    var S0 = S, mx2 = ss(-0.54, 0.54, S0), wd = Math.sqrt(S0 * S0 + (far ? 0.06 : 0.10)), pass;
    A *= far ? 0 : 0.55; var slf = Math.sqrt(ml * ml + 0.01 + 0.10 * ss(0.15, 0.6, mid.fl) + 0.07 * ss(0.1, 0.55, -mid.fl)), nar = far ? 0.45 + 0.55 * ss(0.12, 0.62, ml) : 1;   // seen from the end the blade is short and slim, and opens as it swings out
    var th = Math.atan2(my, mx), up = ss(-0.15, 0.55, wave(q) * amp) * (1 - fold); rx += far ? up * 30 : -44 * (1 - fold) * ss(-0.1, 0.9, Math.cos(th - 0.1)); ry += up * (far ? -30 : 0);   // the shoulder slides under the shell as the wing goes up
    // Daddy 1/1/2027 6:59: no broken corner at the armpit. The blade has a bone: near the shoulder it can hardly bend, the bow grows softly toward the tip and is never tighter than the blade is wide
    // Daddy 1/1/2027 7:46: the part by the armpit hardly moves, she rows from the middle of the blade outward, and lifts it only to the height of her eyes
    var thr = 0.55 + 0.56 * (th - 0.55) * (1 - fold) + (th - 0.55) * fold;
    for (pass = 0; pass < 2; pass++) {
    // Daddy 1/1/2027 7:58: one blade, one outline while it turns over: both faces lie exactly on each other, the scales soften and the two colours melt slowly
    S = pass ? -wd : wd; var eg = 1 - Math.min(1, Math.abs(S0) / 0.75), vis = pass ? 1 - mx2 : Math.min(1, mx2 * 3); if (vis < 0.02) continue; P = []; px = 0; py = 0;
    for (i = 0; i <= NU; i++) {
      var u = i / NU, J = joint(far, u, q), E = J.E, d0 = Math.sin(Math.atan2(E[1], E[0]) - th), lim = (far ? 0.24 : 0.78) * ss(0.40, 1, u), out = th + (lim > 0.001 ? lim * Math.tanh(d0 / lim) : 0), an = far ? out : thr + (out - thr) * ss(0.16, 0.70, u), sl = far ? slf : Math.sqrt(E[0] * E[0] + E[1] * E[1] + 0.05), ex = Math.cos(an), ey = Math.sin(an);
      if (i) { px += ex * sl * len * du; py += ey * sl * len * du; }
      var mf = u * 10, mi = Math.min(9, Math.floor(mf)), mc = MID[mi] + (MID[mi + 1] - MID[mi]) * (mf - mi);
      for (j = 0; j <= NV; j++) { var vv0 = -70 + 176 * j / NV, c = (vv0 - mc + mc * S0 / S) * wid * nar * (far ? 0.60 + 0.40 * ss(0, 0.34, u) : 1 - 0.66 * (1 - Math.sqrt(1 - Math.pow(1 - Math.min(1, u / 0.30), 2))) * (1 - fold) * ss(-1.0, -0.25, J.fl)) * (1 + 0.14 * (1 - ss(0.16, 0.58, u))); P.push([rx + px + (ex * A * ss(0.05, 0.5, u) - ey * S) * c, ry + py + (ey * A * ss(0.05, 0.5, u) + ex * S) * c, 2 + (far ? 46 + 288 * u : 334 * u), 290 + (vv0 + 70), M, u]); }
    }
    var face = S * o < 0 ? 340 : 0; if (!far) { tipX = rx + px; tipY = ry + py; }
    if (!far && dim > 0) turnFace = Math.pow(1 - Math.min(1, Math.abs(S0) / 0.50), 1.2);
    // which face does the viewer see: the blue back of the wing or its pale underside
    var n = NV + 1;
    for (i = 0; i < NU; i++) for (j = 0; j < NV; j++) {
      var a = P[i * n + j], b = P[i * n + j + 1], d = P[(i + 1) * n + j], e = P[(i + 1) * n + j + 1];
      var back = face, id = [a, b, d, e].map(function (t) {
        var cn = Math.pow((t[3] - 378) / 88, 2), ra = far ? 1 : 1 - (1 - ss(0.01 + (0.17 + 0.20 * eg) * cn + 0.04 * eg, 0.13 + (0.27 + 0.34 * eg) * cn + 0.08 * eg, t[5])) * (1 - 0.35 * fold);   // the round end of the shoulder melts into her skin, no corner sticks out
        var l = (0.90 + 0.20 * Math.max(-1, Math.min(1, -t[4][1])) * (back ? -0.35 : 1) + 0.05 * t[5] + (back ? 0.03 : 0) + (back ? -0.10 * (1 - ss(0.02, 0.36, t[5])) - 0.05 * (1 - ss(0, 0.5, t[5])) * Math.pow((t[3] - 378) / 82, 2) : 0.10 * (1 - ss(0.05, 0.50, t[5])) * (0.45 - Math.pow((t[3] - 378) / 82, 2)))) * dim;   // a strong round shoulder: fuller at the armpit, light on the muscle, slimming softly toward the tip
        return pt(t[0] + (dim < 0 ? 9 : 0), t[1] + (dim < 0 ? 15 : 0), t[2] + back, t[3], l, dim < 0 ? -2 + (1 - vis * ra) : (1 - vis * ra) * 0.49); });
      quad(id[0], id[1], id[2], id[3]);
    }
    }
  }
  function foot(X, Y, w, h, tx, ty, hx, hy, ang, dx, dy, dim) {   // hind foot: turns in its joint under the shell, the tip a little late
    var i, j, n = 7, b = MV.length / 6;
    for (i = 0; i <= n; i++) for (j = 0; j <= n; j++) { var qx = X + w * i / n, qy = Y + h * j / n, rx = qx - hx, ry = qy - hy, r = Math.max(0, rx * dx + ry * dy), a = ang(Math.min(1, r / 110)) * ss(-12, 40, r), c = Math.cos(a), s1 = Math.sin(a); pt(hx + rx * c - ry * s1, hy + rx * s1 + ry * c, tx + w * i / n, ty + h * j / n, dim); }
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) quad(b + i * (n + 1) + j, b + i * (n + 1) + j + 1, b + (i + 1) * (n + 1) + j, b + (i + 1) * (n + 1) + j + 1);
  }
  function body() {
    var i, j, nx = 40, ny = 16, b = MV.length / 6;
    for (i = 0; i <= nx; i++) for (j = 0; j <= ny; j++) {
      var X = 325 + 650 * i / nx, Y = 212 + 280 * j / ny, k = (1 - ss(430, 560, X)) * (1 - 0.75 * ss(370, 440, Y)), a = -turn * k, c = Math.cos(a), s1 = Math.sin(a), rx = X - 530, ry = Y - 345, st = 1 + 0.018 * k * (amp - 0.5);
      pt(530 + (rx * c - ry * s1) * st, 345 + rx * s1 + ry * c, 2 + X - 325, 2 + Y - 212, 1, 1);
    }
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) quad(b + i * (ny + 1) + j, b + i * (ny + 1) + j + 1, b + (i + 1) * (ny + 1) + j, b + (i + 1) * (ny + 1) + j + 1);
  }
  function draw() {
    if (!ready) return; MV.length = 0; MI.length = 0;
    wing(1, 496, 382, 286, 0.80, 0.86);
    foot(806, 412, 84, 74, 860, 290, 846, 440, function (u) { return Math.sin((ph + 0.35 - 0.10 * u) * 6.283) * 0.10 * (0.25 + 0.75 * amp) * (0.5 + 0.5 * u) - w * 0.5; }, 0, 1, 0.82);
    foot(876, 372, 170, 124, 684, 290, 925, 408, function (u) { return Math.sin((ph - 0.12 - 0.12 * u) * 6.283) * 0.09 * (0.25 + 0.75 * amp) * (0.5 + 0.5 * u) + w * 0.8; }, 0.84, 0.54, 0.96);
    body();
    var n1 = MI.length; wing(0, 606, 404, 318, 1, -1); var n2 = MI.length;   // soft shade of the near wing, only on her own body
    wing(0, 606, 404, 318, 1, 1.02);
    g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    var z = 2 * L / B, c = Math.cos(-p), s1 = Math.sin(-p), bl = blink > 0 ? Math.sin(Math.min(1, blink / 0.62) * Math.PI) : 0; bl = bl * bl * (3 - 2 * bl);
    g.uniform4f(loc.c, c, s1, z, -side); g.uniform3f(loc.e, (0.88 - 0.12 * calm) * (1 - bl), Math.sin(clock * 0.31) * 1.3 - 0.4, turnFace * 1.25);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(MV), g.DYNAMIC_DRAW); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(MI), g.DYNAMIC_DRAW); g.drawElements(g.TRIANGLES, n1, g.UNSIGNED_SHORT, 0);
    g.blendFuncSeparate(g.ZERO, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE); g.drawElements(g.TRIANGLES, n2 - n1, g.UNSIGNED_SHORT, n1 * 2);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.drawElements(g.TRIANGLES, MI.length - n2, g.UNSIGNED_SHORT, n2 * 2);
    cv.style.transform = 'translate3d(' + (x - B / 2).toFixed(2) + 'px,' + (y - B / 2).toFixed(2) + 'px,0)';
  }
  // Daddy 12/28: a turtle breathes slowly - now and then two to four very fine bubbles leave her nose
  var air = 4;
  function puff() {
    var n = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) setTimeout(function () {
      var e = document.createElement('div'), d = rnd(1.6, 3.6) * (L < 120 ? 0.85 : 1), lx = L * 0.475, ly = -L * 0.165, c = Math.cos(p), s = Math.sin(p);
      if (!e.animate) return;
      e.setAttribute('aria-hidden', 'true');
      e.style.cssText = 'position:fixed;pointer-events:none;z-index:40;border-radius:50%;box-sizing:border-box;border:1px solid rgba(205,240,250,.75);background:rgba(170,225,240,.18);left:' + (x + side * (lx * c - ly * s) - d / 2) + 'px;top:' + (y + lx * s + ly * c - d / 2) + 'px;width:' + d + 'px;height:' + d + 'px';
      document.body.appendChild(e);
      var a = rnd(-5, 5), h = rnd(38, 75), T = rnd(2600, 4200);
      e.animate([{ transform: 'translate(0,0)', opacity: 0 }, { transform: 'translate(' + a + 'px,' + -h * 0.25 + 'px)', opacity: 0.8, offset: 0.25 }, { transform: 'translate(' + -a + 'px,' + -h * 0.65 + 'px)', opacity: 0.6, offset: 0.65 }, { transform: 'translate(' + a * 0.6 + 'px,' + -h + 'px)', opacity: 0 }], { duration: T, easing: 'linear' }).onfinish = function () { e.remove(); };
    }, i * rnd(160, 340));
  }
  // Daddy 1/1/2027 8:23: she glides, she does not drift. Each press leaves a little water behind: fine bubbles from the wing tip and thin soft lines that stay where they are while she moves on
  var wakes = [];
  function leave(X, Y, w1, h1, css, o, T, dx, dy, r, s0, s2) {   // moved by her own clock, so it rests when she rests
    var e = document.createElement('div'), a = -(X - CX) / K * L * side, b = (Y - CY) / K * L, c = Math.cos(p * side), s1 = Math.sin(p * side);
    e.setAttribute('aria-hidden', 'true');
    e.style.cssText = 'position:fixed;pointer-events:none;opacity:0;z-index:39;left:' + (x + a * c - b * s1 - w1 / 2) + 'px;top:' + (y + a * s1 + b * c - h1 / 2) + 'px;width:' + w1 + 'px;height:' + h1 + 'px;' + css;
    document.body.appendChild(e); wakes.push({ e: e, t: 0, T: T, o: o, dx: dx, dy: dy, r: r, a: s0, b: s2 });
  }
  function wake(dt) {
    for (var i = wakes.length - 1; i >= 0; i--) {
      var q1 = wakes[i], u = (q1.t += dt) / q1.T; if (u >= 1) { q1.e.remove(); wakes.splice(i, 1); continue; }
      var go1 = 1 - (1 - u) * (1 - u);
      q1.e.style.opacity = (q1.o * ss(0, 0.22, u) * (1 - ss(0.3, 1, u))).toFixed(3);
      q1.e.style.transform = 'translate(' + (q1.dx * go1).toFixed(1) + 'px,' + (q1.dy * u).toFixed(1) + 'px) rotate(' + q1.r.toFixed(1) + 'deg) scale(' + (q1.a + (q1.b - q1.a) * go1).toFixed(3) + ')';
    }
    if (x < -L * 0.4 || x > W + L * 0.4 || wakes.length > 24) return;
    wk -= dt; ws -= dt; var rot = p * side * 57.3;
    if (wk <= 0 && thrust > 0.35) {
      wk = rnd(0.10, 0.2); var d = rnd(1.4, 3) * (L < 120 ? 0.8 : 1);
      leave(tipX + rnd(-16, 16), tipY + rnd(-14, 14), d, d, 'border-radius:50%;box-sizing:border-box;border:.8px solid rgba(215,245,252,.8);background:rgba(190,235,245,.22)', rnd(0.45, 0.8), rnd(1.3, 2.3), -side * rnd(2, 12), -rnd(8, 24), 0, 1, 1);
    }
    if (ws <= 0 && v > L * 0.115) {   // the surge: water slides off the shell and belly in soft curved lips, two or three to a stroke
      ws = rnd(0.5, 0.85); var k = Math.min(1, (v / L - 0.10) / 0.10), l = L * rnd(0.30, 0.46), top1 = Math.random() < 0.5;
      leave(rnd(700, 860), top1 ? 215 : 520, l, l * rnd(0.20, 0.30), 'border-radius:50%;box-sizing:border-box;border:0 solid rgba(214,247,253,.9);border-' + (top1 ? 'top' : 'bottom') + '-width:' + Math.max(1.4, L * 0.012).toFixed(1) + 'px;filter:blur(' + Math.max(0.7, L * 0.006).toFixed(1) + 'px)', 0.14 + 0.24 * k, rnd(1.0, 1.5), -side * L * 0.06, top1 ? -L * 0.02 : L * 0.02, rot, 0.8, 1.2);
    }
  }
  var last = 0;
  function run(t) { var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; air -= dt; if (air <= 0) { air = rnd(7, 12); puff(); } step(dt); draw(); wake(dt); requestAnimationFrame(run); }
  function start() {
    glStart(); if (!ready) return; size(); x = -L * 0.2; y = Math.min(H * 0.62, H - L); v = L * 0.06; aim(1); document.body.appendChild(cv);
    window.addEventListener('resize', function () { size(); aim(1); }); requestAnimationFrame(run);
  }
  window.__turtleTest = function (sec) { for (var i = 0; i < sec * 30; i++) step(1 / 30); draw(); return [x / W, y / H, p, v / L, side].map(function (n) { return +n.toFixed(3); }); };
  window.__turtlePose = function (o) { ph = o.ph; amp = o.amp; fold = o.fold || 0; turn = o.turn || 0; blink = o.blink || 0; calm = o.calm || 0; p = o.p || 0; w = 0; draw(); return cv.toDataURL(); };
  window.__turtleState = function () { return { x: x, y: y, L: L, p: p, v: v / L, ph: ph, amp: amp, fold: fold, lull: lull, w1: lastW, tour: tour, goal: tour ? way(x) : ty }; };
  window.__turtleTestStep = step;
  window.__turtlePuff = puff;
  img.onload = start;
  function load() { setTimeout(function () { img.src = base + 'gem_rua4.webp?v=1'; }, 600); }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
