var PHOTOS = ['images/1.jpg','images/2.jpg','images/3.jpg','images/4.jpg','images/5.jpg'];
var SONG = 'audio/father.mp3'; // اگر آهنگ دلخواه را با همین نام در پوشهٔ audio بگذارید، پخش می‌شود
var LOVE = 'دوستت داریم، پدر جان', HAPPY = 'روز پدر مبارک';
var S = [
  {t:'w', e:'🌹', x:HAPPY}, {t:'p', i:0}, {t:'p', i:1},
  {t:'w', e:'❤️', x:LOVE}, {t:'p', i:2}, {t:'p', i:3}, {t:'p', i:4}, {t:'f'}
];
var $ = function(id){ return document.getElementById(id); };
var root = $('slides'), dots = $('dots'), stage = $('stage'), cur = -1, auto, i, k;

function words(x){ return x.split(' ').map(function(w, n){ return '<span style="animation-delay:' + (.5 + n * .35) + 's">' + w + '</span>'; }).join(' '); }
S.forEach(function(s, n){
  var el = document.createElement('div'); el.className = 'slide';
  if (s.t === 'w') el.innerHTML = '<div class="halo"></div><div class="halo h2"></div><div class="emo">' + s.e + '</div><h2 class="title big">' + words(s.x) + '</h2>';
  else if (s.t === 'p') el.innerHTML = '<div class="bgp" style="background-image:url(' + PHOTOS[s.i] + ')"></div><div class="pol' + (s.i % 2 ? ' alt' : '') + '"><img alt="" src="' + PHOTOS[s.i] + '"></div>';
  else el.innerHTML = '<div class="halo"></div><div class="halo h2"></div><div class="emo">💖</div><h2 class="title big">' + words(HAPPY) + '</h2><h2 class="title big sm">' + words(LOVE) + '</h2><div class="row">' +
    PHOTOS.map(function(p, m){ return '<button data-p="' + p + '" style="animation-delay:' + (1.6 + m * .2) + 's" aria-label="عکس"><img alt="" src="' + p + '"></button>'; }).join('') + '</div>';
  root.appendChild(el); dots.appendChild(document.createElement('i'));
});

function show(n){
  if (n < 0) n = 0; if (n >= S.length) n = S.length - 1;
  var all = root.children, d = dots.children;
  for (k = 0; k < all.length; k++){ all[k].classList.toggle('on', k === n); d[k].classList.toggle('on', k === n); }
  cur = n; clearTimeout(auto);
  if (S[n].t === 'f'){ for (k = 0; k < 26; k++) setTimeout(floater, k * 130); fireworks(true); } else fireworks(false);
  if (n < S.length - 1) auto = setTimeout(function(){ show(cur + 1); }, S[n].t === 'p' ? 6500 : 6000);
}
$('next').onclick = function(){ show(cur + 1); };
$('prev').onclick = function(){ show(cur - 1); };
document.addEventListener('keydown', function(e){ if (!stage.classList.contains('on')) return;
  if (e.key === 'ArrowLeft') show(cur + 1); if (e.key === 'ArrowRight') show(cur - 1); if (e.key === 'Escape') $('lb').classList.remove('on'); });
var sx = 0;
stage.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
stage.addEventListener('touchend', function(e){ var dx = e.changedTouches[0].clientX - sx; if (dx < -50) show(cur + 1); else if (dx > 50) show(cur - 1); });

// عکس بزرگ با لمس دایره‌ها
root.addEventListener('click', function(e){ var b = e.target.closest('button[data-p]'); if (!b) return; $('lb').querySelector('img').src = b.getAttribute('data-p'); $('lb').classList.add('on'); });
$('lb').onclick = function(){ this.classList.remove('on'); };

// ستاره‌ها و دل‌های شناور
for (i = 0; i < 45; i++){ var st = document.createElement('div'); st.className = 'star';
  st.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 100 + '%;animation-delay:' + Math.random() * 3 + 's'; document.body.appendChild(st); }
var EM = ['❤️','🌹','✨','💖','🌸','💛'];
function floater(){ var f = document.createElement('div'); f.className = 'fl'; f.textContent = EM[Math.floor(Math.random() * EM.length)];
  f.style.cssText = 'bottom:-40px;left:' + Math.random() * 95 + '%;font-size:' + (16 + Math.random() * 24) + 'px;animation-duration:' + (9 + Math.random() * 7) + 's';
  document.body.appendChild(f); setTimeout(function(){ f.remove(); }, 17000); }
setInterval(floater, 1000);
// هر جای صفحه که لمس شود، دل‌ها می‌پاشند
document.addEventListener('pointerdown', function(e){
  if (e.target.closest('button') || $('intro').classList.contains('gone') === false) return;
  for (var j = 0; j < 7; j++){ var h = document.createElement('div'); h.className = 'burst'; h.textContent = EM[j % EM.length];
    var a = Math.random() * 6.28, r = 50 + Math.random() * 70;
    h.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;font-size:' + (16 + Math.random() * 14) + 'px;--dx:' + Math.cos(a) * r + 'px;--dy:' + (Math.sin(a) * r - 40) + 'px';
    document.body.appendChild(h); (function(x){ setTimeout(function(){ x.remove(); }, 1400); })(h); }
});

// آتش‌بازی در صفحهٔ آخر
var cv = $('fx'), cx = cv.getContext('2d'), P = [], fwOn = false, fwT;
function size(){ cv.width = innerWidth; cv.height = innerHeight; } size(); addEventListener('resize', size);
function boom(){
  var x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.12 + Math.random() * .4), c = ['#f6d98f','#ff7a93','#fff1c7','#ffb86b'][Math.floor(Math.random() * 4)];
  for (var j = 0; j < 46; j++){ var a = j / 46 * 6.28, v = 1.5 + Math.random() * 2.6;
    P.push({x:x, y:y, vx:Math.cos(a) * v, vy:Math.sin(a) * v, l:1, c:c}); }
}
function loop(){
  cx.clearRect(0, 0, cv.width, cv.height);
  P = P.filter(function(p){ return p.l > 0; });
  P.forEach(function(p){ p.x += p.vx; p.y += p.vy; p.vy += .03; p.vx *= .99; p.l -= .011;
    cx.globalAlpha = Math.max(p.l, 0); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.2, 0, 6.28); cx.fill(); });
  if (fwOn || P.length) requestAnimationFrame(loop);
}
function fireworks(on){
  clearInterval(fwT); if (on && !fwOn){ fwOn = true; boom(); loop(); } fwOn = on;
  if (on){ fwT = setInterval(boom, 1100); }
}

// موسیقی: اگر فایل audio/song.mp3 باشد همان پخش می‌شود، وگرنه آهنگ آرامی که صفحه خودش می‌سازد
var ac, master, nt, step = 0, muted = false, track = null, synthOn = false;
var F = [293.66,311.13,369.99,392,440,466.16,523.25,587.33];
var SEQ = [0,2,4,2,3,4,5,4,0,2,4,7,5,4,3,2];
function tone(f, t, d, v, type){
  var o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .06); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .1);
}
function sched(){
  while (nt < ac.currentTime + 2.5){
    tone(F[SEQ[step % 16]], nt, 1.6, .16, 'triangle');
    if (step % 8 === 0){ tone(146.83, nt, 4.4, .09, 'sine'); tone(220, nt, 4.4, .07, 'sine'); tone(293.66, nt, 4.4, .05, 'sine'); }
    nt += .62; step++;
  }
}
function synth(){
  if (synthOn) return; synthOn = true;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = .6;
    var dl = ac.createDelay(); dl.delayTime.value = .45; var fb = ac.createGain(); fb.gain.value = .45;
    master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(ac.destination);
    nt = ac.currentTime + .1; sched(); setInterval(sched, 800);
  } catch (e) {}
}
function music(){
  track = new Audio(SONG); track.loop = true; track.volume = .85;
  track.addEventListener('error', synth);
  var p = track.play(); if (p && p.catch) p.catch(synth);
}
$('mute').onclick = function(){
  muted = !muted; if (track && !synthOn) track.muted = muted; if (ac) { if (muted) ac.suspend(); else ac.resume(); }
  this.textContent = muted ? '🔇' : '🔊';
};

// باز کردن نامه
$('env').onclick = function(){
  var env = this; if (env.classList.contains('open')) return;
  env.classList.add('open'); music();
  setTimeout(function(){ $('intro').classList.add('gone'); stage.classList.add('on'); show(0); }, 2400);
};
