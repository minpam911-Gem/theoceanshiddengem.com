/* THE OCEAN'S HIDDEN GEM - the white sand of Vietnam (Daddy + Son 12/31/2026).
   The same sand, turquoise shallows and lace foam as Doc Let and Huntington Beach at the top of the page, laid along the east coast of the map, on the side that looks out to Hoang Sa and Truong Sa. */
(function () {
  'use strict';
  var wrap = document.querySelector('.logo-wrap'), img = wrap && wrap.querySelector('img'), top = wrap && wrap.querySelector('.logo-spark'); if (!img || wrap.querySelector('.logo-coast')) return;
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, ''), c = document.createElement('canvas'); c.className = 'logo-coast'; c.setAttribute('aria-hidden', 'true');
  var g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return;
  var st = document.createElement('style'); st.textContent = '.logo-coast{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transition:transform .3s ease,opacity .15s ease}.treasure:hover .logo-coast,.treasure:focus-visible .logo-coast{transform:scale(1.06)}.treasure.is-open .logo-coast{opacity:0}'; document.head.appendChild(st);
  // the picture: red = how far from the coast (in points of the logo, sea side positive), green = how far along it from Mong Cai to Mui Ca Mau
  var FS = 'precision highp float;varying vec2 u;uniform sampler2D m,F;uniform float t,k;' +
    'float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}' +
    'vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=h2(i+g);o=.5+.42*sin(t*.35+6.283*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}' +
    // Daddy 12/31 20:26: the yacht's own foam, laid along the beach
    'float ya(float x,float y){if(y<0.||y>1.)return 0.;return texture2D(F,vec2(.02+.96*abs(fract(x)*2.-1.),y)).a*smoothstep(0.,.06,y)*(1.-smoothstep(.86,1.,y));}' +
    'void main(){vec2 q=u*vec2(690.,818.);vec4 c=texture2D(m,u);float d=c.r*63.75-8.,s=c.g*640.;if(c.b<.97||d>54.||d<-3.3)discard;' +
    'float end=smoothstep(6.,125.,s+14.*(n(q*.06+4.)-.5))*(1.-smoothstep(622.,638.,s)),gs=mix(.10,1.,smoothstep(0.,300.,s))*mix(.10,1.,sin(1.5708*clamp((640.-s)/80.,0.,1.)));if(d>0.)d/=gs;if(d>54.)discard;' +      // Daddy 12/31 20:40: both ends of the beach grow thin and curve in to hug the map, never cut off

    'float edge=(15.+17.*(n(q*.024+2.)-.5)+8.*(n(q*.060+6.)-.5));' +
    // Daddy 12/31 15:32: the sea has to move - set after set of small waves comes in from the islands, runs up the sand and slides back
    'float P=5.2,q0=n(vec2(s*.010,9.))*1.3,A=fract(t/P+q0),up=A<.30?sin(A/.30*1.5708):pow(1.-(A-.30)/.70,1.6);' +
    'float dry=d-edge,w=d-(edge-7.5*up*(.75+.5*n(q*.04+floor(t/P+q0)))-3.4*(n(q*.075+vec2(t*.22,-t*.17))-.5));' +      // w < 0 sand, w > 0 water
    // Daddy 12/31 20:22: bright like the real Doc Let at the top of the page - sunlit sand, wet rim, jade shallows, lace foam instead of plain white lines
    'vec3 sand=mix(vec3(.968,.935,.860),vec3(.935,.875,.765),smoothstep(edge-13.,edge-2.,d+(n(q*.05)-.5)*6.));' +      // Daddy 12/31 20:27: exactly the sand of the big beach above
    'sand+=(n(q*.05+vec2(q.y*.06,0.))-.5)*vec3(.05,.053,.056)+(h(floor(q*2.))-.5)*.045;sand=mix(sand,vec3(.925,.885,.790),smoothstep(-8.,0.,dry+(n(q*.07)-.5)*4.)*.5);' +
    'float wv=w+(n(q*.022+vec2(t*.05,-t*.03))-.5)*30.*smoothstep(3.,16.,w)+(n(q*.055-vec2(t*.05,t*.04))-.5)*14.*smoothstep(3.,14.,w);' +      // Daddy 12/31 20:25: the colour winds and runs out to sea
    'float ca=1.-smoothstep(.02,.13,cell(q*.085+vec2(t*.03,1.6*n(q*.03))));vec3 sea=mix(vec3(.90,.945,.85),vec3(.42,.82,.79),smoothstep(0.,15.,wv));sea=mix(sea,vec3(.14,.50,.60),smoothstep(11.,28.,wv));sea+=ca*vec3(.15,.18,.17)*(1.-smoothstep(8.,30.,w));' +
    'float o=smoothstep(-.8,.8,w);vec3 col=mix(sand,sea,smoothstep(-1.,6.5,w));' +
    'float al=mix(.97,.93,o)*smoothstep(-2.,1.6,d)*(1.-smoothstep(19.,34.,wv))*(1.-smoothstep(44.,53.,d)),fo=0.,ww=max(w,0.);' +
    'float tk=.75+.55*n(q*.030+vec2(t*.05,0.))+.35*up,S=(s+5.*(n(q*.08)-.5))/230.,m1=.5+.5*sin(t*.55),y=(ww+2.2*(n(q*.06+t*.06)-.5))/(19.*tk);' +
    'fo=mix(ya(S+t*.0035,y),ya(S*1.13-t*.003+.37,y*1.08),smoothstep(.2,.8,m1))*(.30+.16*up);' +      // Daddy 12/31 20:43: as crisp as the big beach - its white lace, drawn sharp, over the yacht's foam
    'vec2 lq=q+vec2(4.*n(q*.07+t*.05),4.*n(q*.07+7.-t*.04));float lf=clamp(ww/(21.*tk),0.,1.),l1=cell(lq*.105);fo=max(fo,(1.-smoothstep(mix(.20,.0,lf),mix(.34,.07,lf),l1))*(1.-smoothstep(.55,1.,lf))*.96);' +
    'fo=max(fo,(1.-smoothstep(1.,2.1+1.8*tk*n(q*.2),ww))*(.55+.42*up));fo*=smoothstep(-.7,.3,w);' +
    'float l2=cell((q+vec2(5.*n(q*.09),5.*n(q*.09+5.)))*.21);' +
    'for(int i=0;i<2;i++){float f=fract((t/P+q0+float(i))/2.),ln=30.*(1.-pow(f,1.1))+4.,b=w-ln-8.*(n(q*.035+float(i)*9.+t*.03)-.5),gr=smoothstep(0.,.25,f)*(1.-smoothstep(.84,1.,f));' +      // two soft waves on their way, torn here and there
    'float br=smoothstep(.34,.62,n(q*.026+float(i)*17.+floor((t/P+q0+float(i))/2.)*3.))*gr,bd=exp(-b*b/22.)*br;col+=vec3(.08,.11,.10)*bd;al=max(al,.40*bd);fo=max(fo,br*(1.-smoothstep(.05,.22,l2))*smoothstep(-1.2,.6,b)*(1.-smoothstep(2.,11.,b))*.80);fo=max(fo,br*(1.-smoothstep(.8,1.9,abs(b)))*.78*(.35+.65*smoothstep(.3,.6,n(q*.16))));}' +      // Daddy 12/31 20:27: the big beach's second line of foam
    'fo=clamp(fo,0.,1.);col=mix(col,vec3(1.,1.,.985),fo*.93);al=max(al,fo*.90);al*=end*(1.-smoothstep(48.,54.,d));gl_FragColor=vec4(clamp(col,0.,1.)*al,al);}';
  var map = new Image(), foam = new Image(), got = 0; map.onload = foam.onload = function () { if (++got < 2) return;
    function sh(k, s) { var o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); return o; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS));
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { console.error(g.getProgramInfoLog(p) + g.getAttachedShaders(p).map(function (o) { return g.getShaderInfoLog(o); }).join()); return; } g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); var a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, map);
    [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, foam);
    [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
    g.uniform1i(g.getUniformLocation(p, 'm'), 0); g.uniform1i(g.getUniformLocation(p, 'F'), 1);
    var ut = g.getUniformLocation(p, 't'), uk = g.getUniformLocation(p, 'k'), seen = true, last = 0;
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(wrap);
    c.addEventListener('webglcontextlost', function () { c.style.display = 'none'; });
    function draw(t) { var k = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), w = Math.round(img.offsetWidth * k), h = Math.round(img.offsetHeight * k); if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); } g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform1f(ut, t % 3600); g.uniform1f(uk, w / 690); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
    function frame(n) { requestAnimationFrame(frame); if (!seen || document.hidden || n - last < 33) return; last = n; draw(n / 1000); }
    if (top) wrap.insertBefore(c, top); else wrap.appendChild(c); window.__coastTest = draw; requestAnimationFrame(frame);
  }; map.src = base + 'gem_coast.png?v=2'; foam.src = base + 'yacht_foam.webp';
})();
