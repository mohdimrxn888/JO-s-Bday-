/* PLAYER JO · LEVEL 21 — site logic. Content lives in js/config.js */
(() => {
  "use strict";
  const C = window.BDAY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function rng(seed) {
    let a = 0;
    for (const ch of String(seed)) a = (a * 31 + ch.charCodeAt(0)) | 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const between = (r, a, b) => a + r() * (b - a);
  let uidN = 0;
  const uid = (p) => `${p}${++uidN}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* =====================================================================
     8-BIT SOUND (Web Audio, no files)
     ===================================================================== */
  let ac;
  function tone(freq, dur = 0.1, type = "square", vol = 0.06, slide = 1, delay = 0) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay;
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slide !== 1) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    } catch (e) { /* sound is optional */ }
  }
  const wakeAudio = () => {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== "running") ac.resume(); } catch (e) {}
  };
  ["touchend", "pointerdown", "keydown"].forEach((t) => addEventListener(t, wakeAudio, { capture: true, passive: true }));
  const sfx = {
    blip: () => tone(880, 0.05, "square", 0.04),
    key: () => tone(660, 0.04, "square", 0.04),
    coin: () => { tone(988, 0.07, "square", 0.05); tone(1319, 0.22, "square", 0.05, 1, 0.07); },
    err: () => { tone(196, 0.14, "square", 0.05); tone(147, 0.22, "square", 0.05, 1, 0.12); },
    hit: (n = 0) => tone(523 * Math.pow(2, n / 12), 0.09, "square", 0.05),
    flip: () => tone(420, 0.12, "triangle", 0.08, 2),
    pop: () => tone(700, 0.12, "sine", 0.12, 0.3),
    start: () => [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.16, "square", 0.045, 1, i * 0.07)),
    ach: () => { tone(784, 0.1, "triangle", 0.1); tone(1175, 0.35, "triangle", 0.1, 1, 0.1); },
    fanfare: () => [523, 523, 523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, i === 7 ? 0.6 : 0.12, "square", 0.05, 1, [0, .12, .24, .36, .6, .78, .9, 1.1][i])),
  };

  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2800);
  }

  /* =====================================================================
     HUD: score, hearts, XP, achievements
     ===================================================================== */
  let score = 0, hearts = 3;
  function addScore(n, x, y) {
    score += n;
    $("#score").textContent = String(score).padStart(4, "0");
    const s = $(".hud__score");
    s.classList.remove("bump"); void s.offsetWidth; s.classList.add("bump");
    if (x != null) {
      const p = document.createElement("div");
      p.className = "plus";
      p.textContent = `+${n}`;
      p.style.left = `${x}px`; p.style.top = `${y}px`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 950);
    }
    if (score >= 100) achieve("hs");
  }
  function paintHearts(popI = -1) {
    $("#hudHearts").innerHTML = Array.from({ length: 5 }, (_, i) => `<span class="${i === popI ? "pop" : ""}">${i < hearts ? "♥" : "♡"}</span>`).join("");
  }
  const ACH = {
    welcome: ["Player 1 has joined", 10, "🎮"],
    coin: ["First coin!", 5, "🪙"],
    hs: ["High score: 100", 25, "🏅"],
    love: ["Love meter: MAXED", 100, "💚"],
    player: ["Character select", 10, "🧑‍⚕️"],
    hats: ["Fashion icon", 15, "🎩"],
    vault: ["Memory lane", 10, "📸"],
    dj: ["DJ JO", 20, "🎧"],
    deck: ["Completionist — opened every game", 50, "💿"],
    cut: ["Cutscene unlocked", 10, "🎬"],
    final: ["Final level reached", 10, "🏁"],
    wish: ["Wish granted", 100, "🎂"],
    treat: ["Treat secured", 21, "🍽️"],
  };
  const got = new Set();
  function achieve(id) {
    if (got.has(id) || !ACH[id]) return;
    got.add(id);
    const [title, pts, ic] = ACH[id];
    const el = document.createElement("div");
    el.className = "ach__it";
    el.innerHTML = `<div class="ach__ic">${ic}</div><div class="ach__tx"><div><small>Achievement unlocked</small><b>${esc(title)}</b><em>${pts}G</em></div></div>`;
    $("#ach").appendChild(el);
    sfx.ach();
    setTimeout(() => addScore(pts), 600);
    setTimeout(() => el.remove(), 4600);
  }

  /* =====================================================================
     CONFETTI
     ===================================================================== */
  const cv = $("#confetti"), cx = cv.getContext("2d");
  let parts = [], raf = 0;
  const COLORS = ["#2bd94a", "#9be15d", "#3fae49", "#e2453c", "#2f7ee0", "#f2c230", "#ffffff", "#ff4f8b"];
  function sizeCanvas() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
  sizeCanvas();
  addEventListener("resize", sizeCanvas);
  function burst(x, y, n = 80, spread = 1) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (2 + Math.random() * 7) * spread;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, g: 0.16 + Math.random() * 0.1, w: 5 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: COLORS[i % COLORS.length], sq: i % 3 === 0, life: 200 + Math.random() * 80 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function rain(n = 160) { for (let i = 0; i < n; i++) setTimeout(() => burst(Math.random() * innerWidth, -20, 1, 0.4), i * 12); }
  function tick() {
    cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life-- > 0 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c;
      if (p.sq) cx.fillRect(-p.w / 2, -p.w / 2, p.w, p.w); // pixel squares
      else cx.fillRect(-p.w / 2, -2, p.w, 4 * Math.abs(Math.cos(p.rot * 2)) + 1);
      cx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }
  const center = (el) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  const burstAt = (el, n) => burst(...center(el), n);

  /* =====================================================================
     BACKGROUND PIXELS
     ===================================================================== */
  function initPixels() {
    const c = $("#pixels"), x = c.getContext("2d");
    let W, H, ps = [];
    const make = () => ({ x: Math.random() * W, y: Math.random() * H, s: [2, 3, 4][Math.floor(Math.random() * 3)], v: 6 + Math.random() * 18, tw: Math.random() * 6, c: ["#2bd94a", "#9be15d", "#ffffff", "#6ea8ff", "#f2c230"][Math.floor(Math.random() * 5)] });
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; ps = Array.from({ length: Math.round((W * H) / 16000) }, make); }
    size();
    addEventListener("resize", size);
    let last = performance.now();
    (function loop(t) {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      x.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y -= p.v * dt; p.tw += dt * 3;
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
        x.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(p.tw));
        x.fillStyle = p.c;
        x.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      }
      if (!reduce) requestAnimationFrame(loop);
    })(last);
  }

  /* =====================================================================
     SVG ART
     ===================================================================== */
  function starPts(cx0, cy0, R, r, n = 5, rot = -90) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const rad = i % 2 ? r : R, a = ((rot + (i * 180) / n) * Math.PI) / 180;
      pts.push(`${(cx0 + rad * Math.cos(a)).toFixed(1)},${(cy0 + rad * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(" ");
  }
  const HEART = "M0 4C0-2 8-3 9 3 10-3 18-2 18 4 18 10 9 15 9 15S0 10 0 4z";
  const PIXHEART = `<svg viewBox="0 0 9 8" shape-rendering="crispEdges"><path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z" fill="#ff3b5c"/><path d="M1 1h1v1H1z" fill="#fff"/></svg>`;

  // the cute console from the "I love you more than you love your xbox" card
  function consoleCharSVG() {
    const hearts = [[28, 120, 0], [52, 92, 1.1], [258, 112, 0.5], [236, 150, 1.6], [270, 70, 2.2]].map(([x, y, d]) =>
      `<g transform="translate(${x} ${y})"><path class="heart-fl" style="animation-delay:${d}s" d="${HEART}" fill="#ff4f6d"/></g>`).join("");
    return `<svg viewBox="0 0 300 270">
      <ellipse cx="160" cy="254" rx="120" ry="12" fill="rgba(60,110,40,.35)"/>
      <g stroke="#2a2c31" stroke-width="3" stroke-linejoin="round">
        <polygon points="112,46 136,28 246,28 222,46" fill="#5d6169"/>
        <ellipse cx="179" cy="37" rx="42" ry="7" fill="#2c2e33"/>
        <polygon points="222,46 246,28 246,226 222,246" fill="#3a3d43"/>
        <rect x="112" y="46" width="110" height="200" rx="8" fill="#4d5158"/>
      </g>
      <circle cx="127" cy="62" r="5" fill="#2c2e33" stroke="#d9dce0" stroke-width="1.5"/>
      <rect x="116" y="196" width="3" height="30" rx="1.5" fill="#2c2e33"/>
      <circle class="blinker" cx="152" cy="120" r="5" fill="#15171a"/><circle class="blinker" cx="190" cy="120" r="5" fill="#15171a"/>
      <circle cx="153.5" cy="118.5" r="1.4" fill="#fff"/><circle cx="191.5" cy="118.5" r="1.4" fill="#fff"/>
      <path d="M160 132 Q171 148 182 132 Z" fill="#15171a"/><ellipse cx="171" cy="140" rx="6" ry="3.2" fill="#ff6b81"/>
      <ellipse cx="142" cy="133" rx="7" ry="4" fill="#ff8fa3" opacity=".55"/><ellipse cx="200" cy="133" rx="7" ry="4" fill="#ff8fa3" opacity=".55"/>
      <g transform="translate(46 168) rotate(-16)" stroke="#2a2c31" stroke-width="3" stroke-linejoin="round">
        <path d="M24 10h56c13 0 20 8 23 20l4 22c2 12-4 19-13 19-7 0-11-5-15-11l-4-6H33l-4 6c-4 6-8 11-15 11-9 0-15-7-13-19l4-22C8 18 13 10 24 10z" fill="#3e4148"/>
        <g stroke="none"><circle cx="30" cy="30" r="6" fill="#2a2c31"/><circle cx="66" cy="46" r="6" fill="#2a2c31"/>
        <circle cx="80" cy="24" r="3.6" fill="#f2c230"/><circle cx="73" cy="31" r="3.6" fill="#2f7ee0"/><circle cx="87" cy="31" r="3.6" fill="#e2453c"/><circle cx="80" cy="38" r="3.6" fill="#3fae49"/>
        <circle cx="52" cy="22" r="5" fill="#d9dce0"/></g>
      </g>${hearts}</svg>`;
  }

  // virtual Xbox-style controller (interactive)
  function controllerSVG() {
    const id = uid("pc");
    const face = (b, x, y, c) => `<g class="pbtn" data-btn="${b}"><circle cx="${x}" cy="${y}" r="19.5" fill="transparent"/><circle cx="${x}" cy="${y}" r="17" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="3"/><circle cx="${x - 5}" cy="${y - 6}" r="5" fill="#fff" opacity=".25"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Russo One, sans-serif" font-size="16" fill="#fff">${b}</text></g>`;
    const arm = (b, x, y, w, h, arrow) => `<g class="pbtn" data-btn="${b}"><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="transparent"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#1a1c20"/><path d="${arrow}" fill="#555a63"/></g>`;
    const hit = (b, x, y, w, h) => `<g class="pbtn hit" data-btn="${b}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
    return `<svg viewBox="0 0 400 290"><defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3e46"/><stop offset=".5" stop-color="#202328"/><stop offset="1" stop-color="#101215"/></linearGradient>
      <radialGradient id="${id}s" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4a4f58"/><stop offset="1" stop-color="#16181c"/></radialGradient></defs>
      <g class="pbtn" data-btn="LB"><path d="M70 66 C88 38 126 28 162 36 L160 54 C128 50 102 56 86 74 Z" fill="#2a2d33" stroke="#101215" stroke-width="2"/><text x="112" y="52" font-family="Russo One, sans-serif" font-size="12" fill="#9aa0aa">LB</text></g>
      <g class="pbtn" data-btn="RB"><path d="M330 66 C312 38 274 28 238 36 L240 54 C272 50 298 56 314 74 Z" fill="#2a2d33" stroke="#101215" stroke-width="2"/><text x="272" y="52" font-family="Russo One, sans-serif" font-size="12" fill="#9aa0aa">RB</text></g>
      <path d="M110 54 H290 C335 54 362 82 372 124 L388 200 C396 240 374 270 340 270 C316 270 300 252 286 232 L272 212 H128 L114 232 C100 252 84 270 60 270 C26 270 4 240 12 200 L28 124 C38 82 65 54 110 54 Z" fill="url(#${id})" stroke="#0a0b0d" stroke-width="3"/>
      <path d="M118 64 H282" stroke="rgba(255,255,255,.12)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="112" cy="122" r="28" fill="#0d0e10"/><circle cx="112" cy="122" r="20" fill="url(#${id}s)" stroke="#3b3f47" stroke-width="2"/>
      <circle cx="252" cy="184" r="28" fill="#0d0e10"/><circle cx="252" cy="184" r="20" fill="url(#${id}s)" stroke="#3b3f47" stroke-width="2"/>
      <circle cx="152" cy="184" r="34" fill="#0d0e10"/>
      ${arm("UP", 141, 154, 22, 24, "M152 158l-6 9h12z")}
      ${arm("DOWN", 141, 192, 22, 24, "M152 212l-6-9h12z")}
      ${arm("LEFT", 120, 173, 24, 22, "M124 184l9-6v12z")}
      ${arm("RIGHT", 160, 173, 24, 22, "M180 184l-9-6v12z")}
      <rect x="141" y="173" width="22" height="22" fill="#1a1c20"/>
      <circle cx="292" cy="122" r="50" fill="#0d0e10" opacity=".6"/>
      ${face("Y", 292, 94, "#f2c230")}${face("X", 264, 122, "#2f7ee0")}${face("B", 320, 122, "#e2453c")}${face("A", 292, 150, "#3fae49")}
      <circle cx="200" cy="92" r="17" fill="#e9ecf2" stroke="#9aa0aa" stroke-width="2"/><text x="200" y="97" text-anchor="middle" font-family="Russo One, sans-serif" font-size="12" fill="#107c10">JO</text>
      <circle cx="172" cy="124" r="7" fill="#2a2d33"/><circle cx="228" cy="124" r="7" fill="#2a2d33"/>
      <rect x="194" y="132" width="12" height="7" rx="3.5" fill="#2a2d33"/>
      ${hit("UP", 133, 128, 38, 47)}${hit("DOWN", 133, 193, 38, 47)}${hit("LEFT", 96, 165, 46, 38)}${hit("RIGHT", 162, 165, 46, 38)}
      ${hit("LB", 56, 14, 112, 62)}${hit("RB", 232, 14, 112, 62)}</svg>`;
  }

  // chibi / anime JO
  function chibiSVG() {
    return `<svg viewBox="0 0 300 380"><g filter="url(#outline)">
      <path d="M62 372 C58 300 92 262 132 252 L168 252 C208 262 242 300 238 372 Z" fill="#f1efe9" stroke="#1b1b1f" stroke-width="4"/>
      <path d="M132 252 L150 290 L168 252 Z" fill="#26262b"/>
      <path d="M118 256 C104 268 98 286 100 300 M182 256 C196 268 202 286 200 300" stroke="#c9c6bd" stroke-width="3" fill="none"/>
      <path d="M150 292 V372" stroke="#c9c6bd" stroke-width="3"/>
      <rect x="134" y="222" width="32" height="34" rx="8" fill="#6e4430"/>
      <ellipse cx="86" cy="160" rx="11" ry="17" fill="#7f5038" stroke="#1b1b1f" stroke-width="3"/>
      <ellipse cx="214" cy="160" rx="11" ry="17" fill="#7f5038" stroke="#1b1b1f" stroke-width="3"/>
      <path d="M88 140 C88 92 116 74 150 74 C184 74 212 92 212 140 C212 196 186 236 150 238 C114 236 88 196 88 140 Z" fill="#8a573d" stroke="#1b1b1f" stroke-width="4"/>
      <path d="M92 164 C96 204 120 234 150 236 C180 234 204 204 208 164 C202 194 186 206 172 204 C164 212 136 212 128 204 C114 206 98 194 92 164 Z" fill="#221a17"/>
      <path d="M128 192 C138 186 162 186 172 192 C162 196 138 196 128 192 Z" fill="#221a17"/>
      <path d="M137 199 Q150 213 163 199 Q150 205 137 199 Z" fill="#fff" stroke="#2a1410" stroke-width="2"/>
      <ellipse cx="110" cy="182" rx="10" ry="5.5" fill="#ff7b7b" opacity=".35"/><ellipse cx="190" cy="182" rx="10" ry="5.5" fill="#ff7b7b" opacity=".35"/>
      <g class="blinker"><ellipse cx="124" cy="156" rx="11" ry="13" fill="#fff"/><ellipse cx="125" cy="158" rx="8" ry="10" fill="#2a1a12"/><circle cx="122" cy="153" r="3.4" fill="#fff"/><circle cx="128" cy="163" r="1.6" fill="#fff"/></g>
      <g class="blinker"><ellipse cx="176" cy="156" rx="11" ry="13" fill="#fff"/><ellipse cx="177" cy="158" rx="8" ry="10" fill="#2a1a12"/><circle cx="174" cy="153" r="3.4" fill="#fff"/><circle cx="180" cy="163" r="1.6" fill="#fff"/></g>
      <path d="M106 134 Q122 124 140 132 M160 132 Q178 124 194 134" stroke="#141416" stroke-width="6" stroke-linecap="round" fill="none"/>
      <rect x="102" y="140" width="44" height="34" rx="7" fill="#cfe6ff" fill-opacity=".22" stroke="#111" stroke-width="5.5"/>
      <rect x="154" y="140" width="44" height="34" rx="7" fill="#cfe6ff" fill-opacity=".22" stroke="#111" stroke-width="5.5"/>
      <path d="M146 152 Q150 148 154 152" stroke="#111" stroke-width="5" fill="none"/>
      <path d="M102 150 L88 146 M198 150 L212 146" stroke="#111" stroke-width="5" stroke-linecap="round"/>
      <path d="M110 166 L124 146 M162 166 L176 146" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>
      <path d="M150 168 q5 9 -2 11" stroke="#5a3624" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M82 150 C74 108 82 64 112 50 C104 30 126 14 146 26 C152 4 184 6 188 28 C208 16 232 34 222 58 C246 74 240 122 218 150 C214 124 204 108 192 100 C182 114 162 110 154 98 C144 112 122 114 112 100 C100 110 90 128 82 150 Z" fill="#141416" stroke="#000" stroke-width="3"/>
      <path d="M118 44 C130 34 146 34 152 42 M166 30 C176 26 190 30 194 40 M200 60 C212 66 218 78 218 90" stroke="#4a4a58" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g transform="translate(96 302)">
        <path d="M20 6h68c12 0 19 7 22 18l3 18c2 11-4 17-12 17-6 0-10-5-14-10l-3-5H24l-3 5c-4 5-8 10-14 10-8 0-14-6-12-17l3-18C1 13 8 6 20 6z" fill="#2a2d33" stroke="#0a0b0d" stroke-width="3"/>
        <circle cx="26" cy="22" r="5" fill="#111"/><circle cx="70" cy="36" r="5" fill="#111"/>
        <circle cx="86" cy="18" r="3.4" fill="#f2c230"/><circle cx="80" cy="24" r="3.4" fill="#2f7ee0"/><circle cx="92" cy="24" r="3.4" fill="#e2453c"/><circle cx="86" cy="30" r="3.4" fill="#3fae49"/>
        <circle cx="54" cy="16" r="5" fill="#e9ecf2"/>
        <ellipse cx="8" cy="36" rx="13" ry="11" fill="#8a573d" stroke="#1b1b1f" stroke-width="3"/><ellipse cx="102" cy="36" rx="13" ry="11" fill="#8a573d" stroke="#1b1b1f" stroke-width="3"/>
      </g></g></svg>`;
  }

  const HATS = ["glitter", "dots", "stars", "tinsel", "stripes"];
  function pompom(x0, y0, c1, c2) {
    let s = "";
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2, l = 10 + (i % 3) * 2;
      s += `<line x1="${x0}" y1="${y0}" x2="${(x0 + Math.cos(a) * l).toFixed(1)}" y2="${(y0 + Math.sin(a) * l).toFixed(1)}" stroke="${i % 2 ? c1 : c2}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    return s + `<circle cx="${x0}" cy="${y0}" r="7" fill="${c1}"/>`;
  }
  function hatSVG(style) {
    const id = uid("h"), cone = "M50 16 L87 114 Q50 126 13 114 Z", r = rng(style);
    const inside = (n) => Array.from({ length: n }, () => { const y = between(r, 34, 110), half = ((y - 16) / 98) * 37 - 6; return [50 + between(r, -half, half), y]; });
    let defs = "", body = "", base = "", top = "";
    if (style === "dots") {
      defs = `<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#3fd35c"/><stop offset=".55" stop-color="#107c10"/><stop offset="1" stop-color="#0a4d0a"/></linearGradient>`;
      body = `<path d="${cone}" fill="url(#${id}g)"/>` + inside(14).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="#f2c230"/>`).join("");
      top = pompom(50, 14, "#2bd94a", "#9be15d");
    } else if (style === "stars") {
      const cols = ["#e2453c", "#fff", "#2f7ee0", "#f2c230"];
      defs = `<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#3a3e46"/><stop offset=".6" stop-color="#15171a"/><stop offset="1" stop-color="#000"/></linearGradient>`;
      body = `<path d="${cone}" fill="url(#${id}g)"/>` + inside(12).map(([x, y], i) => `<polygon points="${starPts(x, y, 4.6, 2)}" fill="${cols[i % 4]}"/>`).join("");
      base = `<path d="M13 114 Q50 126 87 114" fill="none" stroke="#2bd94a" stroke-width="5" stroke-linecap="round"/>`;
      top = `<polygon points="${starPts(50, 13, 9, 4)}" fill="#f2c230" stroke="#fff" stroke-width="1.5"/>`;
    } else if (style === "tinsel") {
      defs = `<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d5dbe5"/></linearGradient>`;
      body = `<path d="${cone}" fill="url(#${id}g)"/><text x="52" y="72" transform="rotate(-62 52 72)" font-family="Gochi Hand, cursive" font-size="17" fill="#107c10" text-anchor="middle">birthday</text><text x="56" y="92" transform="rotate(-62 56 92)" font-family="Gochi Hand, cursive" font-size="17" fill="#107c10" text-anchor="middle">boy</text>`;
      for (let i = 0; i <= 30; i++) { const t = i / 30, x = 11 + t * 78, y = 114 + Math.sin(t * Math.PI) * 6; base += `<line x1="${x.toFixed(1)}" y1="${(y - 6).toFixed(1)}" x2="${(x + between(r, -4, 4)).toFixed(1)}" y2="${(y + between(r, 6, 12)).toFixed(1)}" stroke="${i % 2 ? "#2bd94a" : "#9be15d"}" stroke-width="3" stroke-linecap="round"/>`; }
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.28; top += `<path d="M50 16 q ${(Math.cos(a) * 8).toFixed(1)} -6 ${(Math.cos(a) * 16).toFixed(1)} ${(Math.sin(a) * 12).toFixed(1)}" stroke="#2bd94a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; }
    } else if (style === "stripes") {
      let st = "";
      for (let i = -6; i < 12; i++) st += `<rect x="${i * 14}" y="0" width="7" height="140" fill="#e2453c" transform="rotate(-28 50 70)"/>`;
      defs = `<clipPath id="${id}c"><path d="${cone}"/></clipPath>`;
      body = `<path d="${cone}" fill="#fff6e0"/><g clip-path="url(#${id}c)">${st}</g>`;
      let ruff = "M10 112";
      for (let i = 0; i < 10; i++) ruff += ` q 4 ${i % 2 ? 9 : 10} 8 0`;
      base = `<path d="${ruff}" fill="none" stroke="#f2c230" stroke-width="7" stroke-linecap="round"/>`;
      top = pompom(50, 14, "#f2c230", "#ffe27a");
    } else {
      defs = `<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#9dff8a"/><stop offset=".5" stop-color="#2bd94a"/><stop offset="1" stop-color="#107c10"/></linearGradient>`;
      body = `<path d="${cone}" fill="url(#${id}g)" filter="url(#glitter)"/>`;
      base = `<path d="M13 114 Q50 126 87 114" fill="none" stroke="#e8ffe0" stroke-width="4" stroke-linecap="round"/>`;
      top = pompom(50, 14, "#9be15d", "#e8ffe0");
    }
    return `<svg viewBox="0 0 100 130"><defs>${defs}</defs>${body}${base}${top}</svg>`;
  }

  const THINGS = {
    specs: () => `<svg viewBox="0 0 170 74"><g filter="url(#outline)"><path d="M14 26 L4 18 M156 26 L166 18" stroke="#141414" stroke-width="6" stroke-linecap="round"/><rect x="14" y="18" width="60" height="42" rx="9" fill="#cfe0ff" fill-opacity=".5" stroke="#141414" stroke-width="7"/><rect x="96" y="18" width="60" height="42" rx="9" fill="#cfe0ff" fill-opacity=".5" stroke="#141414" stroke-width="7"/><path d="M74 32 q11-9 22 0" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M24 50 L44 26 M106 50 L126 26" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".75"/></g></svg>`,
    console: () => { let v = ""; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) v += `<circle cx="${(25 + i * 4.4 + j * 2.2).toFixed(1)}" cy="${15 + j * 3.6}" r="1.2" fill="#4dbb55"/>`; return `<svg viewBox="0 0 84 150"><g filter="url(#outline)"><polygon points="8,30 26,8 76,8 58,30" fill="#202226"/><ellipse cx="42" cy="19" rx="21" ry="8" fill="#0f2a14"/>${v}<polygon points="58,30 76,8 76,124 58,144" fill="#08090a"/><rect x="8" y="30" width="50" height="114" rx="3" fill="#1d1f23"/><circle cx="17" cy="42" r="3" fill="#eef0f4"/><rect x="22" y="56" width="30" height="2" rx="1" fill="#000"/></g></svg>`; },
    controller: () => `<svg viewBox="0 0 150 110"><g filter="url(#outline)"><path d="M42 20h66c17 0 27 11 31 28l6 30c3 16-5 27-18 27-9 0-15-7-21-15l-6-8H49l-6 8c-6 8-12 15-21 15-13 0-21-11-18-27l6-30C14 31 25 20 42 20z" fill="#25282e"/><circle cx="42" cy="48" r="10" fill="#0c0d10"/><circle cx="96" cy="72" r="10" fill="#0c0d10"/><path d="M51 66h6v-6h6v6h6v6h-6v6h-6v-6h-6z" fill="#0c0d10"/><circle cx="113" cy="38" r="5.5" fill="#f2c230"/><circle cx="103" cy="48" r="5.5" fill="#2f7ee0"/><circle cx="123" cy="48" r="5.5" fill="#e2453c"/><circle cx="113" cy="58" r="5.5" fill="#3fae49"/><circle cx="75" cy="36" r="8" fill="#e9ecf2"/></g></svg>`,
    stetho: () => `<svg viewBox="0 0 130 150"><g filter="url(#outline)"><path d="M38 14 C40 34 46 48 62 54 C78 48 84 34 86 14" stroke="url(#chromeG)" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="38" cy="11" r="5.5" fill="#1b1b1b"/><circle cx="86" cy="11" r="5.5" fill="#1b1b1b"/><path d="M62 54 C62 86 26 92 32 118 C38 140 82 140 92 118" stroke="#107c10" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="100" cy="122" r="17" fill="url(#chromeG)" stroke="#7d838c" stroke-width="1.5"/><circle cx="100" cy="122" r="11" fill="#eef0f3" stroke="#a3a9b2" stroke-width="2"/></g></svg>`,
    phones: () => `<svg viewBox="0 0 136 126"><g filter="url(#outline)"><path d="M22 74 V62 a46 46 0 0 1 92 0 V74" stroke="#107c10" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="16" y="60" width="12" height="18" rx="3" fill="url(#chromeG)"/><rect x="108" y="60" width="12" height="18" rx="3" fill="url(#chromeG)"/><rect x="6" y="72" width="30" height="48" rx="14" fill="#107c10"/><rect x="30" y="76" width="11" height="40" rx="5.5" fill="#111"/><rect x="100" y="72" width="30" height="48" rx="14" fill="#107c10"/><rect x="95" y="76" width="11" height="40" rx="5.5" fill="#111"/><circle cx="21" cy="96" r="5" fill="none" stroke="#9be15d" stroke-width="2"/><circle cx="115" cy="96" r="5" fill="none" stroke="#9be15d" stroke-width="2"/></g></svg>`,
    stereo: () => `<svg viewBox="0 0 176 116"><g filter="url(#outline)"><path d="M48 32 V16 q0-9 9-9 h62 q9 0 9 9 V32" stroke="#2b2e35" stroke-width="7" fill="none"/><rect x="6" y="28" width="164" height="82" rx="13" fill="#c2c7cf"/><rect x="6" y="28" width="164" height="14" rx="7" fill="#107c10"/><text x="88" y="39" text-anchor="middle" font-family="Russo One, sans-serif" font-size="8" fill="#fff">JO · FM</text><circle cx="44" cy="74" r="26" fill="#17191d"/><circle cx="44" cy="74" r="12" fill="#3a3e46"/><circle cx="132" cy="74" r="26" fill="#17191d"/><circle cx="132" cy="74" r="12" fill="#3a3e46"/><rect x="74" y="54" width="28" height="38" rx="3" fill="#2a2d34"/><rect x="78" y="62" width="20" height="12" rx="2" fill="#9be15d"/></g></svg>`,
    books: () => { const sp = (x, y, w, h, f, t, c, rot, s) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}"/><rect x="${x + w - 7}" y="${y + 2}" width="5" height="${h - 4}" fill="#f4ecd8"/><text x="${x + (w - 4) / 2 + 3}" y="${y + h / 2 + s * 0.36}" text-anchor="middle" font-family="Russo One, sans-serif" font-size="${s}" fill="${c}">${t}</text></g>`; return `<svg viewBox="0 0 150 132"><g filter="url(#outline)">${sp(8, 98, 134, 26, "#107c10", "USMLE STEP 1", "#fff", 0, 10)}${sp(16, 72, 118, 25, "#e2453c", "PATHOLOGY", "#fff", -2, 9.5)}${sp(10, 48, 124, 23, "#2f7ee0", "PHARMACOLOGY", "#fff", 1.5, 8.5)}${sp(26, 25, 100, 22, "#f2c230", "ANATOMY", "#15171a", -3, 9)}</g></svg>`; },
  };
  const INVENTORY = [
    ["specs", "SPECS", "JO without his specs? never seen it 🤓"],
    ["controller", "CONTROLLER", "Player 1 is always ready 🎮"],
    ["console", "CONSOLE", "“just one more match…” 🎮"],
    ["phones", "HEADPHONES", "music on, world off 🎧"],
    ["stereo", "STEREO", "JO · FM — now playing 📻"],
    ["stetho", "STETHOSCOPE", "lub-dub ❤️ Dr. JO is in"],
    ["books", "BOOKS", "USMLE? you've got this, doc 📚"],
  ];

  function cakeSVG() {
    const r = rng("cake");
    let sprinkles = "";
    for (let i = 0; i < 26; i++) {
      const x = between(r, 62, 238), y = between(r, 214, 262);
      sprinkles += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="7" height="2.4" rx="1.2" fill="${["#fff", "#f2c230", "#e2453c", "#2f7ee0"][i % 4]}" transform="rotate(${between(r, 0, 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
    }
    const candles = [110, 150, 190].map((x, i) => `<g><rect x="${x - 6}" y="96" width="12" height="52" rx="3" fill="#fff"/><path d="M${x - 6} 104l12-6M${x - 6} 116l12-6M${x - 6} 128l12-6M${x - 6} 140l12-6" stroke="#2bd94a" stroke-width="4"/><line x1="${x}" y1="96" x2="${x}" y2="88" stroke="#333" stroke-width="2"/><circle class="smoke" data-i="${i}" cx="${x}" cy="78" r="7" fill="#c8ccd4"/><path class="flame" data-i="${i}" d="M${x} 58c8 10 10 18 10 22a10 10 0 0 1-20 0c0-4 2-12 10-22z" fill="url(#flameG)"/><rect class="flame-hit" data-i="${i}" x="${x - 20}" y="40" width="40" height="112" fill="transparent"/></g>`).join("");
    return `<svg viewBox="0 0 300 310"><defs><radialGradient id="flameG" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fff8d6"/><stop offset=".45" stop-color="#ffd24a"/><stop offset="1" stop-color="#ff7a1a"/></radialGradient>
      <linearGradient id="tier1" x1="0" x2="1"><stop offset="0" stop-color="#2bd94a"/><stop offset=".5" stop-color="#107c10"/><stop offset="1" stop-color="#0a4d0a"/></linearGradient>
      <linearGradient id="tier2" x1="0" x2="1"><stop offset="0" stop-color="#3a3e46"/><stop offset=".5" stop-color="#202328"/><stop offset="1" stop-color="#101215"/></linearGradient></defs>
      <ellipse cx="150" cy="290" rx="135" ry="16" fill="#2a2d33"/><ellipse cx="150" cy="286" rx="128" ry="12" fill="#c2c7cf"/>
      <rect x="40" y="200" width="220" height="86" rx="10" fill="url(#tier1)"/>
      <path d="M40 206h220v14c-10 0-10 16-20 16s-10-12-20-12-10 20-20 20-10-16-20-16-10 10-20 10-10-18-20-18-10 14-20 14-10-12-20-12-10 18-20 18-10-14-20-14-10 10-20 10z" fill="#fff"/>${sprinkles}
      <rect x="72" y="146" width="156" height="60" rx="8" fill="url(#tier2)"/>
      <path d="M72 150h156v8c-8 0-8 12-16 12s-8-9-16-9-8 14-16 14-8-12-16-12-8 8-16 8-8-12-16-12-8 10-16 10-8-8-16-8-8 12-16 12z" fill="#2bd94a"/>
      <circle cx="112" cy="186" r="5" fill="#f2c230"/><circle cx="124" cy="194" r="5" fill="#3fae49"/><circle cx="100" cy="194" r="5" fill="#2f7ee0"/><circle cx="112" cy="202" r="5" fill="#e2453c"/>
      <text x="176" y="198" text-anchor="middle" font-family="Russo One, sans-serif" font-size="22" fill="#fff">JO·${C.age}</text>${candles}</svg>`;
  }

  /* =====================================================================
     BOOT (JO·BOY handheld lock screen)
     ===================================================================== */
  let lockSong = null;
  function stopLockSong() {
    if (!lockSong) return;
    const a = lockSong;
    lockSong = null;
    let t = 0, n = 0;
    // hard stop: pause, rewind and drop the source so nothing (a pending play(), a late tap) can bring it back
    const kill = () => { clearInterval(t); try { a.pause(); a.currentTime = 0; a.removeAttribute("src"); a.load(); } catch (e) {} };
    // iPhone ignores volume, so there it stops at once (under the code-accepted jingle)
    if (FIXED_VOLUME) { kill(); return; }
    // quick fade elsewhere, but never more than ~0.5 s even if the browser refuses to change the volume
    t = setInterval(() => { n++; const v = a.volume - 0.15; if (v <= 0.05 || n >= 8) kill(); else a.volume = v; }, 60);
  }
  const boot = { stage: "logo", code: ["", "", "", ""], pos: 0, busy: false, hint: 0 };
  function initBoot() {
    $("#keys").innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((k) => `<button type="button" data-k="${k}">${k}</button>`).join("");
    $("#boy").addEventListener("click", (e) => {
      const k = e.target.closest("[data-k]"), d = e.target.closest("[data-d]"), b = e.target.closest("[data-b]");
      if (k) bootInput("digit", k.dataset.k);
      else if (d) bootInput(d.dataset.d);
      else if (b) bootInput(b.dataset.b);
      else if (e.target.closest("#screen") && boot.stage === "ready") bootInput("START");
    });
    // no "remember me": the lock screen (code + START) shows on every visit and every refresh
    try { sessionStorage.removeItem("jo-open"); } catch (e) {}
    if (C.lockHint) $(".boot__hint").textContent = C.lockHint;
    if (C.lockSong) {
      lockSong = new Audio(C.lockSong);
      lockSong.loop = true;
      lockSong.preload = "auto";
      const go = () => { if (lockSong && boot.stage !== "done" && lockSong.paused) lockSong.play().catch(() => {}); };
      ["touchend", "click", "keydown"].forEach((t) => addEventListener(t, go, { capture: true, passive: true }));
    }
    setTimeout(() => { tone(1046, 0.12, "square", 0.05); tone(2093, 0.35, "square", 0.05, 1, 0.1); }, 1500);
    setTimeout(showCode, 2500);
  }
  function showCode() {
    if (boot.stage !== "logo") return;
    boot.stage = "code";
    $("#scrLogo").hidden = true;
    $("#scrCode").hidden = false;
    paintSlots();
  }
  function paintSlots() {
    $$("#slots span").forEach((s, i) => { s.textContent = boot.code[i] || ""; s.classList.toggle("cur", i === boot.pos && boot.stage === "code"); });
  }
  function bootInput(kind, val) {
    if (boot.stage === "logo") { showCode(); return; }
    if (boot.stage === "ready") { if (kind === "START" || kind === "A") enterGame(); return; }
    if (boot.stage !== "code" || boot.busy) return;
    sfx.key();
    const msg = $("#codeMsg");
    if (kind === "SELECT") { const hints = [].concat(C.passcodeHint); msg.textContent = hints[boot.hint++ % hints.length]; return; }
    if (kind === "digit") { boot.code[boot.pos] = val; boot.pos = Math.min(3, boot.pos + 1); if (boot.code.every((c) => c !== "")) return check(); }
    else if (kind === "B") { if (!boot.code[boot.pos] && boot.pos > 0) boot.pos--; boot.code[boot.pos] = ""; }
    else if (kind === "LEFT") boot.pos = Math.max(0, boot.pos - 1);
    else if (kind === "RIGHT") boot.pos = Math.min(3, boot.pos + 1);
    else if (kind === "UP" || kind === "DOWN") { const n = boot.code[boot.pos] === "" ? (kind === "UP" ? -1 : 10) : +boot.code[boot.pos]; boot.code[boot.pos] = String((n + (kind === "UP" ? 1 : -1) + 10) % 10); }
    else if (kind === "A" || kind === "START") { if (boot.code.every((c) => c !== "")) return check(); msg.textContent = "FILL ALL 4 DIGITS"; }
    paintSlots();
  }
  async function check() {
    paintSlots();
    boot.busy = true;
    await wait(250);
    if (boot.code.join("") === String(C.passcode)) {
      boot.stage = "load";
      stopLockSong(); // the lock song ends the moment the right code goes in
      $("#scrCode").hidden = true;
      $("#scrLoad").hidden = false;
      sfx.start();
      for (let i = 1; i <= 10; i++) { await wait(170); $("#loadFill").style.width = `${i * 10}%`; tone(300 + i * 60, 0.04, "square", 0.03); }
      $("#loadTxt").textContent = "READY, PLAYER 1";
      $("#pressStart").hidden = false;
      $("#startBtn").classList.add("ready");
      boot.stage = "ready";
    } else {
      sfx.err();
      $("#screen").classList.add("err");
      $("#boy").classList.add("shake");
      $("#codeMsg").textContent = ["WRONG CODE!", "NOPE. TRY AGAIN", "ACCESS DENIED", "HINT: PRESS SELECT"][Math.floor(Math.random() * 4)];
      await wait(500);
      $("#screen").classList.remove("err");
      $("#boy").classList.remove("shake");
      boot.code = ["", "", "", ""]; boot.pos = 0;
      paintSlots();
    }
    boot.busy = false;
  }
  function enterGame(quick) {
    boot.stage = "done";
    stopLockSong();
    const finish = () => {
      document.body.classList.remove("locked");
      $("#site").setAttribute("aria-hidden", "false");
      $("#mini").hidden = false;
      startLoot();
    };
    if (quick) { $("#boot").classList.add("gone"); finish(); return; }
    sfx.fanfare();
    $("#boy").classList.add("zoom");
    $("#boot").classList.add("out");
    setTimeout(() => {
      finish();
      scrollTo(0, 0);
      rain(160);
      burst(innerWidth / 2, innerHeight / 2, 120);
      achieve("welcome");
    }, 700);
    setTimeout(() => $("#boot").classList.add("gone"), 1400);
  }

  /* =====================================================================
     LOOT — floating collectibles (side gutters on desktop, fly-bys on phone)
     ===================================================================== */
  const LOOT = [
    () => ({ html: `<div class="coin3d">J</div>`, pts: 10, w: 34 }),
    () => ({ html: `<div class="coin3d">J</div>`, pts: 10, w: 30 }),
    () => ({ html: PIXHEART, pts: 5, w: 34, heart: true }),
    () => ({ html: `<div class="bub" style="--c:#3fae49">A</div>`, pts: 5, w: 40 }),
    () => ({ html: `<div class="bub" style="--c:#e2453c">B</div>`, pts: 5, w: 40 }),
    () => ({ html: `<div class="bub" style="--c:#2f7ee0">X</div>`, pts: 5, w: 40 }),
    () => ({ html: `<div class="bub" style="--c:#f2c230">Y</div>`, pts: 5, w: 40 }),
    () => ({ html: `<svg viewBox="0 0 100 100"><polygon points="${starPts(50, 52, 46, 20)}" fill="#f2c230" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke"/></svg>`, pts: 5, w: 36 }),
    () => ({ html: THINGS.controller(), pts: 15, w: 64 }),
  ];
  let lootItems = [], lootOn = false;
  function spawnLoot(gutterMode, initial) {
    const def = LOOT[Math.floor(Math.random() * LOOT.length)]();
    const el = document.createElement("div");
    el.className = "loot";
    el.style.width = `${def.w}px`;
    el.innerHTML = `<div style="--bd:${(2.4 + Math.random() * 2).toFixed(1)}s">${def.html}</div>`;
    $("#loot").appendChild(el);
    const g = Math.max(0, (innerWidth - 1180) / 2);
    const it = { el, def, gutter: gutterMode, t: Math.random() * 6 };
    if (gutterMode) {
      const left = Math.random() < 0.5;
      it.x = left ? 12 + Math.random() * Math.max(10, g - def.w - 24) : innerWidth - g + 12 + Math.random() * Math.max(10, g - def.w - 24);
      it.y = initial ? Math.random() * innerHeight : innerHeight + 40;
      it.vx = 0; it.vy = -(14 + Math.random() * 22);
    } else {
      const fromLeft = Math.random() < 0.5;
      it.x = fromLeft ? -60 : innerWidth + 20;
      it.y = innerHeight * (0.3 + Math.random() * 0.45);
      it.vx = (fromLeft ? 1 : -1) * (innerWidth + 80) / 7; it.vy = 0;
    }
    el.addEventListener("click", () => {
      if (el.classList.contains("got")) return;
      el.classList.add("got");
      const [x, y] = center(el);
      sfx.coin();
      addScore(def.pts, x, y - 10);
      burst(x, y, 16, 0.6);
      if (def.heart && hearts < 5) { hearts++; paintHearts(hearts - 1); }
      achieve("coin");
      setTimeout(() => { el.remove(); lootItems = lootItems.filter((i) => i !== it); }, 450);
    });
    lootItems.push(it);
  }
  const padOnScreen = () => { if (won) return false; const r = $("#padWrap").getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  function startLoot() {
    if (lootOn || reduce) return;
    lootOn = true;
    let last = performance.now(), nextFly = 4000;
    const gutterMode = () => (innerWidth - 1180) / 2 > 90;
    if (gutterMode()) for (let i = 0; i < 12; i++) spawnLoot(true, true);
    (function loop(t) {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const gm = gutterMode();
      if (gm && lootItems.filter((i) => i.gutter).length < 12) spawnLoot(true, false);
      if (!gm) { nextFly -= dt * 1000; if (nextFly <= 0) { if (!padOnScreen()) spawnLoot(false); nextFly = 9000 + Math.random() * 6000; } }
      for (const it of [...lootItems]) {
        it.t += dt;
        it.x += it.vx * dt + (it.gutter ? Math.sin(it.t * 0.9) * 0.4 : 0);
        it.y += it.vy * dt + (it.gutter ? 0 : Math.sin(it.t * 3) * 0.8);
        it.el.style.transform = `translate(${it.x.toFixed(1)}px, ${it.y.toFixed(1)}px)`;
        const out = it.y < -80 || it.x < -90 || it.x > innerWidth + 90 || (it.gutter && !gm);
        if (out && !it.el.classList.contains("got")) { it.el.remove(); lootItems = lootItems.filter((i) => i !== it); }
      }
      requestAnimationFrame(loop);
    })(last);
  }

  /* =====================================================================
     MISSION 01 — love meter + controller + card that opens
     ===================================================================== */
  const LABEL = { UP: "▲", DOWN: "▼", LEFT: "◀", RIGHT: "▶" };
  const COL = { A: "#3fae49", B: "#e2453c", X: "#2f7ee0", Y: "#f2c230" };
  let ci = 0, won = false;
  function initSecret() {
    $("#coverLine").innerHTML = C.coverLine.map((l) => `<span>${esc(l)}</span>`).join("");
    $("#consoleArt").innerHTML = consoleCharSVG();
    $("#padWrap").innerHTML = controllerSVG();
    $("#combo").innerHTML = C.loveCombo.map((b) => `<span class="chip${COL[b] ? "" : " sq"}" style="${COL[b] ? `background:${COL[b]}` : ""}">${LABEL[b] || b}</span>`).join("");
    paintCombo();
    $("#padWrap").addEventListener("pointerdown", (e) => {
      const b = e.target.closest(".pbtn");
      if (!b) return;
      e.preventDefault();
      pressPad(b.dataset.btn);
    });
    // real controllers via the Gamepad API
    let polling = false;
    const prev = {};
    const MAP = { 0: "A", 1: "B", 2: "X", 3: "Y", 4: "LB", 5: "RB", 12: "UP", 13: "DOWN", 14: "LEFT", 15: "RIGHT" };
    addEventListener("gamepadconnected", () => {
      toast("🎮 controller connected — use it to fill the love meter!");
      if (polling) return;
      polling = true;
      (function poll() {
        for (const gp of navigator.getGamepads ? navigator.getGamepads() : []) {
          if (!gp) continue;
          gp.buttons.forEach((btn, i) => {
            const k = `${gp.index}-${i}`, down = btn.pressed;
            if (down && !prev[k] && MAP[i]) {
              if (document.body.classList.contains("locked")) bootInput(MAP[i] === "A" ? "A" : MAP[i] === "B" ? "B" : MAP[i]);
              else pressPad(MAP[i]);
            }
            if (down && !prev[k] && i === 9) { if (document.body.classList.contains("locked")) bootInput("START"); }
            prev[k] = down;
          });
        }
        requestAnimationFrame(poll);
      })();
    });
  }
  function paintCombo() {
    $$("#combo .chip").forEach((c, i) => { c.classList.toggle("done", i < ci); c.classList.toggle("now", i === ci && !won); });
    $$("#padWrap .pbtn").forEach((b) => b.classList.toggle("cue", !won && b.dataset.btn === C.loveCombo[ci]));
    const pct = Math.round((ci / C.loveCombo.length) * 100);
    $("#meterFill").style.width = `${pct}%`;
    $("#meterPct").textContent = `${pct}%`;
  }
  function pressPad(btn) {
    if (won) return;
    const el = $(`#padWrap .pbtn[data-btn="${btn}"]`);
    if (el) { el.classList.add("press"); setTimeout(() => el.classList.remove("press"), 140); }
    const wrap = $("#padWrap");
    navigator.vibrate?.(18);
    if (btn === C.loveCombo[ci]) {
      sfx.hit(ci);
      ci++;
      wrap.classList.remove("rumble"); void wrap.offsetWidth; wrap.classList.add("rumble");
      if (el) { const [x, y] = center(el); burst(x, y, 14, 0.5); }
      paintCombo();
      if (ci >= C.loveCombo.length) winLove();
    } else {
      sfx.err();
      const chip = $$("#combo .chip")[ci];
      chip.classList.remove("bad"); void chip.offsetWidth; chip.classList.add("bad");
      wrap.classList.remove("bad"); void wrap.offsetWidth; wrap.classList.add("bad");
      setTimeout(() => chip.classList.remove("bad"), 400);
    }
  }
  async function winLove() {
    won = true;
    paintCombo();
    $(".meter").classList.add("full");
    $("#meterPct").textContent = "MAX ♥";
    sfx.fanfare();
    achieve("love");
    const lock = $("#coverLock");
    lock.classList.add("ok");
    lock.innerHTML = "<span>✓</span>UNLOCKED";
    burstAt($("#loveCard"), 100);
    $("#padWrap").classList.add("flyout");
    await wait(900);
    $(".unlock").classList.add("done");
    const stage = $("#ccStage");
    stage.hidden = false;
    $("#ccYear").textContent = C.born;
    $("#ccDate").textContent = C.birthdayLong;
    $("#ccName").textContent = C.name.split(" ")[0].toUpperCase();
    $("#ccSign").textContent = C.letterSignoff;
    stage.scrollIntoView({ behavior: "smooth", block: "center" });
    await wait(1100);
    $("#cc").classList.add("open");
    tone(220, 0.6, "triangle", 0.08, 2);
    await wait(1500);
    rain(140);
    typeLetter($("#ccLetter"), C.secretLetter);
  }
  function typeLetter(box, text) {
    const paras = String(text).split(/\n\s*\n/);
    box.innerHTML = "";
    let pi = 0, ch = 0, p = null, skip = false;
    const caret = document.createElement("span");
    caret.className = "caret";
    box.addEventListener("click", () => (skip = true), { once: true });
    (function step() {
      if (pi >= paras.length) { caret.remove(); return; }
      if (!p) { p = document.createElement("p"); box.appendChild(p); }
      if (skip) { p.textContent = paras[pi]; pi++; p = null; return step(); }
      p.textContent = paras[pi].slice(0, ++ch);
      p.appendChild(caret);
      if (ch % 3 === 0) tone(1200, 0.02, "square", 0.015);
      if (ch >= paras[pi].length) { pi++; ch = 0; p = null; setTimeout(step, 280); }
      else setTimeout(step, 15);
    })();
  }

  /* =====================================================================
     MISSION 02 — player select
     ===================================================================== */
  let hatChanges = 0;
  function initPlayer() {
    const chibi = $("#chibi");
    let h = 0;
    chibi.innerHTML = `${chibiSVG()}<div class="chat">${hatSVG(HATS[h])}</div>`;
    $("#hudAv").innerHTML = chibiSVG();
    chibi.addEventListener("click", () => {
      h = (h + 1) % HATS.length;
      const hat = $(".chat", chibi);
      hat.innerHTML = hatSVG(HATS[h]);
      hat.classList.remove("hat-pop"); void hat.offsetWidth; hat.classList.add("hat-pop");
      chibi.classList.remove("jump"); void chibi.offsetWidth; chibi.classList.add("jump");
      tone(520, 0.1, "square", 0.05, 2);
      burstAt(hat, 20);
      if (++hatChanges >= 5) achieve("hats");
    });
    $("#playerPhoto").src = C.playerPhoto;
    $("#pName").textContent = C.name.toUpperCase();
    $("#pClass").textContent = C.playerClass;
    $("#stats").innerHTML = C.stats.map((s) => `<div class="stat${s.value > 100 ? " max" : s.value < 30 ? " low" : ""}"><span>${esc(s.label)}</span><b>${s.value > 100 ? "MAX+" : s.value}</b><div class="bar"><i data-w="${Math.min(100, s.value)}"></i></div></div>`).join("");
    $("#perks").innerHTML = C.perks.map((p) => `<li>${esc(p)}</li>`).join("");
    $("#inv").innerHTML = INVENTORY.map(([k, n], i) => `<button type="button" class="slot-i" data-i="${i}" aria-label="${n}"><div style="--bd:${(3 + i * 0.3).toFixed(1)}s">${THINGS[k]()}</div><small>${n}</small></button>`).join("");
    $("#inv").addEventListener("click", (e) => {
      const s = e.target.closest(".slot-i");
      if (!s) return;
      const [k, , line] = INVENTORY[+s.dataset.i];
      s.classList.remove("wig"); void s.offsetWidth; s.classList.add("wig");
      if (k === "stetho") { tone(70, 0.16, "sine", 0.35, 0.6); tone(60, 0.18, "sine", 0.3, 0.6, 0.22); }
      else if (k === "phones" || k === "stereo") toggle();
      else sfx.blip();
      toast(line);
    });
    const skins = $("#skins");
    C.heads.forEach((hd, i) => {
      let k = Math.max(0, HATS.indexOf(hd.hat));
      const b = document.createElement("button");
      b.type = "button";
      b.className = "skin";
      b.setAttribute("aria-label", "swap hat");
      b.innerHTML = `<div class="skin__in" style="--bd:${(3.2 + i * 0.5).toFixed(1)}s"><div class="hat" style="--hr:${[-10, 8, -4, 12, -8][i % 5]}deg">${hatSVG(HATS[k])}</div><img src="${esc(hd.src)}" alt="JO skin ${i + 1}" loading="lazy" /></div>`;
      b.addEventListener("click", () => {
        k = (k + 1) % HATS.length;
        const hat = $(".hat", b);
        hat.innerHTML = hatSVG(HATS[k]);
        hat.classList.remove("hat-pop"); void hat.offsetWidth; hat.classList.add("hat-pop");
        tone(520, 0.1, "square", 0.05, 2);
        if (++hatChanges >= 5) achieve("hats");
      });
      skins.appendChild(b);
    });
  }

  /* =====================================================================
     MISSION 03 — memory vault (+ lightbox)
     ===================================================================== */
  const shown = () => C.memories.filter((m) => m.src);
  function initVault() {
    const wall = $("#wall"), r = rng("wall");
    let k = -1;
    C.memories.filter((m) => m.src || m.note).forEach((m, n) => {
      const f = document.createElement("figure");
      if (m.note) {
        f.className = "save save--note reveal";
        f.style.setProperty("--r", `${between(r, -3, 3).toFixed(1)}deg`);
        f.innerHTML = `<div class="save__tag"><span>SAVE ${String(n + 1).padStart(2, "0")}</span><span>!</span></div><div class="save__img"><span class="note__head">${esc(m.note.head || "")}</span><p class="note__body">${esc(m.note.body || "")}</p><span class="note__quest">${esc(m.note.quest || "")}</span></div><figcaption>${esc(m.caption || "")}</figcaption>`;
        f.dataset.idx = -1;
        f.dataset.note = "1";
        wall.appendChild(f);
        makeDraggable(f);
        return;
      }
      k++;
      f.className = "save reveal" + (m.wide ? " save--wide" : "");
      f.style.setProperty("--r", `${between(r, -3, 3).toFixed(1)}deg`);
      if (m.wide) f.style.setProperty("--ar", m.wide === true ? "16 / 9" : m.wide);
      if (m.pos) f.style.setProperty("--pos", m.pos);
      f.innerHTML = `<div class="save__tag"><span>SAVE ${String(n + 1).padStart(2, "0")}</span><span>★</span></div><div class="save__img"><img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" decoding="async" /></div><figcaption>${esc(m.caption)}</figcaption>`;
      f.dataset.idx = k;
      wall.appendChild(f);
      makeDraggable(f);
    });
    const singles = $$(".save:not(.save--wide)", wall);
    if (singles.length % 2) singles[singles.length - 1].classList.add("save--solo");
    $("#shuffleBtn").addEventListener("click", () => {
      sfx.flip();
      $$(".save", wall).forEach((p) => {
        p.style.setProperty("--r", `${(Math.random() * 12 - 6).toFixed(1)}deg`);
        p.style.setProperty("--dx", `${(Math.random() * 30 - 15).toFixed(0)}px`);
        p.style.setProperty("--dy", `${(Math.random() * 30 - 15).toFixed(0)}px`);
      });
    });
  }
  let zTop = 5;
  function makeDraggable(el) {
    let sx, sy, bx, by, dragging = false, moved = false, timer;
    const pos = () => [parseFloat(el.style.getPropertyValue("--dx")) || 0, parseFloat(el.style.getPropertyValue("--dy")) || 0];
    const start = (x, y) => { [bx, by] = pos(); sx = x; sy = y; moved = false; };
    const grab = () => { dragging = true; el.classList.add("drag"); el.style.zIndex = ++zTop; };
    const move = (x, y) => { el.style.setProperty("--dx", `${bx + x - sx}px`); el.style.setProperty("--dy", `${by + y - sy}px`); };
    const end = () => {
      clearTimeout(timer);
      if (dragging) { dragging = false; el.classList.remove("drag"); return; }
      if (!moved && el.dataset.idx >= 0) openLightbox(+el.dataset.idx);
      else if (!moved && el.dataset.note) { el.classList.remove("glitch"); void el.offsetWidth; el.classList.add("glitch"); sfx.err(); toast("📸 side quest accepted: more pics with JO"); }
    };
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      start(e.clientX, e.clientY);
      el.setPointerCapture(e.pointerId);
      const mv = (ev) => {
        if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) { moved = true; grab(); }
        if (dragging) move(ev.clientX, ev.clientY);
      };
      const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); end(); };
      el.addEventListener("pointermove", mv);
      el.addEventListener("pointerup", up);
    });
    el.addEventListener("touchstart", (e) => {
      const t = e.touches[0];
      start(t.clientX, t.clientY);
      timer = setTimeout(() => { if (!moved) { grab(); navigator.vibrate?.(12); } }, 260);
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      if (dragging) { e.preventDefault(); move(t.clientX, t.clientY); }
      else if (Math.hypot(t.clientX - sx, t.clientY - sy) > 8) { moved = true; clearTimeout(timer); }
    }, { passive: false });
    el.addEventListener("touchend", (e) => { if (dragging || !moved) e.preventDefault(); end(); });
  }
  let lbI = 0;
  function openLightbox(i) {
    const lb = $("#lightbox"), list = shown();
    lbI = (i + list.length) % list.length;
    const m = list[lbI];
    $("img", lb).src = m.src;
    $("img", lb).alt = m.caption;
    $("figcaption", lb).textContent = m.caption;
    const card = $(".lightbox__card", lb);
    card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    sfx.blip();
  }
  function closeOverlay(el) { el.hidden = true; document.body.style.overflow = ""; }
  function initLightbox() {
    const lb = $("#lightbox");
    lb.addEventListener("click", (e) => {
      if (e.target.closest("[data-prev]")) openLightbox(lbI - 1);
      else if (e.target.closest("[data-next]")) openLightbox(lbI + 1);
      else if (e.target === lb || e.target.closest("[data-close]")) closeOverlay(lb);
    });
    let tx = 0;
    lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) openLightbox(lbI + (d < 0 ? 1 : -1)); });
  }

  /* =====================================================================
     MISSION 04 — soundtrack (handheld player + spinning disc)
     ===================================================================== */
  const audio = $("#audio");
  let ti = 0, wanted = false;
  const FIXED_VOLUME = (() => { try { const a = document.createElement("audio"); a.volume = 0.5; return a.volume !== 0.5; } catch (e) { return false; } })();
  function initOST() {
    $$("#eq i").forEach((b, i) => { b.style.animationDelay = `${(-Math.random()).toFixed(2)}s`; b.style.animationDuration = `${(0.35 + (i % 4) * 0.08).toFixed(2)}s`; });
    const list = $("#tracks");
    list.innerHTML = C.songs.map((s) => `<li><span class="tt">${esc(s.title)}</span><span class="ta">${esc(s.artist || "")}</span></li>`).join("");
    list.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) { load([...list.children].indexOf(li)); play(); } });
    $("#playBtn").addEventListener("click", toggle);
    $("#gbB").addEventListener("click", () => { sfx.blip(); load(ti - 1); if (wanted) play(); });
    $("#mini").addEventListener("click", toggle);
    $("#gbDpad").addEventListener("click", (e) => {
      const d = e.target.closest("[data-d]");
      if (!d) return;
      sfx.blip();
      if (d.dataset.d === "LEFT") { load(ti - 1); if (wanted) play(); }
      if (d.dataset.d === "RIGHT") { load(ti + 1); if (wanted) play(); }
      if ((d.dataset.d === "UP" || d.dataset.d === "DOWN") && FIXED_VOLUME) toast("use your phone's volume buttons 🔊");
      else if (d.dataset.d === "UP" || d.dataset.d === "DOWN") {
        audio.volume = Math.max(0, Math.min(1, +(audio.volume + (d.dataset.d === "UP" ? 0.1 : -0.1)).toFixed(1)));
        toast(`VOLUME ${Math.round(audio.volume * 100)}%`);
      }
    });
    audio.volume = 0.8;
    audio.addEventListener("ended", () => { load(ti + 1); play(); });
    audio.addEventListener("play", () => { setPlaying(true); achieve("dj"); });
    audio.addEventListener("pause", () => setPlaying(false));
    audio.addEventListener("timeupdate", paintTime);
    audio.addEventListener("loadedmetadata", paintTime);
    audio.addEventListener("error", () => {
      setPlaying(false);
      const was = wanted;
      wanted = false;
      if (was && !audio.dataset.skipped) { audio.dataset.skipped = "1"; toast("that track skipped a beat ⏭"); load(ti + 1); play(); }
    });
    const bar = $("#seek");
    const seek = (e) => { const b = bar.getBoundingClientRect(); if (audio.duration) audio.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * audio.duration; };
    bar.addEventListener("pointerdown", (e) => { seek(e); bar.setPointerCapture(e.pointerId); bar.onpointermove = seek; });
    bar.addEventListener("pointerup", () => (bar.onpointermove = null));
    if (FIXED_VOLUME) $(".gb__help").textContent = "◀ ▶ CHANGE TRACK · GREEN = PLAY";
    if ("mediaSession" in navigator) {
      const ms = navigator.mediaSession;
      [["play", () => play()], ["pause", () => { wanted = false; audio.pause(); }], ["nexttrack", () => { load(ti + 1); play(); }], ["previoustrack", () => { load(ti - 1); play(); }]]
        .forEach(([a, f]) => { try { ms.setActionHandler(a, f); } catch (e) {} });
    }
    new IntersectionObserver(([e]) => $("#mini").classList.toggle("away", e.isIntersecting), { threshold: 0.3 }).observe($(".ost"));
    load(0);
  }
  function load(i) {
    if (!C.songs.length) return;
    ti = (i + C.songs.length) % C.songs.length;
    const s = C.songs[ti];
    audio.src = s.src;
    $("#trackTitle").textContent = `${s.title}${s.artist ? " · " + s.artist : ""}`;
    $("#miniTxt").textContent = s.title;
    $("#mini").setAttribute("aria-label", `play / pause music: ${s.title}`);
    if ("mediaSession" in navigator && window.MediaMetadata) {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist || "", album: "JO's Soundtrack · LEVEL 21", artwork: [{ src: new URL(C.playerPhoto, location.href).href, sizes: "512x512", type: "image/jpeg" }] }); } catch (e) {}
    }
    $$("#tracks li").forEach((li, k) => li.classList.toggle("on", k === ti));
    paintTime();
  }
  function play() { wanted = true; audio.play().then(() => delete audio.dataset.skipped).catch(() => {}); }
  function toggle() { sfx.blip(); if (audio.paused) play(); else { wanted = false; audio.pause(); } }
  function setPlaying(on) {
    document.body.classList.toggle("playing-root", on);
    $("#playBtn").textContent = on ? "❚❚" : "▶";
    $("#playBtn").setAttribute("aria-label", on ? "pause" : "play");
  }
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
  function paintTime() {
    const d = audio.duration, c = audio.currentTime || 0;
    $("#seekFill").style.width = d ? `${(c / d) * 100}%` : "0%";
    $("#tCur").textContent = fmt(c);
    $("#tDur").textContent = fmt(d || 0);
  }

  /* =====================================================================
     MISSION 05 — game library: each letter is an Xbox game case
     ===================================================================== */
  const GLOW = ["#2bd94a", "#1f6fd6", "#e3262f", "#f5c518"];
  const FRIENDS = C.friends.filter((f) => String(f.message || "").trim());
  const seen = new Set();
  const XL = `<svg class="xl" viewBox="0 0 100 100" aria-hidden="true"><use href="#xlogo"/></svg>`;
  const edition = (f) => (f.edition || "BIRTHDAY").toUpperCase();
  // cover art: the duo photo (pos = which part shows, zoom/origin = a closer crop), or a big initial
  function coverArt(f, i) {
    if (!f.photo) return `<div class="gc__mono"><b>${esc(f.name.charAt(0).toUpperCase())}</b></div>`;
    const st = `--pos:${esc(f.pos || "50% 30%")};--z:${+f.zoom >= 1 ? +f.zoom : 1};--o:${esc(f.origin || f.pos || "50% 30%")};--b:${+f.light > 0 ? +f.light : 1}`;
    if (f.fit === "whole") return `<div class="gc__whole" style="background-image:url('${esc(f.photo)}')"></div><img class="gc__fitw" src="${esc(f.photo)}" alt="${esc(f.name)} and JO" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" style="${st}" />`;
    return `<img src="${esc(f.photo)}" alt="${esc(f.name)} and JO" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" style="${st}" />`;
  }
  function cover(f, i) {
    const name = f.name.toUpperCase();
    const fs = Math.min(12, 88 / (name.length * 1.02)).toFixed(2); // long names get a smaller title
    return `<div class="gc${f.titleAt ? " gc--mid" : ""}" style="--c:${GLOW[i % 4]};--dd:${(i * 0.9).toFixed(1)}s${f.titleAt ? `;--tt:${esc(f.titleAt)}` : ""}">
      <div class="gc__art">${coverArt(f, i)}</div><div class="gc__shade"></div>
      <i class="gc__top"></i><div class="gc__tab">${XL}</div><span class="gc__plat">XBOX SERIES 21</span>
      <div class="gc__title"><b style="--fs:${fs}cqw">${esc(name)}</b><small>FEAT. JOSEPH</small><em><span>PART 21</span> · ${esc(edition(f))} EDITION</em></div>
      <div class="gc__rate"><i>LEVEL 21+</i><b>J</b><i>SQUAD</i></div>
      <div class="gc__pub"><span class="gc__p1"><b>21</b>ST<br/>CENTURY<br/>SQUAD</span><span class="gc__p2">One of<br/>One</span></div>
      <div class="gc__foot">GAME DISC</div><i class="gc__shine"></i></div>`;
  }
  function initSquad() {
    const deck = $("#deck");
    const sub = $("#deckSub");
    if (sub) sub.textContent = `the squad dropped ${FRIENDS.length} games in your library · tap a case to open it`;
    FRIENDS.forEach((f, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "gcase reveal";
      b.style.setProperty("--dd", `${i * 0.08}s`);
      b.setAttribute("aria-label", `open the game from ${f.name}`);
      b.innerHTML = `<div class="gcase__box">
        <div class="gcase__spine"><span class="sp__logo">${XL}</span><span class="sp__x">XBOX</span><span class="sp__t">${esc(f.name.toUpperCase())}<small> : ${esc(edition(f))}</small></span></div>
        ${cover(f, i)}</div>`;
      b.addEventListener("click", () => openDialog(i));
      deck.appendChild(b);
    });
    const D = $("#dialog");
    D.addEventListener("click", (e) => {
      if (e.target.closest("[data-prev]")) openDialog(di - 1);
      else if (e.target.closest("[data-next]")) openDialog(di + 1);
      else if (e.target === D || e.target.closest("[data-close]")) { typer.stop = true; closeOverlay(D); }
      else if (e.target.closest(".dialog__box")) typer.skip = true;
      else if (e.target.closest(".oc")) typer.hurry = true;
    });
  }
  // the opened case: green tray + disc on the right, the cover swings open to the left, its inside holds the letter
  function openCase(f, i) {
    const label = f.photo ? `style="background-image:url('${esc(f.photo)}');--pos:${esc(f.pos || "50% 30%")}"` : `style="--c:${GLOW[i % 4]}"`;
    return `<div class="oc"><div class="oc__tilt"><div class="oc__case">
      <div class="oc__tray"><div class="oc__disc"><div class="oc__spin"><i class="oc__label${f.photo ? (f.fit === "whole" ? " whole" : "") : " mono"}" ${label}></i><b class="oc__dname">${esc(f.name.toUpperCase())}</b><span class="oc__dsub">XBOX SERIES 21 · GAME DISC</span></div><i class="oc__sheen"></i><i class="oc__hub"></i></div></div>
      <div class="oc__lid"><div class="oc__face oc__front">${cover(f, i)}</div>
        <div class="oc__face oc__inner"><svg class="oc__mold" viewBox="0 0 100 100" aria-hidden="true"><use href="#xlogo"/></svg><div class="oc__sheet"><small>INSTRUCTION<br/>MANUAL</small><span>a message from</span><b>${esc(f.name.toUpperCase())}</b><i>♥</i></div></div></div>
    </div></div></div>`;
  }
  const caseSfx = {
    open: () => { tone(190, 0.05, "square", 0.06, 0.6); tone(1400, 0.025, "square", 0.03, 1, 0.03); tone(260, 0.5, "sine", 0.03, 2.4, 0.5); },
    paper: () => { tone(2400, 0.09, "sawtooth", 0.012, 0.4); tone(1800, 0.12, "sawtooth", 0.01, 0.5, 0.08); },
  };
  let di = 0, typer = {};
  function openDialog(i) {
    const D = $("#dialog");
    di = (i + FRIENDS.length) % FRIENDS.length;
    const f = FRIENDS[di];
    typer.stop = true;
    const t = (typer = { skip: false, stop: false, hurry: false });
    $("#dialogCard").innerHTML = openCase(f, di);
    $("#dialogName").textContent = f.name.toUpperCase();
    $("#dialogAv").style.backgroundImage = f.photo ? `url("${f.photo}")` : "";
    $("#dialogAv").style.backgroundPosition = f.pos || "";
    $("#dialogAv").textContent = f.photo ? "" : f.name.charAt(0).toUpperCase();
    const box = $(".dialog__box", D), nav = $(".dialog__nav", D), oc = $(".oc", D), el = $("#dialogText");
    box.classList.add("wait");
    nav.classList.add("wait");
    el.textContent = "";
    D.hidden = false;
    D.scrollTop = 0;
    document.body.style.overflow = "hidden";
    sfx.blip();
    seen.add(di);
    if (seen.size === FRIENDS.length) achieve("deck");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // a tap on the case skips ahead
    const later = (ms, fn) => { const s = Date.now(); (function w() { if (t.stop) return; if (t.hurry || reduce || Date.now() - s >= ms) fn(); else requestAnimationFrame(w); })(); };
    later(620, () => {
      oc.classList.add("open");
      caseSfx.open();
      later(1150, () => {
        const sheet = $(".oc__sheet", oc).getBoundingClientRect();
        oc.classList.add("pulled");
        box.classList.remove("wait");
        nav.classList.remove("wait");
        caseSfx.paper();
        if (box.animate && !reduce) {
          const b = box.getBoundingClientRect();
          box.animate([
            { transform: `translate(${sheet.left - b.left}px, ${sheet.top - b.top}px) scale(${sheet.width / b.width}, ${sheet.height / b.height})`, opacity: 0.5 },
            { transform: "none", opacity: 1 },
          ], { duration: 700, easing: "cubic-bezier(.2, .8, .2, 1)" });
        }
        later(reduce ? 0 : 520, () => typeLetterInto(el, String(f.message), t));
      });
    });
  }
  function typeLetterInto(el, text, t) {
    // type whole characters, so emoji (🧸 🇮🇳 ⭐️) never flash up as half-drawn boxes
    const chars = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter().segment(text)].map((s) => s.segment) : Array.from(text);
    const per = Math.max(1, Math.ceil(chars.length / 800)); // characters per tick: ~20 s at most
    let n = 0, ticks = 0;
    (function step() {
      if (t.stop) return;
      if (t.skip) { el.textContent = text; return; }
      n = Math.min(chars.length, n + per);
      el.textContent = chars.slice(0, n).join("");
      if (++ticks % 2 === 0) tone(900 + (ticks % 5) * 40, 0.025, "square", 0.02);
      if (n < chars.length) setTimeout(step, 24);
    })();
  }

  /* =====================================================================
     MISSION 06 — cutscene: the birthday video with its own play / pause controls
     ===================================================================== */
  function initVideo() {
    const v = $("#video"), scr = $("#tvScreen");
    if (!C.video || !C.video.src) { $("#cutscene").hidden = true; return; }
    if (C.video.poster) v.poster = C.video.poster;
    // the file is "fast start" (its index sits at the front), so it plays after the first second downloads;
    // the full download only begins when he is about to reach this section
    v.preload = "metadata";
    v.src = C.video.src;
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { v.preload = "auto"; io.disconnect(); } }, { rootMargin: "900px 0px" }).observe(scr);
    const ICON = { play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>', replay: '<svg viewBox="0 0 24 24"><path d="M12 5V1.5L7 6l5 4.5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>', on: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4.5v-15L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>', off: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4.5v-15L8 9zm12.6 3 2.4 2.4-1.4 1.4-2.4-2.4-2.4 2.4-1.4-1.4 2.4-2.4-2.4-2.4 1.4-1.4 2.4 2.4 2.4-2.4 1.4 1.4z"/></svg>', full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM6 15v3h3v2H4v-5zm12 0h2v5h-5v-2h3z"/></svg>' };
    const btn = (id) => $(`#${id}`);
    btn("vPlay").innerHTML = ICON.play; btn("vMute").innerHTML = ICON.on; btn("vFull").innerHTML = ICON.full;
    const paintBtns = () => {
      const ended = v.ended;
      btn("vPlay").innerHTML = v.paused ? (ended ? ICON.replay : ICON.play) : ICON.pause;
      btn("vPlay").setAttribute("aria-label", v.paused ? "play" : "pause");
      $(".tv__play", scr).textContent = ended ? "↻" : "▶";
      $("#vLabel").textContent = ended ? "WATCH AGAIN" : v.currentTime > 0.5 ? "PAUSED" : "PRESS PLAY";
      scr.classList.toggle("playing", !v.paused);
    };
    let idleT;
    const wake = () => { scr.classList.remove("idle"); clearTimeout(idleT); if (!v.paused) idleT = setTimeout(() => scr.classList.add("idle"), 2600); };
    const toggle = () => { if (v.paused) { v.play().catch(() => {}); } else v.pause(); wake(); };
    $("#vBig").addEventListener("click", toggle);
    btn("vPlay").addEventListener("click", toggle);
    $(".tv__tap", scr).addEventListener("click", () => { if (scr.classList.contains("idle")) wake(); else toggle(); });
    scr.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") wake(); });
    btn("vMute").addEventListener("click", () => { v.muted = !v.muted; btn("vMute").innerHTML = v.muted ? ICON.off : ICON.on; wake(); });
    btn("vFull").addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (scr.requestFullscreen && !/iPhone|iPod/.test(navigator.userAgent)) scr.requestFullscreen().catch(() => v.webkitEnterFullscreen && v.webkitEnterFullscreen());
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone: the native full-screen player
      wake();
    });
    const time = () => {
      const d = v.duration || 0, c = v.currentTime || 0;
      $("#vFill").style.width = d ? `${(c / d) * 100}%` : "0";
      $("#vKnob").style.left = d ? `${(c / d) * 100}%` : "0";
      $("#vTime").textContent = `${fmt(c)} / ${fmt(d)}`;
    };
    const buffered = () => { const d = v.duration, b = v.buffered; if (d && b.length) $("#vBuf").style.width = `${(b.end(b.length - 1) / d) * 100}%`; };
    v.addEventListener("timeupdate", time);
    v.addEventListener("loadedmetadata", () => { time(); buffered(); });
    v.addEventListener("progress", buffered);
    v.addEventListener("play", () => { paintBtns(); wake(); if (!audio.paused) { wanted = false; audio.pause(); toast("music paused for the cutscene 🎬"); } });
    v.addEventListener("pause", () => { paintBtns(); wake(); });
    v.addEventListener("ended", () => { paintBtns(); wake(); });
    v.addEventListener("waiting", () => scr.classList.add("wait"));
    ["playing", "canplay", "pause", "error"].forEach((ev) => v.addEventListener(ev, () => scr.classList.remove("wait")));
    v.addEventListener("error", () => { if (!v.currentTime) $("#cutscene").hidden = true; });
    const bar = $("#vSeek");
    const seek = (e) => { const b = bar.getBoundingClientRect(); if (v.duration) { v.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * v.duration; time(); } wake(); };
    bar.addEventListener("pointerdown", (e) => { seek(e); bar.setPointerCapture(e.pointerId); bar.onpointermove = seek; });
    bar.addEventListener("pointerup", () => (bar.onpointermove = null));
    bar.addEventListener("pointercancel", () => (bar.onpointermove = null));
    // scrolling away pauses it (not while it is full screen)
    new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused && !document.fullscreenElement && !v.webkitDisplayingFullscreen) v.pause(); }, { threshold: 0.15 }).observe(scr);
    paintBtns();
  }

  /* =====================================================================
     BONUS LEVEL — the treat wheel (lovingly rigged)
     ===================================================================== */
  function initTreat() {
    const T = C.treat;
    if (!T || !T.options || T.options.length < 3) { $("#treat").hidden = true; return; }
    if (T.question) $("#treatQ").textContent = T.question;
    const opts = T.options, n = opts.length, seg = 360 / n;
    const COLORS = [["#107c10", "#fff"], ["#f5c518", "#15171a"], ["#1f6fd6", "#fff"], ["#e3262f", "#fff"], ["#15171a", "#2bd94a"]];
    const R = 148, cx = 150, cy = 150;
    const pt = (a) => [cx + R * Math.sin((a * Math.PI) / 180), cy - R * Math.cos((a * Math.PI) / 180)];
    let svg = "";
    opts.forEach((o, i) => {
      const [bg, fg] = COLORS[i % COLORS.length];
      const [x0, y0] = pt(i * seg), [x1, y1] = pt((i + 1) * seg);
      svg += `<path d="M${cx} ${cy}L${x0.toFixed(2)} ${y0.toFixed(2)}A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z" fill="${bg}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>`;
      // long names go on two lines
      const words = o.split(" "), two = o.length > 11 && words.length > 1;
      const cut = two ? Math.ceil(words.length / 2) : words.length;
      const lines = two ? [words.slice(0, cut).join(" "), words.slice(cut).join(" ")] : [o];
      const fs = two ? 11.5 : o.length > 9 ? 12.5 : 14;
      const tsp = lines.map((l, j) => `<tspan x="${cx + R - 14}" dy="${j === 0 ? (lines.length > 1 ? "-0.55em" : "0") : "1.15em"}">${esc(l)}</tspan>`).join("");
      svg += `<text y="${cy}" transform="rotate(${((i + 0.5) * seg - 90).toFixed(2)} ${cx} ${cy})" text-anchor="end" dominant-baseline="central" fill="${fg}" font-size="${fs}" class="wheel__lbl">${tsp}</text>`;
    });
    const disc = $("#wheelDisc"), btn = $("#spinBtn"), msg = $("#wheelMsg"), ptr = $(".wheel__ptr"), wheel = $("#wheel");
    disc.innerHTML = `<svg viewBox="0 0 300 300" aria-hidden="true">${svg}<circle cx="150" cy="150" r="149" fill="none" stroke="#fff" stroke-width="2"/></svg>`;
    $(".wheel__lights").innerHTML = Array.from({ length: 20 }, (_, i) => `<i style="--a:${i * 18}deg"></i>`).join("");
    const winners = (T.winners || []).map((w) => opts.indexOf(w)).filter((i) => i >= 0);
    let rot = 0, spinning = false, turn = 0, last = -1;
    const segAt = (r) => Math.floor((((-r % 360) + 360) % 360) / seg) % n;
    // the rotation that puts the pointer f of the way into segment i (as seen while spinning), past `min`
    const rotFor = (i, f, min) => { let r = -(i + f) * seg; r -= Math.floor((r - min) / 360) * 360; return r; };
    const easeOut = (t) => 1 - Math.pow(1 - t, 4), easeInOut = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
    const easeBack = (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
    const tick = () => { tone(1500 + Math.random() * 200, 0.018, "square", 0.025); ptr.classList.remove("tick"); void ptr.offsetWidth; ptr.classList.add("tick"); };
    const paint = (r) => { rot = r; disc.style.transform = `rotate(${r.toFixed(2)}deg)`; const s = segAt(r); if (s !== last) { last = s; tick(); } };
    paint(0);
    function spin() {
      if (spinning || !winners.length) return;
      spinning = true;
      btn.disabled = true;
      wheel.classList.add("spinning");
      wheel.classList.remove("won");
      const w = winners[turn % winners.length], fake = (w + 1) % n;
      turn++;
      const r0 = rot;
      const rA = rotFor(fake, 0.14, r0 + 360 * 6); // slows right down on the fake-out…
      const rB = rA + 0.1 * seg; //                     …crawls to its very edge…
      const rC = rotFor(w, 0.6, rB); //                 …then clicks over onto the winner
      msg.innerHTML = "<small>spinning… no take-backsies 🤞</small>";
      const steps = [[4300, r0, rA, easeOut], [1500, rA, rB, easeInOut], [650, rB, rC, easeBack]];
      let si = 0, t0 = performance.now();
      (function frame(now) {
        const [dur, a, b, ease] = steps[si];
        const t = Math.min(1, (now - t0) / dur);
        paint(a + (b - a) * ease(t));
        if (si === 0 && t > 0.82 && !msg.dataset.fake) { msg.dataset.fake = "1"; msg.innerHTML = `<b class="uhoh">${esc(opts[fake].toUpperCase())}?! 😱</b><small>wait wait wait…</small>`; }
        if (t >= 1) { si++; t0 = now; }
        if (si < steps.length) requestAnimationFrame(frame);
        else done(w);
      })(t0);
    }
    function done(w) {
      spinning = false;
      delete msg.dataset.fake;
      btn.disabled = false;
      btn.textContent = "AGAIN?";
      wheel.classList.remove("spinning");
      wheel.classList.add("won");
      const name = esc(opts[w].toUpperCase());
      const line = turn === 1 ? "The wheel has spoken, JO. No refunds, no excuses. 🍽️"
        : turn === 2 ? "Oh, the wheel wants BOTH. Two treats it is. 😌"
        : "Rigged? Never. The wheel just has good taste. 😇";
      msg.innerHTML = `<b>${name} it is! 🎉</b><small>${line}</small>`;
      sfx.fanfare();
      burstAt(wheel, 120);
      achieve("treat");
    }
    btn.addEventListener("click", spin);
  }

  /* =====================================================================
     FINAL LEVEL — candles + credits
     ===================================================================== */
  function initFinal() {
    $("#cake").innerHTML = cakeSVG();
    $("#endLine").textContent = C.finale.line;
    $("#endNote").textContent = C.finale.note;
    $("#credits").innerHTML = C.credits.map(([h, p]) => `<h4>${esc(h)}</h4><p>${esc(p)}</p>`).join("") + `<h4>AND</h4><p>${C.friends.map((f) => esc(f.name)).join(" · ")}</p><h4>THANKS FOR PLAYING</h4><p>HAPPY 21st, JO ♥</p>`;
    const flames = $$("#cake .flame");
    let left = flames.length, mic;
    function blow(fl) {
      if (fl.classList.contains("out")) return;
      fl.classList.add("out");
      $(`#cake .smoke[data-i="${fl.dataset.i}"]`).classList.add("go");
      tone(300, 0.25, "sawtooth", 0.03, 0.5);
      if (--left === 0) {
        setTimeout(() => {
          sfx.fanfare(); rain(240); burstAt($("#cake"), 140);
          $("#end").classList.add("show");
          $("#cakeHint").textContent = "wish granted ✨";
          $("#micBtn").hidden = true;
          achieve("wish");
          if (mic) mic.getTracks().forEach((t) => t.stop());
        }, 400);
      }
    }
    $("#cake").addEventListener("click", (e) => { const h = e.target.closest(".flame-hit, .flame"); if (h) blow(flames[+h.dataset.i]); });
    $("#micBtn").addEventListener("click", async () => {
      try {
        mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        const an = ac.createAnalyser();
        an.fftSize = 512;
        ac.createMediaStreamSource(mic).connect(an);
        const data = new Uint8Array(an.fftSize);
        let loud = 0, cool = 0;
        $("#micBtn").textContent = "listening… blow! 🌬️";
        (function listen() {
          if (!left) return;
          an.getByteTimeDomainData(data);
          let sum = 0;
          for (const v of data) sum += ((v - 128) / 128) ** 2;
          loud = Math.sqrt(sum / data.length) > 0.16 ? loud + 1 : 0;
          if (loud > 6 && Date.now() > cool) { const f = flames.find((x) => !x.classList.contains("out")); if (f) blow(f); cool = Date.now() + 500; loud = 0; }
          requestAnimationFrame(listen);
        })();
      } catch (e) { toast("no mic? just tap the flames 🙂"); }
    });
  }

  /* ---------- scroll: XP bar, reveals, section achievements ---------- */
  function initScroll() {
    const xp = $("#xpFill");
    const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; xp.style.width = `${h > 0 ? Math.min(100, (scrollY / h) * 100) : 0}%`; };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$(".bar i", e.target).forEach((m) => (m.style.width = `${m.dataset.w}%`));
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
    const secAch = { player: "player", vault: "vault", cutscene: "cut", final: "final" };
    const io2 = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !document.body.classList.contains("locked")) { achieve(secAch[e.target.id]); io2.unobserve(e.target); }
    }), { threshold: 0.35 });
    Object.keys(secAch).forEach((id) => io2.observe($(`#${id}`)));
    // the game cases drop onto the shelf when it scrolls into view
    const io3 = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      $$(".gcase", e.target).forEach((u) => u.classList.add("dealt"));
      sfx.flip();
      io3.disconnect();
    }), { threshold: 0.2 });
    io3.observe($("#deck"));
  }

  /* ---------- keyboard ---------- */
  addEventListener("keydown", (e) => {
    if (document.body.classList.contains("locked")) {
      if (/^\d$/.test(e.key)) { bootInput("digit", e.key); const b = $(`[data-k="${e.key}"]`); b?.classList.add("press"); setTimeout(() => b?.classList.remove("press"), 120); }
      else if (e.key === "Backspace") bootInput("B");
      else if (e.key === "Enter") bootInput(boot.stage === "ready" ? "START" : "A");
      else if (e.key.startsWith("Arrow")) { e.preventDefault(); bootInput(e.key.slice(5).toUpperCase()); }
      return;
    }
    const lb = $("#lightbox"), D = $("#dialog");
    if (!lb.hidden) { if (e.key === "Escape") closeOverlay(lb); if (e.key === "ArrowLeft") openLightbox(lbI - 1); if (e.key === "ArrowRight") openLightbox(lbI + 1); return; }
    if (!D.hidden) { if (e.key === "Escape") { typer.stop = true; closeOverlay(D); } if (e.key === "ArrowLeft") openDialog(di - 1); if (e.key === "ArrowRight") openDialog(di + 1); if (e.key === " " || e.key === "Enter") { e.preventDefault(); typer.skip = true; } return; }
    if (!won) {
      const r = $("#secret").getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const map = { a: "A", b: "B", x: "X", y: "Y", q: "LB", e: "RB", ArrowUp: "UP", ArrowDown: "DOWN", ArrowLeft: "LEFT", ArrowRight: "RIGHT" };
      const k = map[e.key] || map[e.key.toLowerCase()];
      if (k) { e.preventDefault(); pressPad(k); }
    }
  });

  /* ---------- no double-tap zoom ----------
     Phones treat two quick taps as "zoom in", so typing 1-1 on the lock screen (or UP-UP on the controller) zoomed
     the whole page. CSS touch-action does most of the work; this covers older iPhones and in-app browsers:
     a quick second tap on something tappable cancels the zoom and is delivered as a normal tap instead.        */
  function noDoubleTapZoom() {
    const TAPPABLE = "button, [data-k], .pbtn, .chibi, .flame, .flame-hit, .loot, #tracks li, #screen";
    let lastEnd = 0, sx = 0, sy = 0;
    document.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    document.addEventListener("touchend", (e) => {
      const quick = e.timeStamp - lastEnd < 450;
      lastEnd = e.timeStamp;
      if (!quick || e.defaultPrevented || e.touches.length || e.changedTouches.length !== 1) return;
      const p = e.changedTouches[0];
      if (Math.abs(p.clientX - sx) > 12 || Math.abs(p.clientY - sy) > 12) return; // a swipe / scroll, not a tap
      const el = e.target instanceof Element ? e.target : e.target.parentElement;
      if (!el || !el.closest(TAPPABLE)) return;
      e.preventDefault(); // no zoom (this also cancels the browser's own click…)
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: p.clientX, clientY: p.clientY })); // …so send it ourselves
    }, { passive: false });
  }

  function phoneCopy() {
    if (!matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    $("#padHint").textContent = "tap the glowing button on the controller 🎮";
  }

  /* ---------- go ---------- */
  phoneCopy();
  noDoubleTapZoom();
  paintHearts();
  initPixels();
  initSecret();
  initPlayer();
  initVault();
  initLightbox();
  initOST();
  initSquad();
  initVideo();
  initFinal();
  initTreat();
  initScroll();
  initBoot();
})();
