/* THE OCEAN'S HIDDEN GEM - the white sand of Vietnam (Daddy + Son 12/31/2026).
   The same sand, turquoise shallows and lace foam as Doc Let and Huntington Beach at the top of the page, laid along the east coast of the map, on the side that looks out to Hoang Sa and Truong Sa. */
(function () {
  'use strict';
  var wrap = document.querySelector('.logo-wrap'), img = wrap && wrap.querySelector('img'), top = wrap && wrap.querySelector('.logo-spark'); if (!img || wrap.querySelector('.logo-coast')) return;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, ''), c = document.createElement('canvas'); c.className = 'logo-coast'; c.setAttribute('aria-hidden', 'true');
  var g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return;
  var st = document.createElement('style'); st.textContent = '.logo-coast{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:transform .3s ease,opacity .15s ease}.treasure:hover .logo-coast,.treasure:focus-visible .logo-coast{transform:scale(1.06)}.treasure.is-open .logo-coast{opacity:0}'; document.head.appendChild(st);
  // the picture: red = how far from the coast (in points of the logo, sea side positive), green = how far along it from Mong Cai to Mui Ca Mau
  var FS = 'precision highp float;varying vec2 u;uniform sampler2D m;uniform float t,k;' +
    'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
    'vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=h2(i+g);o=.5+.42*sin(t*.35+6.283*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}' +
    'void main(){vec2 q=u*vec2(690.,818.);vec4 c=texture2D(m,u);float d=c.r*63.75-8.,s=c.g*640.;if(c.b<.97||d>52.||d<-3.3)discard;' +
    'float end=smoothstep(2.,26.,s)*(1.-smoothstep(604.,636.,s));' +
    'float edge=(15.+3.6*(n(vec2(s*.022,2.))-.5)*2.)*mix(.4,1.,end);' +                                                     // a wide, easy beach: a little wider here, a little narrower there
    // Daddy 12/31 15:32: the sea has to move - set after set of small waves comes in from the islands, runs up the sand and slides back
    'float P=5.2,q0=n(vec2(s*.010,9.))*1.3,A=fract(t/P+q0),up=A<.30?sin(A/.30*1.5708):pow(1.-(A-.30)/.70,1.6);' +
    'float w=d-(edge-6.2*up*(.75+.5*n(vec2(s*.05,floor(t/P+q0))))-.8*sin(s*.11+t*.9));' +                                     // w < 0 sand, w > 0 water
    // Daddy 12/31 15:45: no wall - an ombre: pale sand melts into the land on one side and into the water on the other, no edge anywhere
    'float o=smoothstep(-7.5,8.5,w+(n(q*.07)-.5)*3.);vec3 sand=vec3(.985,.930,.810)+(n(q*.10)-.5)*.03;sand=mix(sand,vec3(.905,.850,.725),smoothstep(edge-12.,edge,d)*.40*(.5+.5*(1.-A)));' +
    'vec3 sea=mix(vec3(.62,.86,.80),vec3(.20,.62,.68),smoothstep(2.,20.,w));vec3 col=mix(sand,sea,o);' +
    'float al=mix(.80,.44,o)*smoothstep(-3.2,2.6,d)*(1.-smoothstep(4.,36.,w)),fo=0.;' +
    'float l1=cell(vec2(q.x+3.*n(q*.12),q.y+3.*n(q*.12+7.))*.24),l2=cell(q*.50+3.);' +
    'for(int i=0;i<3;i++){float f=fract((t/P+q0+float(i))/3.),ln=42.*(1.-pow(f,1.15));float b=w-ln-3.4*(n(vec2(s*.028+float(i)*9.,t*.10))-.5);' +      // three soft waves on their way at any time
    'float gr=smoothstep(0.,.35,f)*(1.-smoothstep(.90,1.,f)),near=smoothstep(.25,.95,f),br=.25+.75*smoothstep(.30,.65,n(vec2(s*.035+float(i)*17.,floor((t/P+q0+float(i))/3.)*3.)));' +
    'float cr=exp(-b*b/(16.+40.*near))*step(0.,b)+exp(-b*b/(5.+6.*near))*step(b,0.);col+=vec3(.12,.15,.13)*cr*gr*br;al=max(al,.34*cr*gr*br);' +
    'fo=max(fo,(1.-smoothstep(.0,1.8+2.4*near,abs(b)))*gr*br*(.18+.42*near)*(.45+.55*n(q*.35)));fo=max(fo,(1.-smoothstep(.02,.26,l2))*smoothstep(-.3,.6,b)*(1.-smoothstep(1.,3.+10.*near,b))*gr*br*near*.42);}' +
    'float tk=.55+.6*up;fo=max(fo,(1.-smoothstep(.02,.20,l1))*smoothstep(-1.5,1.5,w)*(1.-smoothstep(3.*tk,11.*tk,w))*.40);fo=max(fo,exp(-w*w/3.2)*(.20+.22*up)*(.5+.5*n(vec2(s*.12,t*.2))));fo=clamp(fo,0.,1.);' +
    'col=mix(col,vec3(.97,.99,.97),fo);al=max(al,fo*.85);al*=end;gl_FragColor=vec4(clamp(col,0.,1.)*al,al);}';
  var map = new Image(); map.onload = function () {
    function sh(k, s) { var o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); return o; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return; g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); var a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, map);
    [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
    var ut = g.getUniformLocation(p, 't'), uk = g.getUniformLocation(p, 'k'), seen = true, last = 0;
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(wrap);
    c.addEventListener('webglcontextlost', function () { c.style.display = 'none'; });
    function draw(t) { var k = Math.min(2, window.devicePixelRatio || 1), w = Math.round(img.offsetWidth * k), h = Math.round(img.offsetHeight * k); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); } g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform1f(ut, t % 3600); g.uniform1f(uk, w / 690); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
    function frame(n) { requestAnimationFrame(frame); if (!seen || document.hidden || n - last < 33) return; last = n; draw(n / 1000); }
    if (top) wrap.insertBefore(c, top); else wrap.appendChild(c); window.__coastTest = draw; requestAnimationFrame(frame);
  }; map.src = base + 'gem_coast.png?v=2';
})();
