/* Vánoce 2026: sněžení + vyskakovací banner s vánočními dárky.
   Sněžení běží do 6. 1. 2027, banner do konce 24. 12. 2026 (pak se sám přestane zobrazovat).
   V banneru se samo spustí video s poukazy: bez zvuku (jinak ho prohlížeče nepustí), zvuk se zapíná tlačítkem.
   Banner se ukáže jednou za návštěvu (sessionStorage). Při prefers-reduced-motion nesněží. */
(function () {
  var now = new Date();
  var SNOW_END = new Date(2027, 0, 7);       // do 6. 1. 2027 včetně
  var POPUP_END = new Date(2026, 11, 25);    // do 24. 12. 2026 včetně
  if (now >= SNOW_END) return;

  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BASE = document.currentScript ? document.currentScript.src.replace(/[^\/]*$/, '') : '/';
  var KEY = 'cf-vanoce-2026-popup';

  var css = ''
    + '#xmas-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}'
    + '.xm-scrim{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.72);backdrop-filter:blur(3px);display:grid;place-items:center;padding:16px;animation:xmFade .35s ease}'
    + '.xm{position:relative;width:min(980px,100%);max-height:calc(100dvh - 32px);overflow-y:auto;background:#0b0b0b;color:#fff;border:1px solid rgba(255,255,255,.14);font-family:Saira,"Segoe UI",Roboto,Arial,sans-serif;animation:xmUp .45s cubic-bezier(.2,.7,.1,1)}'
    + '.xm-vid{position:relative;background:#000;line-height:0}'
    + '.xm-vid video{display:block;width:100%;aspect-ratio:9/16;max-height:calc(100dvh - 130px);object-fit:contain;background:#000}'
    + '.xm-snd{position:absolute;left:12px;top:12px;z-index:2;min-height:44px;padding:0 14px;display:inline-flex;align-items:center;gap:8px;background:rgba(0,0,0,.6);color:#fff;border:1.5px solid #fff;font:700 .8rem/1 Saira,"Segoe UI",Roboto,Arial,sans-serif;cursor:pointer}'
    + '.xm-snd:hover,.xm-snd:focus-visible{background:#fff;color:#b3121b;outline:none}'
    + '@media (max-width:819px){.xm{max-width:560px}}'
    + '@media (min-width:820px){.xm{display:grid;grid-template-columns:min(400px,calc((100dvh - 34px)*9/16)) minmax(0,1fr)}.xm-vid{position:sticky;top:0;align-self:start}.xm-vid video{max-height:none}}'
    + '.xm-top{position:relative;padding:34px 26px 24px;background:linear-gradient(150deg,#b3121b 0%,#7a0c12 55%,#0e3b27 130%);overflow:hidden}'
    + '.xm-top:after{content:"";position:absolute;width:240px;aspect-ratio:1;right:-80px;top:-110px;border:2px solid rgba(255,255,255,.28);transform:rotate(45deg)}'
    + '.xm-eye{margin:0;font-weight:700;font-size:.74rem;letter-spacing:.24em;text-transform:uppercase;color:rgba(255,255,255,.85)}'
    + '.xm h2{margin:8px 0 0;font-family:"Big Shoulders Display","Saira Condensed",Impact,sans-serif;font-weight:900;font-size:clamp(2.6rem,9vw,3.8rem);line-height:.86;text-transform:uppercase}'
    + '.xm-lead{margin:12px 0 0;font-size:.98rem;color:rgba(255,255,255,.9)}'
    + '.xm-x{position:absolute;top:12px;right:12px;z-index:2;width:44px;height:44px;display:grid;place-items:center;background:rgba(0,0,0,.6);color:#fff;border:1.5px solid #fff;font-size:1.3rem;line-height:1;cursor:pointer}'
    + '.xm-x:hover,.xm-x:focus-visible{background:#fff;color:#b3121b;outline:none}'
    + '.xm-body{padding:22px 26px 26px;display:grid;gap:14px}'
    + '.xm-card{border:1px solid rgba(255,255,255,.14);padding:14px 16px;display:grid;gap:6px}'
    + '.xm-card.g{border-color:#1d5c3e;background:linear-gradient(180deg,rgba(14,59,39,.55),rgba(14,59,39,.15))}'
    + '.xm-tag{justify-self:start;background:#b3121b;color:#fff;font-weight:800;font-size:.64rem;letter-spacing:.18em;text-transform:uppercase;padding:.35em .6em}'
    + '.xm-card.g .xm-tag{background:#1d5c3e}'
    + '.xm-row{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;justify-content:space-between}'
    + '.xm-row b{font-family:"Big Shoulders Display",Impact,sans-serif;font-weight:800;font-size:1.55rem;text-transform:uppercase;line-height:1}'
    + '.xm-pr{font-weight:700;font-size:1.15rem;white-space:nowrap}.xm-pr s{font-weight:400;color:rgba(255,255,255,.5);margin-right:6px;font-size:.9rem}'
    + '.xm-card p,.xm-card ul{margin:0;color:#d6d3cf;font-size:.9rem}'
    + '.xm-card ul{padding-left:1.1em}'
    + '.xm-dl{display:flex;flex-wrap:wrap;gap:8px}.xm-dl span{border:1px solid rgba(255,255,255,.3);padding:.3em .6em;font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}'
    + '.xm-dl span.r{border-color:#b3121b;background:#b3121b}'
    + '.xm-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}'
    + '.xm-btn{flex:1 1 200px;display:inline-flex;justify-content:center;align-items:center;padding:.95em 1.2em;font:inherit;font-weight:800;font-size:.8rem;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;cursor:pointer;border:1.5px solid #fff}'
    + '.xm-btn.p{background:#b3121b;border-color:#b3121b;color:#fff}.xm-btn.p:hover,.xm-btn.p:focus-visible{background:#d0161f;outline:none}'
    + '.xm-btn.s{background:transparent;color:#fff}.xm-btn.s:hover,.xm-btn.s:focus-visible{background:#fff;color:#000;outline:none}'
    + '.xm-note{margin:0;font-size:.78rem;color:#8f8c89}.xm-note a{color:#fff}'
    + '@keyframes xmFade{from{opacity:0}}@keyframes xmUp{from{transform:translateY(24px);opacity:0}}'
    + '@media (prefers-reduced-motion:reduce){.xm-scrim,.xm{animation:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- sněžení ---------- */
  function snow() {
    if (RM) return;
    var c = document.createElement('canvas');
    c.id = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, dpr, flakes = [], raf = null, last = 0;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, Math.max(35, W * H / 14000)));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = n;
    }
    function mk(any) {
      var r = Math.random() * 2.4 + .8;
      return { x: Math.random() * W, y: any ? Math.random() * H : -6, r: r, v: r * 18 + 14, d: Math.random() * 6.28, a: Math.random() * .5 + .45 };
    }
    function tick(t) {
      var dt = Math.min((t - last) / 1000 || 0, .05); last = t;
      x.clearRect(0, 0, W, H);
      x.fillStyle = '#fff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.d += dt * .9;
        f.y += f.v * dt;
        f.x += Math.sin(f.d) * f.r * 8 * dt;
        if (f.y > H + 6) { flakes[i] = mk(false); continue; }
        x.globalAlpha = f.a;
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (raf === null) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function stop() { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } }
    size(); start();
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  }

  /* ---------- banner ---------- */
  function popup() {
    if (now >= POPUP_END) return;
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
    var lastFocus = document.activeElement;
    var mail = 'mailto:info@changefitness.cz?subject=' + encodeURIComponent('Vánoční dárek');
    var wrap = document.createElement('div');
    wrap.className = 'xm-scrim';
    wrap.innerHTML = ''
      + '<div class="xm" role="dialog" aria-modal="true" aria-labelledby="xm-h">'
      + '<button type="button" class="xm-x" aria-label="Zavřít">✕</button>'
      + '<div class="xm-vid"><video src="' + BASE + 'media/vanoce/poukazy.mp4" poster="' + BASE + 'media/vanoce/poukazy.jpg" muted loop playsinline preload="auto" aria-label="Video: dárkové poukazy Change Fitness"></video>'
      + '<button type="button" class="xm-snd">Zapnout zvuk</button></div>'
      + '<div class="xm-main"><div class="xm-top">'
      + '<p class="xm-eye">Vánoční dárky 2026</p>'
      + '<h2 id="xm-h">Daruj čas<br>na změnu</h2>'
      + '<p class="xm-lead">Dárky, které nezůstanou ležet v šuplíku.</p></div>'
      + '<div class="xm-body">'
      + '<div class="xm-card"><span class="xm-tag">Jen na Vánoce</span>'
      + '<div class="xm-row"><b>Vánoční balíček</b><span class="xm-pr"><s>3 140 Kč</s>2 590 Kč</span></div>'
      + '<ul><li>Vstupní měření InBody</li><li>2× osobní trénink</li><li>10 vstupová permanentka</li></ul></div>'
      + '<div class="xm-card g"><span class="xm-tag">Nejen na Vánoce</span>'
      + '<div class="xm-row"><b>Balíček Čas na změnu</b><span class="xm-pr"><s>6 890 Kč</s>5 190 Kč</span></div>'
      + '<ul><li>Vstupní a výstupní měření InBody</li><li>4 osobní tréninky</li><li>10 vstupová permanentka</li><li>Jídelníček na míru</li></ul></div>'
      + '<div class="xm-card"><span class="xm-tag">Dárkové poukazy</span>'
      + '<p><b style="color:#fff">E-poukazy:</b> 20 vstupů + měření InBody, Student 5 vstupů, Student 20 vstupů, Hybrid Workout 20 vstupů. Online poukaz ti vytvoříme i na cokoliv jiného.</p>'
      + '<p><b style="color:#fff">Tištěné poukazy</b> si vyzvedneš na recepci v Tišnově i v Kuřimi.</p>'
      + '<div class="xm-dl"><span class="r">Online do 22. 12.</span><span>Tištěné na recepci do 24. 12.</span></div></div>'
      + '<div class="xm-act"><a class="xm-btn p" href="' + mail + '">Objednat dárek</a>'
      + '<button type="button" class="xm-btn s" data-xm-close>Zavřít</button></div>'
      + '<p class="xm-note">Dárek pořídíš na recepci nebo e-mailem na <a href="' + mail + '">info@changefitness.cz</a>. Nevíš, co vybrat? Rádi ti poradíme.</p>'
      + '</div></div></div>';
    document.body.appendChild(wrap);
    var vid = wrap.querySelector('video');
    var snd = wrap.querySelector('.xm-snd');
    vid.muted = true;                          // atribut muted z innerHTML nestačí ve všech prohlížečích
    function play() { var p = vid.play(); if (p && p.catch) p.catch(function () { vid.controls = true; }); }
    if (RM) vid.controls = true; else play();
    snd.addEventListener('click', function () {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; play(); }
    });
    vid.addEventListener('volumechange', function () { snd.textContent = vid.muted ? 'Zapnout zvuk' : 'Vypnout zvuk'; });
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    var closeBtn = wrap.querySelector('.xm-x');
    closeBtn.focus({ preventScroll: true });

    function close() {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      document.removeEventListener('keydown', onKey);
      wrap.remove();
      document.body.style.overflow = prevOverflow;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = wrap.querySelectorAll('a,button');
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap || e.target.closest('.xm-x,[data-xm-close]')) close();
      else if (e.target.closest('a[href^="mailto:"]')) { try { sessionStorage.setItem(KEY, '1'); } catch (err) {} }
    });
  }

  function init() { snow(); setTimeout(popup, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
