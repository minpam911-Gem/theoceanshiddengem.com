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
    // Daddy 1/1/2027: the whole coast, Mong Cai to Mui Ca Mau, painted with the big beach's own recipe (see shoreFS in index.html): same sand, wet rim, lace foam, wash and ombre, only smaller
    'float fb(vec2 p){return n(p)*.5+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.15+n(p*8.3)*.07;}' +
    'void main(){vec2 q=u*vec2(690.,818.);vec4 c=texture2D(m,u);float d0=c.r*112.-8.,s=c.g*750.7;if(c.b<.97||d0<-3.3)discard;float gs=mix(.46,1.,smoothstep(208.0-70.,208.0+230.,s))*mix(.30,1.,smoothstep(0.,70.,s))*mix(.16,1.,' +
    'sin(1.5708*clamp((750.7-s)/85.,0.,1.))),end=smoothstep(0.,26.,s)*(1.-smoothstep(750.7-16.,750.7-1.,s));const float Z=1.30,S=.66;float D0=d0>0.?d0/gs:d0;if(D0>102.)discard;vec2 p=q*Z;float x=s*Z;float by=(14.+12.*(n(q*.02' +
    '4+2.)-.5)+7.*(n(q*.06+6.)-.5))*Z,dry=D0*Z-by,a=sin(t*.52+n(vec2(x*.004,3.))*2.6);float no=1.-smoothstep(208.0-20.,208.0+210.,s),am=1.+1.15*no;float wash=-(a*7.+2.)*S*am-no*S*(3.6*sin(t*1.05-s*.085)+2.0*sin(t*1.7+s*.15+1.' +
    '3))+(n(vec2(x*.02+t*.05,t*.12))-.5)*9.*S+(n(vec2(x*.07,t*.22))-.5)*4.*S,d=dry-wash;vec3 col=mix(vec3(.968,.935,.860),vec3(.935,.875,.765),smoothstep(-40.*S,-10.*S,dry+(fb(p*.05)-.5)*14.));col+=(fb(vec2(p.x*.02+p.y*.03,p.' +
    'y*.09-p.x*.03))-.5)*vec3(.10,.105,.11);col+=(h(floor(q*2.))-.5)*.035;float wet=smoothstep(-15.*S,-5.*S,mix(dry,d-2.*S,.35+.55*no)+(n(vec2(x*.03,9.))-.5)*8.*S);col=mix(col,vec3(.800,.715,.585),wet*.62);col*=1.-.16*smooths' +
    'tep(-6.,0.,d);float al=.98*smoothstep(-2.,1.6,d0);if(d>0.){col=vec3(.90,.84,.71);float e=(d/S+(fb(vec2(x*.020,d*.04-t*.03))-.5)*40.*smoothstep(8.,50.,d))*1.13;vec3 w=mix(vec3(.72,.89,.82),vec3(.30,.73,.745),smoothstep(6.' +
    ',72.,e));w=mix(w,vec3(.155,.480,.570),smoothstep(50.,170.,e));float ca=1.-smoothstep(0.,.20,cell(p*.035+vec2(n(p*.05)*1.9,n(p*.04+9.)*1.6+t*.05)));w+=ca*.05*smoothstep(6.,24.,d);col=mix(col,w,mix(.22,1.,smoothstep(0.,74.' +
    '*S,d)));al=mix(al,.95,smoothstep(0.,6.,d))*(1.-smoothstep(70.,165.,e))*(1.-smoothstep(74.,101.,D0));vec2 fp=(p+vec2(11.*n(p*.06),9.*n(p*.06+5.)))/S;float fd=d/S,tk=.35+1.25*n(vec2(x*.016+2.,t*.07)),l1=cell(fp*.062),l2=ce' +
    'll(fp*.15+3.),th=mix(.30,.02,smoothstep(0.,30.*tk,fd));float fo=(1.-smoothstep(th*.45,th,l1))*(1.-smoothstep(20.*tk,36.*tk,fd))*.85+(1.-smoothstep(th*.3,th*.95,l2))*(1.-smoothstep(8.*tk,20.*tk,fd))*.6;fo=max(fo,1.-smooth' +
    'step(1.5+3.4*tk*n(vec2(x*.12,2.)),4.+5.5*tk,fd));float ln=44.+16.*sin(t*.3+x*.004)+26.*(n(vec2(x*.012,t*.05))-.5),b2=fd-ln,br2=max(smoothstep(.5,.72,n(vec2(x*.011+t*.02,4.))),no*.75*smoothstep(.25,.55,n(vec2(x*.03-t*.10,' +
    '8.))));fo=max(fo,br2*(1.-smoothstep(.0,.3,l2))*smoothstep(-1.5,.5,b2)*(1.-smoothstep(1.,13.,b2))*.75);fo=max(fo,br2*(1.-smoothstep(.4,2.2,abs(b2)))*.55);fo=clamp(fo,0.,1.)*.93*smoothstep(0.,1.2,d);col=mix(col,vec3(.985,.' +
    '985,.965),fo);al=max(al,fo*(1.-smoothstep(74.,101.,D0)));}al*=end*mix(1.,1.-smoothstep(750.7-75.,750.7-12.,s),smoothstep(4.,40.,d0));gl_FragColor=vec4(clamp(col,0.,1.)*al,al);}';
  var map = new Image(); map.onload = function () {
    function sh(k, s) { var o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); return o; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p) + g.getAttachedShaders(p).map(function (o) { return g.getShaderInfoLog(o); }).join()); return; } g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); var a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, map);
    [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
    g.uniform1i(g.getUniformLocation(p, 'm'), 0);
    var ut = g.getUniformLocation(p, 't'), uk = g.getUniformLocation(p, 'k'), seen = true, last = 0;
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(wrap);
    c.addEventListener('webglcontextlost', function () { c.style.display = 'none'; });
    function draw(t) { var k = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), w = Math.round(img.offsetWidth * k), h = Math.round(img.offsetHeight * k); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); } g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform1f(ut, t % 3600); g.uniform1f(uk, w / 690); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
    function frame(n) { requestAnimationFrame(frame); if (!seen || document.hidden || n - last < 33) return; last = n; draw(n / 1000); }
    if (top) wrap.insertBefore(c, top); else wrap.appendChild(c); window.__coastTest = draw; requestAnimationFrame(frame);
  }; map.src = base + 'gem_coast.png?v=3';
})();
