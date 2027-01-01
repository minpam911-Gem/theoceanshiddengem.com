// THE OCEAN'S HIDDEN GEM - the talking voice of the games (synthetic voice, recorded ahead: numbers 0-100 and short phrases, VI + EN)
(function(){
var base=(document.currentScript&&document.currentScript.src||'').replace(/[^\/]*$/,''),ac,B={},src=[],V={on:true,lang:'vi'};
function ctx(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();return ac}
V.load=function(l){l=l||V.lang;if(B[l])return B[l];return B[l]=Promise.all([fetch(base+'voice_'+l+'.json?v=1').then(function(r){return r.json()}),fetch(base+'voice_'+l+'.mp3?v=1').then(function(r){return r.arrayBuffer()}).then(function(b){return new Promise(function(y,n){ctx().decodeAudioData(b,y,n)})})]).catch(function(){B[l]=null})};
// a real child's cheers: yeah, job, oops. Returns false while they are not loaded yet
var KB={};V.kidLoad=function(){['yeah','job','oops'].forEach(function(k){if(KB[k]!==undefined)return;KB[k]=0;fetch(base+'kid_'+k+'.mp3?v=1').then(function(r){return r.arrayBuffer()}).then(function(b){ctx().decodeAudioData(b,function(d){KB[k]=d},function(){})}).catch(function(){delete KB[k]})})};
V.kid=function(k){if(!V.on||!KB[k])return false;V.stop();var s=ctx().createBufferSource(),g=ac.createGain();s.buffer=KB[k];g.gain.value=.95;s.connect(g);g.connect(ac.destination);s.start();src.push(s);return true};
V.stop=function(){src.forEach(function(s){try{s.stop()}catch(e){}});src=[];V.n=(V.n||0)+1};
// say(['7','plus','8','q']) - returns how long it talks, in seconds
V.say=function(k){if(!V.on)return;V.stop();var me=V.n;try{ctx();Promise.resolve(V.load()).then(function(r){if(!r||me!==V.n||!V.on)return;var t=ac.currentTime+.04;k.forEach(function(x){var p=r[0][x];if(!p)return;var s=ac.createBufferSource(),g=ac.createGain();s.buffer=r[1];g.gain.value=1;s.connect(g);g.connect(ac.destination);s.start(t,p[0],p[1]);src.push(s);t+=p[1]+.03})})}catch(e){}};
V.tone=function(fs,v,w){if(!V.on)return;try{ctx();fs.forEach(function(f,i){var o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+i*(w||.09);o.type='sine';o.frequency.value=f;n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v||.08,t+.02);n.gain.exponentialRampToValueAtTime(.0008,t+.42);o.connect(n);n.connect(ac.destination);o.start(t);o.stop(t+.45)})}catch(e){}};
V.pop=function(){if(!V.on)return;try{ctx();var o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(1300,t+.09);n.gain.setValueAtTime(.16,t);n.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(n);n.connect(ac.destination);o.start(t);o.stop(t+.14)}catch(e){}};
V.wake=function(){try{ctx()}catch(e){}V.load()};
window.OceanVoice=V;
})();
