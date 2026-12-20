/* ═══════════════════════════════════════════════════════════════
   KADASH CHRISTMAS 2026
   Seasonal styling and festive closure notice.
═══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var XMAS = {
    enabled: true,
    orderBy: [2026, 12, 18],
    orderByLabel: "18 December",
    themeEnds: [2026, 12, 25],
    musicSrc: "audio/christmas.mp3",
    musicCredit: "",
    musicVolume: 0.05,
    waNumber: "27738383486",
    heroHeadline: "Make Christmas Personal.",
    heroImage: { desktop: "images/heroes/christmas-desktop.jpg", mobile: "images/heroes/christmas-mobile.jpg" },
    stripIds: [93, 5, 42, 17, 71, 100, 155, 41, 162, 6]
  };

  var now = new Date();
  var closureStart = new Date(2026, 11, 18, 0, 0, 0, 0);
  var closureEnd = new Date(2027, 0, 9, 23, 59, 59, 999);

  /* Keep ordering open while clearly setting expectations about fulfilment. */
  if (now >= closureStart && now <= closureEnd) {
    var noticeStyle = document.createElement("style");
    noticeStyle.textContent = [
      ".kadash-closure { background: linear-gradient(135deg,#211b18,#3a2c25); color:#fff; padding: clamp(28px,5vw,54px) 22px; text-align:center; border-bottom:1px solid #b8965a; }",
      ".kadash-closure-inner { max-width:850px; margin:0 auto; }",
      ".kadash-closure-kicker { color:#d4b483; font:500 10px Jost,sans-serif; letter-spacing:4px; text-transform:uppercase; margin-bottom:12px; }",
      ".kadash-closure h1 { color:#f8f1e7; font:400 clamp(32px,5vw,48px) 'Cormorant Garamond',serif; margin:0 0 12px; }",
      ".kadash-closure p { color:#e6d9c8; font:300 14px/1.8 Jost,sans-serif; max-width:650px; margin:0 auto; }",
      ".kadash-closure-dates { color:#d4b483; font:500 12px Jost,sans-serif; letter-spacing:1.5px; text-transform:uppercase; margin:18px 0 12px; }",
      ".kadash-closure-note { display:inline-block; margin-top:18px; padding:10px 16px; border:1px solid rgba(212,180,131,.55); color:#f4e8d6; font:400 12px Jost,sans-serif; letter-spacing:.3px; }",
      "@media(max-width:600px){.kadash-closure{padding:30px 18px}.kadash-closure p{font-size:13px}.kadash-closure-dates{font-size:10px;letter-spacing:1px}}"
    ].join("");
    document.head.appendChild(noticeStyle);

    var topBar = document.getElementById("announcementBar");
    if (topBar) {
      topBar.textContent = "Festive break: 18 December 2026 – 9 January 2027 | Orders remain open";
      topBar.style.letterSpacing = "1px";
      topBar.style.textTransform = "none";
      topBar.style.fontSize = "12px";
    }

    var originalWindowOpen = window.open;
    window.open = function (url) {
      try {
        if (typeof url === "string" && url.indexOf("https://wa.me/") === 0) {
          var orderUrl = new URL(url);
          var orderText = orderUrl.searchParams.get("text") || "";
          if (orderText.indexOf("processing resumes on 10 January 2027") === -1) {
            orderText += "\\n\\nPlease note: order processing and fulfilment resume on 10 January 2027.";
            orderUrl.searchParams.set("text", orderText);
            url = orderUrl.toString();
          }
        }
      } catch (e) { /* Keep the original WhatsApp link if parsing fails. */ }
      return originalWindowOpen.apply(window, arguments.length > 1 ? [url].concat(Array.prototype.slice.call(arguments, 1)) : [url]);
    };

    var nav = document.querySelector("body > nav");
    if (nav && !document.getElementById("kadashClosureNotice")) {
      var notice = document.createElement("section");
      notice.className = "kadash-closure";
      notice.id = "kadashClosureNotice";
      notice.setAttribute("aria-labelledby", "kadashClosureTitle");
      notice.innerHTML =
        '<div class="kadash-closure-inner">' +
          '<div class="kadash-closure-kicker">A little festive pause</div>' +
          '<h1 id="kadashClosureTitle">We are taking a short break.</h1>' +
          '<p>Thank you for being part of the Kadash journey this year. You are welcome to browse the store and place your orders as usual while we take a festive break.</p>' +
          '<div class="kadash-closure-dates">Closed from 18 December 2026 to 9 January 2027</div>' +
          '<p>Order processing and fulfilment will resume on <strong>10 January 2027</strong>. We look forward to creating something special for you in the new year.</p>' +
          '<div class="kadash-closure-note">Orders are still open. We will be in touch when processing resumes.</div>' +
        '</div>';
      nav.insertAdjacentElement("afterend", notice);
    }
  }

  function endOfDay(a) { return new Date(a[0], a[1] - 1, a[2], 23, 59, 59, 999); }
  if (!XMAS.enabled || now > endOfDay(XMAS.themeEnds)) { return; }
  var ordersOpen = now <= endOfDay(XMAS.orderBy);
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var GATE_KEY = "kadash-xmas-2026-gate";

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { return; } }
  function trk(name, params) { try { if (typeof track === "function") { track(name, params || {}); } } catch (e) { return; } }
  function waMessage() {
    var msg = "Hi Kadash Gifts! I'd like to place an order. I understand that order processing resumes on 10 January 2027.";
    if (ordersOpen) { msg += " I would like to order for Christmas."; }
    return msg;
  }
  function waLink() { return "https://wa.me/" + XMAS.waNumber + "?text=" + encodeURIComponent(waMessage()); }
  function wireWhatsApp() {
    var links = document.querySelectorAll('a[href^="https://wa.me/"]');
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("href").indexOf("?") === -1 && !links[i].hasAttribute("data-xmas")) {
        links[i].setAttribute("href", waLink());
      }
    }
    var sel = document.getElementById("helperOccasion");
    if (sel) { sel.value = "Christmas"; }
  }
  function addCredit() {
    if (!XMAS.musicCredit) { return; }
    var copy = document.querySelector(".footer-copy");
    if (!copy || !copy.parentNode) { return; }
    var d = document.createElement("div");
    d.className = "xmas-credit";
    d.textContent = XMAS.musicCredit;
    copy.parentNode.insertBefore(d, copy.nextSibling);
  }

  var canvas = null, ctx = null, flakes = [], raf = 0, lastTs = 0, W = 0, H = 0, dpr = 1;
  function makeFlake(randomY) {
    var r = 0.65 + Math.random() * 1.2;
    return { x: Math.random() * W, y: randomY ? Math.random() * H : -10, r: r, vy: 0.35 + r * 0.22, ph: Math.random() * 6.28, sp: 0.01 + Math.random() * 0.02, sw: 0.15 + Math.random() * 0.3, kind: Math.random() < 0.65 ? 0 : 1, a: 0.38 + Math.random() * 0.32 };
  }
  function sizeSnow() {
    W = window.innerWidth; H = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var inWelcome = document.body.classList.contains('xmas-gate-open');
    var target = inWelcome ? (W < 700 ? 60 : 110) : (W < 700 ? 22 : 42);
    while (flakes.length < target) { flakes.push(makeFlake(true)); }
    if (flakes.length > target) { flakes.length = target; }
  }
  function snowFrame(ts) {
    raf = requestAnimationFrame(snowFrame); var dt = Math.min((ts - lastTs) / 16.7, 3); lastTs = ts; ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]; f.ph += f.sp * dt; f.y += f.vy * dt; f.x += Math.sin(f.ph) * f.sw * dt;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      if (f.x > W + 10) { f.x = -10; } else if (f.x < -10) { f.x = W + 10; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      if (f.kind === 0) { ctx.fillStyle = "rgba(212,180,131," + f.a + ")"; ctx.fill(); }
      else { ctx.fillStyle = "rgba(255,255,255," + f.a + ")"; ctx.fill(); ctx.lineWidth = 0.4; ctx.strokeStyle = "rgba(184,150,90,0.35)"; ctx.stroke(); }
    }
  }
  function startSnowLoop() { if (!raf && ctx) { lastTs = performance.now(); raf = requestAnimationFrame(snowFrame); } }
  function stopSnowLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function startSnow() {
    canvas = document.createElement("canvas"); canvas.className = "xmas-snow"; canvas.setAttribute("aria-hidden", "true"); document.body.appendChild(canvas);
    ctx = canvas.getContext("2d"); if (!ctx) { return; } sizeSnow(); var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(sizeSnow, 200); }); startSnowLoop();
  }

  var musicAvailable = false, audio = null, playing = false, resumeAfterHide = false, fadeTimer = 0, musicBtn = null;
  function checkMusic(cb) {
    var finished = false; function fin(v) { if (!finished) { finished = true; cb(v); } }
    if (!window.fetch) { fin(false); return; }
    var t = setTimeout(function () { fin(false); }, 2500);
    fetch(XMAS.musicSrc, { method: "HEAD" }).then(function (r) { clearTimeout(t); fin(r.ok); }).catch(function () { clearTimeout(t); fin(false); });
  }
  function getAudio() {
    if (audio) { return audio; }
    audio = new Audio(); audio.preload = "none"; audio.loop = true; audio.volume = 0; audio.src = XMAS.musicSrc;
    audio.addEventListener("error", function () { playing = false; musicAvailable = false; if (musicBtn && musicBtn.parentNode) { musicBtn.parentNode.removeChild(musicBtn); musicBtn = null; } });
    return audio;
  }
  function fadeTo(target, ms, done) {
    var a = getAudio(); clearInterval(fadeTimer); var from = a.volume, steps = 12, i = 0;
    fadeTimer = setInterval(function () { i++; a.volume = Math.max(0, Math.min(1, from + (target - from) * (i / steps))); if (i >= steps) { clearInterval(fadeTimer); if (done) { done(); } } }, ms / steps);
  }
  function syncMusicBtn() {
    if (!musicBtn) { return; } musicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    var label = playing ? "Turn Christmas music off" : "Turn Christmas music on"; musicBtn.setAttribute("aria-label", label); musicBtn.title = label;
  }
  function playMusic() {
    var a = getAudio(); playing = true; syncMusicBtn(); var p = a.play();
    if (p && p.then) { p.then(function () { fadeTo(XMAS.musicVolume, 700); }).catch(function () { playing = false; syncMusicBtn(); }); }
    else { fadeTo(XMAS.musicVolume, 700); }
  }
  function pauseMusic() { if (!audio) { return; } playing = false; syncMusicBtn(); fadeTo(0, 400, function () { audio.pause(); }); }
  function addMusicButton() {
    if (musicBtn) { return; }
    musicBtn = document.createElement("button"); musicBtn.type = "button"; musicBtn.className = "xmas-music";
    musicBtn.innerHTML = '<svg class="xmas-ico-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg><svg class="xmas-ico-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
    musicBtn.addEventListener("click", function () { if (playing) { pauseMusic(); trk("christmas_music", { state: "off" }); } else { playMusic(); trk("christmas_music", { state: "on" }); } });
    document.body.appendChild(musicBtn); syncMusicBtn();
  }
  function shouldShowGate() {
    if (lsGet(GATE_KEY)) { return false; }
    if (window.location.hash && window.location.hash.length > 1) { return false; }
    if (/[?&](utm_|fbclid|ttclid|gclid)/i.test(window.location.search)) { return false; }
    return true;
  }
  function showGate() {
    var g = document.createElement("div"); g.className = "xmas-gate"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-labelledby", "xmasGateTitle");
    var sub = ordersOpen ? "Personalised gifts, made to order. Order by " + XMAS.orderByLabel + " for Christmas delivery." : "Personalised gifts, made to order and delivered nationwide.";
    var buttons = musicAvailable ? '<button type="button" class="xmas-btn xmas-btn-primary" data-enter="music">Enter with music</button><button type="button" class="xmas-btn xmas-btn-quiet" data-enter="quiet">Enter without music</button>' : '<button type="button" class="xmas-btn xmas-btn-primary" data-enter="quiet">Enter the shop</button>';
    g.innerHTML = '<div class="xmas-gate-card"><h2 class="xmas-gate-title" id="xmasGateTitle">Christmas at Kadash</h2><p class="xmas-gate-sub">' + sub + "</p>" + buttons + "</div>";
    document.body.classList.add("xmas-gate-open"); document.body.appendChild(g); requestAnimationFrame(function () { g.classList.add("in"); });
    var btns = g.querySelectorAll("button"); btns[0].focus();
    function enter(withMusic) {
      document.removeEventListener("keydown", onKey, true); lsSet(GATE_KEY, "1"); document.body.classList.remove("xmas-gate-open"); if (ctx) { sizeSnow(); }
      g.classList.remove("in"); g.classList.add("out"); setTimeout(function () { if (g.parentNode) { g.parentNode.removeChild(g); } }, 600);
      if (withMusic) { playMusic(); } trk("christmas_gate_enter", { music: withMusic ? "on" : "off" });
    }
    function onKey(e) {
      if (e.key === "Escape") { enter(false); return; }
      if (e.key === "Tab") { var first = btns[0], last = btns[btns.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    }
    document.addEventListener("keydown", onKey, true);
    g.addEventListener("click", function (e) { var t = e.target.closest ? e.target.closest("[data-enter]") : null; if (t) { enter(t.getAttribute("data-enter") === "music"); } });
  }
  function escHtml(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function findProduct(id) { if (typeof products === "undefined" || !products.length) { return null; } for (var i = 0; i < products.length; i++) { if (products[i].id === id) { return products[i]; } } return null; }
  function tryHeroPhoto(el) {
    var src = window.innerWidth <= 700 ? XMAS.heroImage.mobile : XMAS.heroImage.desktop; var im = new Image();
    im.onload = function () { el.style.backgroundImage = 'url("' + src + '")'; el.classList.add("has-photo"); }; im.src = src;
  }
  function addHeroSlide() {
    var wrap = document.getElementById("heroSlides"); if (!wrap || typeof renderHeroDots !== "function") { return; }
    var s = document.createElement("div"); s.className = "hero-slide xmas-hero-slide active";
    s.innerHTML = '<div class="xmas-hero-inner"><h2 class="xmas-hero-title">' + escHtml(XMAS.heroHeadline) + '</h2><p class="xmas-hero-sub">Thoughtful, personalised gifts for the people who matter most.</p><a class="hero-slide-cta" href="#products">Shop Christmas gifts</a></div>';
    while (wrap.firstChild) { wrap.removeChild(wrap.firstChild); } wrap.appendChild(s); heroIndex = 0;
    if (typeof stopHeroAutoplay === "function") { stopHeroAutoplay(); } renderHeroDots();
    s.querySelector("a").addEventListener("click", function (e) { e.preventDefault(); trk("christmas_hero_shop", {}); if (typeof filterByCategory === "function") { filterByCategory("christmas"); } });
    tryHeroPhoto(s);
  }
  function decorateCards() {
    var cards = document.querySelectorAll("#productGrid .product-card");
    for (var i = 0; i < cards.length; i++) {
      var box = cards[i].querySelector(".product-img"); if (!box || box.querySelector(".xmas-ribbon")) { continue; }
      var m = /openModal\((\d+)\)/.exec(box.getAttribute("onclick") || ""); if (!m) { continue; }
      var p = findProduct(parseInt(m[1], 10));
      if (p && p.cats && p.cats.indexOf("christmas") > -1) { var r = document.createElement("span"); r.className = "xmas-ribbon"; r.textContent = "Christmas gift"; box.appendChild(r); }
    }
  }
  function patchRender() {
    if (typeof window.renderProducts !== "function") { return; }
    var orig = window.renderProducts;
    window.renderProducts = function () { var out = orig.apply(this, arguments); decorateCards(); return out; };
    decorateCards();
  }
  function hideInactiveFilters() {
    if (typeof categories === "undefined") { return; }
    var off = {}; for (var i = 0; i < categories.length; i++) { if (categories[i].active === false) { off[categories[i].id] = true; } }
    var chips = document.querySelectorAll("#filterBar .filter-btn");
    for (var k = 0; k < chips.length; k++) { if (off[chips[k].getAttribute("data-filter")]) { chips[k].style.display = "none"; } }
  }
  function init() {
    document.body.classList.add("christmas"); if (ordersOpen) { addHeroSlide(); }
    wireWhatsApp(); patchRender(); hideInactiveFilters();
    var catTitle = document.querySelector("#categories .section-title"); if (catTitle) { catTitle.textContent = "A gift for every Christmas moment"; }
    if (!reduced) { startSnow(); }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { stopSnowLoop(); resumeAfterHide = playing; if (playing && audio) { audio.pause(); } }
      else { if (!reduced) { startSnowLoop(); } if (resumeAfterHide && audio) { audio.play().catch(function () { playing = false; syncMusicBtn(); }); } resumeAfterHide = false; }
    });
    checkMusic(function (ok) { musicAvailable = ok; if (ok) { addMusicButton(); addCredit(); } if (shouldShowGate()) { showGate(); } });
  }
  if (document.body) { init(); } else { document.addEventListener("DOMContentLoaded", init); }
})();
