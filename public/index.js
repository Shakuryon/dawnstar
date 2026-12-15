/* Donjamin France (Dawnstar) demo | ShakurWebsites */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ---------- Gate: types the name, then lets the visitor in ---------- */
  var gate = $('gate');
  var gateText = $('gateText');
  var gateNext = $('gateNext');
  var entered = false;
  var typeTimer = null;

  function enter() {
    if (entered) { return; }
    entered = true;
    clearInterval(typeTimer);
    gate.classList.add('is-done');
    body.classList.remove('is-locked');
    body.classList.add('is-live');
    window.scrollTo(0, 0);
    setTimeout(function () { gate.style.display = 'none'; }, 1000);
  }

  function runGate() {
    var name = 'Dawnstar';
    if (reduce) {
      gateText.textContent = name;
      gateNext.classList.add('is-ready');
      return;
    }
    var i = 0;
    typeTimer = setInterval(function () {
      i += 1;
      gateText.textContent = name.slice(0, i);
      if (i >= name.length) {
        clearInterval(typeTimer);
        gateNext.classList.add('is-ready');
        setTimeout(enter, 1500);
      }
    }, 170);
  }

  gateNext.addEventListener('click', enter);
  document.addEventListener('keydown', function (e) {
    if (!entered && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); enter(); }
  });
  runGate();

  /* ---------- Sky: night -> twilight -> dawn, driven by scroll ---------- */
  var twilight = $('skyTwilight');
  var dawn = $('skyDawn');
  var stars = $('skyStars');
  var shafts = $('skyShafts');
  var sun = $('sun');
  var flash = $('flash');
  var lastP = 0;
  var flipped = false;
  var ticking = false;

  function paintSky() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

    twilight.style.opacity = smooth(0.28, 0.55, p).toFixed(3);
    dawn.style.opacity = smooth(0.6, 0.92, p).toFixed(3);
    stars.style.opacity = (1 - smooth(0.3, 0.7, p)).toFixed(3);
    shafts.style.opacity = (1 - smooth(0.5, 0.9, p) * 0.8).toFixed(3);

    var sp = smooth(0.55, 1, p);
    sun.style.opacity = sp.toFixed(3);
    sun.style.transform = 'translateY(' + ((1 - sp) * 55).toFixed(2) + 'vh)';

    /* The "flip": a quick burst of light as the page turns from night to dawn */
    if (!reduce && !flipped && lastP < 0.5 && p >= 0.5) {
      flipped = true;
      flash.classList.remove('is-on');
      void flash.offsetWidth;
      flash.classList.add('is-on');
    }
    if (p < 0.4) { flipped = false; }
    lastP = p;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paintSky);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paintSky();

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Character reel player ---------- */
  var audio = $('audio');
  var player = $('player');
  var playBtn = $('playBtn');
  var fill = $('fill');
  var track = $('track');
  var tNow = $('tNow');
  var tTotal = $('tTotal');
  var barsEl = $('bars');
  var BAR_COUNT = 64;
  var bars = [];

  /* Decorative bars (a stylized look, not a real waveform) */
  (function makeBars() {
    var seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < BAR_COUNT; i++) {
      var s = document.createElement('span');
      var h = 18 + Math.round(Math.abs(Math.sin(i / 5) * 0.55 + rnd() * 0.45) * 82);
      s.style.height = h + '%';
      barsEl.appendChild(s);
      bars.push(s);
    }
  })();

  function fmt(t) {
    if (!isFinite(t)) { return '0:00'; }
    var m = Math.floor(t / 60);
    var s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function sync() {
    var d = audio.duration || 0;
    var f = d ? audio.currentTime / d : 0;
    fill.style.width = (f * 100).toFixed(2) + '%';
    tNow.textContent = fmt(audio.currentTime);
    track.setAttribute('aria-valuenow', String(Math.round(f * 100)));
    var lit = Math.floor(f * BAR_COUNT);
    for (var i = 0; i < BAR_COUNT; i++) { bars[i].classList.toggle('is-lit', i < lit); }
  }

  audio.addEventListener('loadedmetadata', function () { tTotal.textContent = fmt(audio.duration); sync(); });
  audio.addEventListener('timeupdate', sync);
  audio.addEventListener('ended', function () { player.classList.remove('is-playing'); playBtn.setAttribute('aria-label', 'Play character reel'); });

  playBtn.addEventListener('click', function () {
    if (audio.paused) {
      audio.play();
      player.classList.add('is-playing');
      playBtn.setAttribute('aria-label', 'Pause character reel');
    } else {
      audio.pause();
      player.classList.remove('is-playing');
      playBtn.setAttribute('aria-label', 'Play character reel');
    }
  });

  function seekTo(clientX) {
    var r = track.getBoundingClientRect();
    var f = clamp((clientX - r.left) / r.width, 0, 1);
    if (audio.duration) { audio.currentTime = f * audio.duration; }
  }
  track.addEventListener('click', function (e) { seekTo(e.clientX); });
  track.addEventListener('keydown', function (e) {
    if (!audio.duration) { return; }
    if (e.key === 'ArrowRight') { audio.currentTime = Math.min(audio.duration, audio.currentTime + 5); }
    if (e.key === 'ArrowLeft') { audio.currentTime = Math.max(0, audio.currentTime - 5); }
  });
})();
