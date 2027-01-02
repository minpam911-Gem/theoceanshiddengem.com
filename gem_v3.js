window.GEM_V3_TABLE=[0.614,0.568,0.509,0.444,0.377,0.306,0.241,0.179,0.136,0.133,0.204,0.41,0.66,0.84,0.938,0.981,1.0,0.997,0.985,0.963,0.932,0.873,0.793,0.701,0.605,0.506,0.392,0.275,0.179,0.108,0.056,0.012,0.003,0.09,0.336,0.623,0.824,0.914,0.951,0.96,0.957,0.951,0.935,0.901,0.864,0.83,0.796,0.762,0.731,0.704,0.679,0.651];window.GEM_V3_SLEEP=12;
/* THE OCEAN'S HIDDEN GEM - Gem v3 swims over the whole page (Daddy + Son 12/27/2026).
   She stays on the screen while the page scrolls, swims in every direction, breathes bubbles, and sleeps in her shell house. Tap the house: sleep / wake up. */
(function () {
  'use strict';
  if (window.__gemV3) return; window.__gemV3 = 1;
  var C = window.GEM_V3_TABLE, base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var FW = 240, FH = 400, COLS = 8, N = C.length, FPS = 8, PIV = 0.22, NECK = 0.375, ROWS = 52;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // devices with animations switched off: she starts asleep; one tap on the shell wakes her, and the device remembers that
  try { if (localStorage.getItem('gemv3') === 'swim') still = false; } catch (e) { }
  var css = document.createElement('style');
  css.textContent = '.gv3{position:fixed;pointer-events:none;user-select:none;-webkit-user-select:none}' +
    '.gv3-house{left:0;top:0;z-index:41}' +
    '.gv3-house img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}' +
    '.gv3-btn{pointer-events:auto;cursor:grab;touch-action:none;background:none;border:0;padding:0;border-radius:50%;z-index:46;-webkit-tap-highlight-color:transparent}' +
    '.gv3-btn:focus-visible{outline:2px solid #8fe6ff}' +
    '@media print{.gv3{display:none}}';
  // Daddy 12/28: coral and snails lie around the shell house; anyone can drag them, and the browser remembers where they were left
  css.textContent += '.gv3-toy{pointer-events:auto;cursor:grab;touch-action:none;left:0;top:0;-webkit-tap-highlight-color:transparent}.gv3-toy:active{cursor:grabbing}.gv3-toy img{display:block;width:100%;pointer-events:none;-webkit-user-drag:none}';
  document.head.appendChild(css);
  function el(t, c, z) { var e = document.createElement(t); e.className = 'gv3 ' + (c || ''); if (z) e.style.zIndex = z; document.body.appendChild(e); return e; }
  var back = el('div', 'gv3-house'), air = el('canvas', '', 42), gem = el('canvas', '', 43), front = el('div', 'gv3-house'), btn = el('button', 'gv3-house gv3-btn');
  front.style.zIndex = 44; air.style.left = air.style.top = gem.style.left = gem.style.top = '0'; gem.style.willChange = 'transform';
  [back, air, gem, front].forEach(function (e) { e.setAttribute('aria-hidden', 'true'); });
  btn.type = 'button'; btn.setAttribute('aria-label', "Gem's shell house: tap to let Gem sleep or wake up"); btn.style.zIndex = 46;
  // Daddy 12/28 7:58: the lid closes while she is out playing (nobody steals her pearls) and opens when she comes home. Three slices of one picture: bed, lid, crown.
  back.innerHTML = ['56% 0 0 0', '0 0 43.6% 0'].map(function (c) { return '<img alt="" style="clip-path:inset(' + c + ');-webkit-clip-path:inset(' + c + ');transform-origin:50% 56.4%" src="' + base + 'gem_house_back_pearl.webp">'; }).join('');
  var lid = back.children[1], LID = 0, lk = 1, lt = 0; front.innerHTML = '<img alt="" src="' + base + 'gem_house_front_pearl.webp"><img alt="" style="transform-origin:50% 72%" src="' + base + 'gem_house_lid.webp">'; var shut = front.children[1];
  // art, height/width, size and place counted in shell sizes from the shell's bottom right corner
  var TOYS = [['coral', 1.02, 0.60, 1.62, 0.04, 40], ['snail', 0.625, 0.44, 1.30, -0.02, 45], ['coral2', 1.007, 0.52, 1.10, 0.14, 40], ['shells', 0.523, 0.46, 0.88, -0.05, 45], ['mush', 1.176, 0.62, 2.16, 0.0, 41]], kept = {}, held = null, bob = 0;
  try { kept = JSON.parse(localStorage.getItem('gemv3toys') || '{}') || {}; } catch (e) { }
  TOYS = TOYS.map(function (a) { var o = { n: a[0], r: a[1], s: a[2], dx: a[3], dy: a[4], x: 0, y: 0, w: 0, h: 0, next: Math.random() * 3, e: el('div', 'gv3-toy', a[5]) }; o.e.setAttribute('aria-hidden', 'true'); o.e.innerHTML = '<img alt="" draggable="false" src="' + base + (o.n === 'snail' ? 'gem_oc_bien' : 'rewards/' + o.n) + '.webp">'; if (o.n === 'mush') { o.g = document.createElement('div'); o.g.style.cssText = 'position:absolute;left:-18%;top:-14%;width:136%;height:120%;pointer-events:none;z-index:-1;background:radial-gradient(closest-side at 42% 36%,rgba(186,150,255,.62),rgba(150,130,255,.22) 48%,transparent),radial-gradient(closest-side at 62% 48%,rgba(255,170,205,.45),transparent 80%),radial-gradient(closest-side at 32% 58%,rgba(120,240,225,.48),transparent 80%)'; o.e.appendChild(o.g); o.im = o.e.querySelector('img'); o.im.style.position = 'relative'; } grab(o); return o; });
  // Daddy 12/28 7:56: his own layout is where everything lies for every visitor - shells at Hoang Sa, conch at Truong Sa, mushroom by the map, a coral in each corner. They belong to the page, so they scroll with it and never cover the text; anyone may drag them.
  var SPOT = { shells: [0.768, 0.545], snail: [0.833, 0.80], mush: [0.199, 0.73] }, reefKept = {}, map = null;
  try { reefKept = JSON.parse(localStorage.getItem('gemv3reef') || '{}') || {}; } catch (e) { }
  function mapBox() { var i = document.querySelector('.logo-wrap img'), r = i && i.getBoundingClientRect(); return r && r.width > 20 ? { x: r.left, y: r.top + window.pageYOffset, w: r.width, h: r.height } : { x: W / 2 - 160, y: 98, w: 320, h: 379 }; }
  function up(o) { return o.fix ? 0 : window.pageYOffset; }
  function put(o) { o.x = Math.max(0, Math.min(W - o.w, o.x)); o.y = Math.max(0, Math.min((o.fix ? H : document.documentElement.scrollHeight) - o.h, o.y)); o.e.style.transform = 'translate3d(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px,0)' + (held === o ? ' scale(1.1)' : ''); }
  function lay() {
    map = mapBox(); var small = W < 700;
    TOYS.forEach(function (o) {
      var p = SPOT[o.n], k = reefKept[o.n]; o.fix = !p; o.e.style.position = o.fix ? 'fixed' : 'absolute';      // Daddy 12/30: the two corals stay still on the screen while the page scrolls; only a hand moves them
      o.w = (p ? 99 * Math.max(0.62, map.w / 320) : HT) * o.s; o.h = o.w * o.r; o.e.style.width = o.w + 'px';
      if (k && isFinite(k[0]) && isFinite(k[1]) && !o.fix === !k[2]) { o.x = o.fix ? k[0] * W : map.x + k[0] * map.w; o.y = o.fix ? k[1] * H : map.y + k[1] * map.h; }
      else if (p) { o.x = map.x + p[0] * map.w - o.w / 2; o.y = map.y + p[1] * map.h - o.h / 2; }
      else if (small) { o.x = W - 22 - HT * (o.n === 'coral' ? 1.52 : 1.10) - o.w / 2; o.y = H - 6 - o.h; }
      else { o.x = o.n === 'coral2' ? W * 0.043 - o.w / 2 : W - 22 - HT * 1.36 - o.w / 2; o.y = H - (o.n === 'coral2' ? 40 : 20) - o.h; }
      put(o);
    });
  }
  function grab(o) {
    var ox, oy, id = null;
    o.e.addEventListener('pointerdown', function (e) { if (id !== null) return; id = e.pointerId; try { o.e.setPointerCapture(id); } catch (x) { } ox = e.clientX - o.x; oy = e.clientY + up(o) - o.y; held = o; put(o); burst(o, 7); e.preventDefault(); });
    o.e.addEventListener('pointermove', function (e) { if (e.pointerId !== id) return; o.x = e.clientX - ox; o.y = e.clientY + up(o) - oy; put(o); if (Math.random() < 0.3) burst(o, 1); });
    function drop(e) { if (e.pointerId !== id) return; id = null; held = null; put(o); burst(o, 5); reefKept[o.n] = o.fix ? [o.x / W, o.y / H, 1] : [(o.x - map.x) / map.w, (o.y - map.y) / map.h, 0]; try { localStorage.setItem('gemv3reef', JSON.stringify(reefKept)); } catch (x) { } }
    o.e.addEventListener('pointerup', drop); o.e.addEventListener('pointercancel', drop);
  }
  function burst(o, n) { var oy = o.y - up(o); if (oy < -o.h || oy > H + 40) return; while (n--) puff(o.x + o.w * rnd(0.2, 0.8), oy + o.h * rnd(0.15, 0.6), HS * rnd(0.007, 0.018), rnd(-14, 14), rnd(-20, -5)); }
  function reef(t) {                                                          // the shell rocks on the swell; every piece breathes its own bubbles
    bob = HS * 0.045 * Math.sin(t * 1.25) + HS * 0.012 * Math.sin(t * 2.1 + 1);
    var m = 'translate3d(' + (HS * 0.012 * Math.sin(t * 0.8)).toFixed(2) + 'px,' + (bob - HS * 0.05).toFixed(2) + 'px,0) rotate(' + (1.6 * Math.sin(t * 0.95 + 0.6)).toFixed(2) + 'deg)';
    back.style.transform = front.style.transform = m;
    var dl = Math.min(0.1, Math.max(0, t - lt)), near = S.mode === 'sleep' || (S.mode === 'home' && Math.hypot(home.x - S.x, home.y - S.y) < L * 2.6) || (S.mode === 'swim' && t - (S.wk || -99) < 20 && Math.hypot(home.x - S.x, home.y - S.y) < L * 1.75); lt = t;
    lk += ((near ? 1 : LID) - lk) * Math.min(1, dl * (near ? 1.3 : 0.7)); var op_ = Math.max(0, Math.min(1, (lk - 0.30) / 0.30)); op_ = op_ * op_ * (3 - 2 * op_); lid.style.transform = 'scaleY(' + (0.52 + 0.48 * lk).toFixed(4) + ')'; lid.style.opacity = op_.toFixed(3); shut.style.opacity = Math.min(1, (1 - op_) * 1.25).toFixed(3); shut.style.transform = 'translateY(' + (-7 * lk).toFixed(2) + '%) scaleY(' + (1 - 0.10 * lk).toFixed(4) + ')';
    TOYS.forEach(function (o) { if (o.g) { var gw = 0.5 + 0.5 * Math.sin(t * 0.9); o.g.style.opacity = (0.06 + 0.20 * gw * gw).toFixed(3); o.im.style.filter = 'brightness(' + (0.92 + 0.22 * gw).toFixed(3) + ')'; }   // the mushroom breathes light, slowly
      if (t > o.next) { o.next = t + (R() < 0.45 ? rnd(0.15, 0.35) : rnd(1.2, 3)); burst(o, 1); } });
    for (var z = 0; z < 2; z++) if (t > side[z]) { side[z] = t + (R() < 0.85 ? rnd(0.05, 0.14) : rnd(0.3, 0.7)); puff(HX + HS * (z ? rnd(0.95, 1.09) : rnd(-0.09, 0.05)), HY + HS * rnd(0.55, 0.95), HS * rnd(0.005, 0.012), rnd(-3, 3), -6); }   // Daddy 12/28: tiny bubbles up both sides of the shell
    if (t > airNext) { airNext = t + (R() < 0.6 ? rnd(0.12, 0.3) : rnd(1, 2.2)); puff(home.x + HS * rnd(-0.42, 0.48), home.y + HS * rnd(0.05, 0.4), HS * rnd(0.007, 0.018), rnd(-6, 6), -8); }
  }
  var side = [0, 0.4], airNext = 0, HX = 0, HY = 0;
  var ctx = air.getContext('2d'), W, H, L, HS, HT, home, dpr, box, K = 1;
  var gl = gem.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;

  function house(x, y) { HX = Math.max(0, Math.min(W - HS, x)); HY = Math.max(0, Math.min(H - HS - (window.__houseSigns || 0), y)); home = { x: HX + HS * 0.43, y: HY + HS * 0.475 }; [back, front, btn].forEach(function (e) { e.style.left = HX + 'px'; e.style.top = HY + 'px'; }); if (window.__houseAt) window.__houseAt(HX, HY, HS); }
  function size() {
    W = document.documentElement.clientWidth || innerWidth; H = innerHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
    L = Math.max(165, Math.min(270, Math.min(H * 0.30, W * 0.50)));          // whole Gem, ears to tail tip
    HT = W < 600 ? 86 : Math.max(92, Math.min(150, L * 0.56)); HS = Math.round(HT * 0.85);   // Daddy 12/30: shell bed 15% smaller; coral, snails and shells around it keep their size (HT)
    [back, front, btn].forEach(function (e) { e.style.width = e.style.height = HS + 'px'; });
    var kh = kept.house, sx = kh && isFinite(kh[0]) && isFinite(kh[1]) ? kh[0] * (W - HS) : W - HS - 22 - (HT - HS) / 2, sy = kh && isFinite(kh[0]) && isFinite(kh[1]) ? kh[1] * (H - HS) : H - HS - 10; house(sx, sy);
    K = Math.min(1.5, dpr); air.width = W * K; air.height = H * K; air.style.width = W + 'px'; air.style.height = H + 'px';
    box = Math.ceil(L * 2.1); gem.width = gem.height = Math.round(box * dpr); gem.style.width = gem.style.height = box + 'px';
    gl.viewport(0, 0, gem.width, gem.height); lay();
  }

  // ---- drawing: one soft ribbon mesh, bell stiff, tail bends behind it ----
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec4 a;uniform float b;varying vec2 v;void main(){v=a.zw;gl_Position=vec4(a.x/b*2.,-a.y/b*2.,0.,1.);}'));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec4 f;uniform float m,o;uniform vec2 z,c;uniform float h;uniform vec3 d[20];vec3 led(vec2 p){vec3 o=vec3(0.);for(int i=0;i<20;i++){vec2 q=(p-d[i].xy)*vec2(.6,1.);float r=dot(q,q)/max(.25,d[i].z*d[i].z),b=min(1.,abs(d[i].z));if(d[i].z<=0.)continue;float n=floor(float(i)/4.),k=float(i)-n*4.;vec3 c=.62+.38*cos(6.2832*(n*.29+vec3(.55,.2,.0)));vec2 y=abs(q);if(k<.5)o+=(exp(-r*62000.)*(.2*c+1.6)+exp(-r*9000.)*.80*c+exp(-r*6500.)*1.0*(.4*c+.6)*(exp(-y.x*1700.)+exp(-y.y*1700.)))*b;else o+=(exp(-r*85000.)*1.05+exp(-r*13000.)*.6)*c*b*(1.-.26*k);}return o;}void main(){vec2 u=clamp(v,vec2(.004),vec2(.996))*z;vec4 q=mix(texture2D(s,f.xy+u),texture2D(s,f.zw+u),m);if(c.y>.5){float l=dot(q.rgb,vec3(.28,.50,.22)),k=smoothstep(c.x-.01,c.x+.16,v.y);vec2 r=vec2(.6,1.);float g=0.;g+=exp(-dot((v-vec2(.49,.43))*r,(v-vec2(.49,.43))*r)*520.);g+=exp(-dot((v-vec2(.53,.55))*r,(v-vec2(.53,.55))*r)*620.);g+=exp(-dot((v-vec2(.46,.66))*r,(v-vec2(.46,.66))*r)*620.);g+=exp(-dot((v-vec2(.52,.78))*r,(v-vec2(.52,.78))*r)*620.);g+=exp(-dot((v-vec2(.49,.90))*r,(v-vec2(.49,.90))*r)*700.);vec3 t=mix(vec3(.62,1.22,1.26),vec3(1.80,1.36,1.02),clamp(g,0.,1.)*.8)*l*(1.08+.35*k*v.y);q.rgb=mix(q.rgb,min(t,vec3(q.a)),k);q.rgb+=led(v)*k*(1.-h);q.a=max(q.a,min(1.,max(q.r,max(q.g,q.b))));}gl_FragColor=q*o*(c.y>.5?smoothstep(c.x-.012,c.x+.002,v.y)*(1.-h*smoothstep(.60,.86,v.y)):1.-smoothstep(c.x-.002,c.x+.010,v.y));}'));
  gl.linkProgram(P); gl.useProgram(P);
  var U = {}; ['b', 's', 'f', 'm', 'o', 'z', 'c', 'h', 'd'].forEach(function (k) { U[k] = gl.getUniformLocation(P, k); });
  var MC = 10, V = new Float32Array((ROWS + 1) * (MC + 1) * 4), IX = [];
  for (var r0 = 0; r0 < ROWS; r0++) for (var c1 = 0; c1 < MC; c1++) { var q0 = r0 * (MC + 1) + c1; IX.push(q0, q0 + 1, q0 + MC + 1, q0 + 1, q0 + MC + 2, q0 + MC + 1); }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(IX), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'a');
  var loc = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  var rows = Math.ceil(N / COLS), ready = false, img = new Image();
  // Daddy 12/30: asleep her lids hang down and the lashes lie below them, like Gem in OceanGemMath. Only her closed-eyes picture gets this little patch.
  var LIDC = -1, LID_AT = [70, 98], lids = new Image(); lids.src = 'data:image/png;base64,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';
  function lashes(im) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), k = window.GEM_V3_SLEEP || 0; c.width = im.naturalWidth; c.height = im.naturalHeight;
    if (!x || !lids.naturalWidth) return im; x.drawImage(im, 0, 0); var nx = N % COLS * FW, ny = Math.floor(N / COLS) * FH; x.clearRect(nx, ny, FW, FH); x.drawImage(im, k % COLS * FW, Math.floor(k / COLS) * FH, FW, FH, nx, ny, FW, FH); LIDC = N;   // the sleeping face gets the free cell after the last frame, so a blink while swimming keeps its own picture
    x.translate(nx + LID_AT[0], ny + LID_AT[1]); x.clearRect(0, 0, lids.naturalWidth, lids.naturalHeight); x.drawImage(lids, 0, 0);
    return c;
  }
  img.onload = function () {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, lashes(img));
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
    ready = true;
  };
  function fetchGem() { if (!img.src) img.src = base + 'gem_v3.webp?v=32'; }
  if (lids.complete) fetchGem(); else lids.onload = lids.onerror = fetchGem;   // the lids first, then the whole picture
  gem.addEventListener('webglcontextlost', function () { ready = false; gem.style.display = 'none'; });

  size();
  var R = Math.random, S = { x: W * 0.72, y: H * 0.55, a: -0.5, av: 0, v: 0, v1: 0, v2: 0, f: 0, sc: 1, tuck: 0, mode: 'swim', until: 0, gx: 0, gy: 0, gt: -1, stay: false, br: 1 };
  var TL = 1.28, TX = [], TY = [], TH = [];   // Daddy 12/28 7:28: a longer, fuller tail for (var i = 0; i <= ROWS; i++) TH.push(S.a);
  var tip = { x: 0, y: 0 }, neck = { x: 0, y: 0 }, bub = [], next = 0, zz = 0, c0 = 0;
  function rnd(a, b) { return a + (b - a) * R(); }
  function shore() { var b = mapBox(); return b ? Math.max(0, Math.min(H * 0.32, b.y - window.pageYOffset + b.h * 0.03)) : 0; }   // jellies stay in the water, never on the sand
  function goal(t) {
    var top_ = shore();
    var m = L * 0.33, k, x, y, e, q, best = -1;                          // the next spot lies ahead of her, never behind: no spinning on the spot
    for (k = 0; k < 40; k++) { x = rnd(m, Math.max(m + 1, W - m)); y = rnd(top_ + m * 0.9, Math.max(top_ + m + 1, H - m * 1.1)); e = Math.atan2(x - S.x, S.y - y) - S.a; q = Math.hypot(x - S.x, y - S.y) * (0.12 + Math.pow(0.5 + 0.5 * Math.cos(e), 1.6)); if (q > best) { best = q; S.gx = x; S.gy = y; } }
    S.gt = t + rnd(24, 36);
  }
  function wake(t) { S.wk = t; S.mode = 'swim'; S.until = t + rnd(420, 600); S.gt = -1; S.a = -0.35; S.stay = false; goal(t); S.gy = Math.min(S.gy, H * 0.45); }
  function sleep(t) { S.mode = 'sleep'; S.until = t + rnd(30, 50); }   // Daddy 12/31 13:28: she sleeps less on the website, she has to go and meet the guests
  btn.addEventListener('click', function () { if (dragged) { dragged = false; return; } var t = clock; if (S.mode === 'swim') { S.mode = 'home'; S.stay = true; } else { wake(t); try { localStorage.setItem('gemv3', 'swim'); } catch (e) { } } });
  // Daddy 12/28: the shell house can be moved too; a short tap still means sleep / wake up
  var dragged = false, pid = null, px0, py0, hx0, hy0;
  btn.addEventListener('pointerdown', function (e) { if (pid !== null) return; pid = e.pointerId; dragged = false; px0 = e.clientX; py0 = e.clientY; hx0 = HX; hy0 = HY; try { btn.setPointerCapture(pid); } catch (x) { } });
  btn.addEventListener('pointermove', function (e) {
    if (e.pointerId !== pid) return; if (!dragged && Math.hypot(e.clientX - px0, e.clientY - py0) < 7) return; dragged = true;
    var a = home.x, b = home.y; house(hx0 + e.clientX - px0, hy0 + e.clientY - py0); if (S.mode === 'sleep') { S.x += home.x - a; S.y += home.y - b; }
    if (R() < 0.35) puff(home.x + HS * rnd(-0.4, 0.45), home.y + HS * rnd(0, 0.4), HS * rnd(0.007, 0.018), rnd(-12, 12), -10);
  });
  function letGo(e) { if (e.pointerId !== pid) return; pid = null; if (dragged) { kept.house = [HX / Math.max(1, W - HS), HY / Math.max(1, H - HS)]; try { localStorage.setItem('gemv3toys', JSON.stringify(kept)); } catch (x) { } setTimeout(function () { dragged = false; }, 60); } }
  btn.addEventListener('pointerup', letGo); btn.addEventListener('pointercancel', letGo);

  // scrolling pushes the water a little: she is nudged, then swims on
  var sy0 = window.pageYOffset, push = 0;
  addEventListener('scroll', function () { var y = window.pageYOffset; push += Math.max(-120, Math.min(120, sy0 - y)) * 0.35; push = Math.max(-L, Math.min(L, push)); sy0 = y; }, { passive: true });
  addEventListener('resize', function () { size(); S.x = Math.min(S.x, W); S.y = Math.min(S.y, H); S.gt = -1; if (S.mode === 'sleep') { S.x = home.x; S.y = home.y; } });

  function puff(x, y, r, vx, vy) { if (bub.length < 240) bub.push({ x: x, y: y, r: r, vx: vx, vy: vy, t: 0, l: rnd(3.2, 6.2), p: R() * 6.28 }); }
  // Daddy 12/31 14:52: the friends of the sea never bump into each other - she looks ahead along her way, sees where the turtle will be, and swims a soft curve around her
  var ovT = 0, ovW = 0;
  // Daddy 1/1/2027 14:52: she and the turtle still bumped. She now swims her next 14 seconds in her head, the way she can really turn and with her whole tail behind her, past everybody in the water
  function friends() { return [window.TURTLE_SEA, window.BOAT_SEA].filter(function (o) { return o && o.on; }); }
  function gap(off, want, F, v) {
    var b = 1e9, a = S.a, hx = [S.x], hy = [S.y], q, j, f, h, st = 0.9, lag = Math.max(1, Math.round(L * 0.30 / (v * st)));
    for (q = 1; q <= 16; q++) { var e = Math.atan2(Math.sin(want + off - a), Math.cos(want + off - a)); a += Math.max(-0.24, Math.min(0.24, e * 0.4)) * st; hx.push(hx[q - 1] + Math.sin(a) * v * st); hy.push(Math.max(L * 0.24, Math.min(H - L * 0.24, hy[q - 1] - Math.cos(a) * v * st)));
      for (j = 0; j < 4; j++) { var z = q - j * lag, px, py, m; if (z >= 0) { px = hx[z]; py = hy[z]; } else { m = Math.min(1, -z * v * st / (L * 0.9)); px = S.x + (tip.x - S.x) * m; py = S.y + (tip.y - S.y) * m; }
        for (f = 0; f < F.length; f++) { var T = F[f], ox = T.x + T.vx * q * st, oy = T.y + T.vy * q * st, c = T.half || T.L * 0.36; for (h = -1; h < 2; h++) { var d = Math.hypot(px - ox - h * c, py - oy) - T.L * (T.rad || 0.20) - L * (0.25 - 0.045 * j) - L * 0.10; d += q * L * 0.004; if (d < b) b = d; } } } }
    return b;
  }
  function around(t, dt, want) {
    if (t > ovT) {
      ovT = t + 0.3; var w0 = 0, F = friends().filter(function (T) { return Math.hypot(T.x - S.x, T.y - S.y) < L * 4.2; });
      if (F.length) { var v = Math.max(L * 0.10, S.v), best = gap(0, want, F, v); if (best < 0) for (var i = 1; i <= 9; i++) for (var z = 0; z < 2; z++) { var o = i * 0.33 * ((z ? -1 : 1) * (ovW < 0 ? -1 : 1)), g = gap(o, want, F, v); if (g > best + 1) { best = g; w0 = o; } if (g >= 0) { w0 = o; i = 10; break; } } }
      ovW = w0;
    }
    S.ov = (S.ov || 0) + (ovW - (S.ov || 0)) * Math.min(1, dt * 1.8); return S.ov;
  }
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
      if (t > S.until + (S.stay ? 75 : 0) && !still) wake(t);   // sent home by a tap: a nap of about 2 minutes, then out again
      S.v = S.v1 = S.v2 = 0; S.x += (home.x - S.x) * Math.min(1, dt * 1.2); S.y += (home.y - S.y) * Math.min(1, dt * 1.2);
      S.a += Math.atan2(Math.sin(-0.42 - S.a), Math.cos(-0.42 - S.a)) * Math.min(1, dt * 0.8);
      if (t > zz) { zz = t + 1.5; if (bub.length < 240) bub.push({ x: home.x - HS * 0.05, y: home.y - HS * 0.38, r: rnd(9, 14), vx: rnd(-5, 7), vy: -13, t: 0, l: 3.4, p: R() * 6, z: 1 }); }
    } else {
      var go;
      if (S.mode === 'home') {                                                   // Daddy 12/28 7:29: she swims home on her own strokes to a spot above the shell, then lets herself sink in; nothing pulls her
        var G = S.hp || (S.hp = { t0: t, sink: 0, vx: 0, vy: 0, w: 0.2 }), wx = home.x - L * 0.08, wy = Math.max(L * 0.22, home.y - L * 0.72), ex = wx - S.x, ey = wy - S.y, dw = Math.hypot(ex, ey);
        var nr = G.sink ? 1 : Math.max(0, Math.min(1, 0.55 * (1 - (dw - L * 0.5) / (L * 0.7)))), wa = Math.atan2(ex, -ey), up = -0.32;
        var o1 = Math.atan2(Math.sin(wa - S.a), Math.cos(wa - S.a)) * (1 - nr) + Math.atan2(Math.sin(up - S.a), Math.cos(up - S.a)) * nr;
        var late = Math.max(0, Math.min(1, (t - G.t0 - 22) / 14)), tm = Math.min(0.42 + 0.22 * late, 0.14 + 0.2 * late + S.v / (0.62 * L)); S.av += (Math.max(-tm, Math.min(tm, o1 * 0.6)) - S.av) * Math.min(1, dt * 1.3); S.a += S.av * dt;
        S.pw = (S.pw || 0) + L * 0.36 * dc * (1 - 0.62 * nr); var give2 = S.pw * (1 - Math.exp(-dt / 0.9)); S.pw -= give2; S.v += give2 + 0.030 * L * dt * (1 - nr); S.v *= Math.pow(0.989 - 0.006 * nr, dt * 60);   // Daddy 1/1/2027 6:05: the same strokes that carry her through the sea carry her home
        go = S.v2 = S.v;
        var mvx = Math.sin(S.a) * S.v, mvy = -Math.cos(S.a) * S.v;
        if (!G.sink) { S.x += mvx * dt; S.y += mvy * dt; var past = dw < L * (0.62 + 0.5 * late) && dw > (G.dw || 1e9) + 0.05; G.dw = dw; S.x = Math.max(L * 0.2, Math.min(W - L * 0.2, S.x)); if (dw < L * (0.46 + 0.5 * late) || past) { G.sink = t; G.vx = mvx; G.vy = mvy; S.v = 0; } }
        else { G.w = Math.min(0.30 + 0.45 * S.tuck, G.w + dt * 0.3); G.vx += ((home.x - S.x) * G.w * G.w - 2 * G.w * G.vx) * dt; G.vy += ((home.y - S.y) * G.w * G.w - 2 * G.w * G.vy) * dt; S.x += G.vx * dt; S.y += G.vy * dt; if (hd < 9 && Math.hypot(G.vx, G.vy) < 16) { S.av = 0; sleep(t); } }
      } else {
      var want = Math.atan2(dx, -dy);
      want += 0.42 * Math.sin(t * 0.37) + 0.2 * Math.sin(t * 0.21 + 1.3);  // long soft curves
      want += around(t, dt, want);
      var dA = Math.atan2(Math.sin(want - S.a), Math.cos(want - S.a)), wm = Math.min(0.30, S.v / (0.7 * L)), w = Math.max(-wm, Math.min(wm, dA * 0.4));
      S.av += (w - S.av) * Math.min(1, dt * 1.2); var cv_ = S.v / (0.62 * L); S.av = Math.max(-cv_, Math.min(cv_, S.av)); S.a += S.av * dt;
      S.pw = (S.pw || 0) + L * 0.27 * dc * (0.40 + 0.60 * Math.min(1, (t - (S.wk || -99)) / 8)); var give = S.pw * (1 - Math.exp(-dt / 0.9)); S.pw -= give; S.v += give + 0.026 * L * dt; S.v *= Math.pow(0.989, dt * 60);   // Daddy 12/28 7:54: the push flows out softly and she glides, no yank
        // Daddy 12/27: the old v1 swim - a clear push on every squeeze, then the water slows her
      S.v2 = S.v;
      go = S.v2;
      S.x += Math.sin(S.a) * go * dt; S.y -= Math.cos(S.a) * go * dt;
      }
      var T2 = window.TURTLE_SEA; if (T2 && T2.on && S.mode === 'swim') { var tx = S.x - T2.x, ty2 = S.y - T2.y, td2 = Math.max(1, Math.hypot(tx, ty2)), th2 = L * 0.38 + T2.L * 0.62 - td2; if (th2 > 0) { th2 = Math.min(th2, L * 0.3) * Math.min(1, dt * 1.1); S.x += tx / td2 * th2; S.y += ty2 / td2 * th2; } }   // the water between two bodies pushes softly
      if (S.mode === 'swim') {                                                   // soft glass at the edges of the screen
        var m = L * 0.24, k = Math.min(1, dt * 2.2);
        if (S.x < m) S.x += (m - S.x) * k; if (S.x > W - m) S.x += (W - m - S.x) * k;
        var mt = m + shore(); if (S.y < mt) S.y += (mt - S.y) * k * (mt - S.y > 40 ? 0.35 : 1); if (S.y > H - m) S.y += (H - m - S.y) * k;
      }
      var q = push * Math.min(1, dt * 5); S.y += q; push -= q;
      if (t > next) {                                                            // oxygen: small bubbles leave the tail and rise
        next = t + (c > 0.6 ? rnd(0.22, 0.5) : rnd(0.8, 1.8)); var u = R(), bx = neck.x + (tip.x - neck.x) * (0.35 + 0.65 * u), by = neck.y + (tip.y - neck.y) * (0.35 + 0.65 * u);
        puff(bx + rnd(-1, 1) * L * 0.045, by + rnd(-1, 1) * L * 0.03, L * rnd(0.0025, 0.0065), -Math.sin(S.a) * go * 0.25 + rnd(-4, 4), Math.cos(S.a) * go * 0.25);
      }
    }
    var sleepy = S.mode === 'sleep', ns = sleepy ? 0.476 : S.mode === 'home' ? 0.476 + 0.524 * Math.max(0, Math.min(1, (hd - HS * 0.35) / (L * 0.55))) : Math.min(1, 0.476 + Math.max(0, hd - HS * 0.35) / (L * 0.5));
    var inn = S.mode === 'home' && S.hp && S.hp.sink; S.sc += (ns - S.sc) * Math.min(1, dt * (inn ? 1.6 : sleepy ? 1 : 0.8));
    var tk = sleepy ? 1 : S.mode === 'home' ? (inn ? Math.max(0, Math.min(1, 1.35 - hd / (L * 0.72))) : 0) : Math.max(0, 1 - hd / (HS * 1.25));   // Daddy 12/30: she gathers her tail while she is still above the shell, then sinks in - it never hangs out under the bed
    S.tuck += (tk - S.tuck) * Math.min(1, dt * (inn ? 1.9 : 1.3));
    S.br += ((sleepy ? 0.80 + 0.08 * Math.sin(t * 1.3) : 1) - S.br) * Math.min(1, dt * 1.5);
    if (sleepy && !(c > 0.9 && c > C[(Math.floor(fr) + n - 2) % n])) S.f += dt * FPS * 0.7; else if (sleepy) S.f = S.f; else S.f += dt * FPS * (S.mode === 'home' && !(S.hp && S.hp.sink) ? 1.12 : 1);
    // tail: every piece follows the path of the piece before it, like a ribbon drawn through water; a turn of the head never sweeps it sideways
    var Hh = L * S.sc, seg = Hh / ROWS, nk = Math.floor(NECK * ROWS), dn = (NECK - PIV) * Hh, x0 = S.x - Math.sin(S.a) * dn, y0 = S.y + Math.cos(S.a) * dn, keep = Math.exp(-dt * (S.mode === 'sleep' ? 0.6 : 0.08)), i;
    for (i = 0; i <= nk; i++) TH[i] = S.a;
    if (!TX.length || Math.hypot(x0 - TX[nk], y0 - TY[nk]) > L * 0.8) { for (i = nk; i <= ROWS; i++) { TX[i] = x0 - Math.sin(S.a) * seg * (i - nk); TY[i] = y0 + Math.cos(S.a) * seg * (i - nk); } }
    TX[nk] = x0; TY[nk] = y0;
    for (i = nk + 1; i <= ROWS; i++) {
      var g = Math.atan2(TX[i - 1] - TX[i], TY[i] - TY[i - 1]), m2 = 0.012 + 0.046 * Math.min(1, (i - nk) / 9), e2 = g - TH[i - 1]; e2 = Math.atan2(Math.sin(e2), Math.cos(e2)) * keep; e2 = Math.max(-m2, Math.min(m2, e2));
      TH[i] = TH[i - 1] + e2; TX[i] = TX[i - 1] - Math.sin(TH[i]) * seg * TL; TY[i] = TY[i - 1] + Math.cos(TH[i]) * seg * TL;
    }
  }
  function tell() { window.GEM_SEA = { x: S.x, y: S.y, tx: tip.x || S.x, ty: tip.y || S.y, L: L * S.sc, mode: S.mode, hx: HX, hy: HY, hs: HS }; }
  var EYE = window.GEM_V3_SLEEP || 0;
  var CS = C.map(function (_, i) { var q = 0, g = 0; for (var k = -6; k <= 6; k++) { var w = Math.exp(-k * k / 9); q += w * C[(i + k + N) % N]; g += w; } return q / g; }); (function () { var lo = Math.min.apply(null, CS), hi = Math.max.apply(null, CS); CS = CS.map(function (v) { return (v - lo) / (hi - lo); }); })();   // the beat, rounded off: no lumps or corners in the strands
  // Daddy 12/28: two hands holding two silk scarves - when the bell opens the hands flick outward and the ripple runs down the cloth
  var FL = CS.map(function (_, i) { function m(w) { var q = 0, g = 0; for (var k = -14; k <= 14; k++) { var e = Math.exp(-k * k / (2 * w * w)); q += e * (1 - CS[(i + k + 2 * N) % N]); g += e; } return q / g; } return m(1.6) - m(5.5); });
  (function () { var hi = Math.max.apply(null, FL); FL = FL.map(function (v) { return v / hi; }); })();
  function flick(late) { var q = (S.f - late * FPS) % N; if (q < 0) q += N; var a = Math.floor(q), f = q - a; return FL[a] * (1 - f) + FL[(a + 1) % N] * f; }
  function pulse(late) { var q = (S.f - late * FPS) % N; if (q < 0) q += N; var a = Math.floor(q), f = q - a; return CS[a] * (1 - f) + CS[(a + 1) % N] * f; }   // 1 = squeezed, 0 = open
  var V2 = new Float32Array(V.length), AC = [], AL = [], CX = [], CY = [];
  var turn = 0, tA = null, tC = 0;
  // Daddy 12/31 13:39: a few grains of light, like neutrons - each runs down its own strand from the bell to the tip, gives a last spark, goes out; a rest, and the circle starts again
  var LP = { r: 0.4, e: [0.7, 0.9, 0.97, 0.9, 0.68], n: 52, R: 28, x: atob('RkdISktLS0tLSkpJSEZFREJBPz49PDw7Ojo7O0ZGSElKS0tLSkpJSEdGRUNCQD8+PTw8Ozo6OztFRkdJSkpLSkpKSUhHRkVDQkA/Pj08PDs6Ojs7REVHSElKSkpKSUlIR0ZEQ0FAPz49PDs7Ojo7O0RFRkhJSUlJSUlIR0ZFRENBQD49PDw7Ozo6OztDREZHSElJSUlISEdGRUNCQT8+PTw8Ozs6Ojs7QkNFRkdISEhISEdGRURDQkA/Pjw8Ozs6Ojo7O0FCREZHR0dHR0dGRUVDQkE/Pj08Ozo6Ojo6OztBQkNFRkdHR0dGRkVEQ0FAPz08Ozo6OTo6Ojs7QEFDREVGRkZGRkVEQ0JBPz49Ozo5OTk5Ojo7O0BBQ0RFRkZGRkVERENBQD89PDo5ODg4OTo6OztAQUNERUZGRkVFRENCQT8+PDs6ODc3Nzg5Ojs7QUJDREVGRkZFRURDQkE/Pjw6OTc2NjY4OTo7O0JCREVGRkZGRkVEQ0JAPz08Ojg3NTU1Nzk6OztDREVGR0dHR0ZGRUNCQT89Ozo4NjU0NDc5Ojs7REVGR0hISEdHRkVEQ0E/Pjw6ODY1NDQ2OTo7O0VGR0hJSUlISEdGRURCQD48Ojg2NTQ0Njg6OztGR0hJSkpKSUlIR0ZEQ0E/PTs5NzU0NDY4Ojs7R0dJSkpLS0pKSUhHRURCQD48Ojg2NDQ2ODo7O0dISUpLTEtLS0pJSEZFQ0E/PTs5NzU1Njg6OztISEpLTExMTEtLSkhHRkRCQD48Ojg3NjY4Ojs7SEhKS0xMTExLS0pJSEZFQ0E/PTs6ODc3ODo7O0dISUtMTExMS0tKSUhHRURCQD49Ozk4Nzg5OztHR0lKS0xMTEtLSkpJR0ZEQ0E/Pjw7OTg4OTs7RkZISUtLS0tLS0pJSUdGRUNCQD89PDo4ODk7O0VFR0lKSktLSkpKSUhHRkVDQkA/Pj06OTk5OztDREZISUlKSkpKSUhIR0ZEQ0JBPz49Ozk5Ojs7QkNFRkhISUlJSUhIR0ZFRENBQD8+PTw5OTo7O0FCREVHR0hISEhHR0ZFRENCQUA/Pj08Ojk6OztAQUNERkZHR0dHRkZFRENCQUA/Pj49PDo5Ojs7P0BCREVGRkZGRkVFRENCQUA/Pj09PDw6Ojo7Oz9AQUNERUVFRUVFRENCQUA/Pj08PDw7Ojo6Ozs+P0FCRERFRUVERENDQkE/Pj08Ozs7Ojo6Ojs7Pj9BQkNEREVERENDQkFAPz48Ozo6Ojo6Ojo7Oz8/QUJDRERERERDQkJBPz49PDo5OTk5OTo6Ozs/QEFDRERERUREQ0JBQD8+PDs6OTg4ODk6Ojs7QUFCRERFRUVFRERDQkA/Pjw7OTg3Nzc4Ojo7O0JDREVFRkZGRkVEQ0JBPz48Ojk4NzY2ODk6OztDREVGR0dHR0dGRURDQUA+PDs5ODc2Njg5Ojs7RUVGR0hISEhIR0ZFREJBPz07Ojg3NjY3OTo7O0ZGR0hJSUlJSUhHRkVDQUA+PDo5ODc2Nzk6OztHR0hJSkpKSkpJSEdFREJBPz07Ojg3Nzc5Ojs7R0hJSktLS0tKSklIRkVDQkA+PDs5ODg4OTo7O0hISktLTEtLS0pJSEdGREJBPz08Ojk5ODk6OztISUpLTExMS0tLSklIRkVDQUA+PTs6OTk5Ojs7SElKS0xMTExLS0pJSEdFREJAPz08Ozo5OTo7O0hJSktMTUxMTEtKSUhHRkRCQT8+PTw7Ojk6OztISEpLTExMTExLSklIR0ZEQ0E/Pj08Ozo5Ojs7R0hKS0xMTExLS0pJSEdGRENBQD49PDs6Ojo7O0dISUtMTExMS0tKSUhHRURCQUA+PTw8Ojo6OztHSElKS0xMS0tLSklIR0VEQkE/Pj08PDs6Ojs7RkdJSktLS0tLSkpJSEdFREJBPz49PDw7Ojo7O2VnYVtaWlhXVVRSUlhdZWpscHN5fXx7d3FwdnllZ2FbWllYVlVUUlNZXWVqbHB0en18e3dxcHZ5ZWZhWllZV1ZVU1JTWV5lam1wdHp9fHt3cnF2eWRmYFpZWVdWVFNSU1peZWptcXR6fXx7d3JxdnlkZV9ZWVhXVVRTUVNaXmVqbXF0en18fHhycXZ5Y2VfWVhYVlVUUlFSWl5la21xdHp9fXx4cnF2eWJkXlhYV1ZVU1JRUlleZWttcXR6fn18eHJxd3lhY11YV1dVVFNRUFJZXWVrbXF1e359fHhycXd6YGJdV1dWVVRSUU9SWV1lam1xdXt+fXx4cnJ3emBiXFdWVlRTUlBPUlldZWptcHV7fn19eXJyd3pfYVxWVlZUU1FPTlJYXWRqbHB0e359fXlzcnd6X2FbVlZWVFNRT05SWF1kaWxwdHt+fXx5c3J3el9hW1ZWVlRTUU9NUlhdY2hrb3R6fn18eHNyd3pfYVtWV1ZUU1FPTVFXXWJnam5zeX59fHhycnd6X2FcV1dWVVNRT01RVlxiZmltcnl+fHt4cnF3emBiXFdYV1VUUk9NUVZcYWRnbHJ4fnx6d3JwdnlhYl1YWFdWVFJQTlFWXGFjZmpwd318eXZxb3V5YmNeWVlYV1VTUE5RVVxgYmVpb3Z9fHh1cG50eGNkX1paWVdWVFFPUVVcYGJkaW51fHx3dG9tcnZkZWBaWllYVlRSUFFWXGBiZGhtdHt8d3NubHF1ZWZgW1taWFdVU1FRVlxgYmRobXN6fHZybWxwdGVnYVtbWllXVVNSUldcYWNlaG1zenx2cW1rb3NmZ2FbW1pZV1ZUUlJXXGFkZmltdHp8dnFsa29yZmdhW1paWVdWVFNSWFxiZWdqbnR7fXZxbWxwcmZnYVtaWlhXVlVTU1hcY2dpa291e313cm1tcXJlZmBaWVlYV1ZUU1NXXWRoam1wdn1+d3NubnJzZWZgWVlZV1ZVVFNTV11kamxtcXd+fnh0b290dGRlX1lYWFdWVVRTUlddZGttbnJ4f355dXBxdXVjZF5YV1dWVVRTUlJXXWVsbW5zeYB/e3dxcnd3YmNdV1dXVVRTUlFRV11lbG5uc3mAf3x4cnN4eGFjXFZWVlVUUlFQUVddZWxubnN5gH99eXN0eXphYlxWVlVUU1JQUFBXXWVsbm5zeoCAfnp0dXp7YGFbVlVVVFJRUE9QV11lbG5uc3qAgH97dXZ7fF9hW1VVVVNSUU9OT1ZdZWtubnN6gIB/e3Z2fHxfYFtVVVVTUlFPTk9WXGRrbW5zeoCAf3t2d3x9X2BaVVVVU1JRT05PVlxkamxvc3p/gH97dnd8fV9hWlZWVVRSUU9NT1ZcZGlrb3N6fn9+enZ2fH5gYVtWV1ZUU1FPTk9WXGRoam5zen5+fXp2dnt+YGJcV1dWVVRSUE5PVlxjZ2ltcnl9fXx5dXV7fmFjXVhYV1ZUUlBPT1ZcY2dobXJ4fXt7eHR0en5jZF5ZWVhXVVNRUFBWXGJmaGxxeH17eXdzc3l9ZGVfWlpZV1ZUUlBQVlxiZmdrcHd9enh2cnF4fGVmYFtaWVhWVVNRUVZcYmZna3B2fXp4dXFwdntlZ2FbW1pYV1VTUlFWXGNmaGtwdn16d3Rwb3V6ZmdiXFtaWVdWVFJSVlxjZ2lscHZ9end0b291eWZoYlxbWllYVlRTUlZcY2dpbXF2fXp3dG9udHhmaGJcW1pZWFZUU1JXXGRoam1xd316eHRvbnR4ZmhiXFtaWVhWVFNSV1xkaWtucnd9e3h1b290eGZoYlxbWllXVlRTUldcZGlsb3J4fXt5dXBvdHhmaGJcW1pZV1ZUU1JXXWRpbG9zeH17enZwb3V4ZmdiW1paWFdWVFNSV11lamxwc3l9e3p2cXB1eWZnYltaWlhXVVRTUlhdZWpscHN5fXx7d3FwdXmEhIaFfnRvdHVzcXiBhIaKhYCBfHhycHd8gYB/hIKGhX50b3R1c3F4gYSGioWAgXx4cnF3fIGAf4OChoV+dG90dXNxeICEhoqFgIB8eHJxd3yBgH+DgoeFfnRvdHVzcXiAg4aKhICAfHhycXd8gYB/g4KHhn50cHR1c3F4gIOGioSAgHx5cnF3fIGAfoOCh4Z+dHBzdXJxeICDhoqEgH98eXJyeHyBgH6EgoeGf3Vwc3RycXiAg4aKhIB/fXlycnh8gYB+hIKIh391b3J0cXB4gYOHioSAfn15cnJ4fIGAf4SCiIeAdm9xc3FweIGDh4qEf359eXNyeHyBgX+EgoiHgHdvcHNwcHiBhIeKhH9+fXpzcnh8goF/hIKIiIF3b29yb3B5gYSHioR/fn16c3J5fYKBf4SDiIiCeG9ucW5weYKFh4qEf359enNyeX2Cgn+Dg4mJg3lwbXBucXqDhoiLhX9+fXlzcnl9g4KAg4OJiYR6cG1vbXF7hIeIi4V/fnx5c3J4fYOCgIODiYqEenBsbmxyfISIiYyGf357eHJxeH2DgoGDg4mKhHpxbG5sc3yFiYqMh39+e3hycXd9goKBg4SJioR7cWxubHN9hoqLjYd/fnp3cXB2fYKCgYOEiYmEenFtbm1zfYaLjI6If355dnBvdXyBgYCDhImJg3pxbm9tdH2HjI2PiH99eXRvbnR6gIB/hIWJiIJ6cW9wbnR+h42NkIl/fXlzbm1zeX5/f4SFiIeBeXFwcW90foeNjpCJf315c25scXd9fX6EhoiHgHhxcnJwdH6HjY+RiYB9eXJtbHF2e3x9hIaHhn93cXNzcXR+h42PkYmAfXlybWxwdXp7fISGh4Z+dnF0dHJ0fYeNj5GJgH15cm1scXR5enyEhoeFfXZwdXVzdH2GjJCQiYB+eXJtbXF0eXl7hIaHhX11cHV1dHR8houPj4iAf3lzbm5zdXl5e4SGh4V9dXB2dnV1e4WJj46HgIB6dW9wdHV6eXqEhoiFfXVwdnZ1dXuDiI6NhoCBe3ZwcXV2e3p6hIeIhn11cHV2dXV6goeNjIWBgXx4cXJ3eHx7eoWHiIZ+dXB1dnV1eYGGjIuEgYF9eXJ0eXl+fHqFh4mGf3VwdHZ0dXiBhYuKg4GBfnpzdXp7gH57hYeJh392cHN1dHV4gISKioKBgX97dHZ7fIF/fIWHioeAdnBydXN0d4CDiYmCgoGAfHV2fH6DgX6Fh4qIgXdvcXRxdHd/g4iJgoGBgHx2d3x/hIJ/hYeLiYJ4cHBycHN3f4KHioOBgYB8dnd9gIWDgISHi4mDeXBvcW9zd3+Ch4qDgYCAfHZ3fYGGhIGEiIuJg3pwbnBucnd/goaKhICAf3t2d32Bh4WBhIiLiYN6cW5wbXF3f4KFioWAgH56dnZ9goiFgoWIiomDenFucG1wd3+ChIqGgH99enV1fIKIhoKFiIqJg3pxb3Btb3d/goSKh4CAfHh0dHuCiIeDhYiJiIJ6cXBwbW93f4KEioeAgHt3c3N6gYeHhIWIiYiBeXFxcW5vd4CChIqIgIB6dnJyeYCGhoSGiIiHgHlxcnFvb3eAg4SKiICAenVxcXh/hYaEhoiIhn94cXJycG94gIOFioiBgHl1cHB3foSFhIaIh4Z/d3Fzc3FveICDhYqIgYB5dG9vdn2DhIOGiIeGfnZwdHRxcHiAg4WKiIGAeXVvb3Z8goOChoiHhX51cHR0cnB4gYSFioeBgHp1b291fIGCgYaHh4V+dW91dXJweIGEhoqHgYB6dnBvdXuBgYCGh4eFfnRvdXVzcXiBhIaKhoGBenZwb3Z7gIF/hYeHhX50b3V1c3F4gYSGioaBgXt3cHB2e4CBf4WGh4V+dG90dXNxeIGEhoqFgIF7d3FwdnuBgH+FhYeFfnRudHVzcXiBhIaKhYCBfHhxcHd8gYB/q6mnpqaoqaahmpudoZuVk5COjY6RlZSOio2Ojaupp6anqKmmoZqanaGblZOQjo2OkZWUjYqNjo2sqqemp6ippqGam52hm5WTkI2NjpGVlI2KjY6NrKqop6eoqaahmpudoZuVk5CNjY2QlZSNioyOjayrqaeoqaqnopqbnqCblZOQjYyNkJWUjYqMjo2tq6moqKmqp6Kbm56gm5aTkI2MjZCUlI2KjI6NrqyqqKmqq6ijm5ueoJuWk5CNjI2QlJSNioyOja6sqqmpqquoo5ycn6CblpOQjYyNj5SUjYqMjY2vraupqqusqaSdnZ+gmpeUkI2MjY+Uk42JjI2Nr62rqaqrrKqlnp2goJqXlJGNjI2Pk5ONiYuNja+tq6qqq62rpp+eoaCbmJWRjY2Nj5OTjYmLjY2vrquqqqutq6egn6Kgm5mWko2Njo+Tk4yIi4yNr66rqqqrrKynoaCjoZyal5OOjY6Pk5OMiIqMjK+tq6qpq6ysqKGhpKGdnJiUj46PkJOTjIiJi4yvraupqaqrrKmioqShn52alZCOkJGUk4yHiYuMrqyqqaipq6ypoqKloaCem5aQj5GSlZSMh4iKjK2rqaioqaqsqaKjpaKgn5yXkZCSk5aUjYeIioytq6inp6iprKiio6WioaCdmZKQk5SXlI2IiImLrKqop6anqauooqOloqGgnZmTkJWVmJSOiYmJi6upp6amp6mrp6GipKKhoJ2alJCVl5mVj4qJiourqaelpqeoqqahoaSioJ+dmpSRlpiZlpGLioqKqqmmpaWnqKqloKCjo5+enJqUkZeZmpeSjYyLiqqppqWmp6ippKCfoqOfnZuZlJKXmZqXlI+OjIqrqaelpqeoqaOfnqGjnpuamJSSl5mamJWQj42Lq6mnpqanqKmjn52go56amJeTkpaZmpiWkpGOi6yqqKenqKmoop+cn6OemZaVkpKVmJqZlpKSj4ytq6mnp6ipqKKfm56jn5iVk5GSlJeamZaTk5CMrqypqKipqqiin5ueop+Xk5KQkZKWmpiVk5OQja6sqqipqaqoop+bnqKfl5KQjo+RlJmYlZKTkI2vraupqaqrqKOem56in5eSj42Oj5OYmJSRk5GOr66rqqqrq6ijnpueop+Xko+MjY6Rl5eTkJKRjrCurKqqq6yopJ6cnqKfl5KOi4yNkJaWko+RkY+wrqyqqqysqaWenZ+in5eSjouLjI+VlZCNkJGPsK+sq6usrKmlnp6gop6Xk4+Li4yPlJSPjI+RkLCvrKuqrK2qpp+foaKemJSQjIuMj5OTjouOkJCwrqyrqqytq6egoKKinZmVkYyLjY+Tko2KjY+QsK6sqqqrraunoKCjo52alpKNjI2Pk5KMiYyOkK+tq6qpq6yrp6Gho6Oem5iTjo2OkJSSi4iLjZCurKqpqaqsq6ehoaSjnpyZlI+Oj5GUkouIio2PraupqKipq6unoKGko56cmZWQj5CSlZKLh4mMj6yqqKenqaqqpqCgo6OenJqWkJCRk5aSi4iJjI6rqaempqiqqaWfoKOjnpyZlpGRkpSXkouIiYuOq6mnpqaoqaiknp+io52bmZaRkZOUl5KMiYqLjaqopqWmqKmoo52eoaKdm5iVkZGTlZeSjYqLjI2qqKalpqepp6KcnaGinJqXlZGRk5WYk46Ki4yNqqimpaWnqKaim5ygopyZlpSRkZKUmJOOi4yMjaqopqWmp6imoZqcoKKbmJWTkZGSlJeTj4uNjY2qqKalpqeopqGam5+im5eVkpCQkZOXk4+MjY2NqqimpaanqKagmpufoZuWlJKPj5CTl5SPjI2OjaqopqWmp6iloJmbnqGblpSRj46PkpaUjouNjo2qqKalpqeopqCZm56hm5aTkY6Oj5KWlI6LjY6NqqimpaanqKahmpueoZuWk5COjo6RlpSOi42OjbW0s7KxsLCwsLGxsrO0tba3uLm6u7u8vL2/wcG2tbOysbCwsLCxsbKztLW2t7i5uru7vLy9v8HBtrW0s7KxsLGxsbKys7S1tre4ubq7u7y8vL7Awbe2tbOysbGxsbKys7S0tbe4ubq6u7y8vLy+wMG3t7W0s7KxsbKysrO0tba3uLm6u7u8vLy8vsDAuLe2tbOzsrKys7O0tbW2t7i5uru8vLy8vL6/wLm4t7W0s7Ozs7O0tLW2t7i5uru8vL29vb2+v8C6ube2tbSzs7S0tLW2t7i5uru8vL29vb29vr/Aurm4t7W1tLS0tbW2tre4ubq7vL2+vr6+vr6/v7u6uLe2tbW0tbW2tre4ubq7vL2+v7+/v7+/v7+7urm4tra1tbW2tre4ubq7vL2+v8DAwMDAv7+/u7q5uLe2tbW1tre3uLm6vL2+v8DBwcLBwcC/v7q6uLe2trW1tba3uLm6u7y9v8DBwsPDw8LBv7+6ubi3trW1tbW2t7i5uru9vr/BwsPDxMTDwcC/ubi3trW1tLS1tba3uLq7vb7AwcLDxMXFxMLAv7i3trW1tLS0tLW2t7i5u7y+v8HCxMTFxcXDwMC3trW0tLOzs7O0tba3ubq8vb/BwsPExcbFw8HAtra0tLOysrKys7S1tri5u72+wMLDxMXFxcPBwLW1tLOysbGxsbKztLa3uLq8vr/BwsPExcXEwcC1tLOysbCwsLGxsrO1tri5u72+wMHCw8TExMLBtLSzsrGwsLCwsbKztLW3uLq7vb/AwcLDxMPCwbS0s7GwsK+vsLCxsrO0tre5ury9v8DBwsPDwsK1tLOxsLCvr7CwsbKztLW2uLm7vL2+v8HCw8LCtbSzsrGwr7CwsLGysrS1tre5uru8vb7AwsPCwra1tLOxsLCwsLGxsrOztba3uLm6u7y9v8LDwsK3trWzsrGxsbGxsbKztLW2t7i5uru7vL7BwsLCuLe2tLOysrGysrKzs7S1tre4ubq6u7y+wcLCwrm4t7W0s7KysrKzs7S1tra3uLm6uru7vcDCwsK6ubi2tbSzs7OztLS1tba3uLm6uru7u72/wcLCu7q4t7a1tLS0tLS1tra3uLm6uru7vLy9v8HCwru7ubi3trW1tbW1tra3uLm6uru8vLy8vb/BwsK8u7q4t7a2tbW2tre3uLm6uru8vb29vb2/wMHCvLy6ubi3tra2tre3uLm5uru8vb6+vr6+v8DBwry8urm4t7e2tre3uLi5uru8vb6/v7+/v8DAwcK8vLq5uLe3t7e3t7i5uru8vb6/wMDAwMDAwcHCvLu6ubi3t7a3t7e4ubq7vL2+v8DBwcHBwcHBwru6ubi3tra2tre3uLm6u7y+v8DBwsLCwsLCwcK5ubi3tra1tbW2t7i5uru8vr/AwcLDw8PDwsLCuLi3trW1tLS1tba3uLm6vL2/wMHCw8PDw8LCwre3trW0s7OztLS1tre4uru9vr/BwsLDw8PCwsK2trW0s7KysrOztLW2t7m6vL2+wMHCwsLCwsLCtbW0s7KxsbGysrO0tba4ubu8vr/AwcHCwsLCwrW0s7KxsLCwsbKys7S2t7i6u7y+v8DAwcHCwsK0s7KxsLCwsLCxsrK0tba3ubq7vb6+v8DAwcLCtLOysbCvr6+wsLGys7S1t7i5u7y9vb6/wMHCwrOzsrGwr6+vr7CxsbK0tba3ubq7vLy9vr/BwsKzs7Kwr6+vr6+wsLGys7S2t7i5uru8vL2/wcHCtLOysbCvr6+vsLCxsrO0tre4ubq7u7y9vsDBwrSzsrGwr6+vr7CwsbKztLW3uLm6u7u7vL7AwcK0s7KxsK+vr7CwsbGys7S1t7i5urq7u7y+wMHCtLSysbCvr6+wsLGxsrO0tre4ubq6u7u8vcDBwrW0s7GwsLCwsLCxsrOztba3uLm6uru7vL2/wcE=') }, LS = [0, 1.7, 0.6, 2.5, 1.1, 3.0], LV = new Float32Array(60);
  // Daddy 12/31 15:08: brighter, so the current is seen running - each grain is a small twinkling star with a short glow behind it (three echoes on the same strand)
  function grains(t, f) {
    var n0 = Math.floor(f) % LP.n, n1 = (n0 + 1) % LP.n, c = f - Math.floor(f);
    for (var i = 0; i < 5; i++) for (var h = 0; h < 4; h++) {
      var z = (i * 4 + h) * 3; LV[z + 2] = 0; if (i >= LP.e.length) continue; var u0 = ((t - [0, 5.4, 1.8, 7.2, 3.6][i] + 90) % 9) / 7,   /* one after the other: three or four are always on their way, root to tip */
         u = u0 - h * 0.013; if (u0 >= 1 || u <= 0) continue;
      var s = Math.pow(u, 1.12), q = s * (LP.R - 1), a = Math.min(LP.R - 2, Math.floor(q)), m = q - a, X = function (n, k) { return LP.x.charCodeAt((i * LP.n + n) * LP.R + k) / 255 * 0.9 + 0.05; }, end = Math.max(0, (u0 - 0.9) / 0.1);
      LV[z] = (X(n0, a) * (1 - m) + X(n0, a + 1) * m) * (1 - c) + (X(n1, a) * (1 - m) + X(n1, a + 1) * m) * c; LV[z + 1] = LP.r + (LP.e[i] - LP.r) * s;
      LV[z + 2] = Math.min(1, u / 0.07) * (end ? (h ? 1 : 1.6) * (1 - end * end) : 1) * (h ? 1 : 0.80 + 0.20 * Math.sin(t * 3.1 + i * 2.4));
    }
    gl.uniform3fv(U.d, LV);
  }
  function draw(t) {
    var Hh = L * S.sc, Ww = Hh * FW / FH, x = 0, y = 0, i, s, th, ds = Hh / ROWS, pr = Math.round(PIV * ROWS), px = [], py = [];
    // Daddy 12/28 7:14: in a turn the inner side is pressed and weak, the outer side opens wide and carries the clear wave
    if (tA === null) tA = S.a; var tw = Math.atan2(Math.sin(S.a - tA), Math.cos(S.a - tA)); var td = Math.max(0.001, Math.min(0.1, t - tC)); tA = S.a; tC = t; turn += (Math.max(-1, Math.min(1, tw / td / 0.24)) - turn) * Math.min(1, td * 3);   // straight ahead: turn = 0, both sides open the same
    var br = S.mode === 'sleep' ? 1 + 0.018 * Math.sin(t * 1.3) : 1;
    // Daddy 12/28: no crease or net at the neck in a turn - the bend is spread out, and strands on the inside gather instead of folding over each other
    var nk = Math.floor(NECK * ROWS), TS = [], KV = [], q, j, o; for (i = 0; i <= ROWS; i++) { var sm = 0, sg = 0; for (q = -7; q <= 7; q++) { var ii = i + q; if (ii > ROWS) continue; var wq = Math.exp(-q * q / 18); sm += wq * (ii < 0 ? S.a : TH[ii]); sg += wq; } var mixn = Math.max(0, Math.min(1, (i - nk) / 6)); TS.push(S.a + (sm / sg - S.a) * mixn * mixn * (3 - 2 * mixn)); }
    for (i = 0; i <= ROWS; i++) KV.push((TS[Math.min(ROWS, i + 1)] - TS[Math.max(0, i - 1)]) / (Math.min(ROWS, i + 1) - Math.max(0, i - 1)));
    x = Math.sin(S.a) * PIV * Hh; y = -Math.cos(S.a) * PIV * Hh;
    for (i = 0; i <= ROWS; i++) {
      s = i / ROWS; th = TS[i]; var d = Math.max(0, (s - NECK) / (1 - NECK));
      var wv = Hh * 0.030 * Math.pow(d, 1.3) * (Math.sin(6.283 * (0.21 * t - 0.8 * d)) + 0.35 * Math.sin(6.283 * (0.34 * t - 1.35 * d) + 1)) * (1 - S.tuck), nx = Math.cos(th), ny = Math.sin(th), w = Ww / 2 * br * (1 - 0.10 * S.tuck * d);
      var cx = x + nx * wv, cy = y + ny * wv, live = (1 - S.tuck) * Math.min(1, d * 3.2);
      // Daddy 12/28: the tail has its own muscle. Each squeeze of the bell runs down the strands as a wave: they close and reach, then ease open and gather. Every strand is a little late in its own way, so the two sides never kick as a pair.
      for (j = 0; j <= MC; j++) {
        // roots of the strands open with the rim (the drawn art keeps them still);
        // order set by Daddy: bell opens -> strands flare with it -> the wave runs slowly to the back -> it dies out at the tip -> next beat
        var u = j / MC, k = 2 * u - 1, o = (i * (MC + 1) + j) * 4, e = pulse(1.5 * d - 0.10 + 0.10 * Math.abs(k) + 0.10 * u * d) - 0.5, fade = 1 - 0.8 * d;
        // Daddy 12/28 7:13: two layers - the strands hang under the rim on their own sheet, so they open right at the root, as wide as the rim, and that is what starts the wave
        V2[o] = cx + nx * k * w; V2[o + 1] = cy + ny * k * w; V2[o + 2] = u; V2[o + 3] = s;
        var sd = Math.max(0.2, 1 - 0.75 * turn * Math.max(-1, Math.min(1, k * 2.5)));
        var ac = k * w * (1 + 0.16 * Math.min(1, d * 4)) * (1 - sd * (e < 0 ? 0.50 + 0.90 * Math.min(1, Math.abs(k) * 1.1) : 0.16 + 0.24 * Math.abs(k)) * (1 - S.tuck) * fade * e) + live * Hh * 0.011 * d * Math.sin(6.283 * (0.30 * t - 0.9 * d + 0.55 * u)), al = live * Hh * 0.035 * Math.pow(d, 0.8) * e * (1 - 0.4 * d) - (1 - S.tuck) * Hh * 0.026 * Math.min(1, 4 * k * k) * sd * Math.max(0, -2 * e) * Math.exp(-d * 7);
        var cn = C[Math.floor(S.f % N)], cap = w * ((0.655 - 0.14 * cn) + 2.6 * d + 6 * d * d); if (Math.abs(ac) > cap) ac = (ac < 0 ? -1 : 1) * (cap + (Math.abs(ac) - cap) * 0.12);   // a root never leaves the rim it hangs from
        ac += (1 - S.tuck) * Hh * 0.10 * k * (0.35 + 0.65 * Math.abs(k)) * (1 - Math.exp(-Math.max(0, s - 0.355) * 16)) * (1 - 0.45 * d) * sd * flick(1.75 * d - 0.06 + 0.10 * u);
        var kv = KV[i]; if (ac * kv > 0) { var rm = 0.75 * ds * (d > 0 ? 1 - 0.26 * S.tuck : 1) / Math.abs(kv), ra = Math.abs(ac); ac = (ac < 0 ? -1 : 1) * rm * (1 - Math.exp(-ra / rm)); }
AC[o >> 2] = ac; AL[o >> 2] = al;
      }
      CX[i] = cx; CY[i] = cy;
      if (i === Math.round(NECK * ROWS)) neck = { x: S.x + cx, y: S.y + cy }; if (i === ROWS - 2) tip = { x: S.x + cx, y: S.y + cy };
      var st = ds * (d > 0 ? TL - (TL - 0.74) * S.tuck : 1); x -= Math.sin(th) * st; y += Math.cos(th) * st;
    }
    for (i = 0; i <= ROWS; i++) for (j = 0; j <= MC; j++) {                      // no corners: each strand is eased along its own length before it is drawn
      var aa = 0, bb = 0, gg = 0, y5 = 6, r0 = nk - 2; for (q = -y5; q <= y5; q++) { var i3 = Math.max(Math.min(i, r0), Math.min(ROWS, i + q)), g3 = Math.exp(-q * q / 26), o3 = i3 * (MC + 1) + j; aa += g3 * AC[o3]; bb += g3 * AL[o3]; gg += g3; }
      aa /= gg; bb /= gg; o = (i * (MC + 1) + j) * 4; V[o] = CX[i] + Math.cos(TS[i]) * aa - Math.sin(TS[i]) * bb; V[o + 1] = CY[i] + Math.sin(TS[i]) * aa + Math.cos(TS[i]) * bb; V[o + 2] = j / MC; V[o + 3] = i / ROWS;
    }
    // Daddy 12/30: asleep, the two sides of the umbrella beside her face rise and sink with the swell; they follow the water a little late, the edge most of all, and the face stays still
    if (S.tuck > 0.02) for (i = 0; i <= ROWS; i++) for (j = 0; j <= MC; j++) {
      var kk = 2 * j / MC - 1, ed = Math.max(0, (Math.abs(kk) - 0.30) / 0.70), dw2 = Math.max(0, Math.min(1, (i / ROWS - 0.14) / 0.20)), am = S.tuck * Hh * Math.pow(ed, 1.4) * dw2 * dw2 * (3 - 2 * dw2);
      if (!am) continue; var late = 1.1 + 0.9 * ed + (kk > 0 ? 0.45 : 0), up2 = am * (0.034 * Math.sin(t * 1.25 - late) + 0.010 * Math.sin(t * 2.1 + 1 - late)), out2 = am * 0.020 * Math.sin(t * 1.25 - late - 0.9) * (kk < 0 ? -1 : 1);
      o = (i * (MC + 1) + j) * 4; var ddx = Math.cos(S.a) * out2 - Math.sin(S.a) * up2, ddy = Math.sin(S.a) * out2 + Math.cos(S.a) * up2; V[o] += ddx; V[o + 1] += ddy; V2[o] += ddx; V2[o + 1] += ddy;
    }
    gem.style.transform = 'translate3d(' + (S.x - box / 2).toFixed(2) + 'px,' + (S.y - box / 2 + (bob - HS * 0.05) * S.tuck).toFixed(2) + 'px,0)';
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    var f = S.f % N, a = Math.floor(f), b = (a + 1) % N, m = f - a; if (S.mode === 'sleep') { a = b = EYE; m = 0; }
    gl.uniform1f(U.b, box); gl.uniform1f(U.m, m); gl.uniform1f(U.o, S.br); gl.uniform2f(U.z, 1 / COLS, 1 / rows);
    var ca = a, cb = b; if (S.mode === 'sleep' && LIDC >= 0) ca = cb = LIDC;
    gl.uniform4f(U.f, (ca % COLS) / COLS, Math.floor(ca / COLS) / rows, (cb % COLS) / COLS, Math.floor(cb / COLS) / rows);
    var rim = 0.343 + 0.044 * (C[a] * (1 - m) + C[b] * m);                       // where the bell ends in this drawn frame
    grains(t, f); gl.uniform1f(U.h, S.tuck); gl.uniform2f(U.c, rim, 1); gl.bufferData(gl.ARRAY_BUFFER, V, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, ROWS * MC * 6, gl.UNSIGNED_SHORT, 0);
    gl.uniform2f(U.c, rim, 0); gl.bufferData(gl.ARRAY_BUFFER, V2, gl.DYNAMIC_DRAW); gl.drawElements(gl.TRIANGLES, 24 * MC * 6, gl.UNSIGNED_SHORT, 0);
  }
  var nite = 0, LIDSTAR = [[0.20, 0.40, 0.85], [0.29, 0.26, 1.0], [0.42, 0.20, 0.8], [0.62, 0.20, 1.05], [0.76, 0.24, 0.8], [0.87, 0.38, 1.0], [0.52, 0.30, 0.7]].map(function (p) { return p.concat(Math.random() * 6.28, 0.5 + Math.random() * 0.9); });
  function bubbles(t, dt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, air.width, air.height); ctx.setTransform(K, 0, 0, K, 0, 0);
    // Daddy 12/30: while Gem sleeps, little stars bling along the lid of her shell, each in its own time
    nite += ((S.mode === 'sleep' ? 1 : 0) - nite) * Math.min(1, dt * 0.9);
    if (nite > 0.03) LIDSTAR.forEach(function (p) {
      var v = Math.sin(t * p[4] * 2.1 + p[3]); if (v <= 0) return; v = v * v * nite; if (v < 0.03) return;
      var sx = HX + HS * p[0], sy = HY + HS * (p[1] - 0.05) + bob, r = HS * 0.080 * p[2] * (0.45 + 0.65 * v), g4 = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.8); g4.addColorStop(0, 'rgba(255,184,70,' + 0.95 * v + ')'); g4.addColorStop(1, 'rgba(255,196,96,0)');
      ctx.fillStyle = g4; ctx.fillRect(sx - r, sy - r, 2 * r, 2 * r); ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, 1.25 * v) + ')'; ctx.beginPath();
      for (var q = 0; q < 8; q++) { var an = q * Math.PI / 4, rr = q % 2 ? r * 0.13 : r; ctx.lineTo(sx + Math.sin(an) * rr, sy - Math.cos(an) * rr); } ctx.closePath(); ctx.fill();
    });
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
  S.until = 480; goal(0);
  if (!still) lk = LID;
  if (still) { S.mode = 'sleep'; S.stay = true; S.x = home.x; S.y = home.y; S.sc = 0.56; S.tuck = 1; S.a = -0.42; }
  function tick(dt) { var k = Math.max(1, Math.ceil(dt / 0.034)); for (var i = 0; i < k; i++) { clock += dt / k; swim(clock, dt / k); } }
  function frame(n) {
    requestAnimationFrame(frame); if (!ready || document.hidden) { last = n; return; }
    var dt = Math.min(0.1, (n - last) / 1000 || 0); last = n; tick(dt); reef(clock); draw(clock); tell(); bubbles(clock, dt);
  }
  window.__gemV3test = function (sec, mode) { if (mode) { S.mode = mode; S.stay = true; } for (var i = 0; i < sec * 30; i++) { tick(1 / 30); reef(clock); draw(clock); tell(); bubbles(clock, 1 / 30); } var bad = 0, wst = 0; for (var i2 = 0; i2 < ROWS; i2++) for (var j2 = 0; j2 <= MC; j2++) { var o1 = (i2 * (MC + 1) + j2) * 4, o2 = o1 + (MC + 1) * 4, sp = -(V[o2] - V[o1]) * Math.sin(TH[i2]) + (V[o2 + 1] - V[o1 + 1]) * Math.cos(TH[i2]); if (sp < 0) bad++; wst = Math.min(wst, sp); } return JSON.stringify({ fold: bad, x: S.x | 0, y: S.y | 0, a: +S.a.toFixed(2), v: S.v2 | 0, L: L | 0, mode: S.mode, sc: +S.sc.toFixed(2), bub: bub.length, ready: ready, err: gl.getError() }); };
  addEventListener('load', lay); setTimeout(lay, 900); setTimeout(lay, 3000);      // the map may still be loading
  requestAnimationFrame(frame);
})();
