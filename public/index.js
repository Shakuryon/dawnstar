/* Donjamin France (Dawnstar) demo v2 | ShakurWebsites */
(function () {
  'use strict';

  var body = document.body;
  var sysReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function calm() { return sysReduce || body.classList.contains('calm'); }
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function store(k, v) { try { if (v === undefined) { return sessionStorage.getItem(k); } sessionStorage.setItem(k, v); } catch (e) { return null; } return null; }

  /* =====================================================
     Particles: golden grace motes + teal GN particles
     ===================================================== */
  function Particles(canvas, opts) {
    this.c = canvas;
    this.x = canvas.getContext('2d');
    this.o = opts;
    this.p = [];
    this.run = false;
    this.last = 0;
    var self = this;
    this.resize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      self.w = canvas.clientWidth;
      self.h = canvas.clientHeight;
      canvas.width = Math.round(self.w * dpr);
      canvas.height = Math.round(self.h * dpr);
      self.x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(opts.max, Math.round(self.w * self.h / opts.density));
      self.p = [];
      for (var i = 0; i < n; i++) { self.p.push(self.spawn(true)); }
    };
    window.addEventListener('resize', this.resize);
    this.resize();
  }
  Particles.prototype.spawn = function (anywhere) {
    var gn = Math.random() < this.o.gnShare;
    return {
      gn: gn,
      x: Math.random() * this.w,
      y: anywhere ? Math.random() * this.h : this.h + 10,
      r: gn ? 0.8 + Math.random() * 1.2 : 1 + Math.random() * 2.2,
      vx: gn ? 0.25 + Math.random() * 0.5 : (Math.random() - 0.5) * 0.15,
      vy: gn ? -(0.15 + Math.random() * 0.35) : -(0.12 + Math.random() * 0.45),
      a: Math.random() * Math.PI * 2,
      s: 0.01 + Math.random() * 0.03
    };
  };
  Particles.prototype.frame = function (t) {
    if (!this.run) { return; }
    var dt = this.last ? Math.min(3, (t - this.last) / 16.7) : 1;
    this.last = t;
    var x = this.x, w = this.w, h = this.h;
    x.clearRect(0, 0, w, h);
    x.globalCompositeOperation = 'lighter';
    for (var i = 0; i < this.p.length; i++) {
      var q = this.p[i];
      q.a += q.s * dt;
      q.x += (q.vx + Math.sin(q.a) * 0.15) * dt;
      q.y += q.vy * dt;
      if (q.y < -12 || q.x > w + 12) { this.p[i] = this.spawn(false); if (q.x > w + 12) { this.p[i].x = -10; this.p[i].y = Math.random() * h; } continue; }
      var f = 0.45 + 0.55 * Math.abs(Math.sin(q.a * 1.7));
      if (q.gn) {
        x.strokeStyle = 'rgba(110,230,205,' + (0.35 * f).toFixed(3) + ')';
        x.lineWidth = q.r;
        x.beginPath();
        x.moveTo(q.x, q.y);
        x.lineTo(q.x - q.vx * 14, q.y - q.vy * 14);
        x.stroke();
        x.fillStyle = 'rgba(170,255,235,' + (0.8 * f).toFixed(3) + ')';
        x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.283); x.fill();
      } else {
        var g = x.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 5);
        g.addColorStop(0, 'rgba(255,236,180,' + (0.9 * f).toFixed(3) + ')');
        g.addColorStop(0.3, 'rgba(242,201,107,' + (0.35 * f).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(242,201,107,0)');
        x.fillStyle = g;
        x.beginPath(); x.arc(q.x, q.y, q.r * 5, 0, 6.283); x.fill();
      }
    }
    x.globalCompositeOperation = 'source-over';
    var self = this;
    requestAnimationFrame(function (tt) { self.frame(tt); });
  };
  Particles.prototype.start = function () {
    if (this.run || calm()) { return; }
    this.run = true; this.last = 0;
    var self = this;
    requestAnimationFrame(function (t) { self.frame(t); });
  };
  Particles.prototype.stop = function () { this.run = false; this.x.clearRect(0, 0, this.w, this.h); };

  var titleFx = new Particles($('titleMotes'), { density: 9000, max: 140, gnShare: 0.3 });
  var pageFx = new Particles($('motes'), { density: 22000, max: 70, gnShare: 0.35 });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { titleFx.run = false; pageFx.run = false; }
    else if (entered) { pageFx.start(); } else { titleFx.start(); }
  });

  /* =====================================================
     Music (optional; file lives at assets/audio/dawnstar-theme.mp3)
     ===================================================== */
  var music = $('music');
  var musicBtn = $('musicBtn');
  var musicTxt = $('musicTxt');
  var musicBtn2 = $('musicBtn2');
  var musicMissing = false;
  music.volume = 0.45;

  function paintMusic(on) {
    body.classList.toggle('is-music', on);
    musicBtn.setAttribute('aria-pressed', String(on));
    musicBtn.setAttribute('aria-label', on ? 'Music on. Turn music off' : 'Music off. Turn music on');
    musicTxt.textContent = musicMissing ? 'No track yet' : (on ? 'Music on' : 'Music');
    musicBtn2.setAttribute('aria-pressed', String(on));
    musicBtn2.textContent = musicMissing ? 'Music: coming soon' : (on ? 'Music: on' : 'Music: off');
  }
  function setMusic(on) {
    if (on) {
      var p = music.play();
      if (p && p.catch) { p.catch(function () { musicMissing = true; paintMusic(false); }); }
      paintMusic(true);
    } else {
      music.pause();
      paintMusic(false);
    }
  }
  music.addEventListener('error', function () { musicMissing = true; paintMusic(false); });
  function toggleMusic() { setMusic(music.paused); }
  musicBtn.addEventListener('click', toggleMusic);
  musicBtn2.addEventListener('click', toggleMusic);

  /* =====================================================
     Title screen: rise, glow, "Press any key", then the music question
     ===================================================== */
  var title = $('title');
  var choice = $('titleChoice');
  var entered = false;
  var asking = false;

  function enter(withMusic) {
    if (entered) { return; }
    entered = true;
    store('ds_seen', '1');
    if (withMusic) { setMusic(true); }
    flash();
    title.classList.add('is-done');
    body.classList.remove('is-locked');
    body.classList.add('is-live');
    window.scrollTo(0, 0);
    titleFx.stop();
    pageFx.start();
    setTimeout(function () { title.style.display = 'none'; }, 1400);
    paintSky();
  }

  function ask() {
    if (asking || entered) { return; }
    asking = true;
    title.classList.add('is-asking');
    choice.hidden = false;
    var first = choice.querySelector('button');
    if (first) { first.focus(); }
  }

  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) { $('titlePress').textContent = 'Tap to begin'; }

  if (store('ds_seen')) {
    title.style.display = 'none';
    entered = true;
    body.classList.remove('is-locked');
    body.classList.add('is-live');
    pageFx.start();
  } else {
    titleFx.start();
    title.addEventListener('pointerdown', function (e) { if (!e.target.closest('button')) { ask(); } });
    document.addEventListener('keydown', function (e) {
      if (entered) { return; }
      if (!asking) { e.preventDefault(); ask(); return; }
      if (e.key === 'Escape') { enter(false); }
    });
    choice.addEventListener('click', function (e) {
      var b = e.target.closest('[data-enter]');
      if (b) { enter(b.getAttribute('data-enter') === 'music'); }
    });
  }

  /* =====================================================
     Sky + UI tint: night -> twilight -> dawn
     ===================================================== */
  var root = document.documentElement;
  var twilight = $('skyTwilight'), dawn = $('skyDawn'), stars = $('skyStars');
  var shafts = $('skyShafts'), hope = $('skyHope'), sun = $('sun'), flashEl = $('flash');
  var TINTS = [[0, [150, 182, 255]], [0.5, [196, 166, 255]], [0.85, [242, 201, 107]]];
  var lastP = 0, flipped = false, ticking = false;

  function tintAt(p) {
    for (var i = 1; i < TINTS.length; i++) {
      if (p <= TINTS[i][0] || i === TINTS.length - 1) {
        var a = TINTS[i - 1], b = TINTS[i];
        var t = smooth(a[0], b[0], p);
        return [0, 1, 2].map(function (k) { return Math.round(a[1][k] + (b[1][k] - a[1][k]) * t); });
      }
    }
    return TINTS[0][1];
  }

  function flash() {
    if (calm()) { return; }
    flashEl.classList.remove('is-on');
    void flashEl.offsetWidth;
    flashEl.classList.add('is-on');
  }

  function paintSky() {
    ticking = false;
    var max = root.scrollHeight - window.innerHeight;
    var p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

    twilight.style.opacity = smooth(0.25, 0.55, p).toFixed(3);
    dawn.style.opacity = smooth(0.58, 0.9, p).toFixed(3);
    stars.style.opacity = (1 - smooth(0.3, 0.7, p)).toFixed(3);
    shafts.style.opacity = (1 - smooth(0.55, 0.95, p) * 0.7).toFixed(3);
    hope.style.opacity = (0.55 + smooth(0, 0.85, p) * 0.45).toFixed(3);
    hope.style.transform = 'scaleY(' + (1 + smooth(0.2, 0.9, p) * 1.4).toFixed(3) + ')';

    /* the sun waits behind the horizon, then crests and pops at the letter */
    var sp = smooth(0.68, 0.92, p);
    sun.style.transform = 'translateY(' + ((1 - sp) * 30 - 14).toFixed(2) + 'vh)';
    sun.classList.toggle('is-up', p > 0.84);

    var c = tintAt(p);
    root.style.setProperty('--tint', c[0] + ' ' + c[1] + ' ' + c[2]);

    if (!flipped && lastP < 0.5 && p >= 0.5) { flipped = true; flash(); }
    if (p < 0.4) { flipped = false; }
    lastP = p;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(paintSky); }
  }, { passive: true });
  window.addEventListener('resize', paintSky);
  paintSky();

  /* =====================================================
     Reveal on scroll + current-section nav highlight
     ===================================================== */
  var reveals = document.querySelectorAll('.reveal');
  var links = document.querySelectorAll('.nav__link');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });

    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        links.forEach(function (l) {
          var here = l.getAttribute('href') === '#' + en.target.id;
          l.classList.toggle('is-here', here);
          if (here) { l.setAttribute('aria-current', 'true'); } else { l.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['reel', 'about', 'studio', 'letter'].forEach(function (id) { var s = $(id); if (s) { navIo.observe(s); } });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* =====================================================
     Character reel player
     ===================================================== */
  var audio = $('audio'), player = $('player'), playBtn = $('playBtn');
  var fill = $('fill'), track = $('track'), tNow = $('tNow'), tTotal = $('tTotal'), barsEl = $('bars');
  var BAR_COUNT = 64, bars = [];
  (function makeBars() {
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < BAR_COUNT; i++) {
      var s = document.createElement('span');
      s.style.height = (18 + Math.round(Math.abs(Math.sin(i / 5) * 0.55 + rnd() * 0.45) * 82)) + '%';
      barsEl.appendChild(s);
      bars.push(s);
    }
  })();
  function fmt(t) {
    if (!isFinite(t)) { return '0:00'; }
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function sync() {
    var d = audio.duration || 0, f = d ? audio.currentTime / d : 0;
    fill.style.width = (f * 100).toFixed(2) + '%';
    tNow.textContent = fmt(audio.currentTime);
    track.setAttribute('aria-valuenow', String(Math.round(f * 100)));
    var lit = Math.floor(f * BAR_COUNT);
    for (var i = 0; i < BAR_COUNT; i++) { bars[i].classList.toggle('is-lit', i < lit); }
  }
  function setPlaying(on) {
    player.classList.toggle('is-playing', on);
    playBtn.setAttribute('aria-label', on ? 'Pause character reel' : 'Play character reel');
  }
  audio.addEventListener('loadedmetadata', function () { tTotal.textContent = fmt(audio.duration); sync(); });
  audio.addEventListener('timeupdate', sync);
  audio.addEventListener('ended', function () { setPlaying(false); });
  playBtn.addEventListener('click', function () {
    if (audio.paused) {
      if (!music.paused) { music.volume = 0.12; }
      audio.play();
      setPlaying(true);
    } else {
      audio.pause();
      music.volume = 0.45;
      setPlaying(false);
    }
  });
  audio.addEventListener('pause', function () { music.volume = 0.45; });
  function seekTo(clientX) {
    var r = track.getBoundingClientRect();
    if (audio.duration) { audio.currentTime = clamp((clientX - r.left) / r.width, 0, 1) * audio.duration; }
  }
  track.addEventListener('click', function (e) { seekTo(e.clientX); });
  track.addEventListener('keydown', function (e) {
    if (!audio.duration) { return; }
    if (e.key === 'ArrowRight') { audio.currentTime = Math.min(audio.duration, audio.currentTime + 5); }
    if (e.key === 'ArrowLeft') { audio.currentTime = Math.max(0, audio.currentTime - 5); }
  });

  /* =====================================================
     Accessibility: reduce effects toggle
     ===================================================== */
  var motionBtn = $('motionBtn');
  if (sysReduce) { motionBtn.setAttribute('aria-pressed', 'true'); motionBtn.textContent = 'Effects reduced (system)'; }
  motionBtn.addEventListener('click', function () {
    var on = !body.classList.contains('calm');
    body.classList.toggle('calm', on);
    motionBtn.setAttribute('aria-pressed', String(on));
    motionBtn.textContent = on ? 'Restore effects' : 'Reduce effects';
    if (on) { pageFx.stop(); } else { pageFx.start(); }
  });

  /* =====================================================
     Letter form: thank-you note after Netlify redirects back
     ===================================================== */
  if (/[?&]sent=1/.test(window.location.search)) {
    var sent = $('letterSent');
    sent.hidden = false;
    store('ds_seen', '1');
  }

  $('year').textContent = String(new Date().getFullYear());
})();
