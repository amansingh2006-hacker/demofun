import { useEffect } from "react";
import type { CSSProperties } from "react";

const CSS = `
  /* ── Reset & base ── */
  html { scroll-behavior: smooth; }
  body { overflow-x: hidden; cursor: none; font-family: 'Outfit', sans-serif; }
  ::-webkit-scrollbar { width: 0; }

  /* ── Custom cursor ── */
  #px-cursor {
    position: fixed; width: 10px; height: 10px;
    background: #c9a96e; border-radius: 50%;
    pointer-events: none; z-index: 9999;
    transform: translate(-50%,-50%);
    transition: width .2s, height .2s;
    mix-blend-mode: difference;
  }
  #px-ring {
    position: fixed; width: 34px; height: 34px;
    border: 1px solid rgba(201,169,110,.35); border-radius: 50%;
    pointer-events: none; z-index: 9998;
    transform: translate(-50%,-50%);
    transition: width .3s, height .3s;
  }

  /* ── Nav ── */
  #px-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 200;
    padding: 1.75rem 3rem;
    display: flex; justify-content: space-between; align-items: center;
  }
  .px-logo {
    font-family: 'Playfair Display', serif;
    font-size: .95rem; font-weight: 400;
    letter-spacing: .22em; text-transform: uppercase;
    color: rgba(242,237,230,.65);
  }
  .px-nav-links { display: flex; gap: 2.5rem; list-style: none; }
  .px-nav-links a {
    color: rgba(242,237,230,.3); text-decoration: none;
    font-size: .68rem; font-weight: 500;
    letter-spacing: .18em; text-transform: uppercase;
    transition: color .3s;
  }
  .px-nav-links a:hover { color: #c9a96e; }

  /* ── Progress dots ── */
  #px-dots {
    position: fixed; right: 2.25rem; top: 50%;
    transform: translateY(-50%); z-index: 200;
    display: flex; flex-direction: column; gap: .75rem;
  }
  .px-dot {
    width: 5px; height: 5px; border-radius: 50%;
    background: rgba(242,237,230,.18);
    transition: background .4s, transform .4s; cursor: pointer;
  }
  .px-dot.on { background: #c9a96e; transform: scale(1.6); }

  /* ── Scene structure ── */
  .px-scene { position: relative; height: 220vh; }
  .px-scene.xl { height: 280vh; }
  .px-pin {
    position: sticky; top: 0; height: 100vh; overflow: hidden;
  }

  /* ── Stars ── */
  .star-layer {
    position: absolute; inset: -15%; width: 130%; height: 130%;
  }
  .px-star {
    position: absolute; background: #fff; border-radius: 50%;
    animation: twinkle var(--dur,3s) ease-in-out infinite var(--del,0s);
  }
  @keyframes twinkle {
    0%,100% { opacity: var(--lo,.25); transform: scale(1); }
    50%      { opacity: 1;            transform: scale(1.4); }
  }

  /* ── Shared section text ── */
  .px-eyebrow {
    font-size: .65rem; font-weight: 600;
    letter-spacing: .5em; text-transform: uppercase;
    color: #c9a96e; margin-bottom: 2.5rem;
    opacity: 0; animation: riseIn 1s ease forwards .6s;
  }
  .px-h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(5.5rem,15vw,15rem);
    font-weight: 900; line-height: .88; letter-spacing: -.02em;
    color: #f2ede6;
    opacity: 0; animation: riseIn 1.2s ease forwards .9s;
  }
  .px-h1 em {
    font-style: italic; display: block;
    color: transparent; -webkit-text-stroke: 1px rgba(201,169,110,.8);
  }
  .px-sub {
    margin-top: 2.5rem; font-size: .9rem; font-weight: 300;
    letter-spacing: .12em; color: rgba(242,237,230,.38);
    opacity: 0; animation: riseIn 1s ease forwards 1.3s;
  }
  .px-scroll-hint {
    position: absolute; bottom: 2.5rem; left: 50%;
    transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: .7rem;
    opacity: 0; animation: riseIn 1s ease forwards 2s;
  }
  .px-scroll-hint span {
    font-size: .6rem; letter-spacing: .35em; text-transform: uppercase;
    color: rgba(242,237,230,.28);
  }
  .px-scroll-line {
    width: 1px; height: 55px;
    background: linear-gradient(to bottom, rgba(201,169,110,.7), transparent);
    animation: drip 2.2s ease-in-out infinite;
  }
  @keyframes drip {
    0%   { transform: scaleY(0); transform-origin: top;    opacity: 1; }
    49%  { transform: scaleY(1); transform-origin: top;    opacity: 1; }
    50%  { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
    100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
  }
  @keyframes riseIn {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Nebula / orbs ── */
  .px-nebula {
    position: absolute; border-radius: 50%;
    filter: blur(90px); pointer-events: none;
  }
  .px-orb {
    position: absolute; border-radius: 50%;
    filter: blur(50px); pointer-events: none;
  }
  .px-ring {
    position: absolute; border-radius: 50%;
    border: 1px solid rgba(201,169,110,.07);
    pointer-events: none;
    animation: ringPulse var(--dur,6s) ease-in-out infinite var(--del,0s);
  }
  @keyframes ringPulse {
    0%,100% { transform: translate(-50%,-50%) scale(1);    opacity: .6; }
    50%      { transform: translate(-50%,-50%) scale(1.06); opacity: .18; }
  }

  /* ── Section text blocks ── */
  .sec-num {
    font-family: 'Playfair Display', serif;
    font-size: clamp(5rem,8vw,8rem); font-weight: 900;
    color: transparent; -webkit-text-stroke: 1px rgba(201,169,110,.1);
    line-height: 1; display: block; margin-bottom: -1.8rem;
  }
  .sec-label {
    font-size: .62rem; font-weight: 600;
    letter-spacing: .45em; text-transform: uppercase;
    color: #c9a96e; display: block; margin-bottom: 1.5rem;
  }
  .sec-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.8rem,5vw,5rem); font-weight: 700;
    line-height: 1.05; color: #f2ede6; margin-bottom: 2rem;
  }
  .sec-body {
    font-size: .95rem; line-height: 1.85;
    color: rgba(242,237,230,.45); max-width: 36ch; font-weight: 300;
  }

  /* ── Divider ── */
  .px-divider {
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(201,169,110,.2), transparent);
    position: relative; z-index: 5;
  }

  /* ── Reveal ── */
  .reveal {
    opacity: 0; transform: translateY(36px);
    transition: opacity .9s ease, transform .9s ease;
  }
  .reveal.in { opacity: 1; transform: translateY(0); }

  /* ── Firefly ── */
  .ff {
    position: absolute; width: 3px; height: 3px;
    background: #c8ff70; border-radius: 50%;
    box-shadow: 0 0 8px 3px rgba(180,255,60,.5);
  }

  /* ── Aqua particle ── */
  .particle {
    position: absolute; border-radius: 50%;
    animation: drift var(--dur,6s) ease-in infinite var(--d,0s);
  }
  @keyframes drift {
    0%   { transform: translateY(110vh) translateX(0)          scale(0); opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: .5; }
    100% { transform: translateY(-15vh)  translateX(var(--x,0px)) scale(1); opacity: 0; }
  }

  /* ── Jellyfish ── */
  .jelly-bell {
    width: 72px; height: 52px;
    background: radial-gradient(ellipse, rgba(90,200,220,.28), rgba(40,90,140,.1));
    border-radius: 50% 50% 0 0;
    border: 1px solid rgba(90,200,220,.18);
    animation: jPulse 3.2s ease-in-out infinite;
  }
  @keyframes jPulse {
    0%,100% { transform: scaleX(1)    scaleY(1); }
    50%      { transform: scaleX(1.18) scaleY(.88); }
  }

  /* ── CTA button ── */
  .px-cta {
    display: inline-flex; align-items: center; gap: 1rem;
    padding: 1.1rem 2.75rem;
    border: 1px solid rgba(201,169,110,.4);
    color: #c9a96e; font-size: .7rem; font-weight: 600;
    letter-spacing: .28em; text-transform: uppercase;
    text-decoration: none; margin-top: 3.5rem;
    position: relative; overflow: hidden;
    transition: color .4s ease;
  }
  .px-cta::before {
    content: ''; position: absolute; inset: 0;
    background: #c9a96e; transform: translateX(-102%);
    transition: transform .4s ease;
  }
  .px-cta:hover { color: #05050e; }
  .px-cta:hover::before { transform: translateX(0); }
  .px-cta span { position: relative; }

  /* ── Finale title ── */
  .finale-h {
    font-family: 'Playfair Display', serif;
    font-size: clamp(4rem,11vw,11rem); font-weight: 900;
    line-height: .92; color: #f2ede6; text-align: center;
  }
  .finale-h em {
    font-style: italic; display: block;
    color: transparent; -webkit-text-stroke: 1px rgba(201,169,110,.7);
  }

  /* ── Footer ── */
  #px-footer {
    border-top: 1px solid rgba(201,169,110,.08);
    padding: 3rem; display: flex;
    justify-content: space-between; align-items: center;
    background: #05050e;
  }
  .foot-brand {
    font-family: 'Playfair Display', serif;
    font-size: .9rem; font-weight: 400;
    letter-spacing: .2em; text-transform: uppercase;
    color: rgba(242,237,230,.22);
  }
  .foot-note { font-size: .65rem; color: rgba(242,237,230,.12); letter-spacing: .12em; }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    #px-nav { padding: 1.25rem 1.5rem; }
    .px-nav-links { display: none; }
    #px-dots { display: none; }
    .px-h1 { font-size: clamp(4rem,18vw,8rem); }
    #px-footer { flex-direction: column; gap: 1rem; text-align: center; }
  }
`;

function makeStars(container: HTMLElement, count: number, min: number, max: number) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "px-star";
    const sz = min + Math.random() * (max - min);
    s.style.cssText = `
      width:${sz}px;height:${sz}px;
      left:${Math.random() * 100}%;top:${Math.random() * 100}%;
      --lo:${0.15 + Math.random() * 0.35};
      --dur:${2 + Math.random() * 5}s;
      --del:-${Math.random() * 5}s;
    `;
    container.appendChild(s);
  }
}

export default function App() {
  useEffect(() => {
    // Inject CSS
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    // ── Stars ──
    const starContainers: Record<string, [number, number, number]> = {
      "sl-far":   [130, 0.5, 1.5],
      "sl-mid":   [80,  1.0, 2.2],
      "sl-near":  [35,  1.5, 3.5],
      "sl-flora": [55,  0.4, 1.2],
      "sl-terra": [160, 0.4, 2.5],
    };
    Object.entries(starContainers).forEach(([id, [count, min, max]]) => {
      const el = document.getElementById(id);
      if (el) makeStars(el, count, min, max);
    });

    // ── Geo column (strata) ──
    const geoCol = document.getElementById("px-geo");
    if (geoCol) {
      const bands = [
        { h: 7,  bg: "#120805" }, { h: 4,  bg: "#1e1208" },
        { h: 10, bg: "#2a1a0c" }, { h: 6,  bg: "#100c18" },
        { h: 8,  bg: "#0a1810" }, { h: 5,  bg: "#181010" },
        { h: 11, bg: "#0c0c22" }, { h: 7,  bg: "#1a0a1c" },
        { h: 9,  bg: "#0a1a0a" }, { h: 6,  bg: "#181a08" },
        { h: 8,  bg: "#0e0810" }, { h: 5,  bg: "#0a1818" },
        { h: 9,  bg: "#160c08" }, { h: 5,  bg: "#0c160c" },
      ];
      const total = bands.reduce((s, b) => s + b.h, 0);
      let y = 0;
      bands.forEach((b, i) => {
        const pct = (b.h / total) * 100;
        const d = document.createElement("div");
        d.style.cssText = `
          position:absolute;left:0;right:0;top:${y}%;height:${pct}%;
          background:${b.bg};
          ${i > 0 ? "border-top:.5px solid rgba(201,169,110,.07);" : ""}
        `;
        geoCol.appendChild(d);
        y += pct;
      });
    }

    // ── Strata lines ──
    const strataLines = document.getElementById("px-strata-lines");
    if (strataLines) {
      const cols = ["#c9a96e","#7c6fa0","#1a6b7a","#4a7860","#8a5a40","#6a3a2a","#4a6a8a"];
      for (let i = 0; i < 22; i++) {
        const d = document.createElement("div");
        const y   = 3 + (i / 22) * 94;
        const op  = 0.05 + Math.random() * 0.16;
        const th  = 0.5 + Math.random() * 1.5;
        const w   = 35 + Math.random() * 55;
        d.style.cssText = `
          position:absolute;left:50%;top:${y}%;
          width:${w}%;transform:translateX(-50%);
          height:${th}px;
          background:linear-gradient(to right,transparent,${cols[i % cols.length]},transparent);
          opacity:${op};
        `;
        strataLines.appendChild(d);
      }
    }

    // ── Fireflies ──
    const ffContainer = document.getElementById("px-fireflies");
    if (ffContainer) {
      let kf = "";
      for (let i = 0; i < 20; i++) {
        const pts = Array.from({ length: 4 }, () =>
          `${(Math.random()-0.5)*35}px,${(Math.random()-0.5)*35}px`
        );
        kf += `@keyframes ff${i}{0%,100%{transform:translate(0,0)}25%{transform:translate(${pts[0]})}50%{transform:translate(${pts[1]})}75%{transform:translate(${pts[2]})}}`;
      }
      kf += `@keyframes ffBlink{0%,100%{opacity:0}40%,60%{opacity:1}}`;
      const kfStyle = document.createElement("style");
      kfStyle.textContent = kf;
      document.head.appendChild(kfStyle);

      for (let i = 0; i < 24; i++) {
        const f = document.createElement("div");
        f.className = "ff";
        const dur = 4 + Math.random() * 6;
        const bDur = 0.8 + Math.random() * 2;
        const del = -(Math.random() * 6);
        f.style.cssText = `
          left:${15 + Math.random()*70}%;top:${10 + Math.random()*75}%;
          animation: ff${i % 20} ${dur}s ease-in-out infinite ${del}s,
                     ffBlink ${bDur}s ease-in-out infinite ${del}s;
        `;
        ffContainer.appendChild(f);
      }
    }

    // ── Wave lines (aqua) ──
    const waveWrap = document.getElementById("px-waves");
    if (waveWrap) {
      const ns = "http://www.w3.org/2000/svg";
      for (let i = 0; i < 9; i++) {
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 1440 80");
        svg.setAttribute("preserveAspectRatio", "none");
        const yp = 10 + (i / 9) * 78;
        const op = 0.022 + (i / 9) * 0.05;
        const amp = 8 + Math.random() * 18;
        const frq = 2 + Math.random() * 4;
        svg.style.cssText = `position:absolute;top:${yp}%;left:0;right:0;width:100%;height:50px;opacity:${op};overflow:visible;`;
        let d = "M-100,40 ";
        for (let x = -100; x <= 1540; x += 4) {
          const wy = 40 + amp * Math.sin((x / 1440) * Math.PI * frq * 2);
          d += `L${x},${wy} `;
        }
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "rgba(80,190,220,1)");
        path.setAttribute("stroke-width", "1");
        const anim = document.createElementNS(ns, "animateTransform");
        const dir = i % 2 === 0 ? "0;1440" : "0;-1440";
        anim.setAttribute("attributeName", "transform");
        anim.setAttribute("type", "translate");
        anim.setAttribute("values", dir);
        anim.setAttribute("dur", `${9 + i * 3}s`);
        anim.setAttribute("repeatCount", "indefinite");
        path.appendChild(anim);
        svg.appendChild(path);
        waveWrap.appendChild(svg);
      }
    }

    // ── Aqua particles ──
    const particleWrap = document.getElementById("px-particles");
    if (particleWrap) {
      const pal = [
        "rgba(90,210,255,.65)","rgba(50,140,220,.5)",
        "rgba(130,255,220,.45)","rgba(70,170,200,.55)","rgba(190,240,255,.3)",
      ];
      for (let i = 0; i < 65; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        const sz  = 1 + Math.random() * 4.5;
        const dx  = (Math.random() - 0.5) * 90;
        const dur = 5 + Math.random() * 9;
        const del = -(Math.random() * 9);
        p.style.cssText = `
          width:${sz}px;height:${sz}px;
          background:${pal[Math.floor(Math.random() * pal.length)]};
          left:${Math.random()*100}%;bottom:0;
          --dur:${dur}s;--d:${del}s;--x:${dx}px;
          filter:blur(${sz > 3 ? 0.8 : 0}px);
        `;
        particleWrap.appendChild(p);
      }
    }

    // ── Burst rays (terra) ──
    const burst = document.getElementById("px-burst");
    if (burst) {
      for (let i = 0; i < 40; i++) {
        const ray = document.createElement("div");
        const ang = (i / 40) * 360;
        const len = 250 + Math.random() * 500;
        ray.style.cssText = `
          position:absolute;top:0;left:0;
          width:1px;height:${len}px;
          background:linear-gradient(to bottom,rgba(201,169,110,.7),transparent);
          transform:rotate(${ang}deg) translateX(-50%);
          transform-origin:top center;
          opacity:${0.025 + Math.random() * 0.055};
        `;
        burst.appendChild(ray);
      }
    }

    // ── Parallax engine ──
    type LayerDef = { id: string; speed: number; rotate?: boolean; domEl?: HTMLElement | null };
    const scenes: { id: string; el?: HTMLElement | null; layers: LayerDef[] }[] = [
      {
        id: "px-cosmos",
        layers: [
          { id: "sl-far",   speed: 0.12 },
          { id: "sl-mid",   speed: 0.28 },
          { id: "sl-near",  speed: 0.48 },
          { id: "px-orb-a", speed: 0.22 },
          { id: "px-orb-b", speed: 0.38 },
          { id: "px-orb-c", speed: 0.32 },
          { id: "px-hero",  speed: 0.55 },
        ],
      },
      {
        id: "px-strata",
        layers: [
          { id: "px-strata-lines", speed: 0.18 },
          { id: "px-geo",          speed: 0.10 },
        ],
      },
      {
        id: "px-flora",
        layers: [
          { id: "sl-flora",     speed: 0.04 },
          { id: "px-moon",      speed: 0.06 },
          { id: "px-mt-far",    speed: 0.09 },
          { id: "px-mt-mid",    speed: 0.22 },
          { id: "px-tr-mid",    speed: 0.40 },
          { id: "px-tr-fg",     speed: 0.62 },
          { id: "px-fireflies", speed: 0.30 },
        ],
      },
      {
        id: "px-aqua",
        layers: [
          { id: "px-waves", speed: 0.12 },
          { id: "px-jelly", speed: 0.28 },
        ],
      },
      {
        id: "px-terra",
        layers: [
          { id: "sl-terra",  speed: 0.18 },
          { id: "px-burst",  speed: 0.04, rotate: true },
        ],
      },
    ];
    scenes.forEach(s => {
      s.el = document.getElementById(s.id);
      s.layers.forEach(l => { l.domEl = document.getElementById(l.id); });
    });

    let rafPending = false;

    function tick() {
      rafPending = false;
      const wh = window.innerHeight;
      scenes.forEach(s => {
        if (!s.el) return;
        const rect = s.el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > wh) return;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / (rect.height - wh)));
        s.layers.forEach(l => {
          if (!l.domEl) return;
          if (l.rotate) {
            l.domEl.style.transform = `translate(-50%,-50%) rotate(${progress * 18}deg)`;
          } else {
            l.domEl.style.transform = `translateY(${scrolled * l.speed}px)`;
          }
        });
        if (s.id === "px-terra") {
          const glow = document.getElementById("px-nova-glow");
          if (glow) glow.style.transform = `translate(-50%,-50%) scale(${0.6 + progress * 1.6})`;
        }
      });
      // Update dots
      const dots = document.querySelectorAll(".px-dot");
      dots.forEach(dot => {
        const tid = (dot as HTMLElement).dataset.t;
        const el = tid ? document.getElementById(tid) : null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        dot.classList.toggle("on", r.top < wh * 0.55 && r.bottom > wh * 0.45);
      });
    }

    function onScroll() {
      if (!rafPending) { rafPending = true; requestAnimationFrame(tick); }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    tick();

    // ── Scroll reveal ──
    const revObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const delay = parseInt((e.target as HTMLElement).dataset.d ?? "0");
        setTimeout(() => e.target.classList.add("in"), delay);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));

    // ── Custom cursor ──
    let mx = -200, my = -200, rx = -200, ry = -200;
    const cur  = document.getElementById("px-cursor");
    const ring = document.getElementById("px-ring");

    function onMouseMove(e: MouseEvent) {
      mx = e.clientX; my = e.clientY;
      if (cur)  { cur.style.left  = mx + "px"; cur.style.top  = my + "px"; }
    }
    function animRing() {
      rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
      if (ring) { ring.style.left = rx + "px"; ring.style.top = ry + "px"; }
      requestAnimationFrame(animRing);
    }
    document.addEventListener("mousemove", onMouseMove);
    animRing();

    document.querySelectorAll("a").forEach(a => {
      a.addEventListener("mouseenter", () => {
        if (cur)  { cur.style.width  = "18px"; cur.style.height = "18px"; }
        if (ring) { ring.style.width = "50px"; ring.style.height = "50px"; }
      });
      a.addEventListener("mouseleave", () => {
        if (cur)  { cur.style.width  = "10px"; cur.style.height = "10px"; }
        if (ring) { ring.style.width = "34px"; ring.style.height = "34px"; }
      });
    });

    // ── Dot nav ──
    document.querySelectorAll(".px-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        const t = (dot as HTMLElement).dataset.t;
        const el = t ? document.getElementById(t) : null;
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    });

    // ── Smooth anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener("click", e => {
        const t = document.querySelector((a as HTMLAnchorElement).getAttribute("href")!);
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
      });
    });

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousemove", onMouseMove);
      revObs.disconnect();
    };
  }, []);

  return (
    <div style={{ background: "#05050e", color: "#f2ede6", fontFamily: "'Outfit', sans-serif" }}>

      {/* Cursor */}
      <div id="px-cursor" />
      <div id="px-ring"   />

      {/* Nav */}
      <nav id="px-nav">
        <div className="px-logo">Parallax</div>
        <ul className="px-nav-links">
          <li><a href="#px-cosmos">Cosmos</a></li>
          <li><a href="#px-strata">Strata</a></li>
          <li><a href="#px-flora">Flora</a></li>
          <li><a href="#px-aqua">Aqua</a></li>
          <li><a href="#px-terra">Terra</a></li>
        </ul>
      </nav>

      {/* Progress dots */}
      <div id="px-dots">
        {["px-cosmos","px-strata","px-flora","px-aqua","px-terra"].map(t => (
          <div key={t} className="px-dot" data-t={t} />
        ))}
      </div>

      {/* ════════════════════════════════
          SECTION 1 — COSMOS
          ════════════════════════════════ */}
      <div className="px-scene" id="px-cosmos">
        <div className="px-pin" style={{ background: "radial-gradient(ellipse at 62% 40%, #0f0828 0%, #05050e 70%)" }}>

          {/* Stars */}
          <div className="star-layer" id="sl-far"  style={{ opacity: 0.5 }} />
          <div className="star-layer" id="sl-mid"  style={{ opacity: 0.7 }} />
          <div className="star-layer" id="sl-near" style={{ opacity: 0.9 }} />

          {/* Nebulae */}
          <div className="px-nebula" style={{ width:700,height:500,background:"radial-gradient(ellipse,rgba(74,28,100,.55),transparent)",top:"5%",left:"55%" }} />
          <div className="px-nebula" style={{ width:550,height:550,background:"radial-gradient(ellipse,rgba(20,55,100,.5),transparent)",top:"22%",left:"3%" }} />
          <div className="px-nebula" style={{ width:320,height:320,background:"radial-gradient(ellipse,rgba(100,45,20,.35),transparent)",bottom:"14%",right:"14%" }} />

          {/* Orbs */}
          <div className="px-orb" id="px-orb-a" style={{ width:280,height:280,background:"radial-gradient(circle,rgba(70,30,100,.55),transparent)",top:"18%",left:"11%" }} />
          <div className="px-orb" id="px-orb-b" style={{ width:200,height:200,background:"radial-gradient(circle,rgba(20,60,100,.6),transparent)",bottom:"20%",right:"17%" }} />
          <div className="px-orb" id="px-orb-c" style={{ width:140,height:140,background:"radial-gradient(circle,rgba(201,169,110,.25),transparent)",top:"56%",left:"62%" }} />

          {/* Concentric rings */}
          <div className="px-ring" style={{ width:500,height:500,left:"50%",top:"50%","--dur":"7s","--del":"0s" } as CSSProperties} />
          <div className="px-ring" style={{ width:700,height:700,left:"50%",top:"50%","--dur":"9s","--del":"1.5s" } as CSSProperties} />
          <div className="px-ring" style={{ width:960,height:960,left:"50%",top:"50%","--dur":"11s","--del":"3s",borderColor:"rgba(201,169,110,.04)" } as CSSProperties} />

          {/* Hero text */}
          <div id="px-hero" style={{ position:"relative",zIndex:10,textAlign:"center",pointerEvents:"none",userSelect:"none" }}>
            <div className="px-eyebrow">A Descent Through Depth</div>
            <h1 className="px-h1">
              BEYOND<em>HORIZON</em>
            </h1>
            <p className="px-sub">Scroll to journey through layers of the unseen</p>
          </div>

          {/* Scroll hint */}
          <div className="px-scroll-hint">
            <div className="px-scroll-line" />
            <span>Scroll</span>
          </div>
        </div>
      </div>

      <div className="px-divider" />

      {/* ════════════════════════════════
          SECTION 2 — STRATA
          ════════════════════════════════ */}
      <div className="px-scene" id="px-strata">
        <div className="px-pin" style={{ background:"#070714" }}>

          {/* Geological column — left */}
          <div id="px-geo" style={{ position:"absolute",top:0,left:0,bottom:0,width:"47%",overflow:"hidden" }} />

          {/* Strata lines */}
          <div id="px-strata-lines" style={{ position:"absolute",inset:0,pointerEvents:"none" }} />

          {/* Text — right */}
          <div style={{ position:"relative",zIndex:10,padding:"4rem",marginLeft:"auto",width:"53%",maxWidth:600 }}>
            <span className="sec-num reveal" data-d="0">01</span>
            <span className="sec-label reveal" data-d="100">Earth · Strata</span>
            <h2 className="sec-title reveal" data-d="200">Layers of<br/>Ancient Time</h2>
            <p className="sec-body reveal" data-d="350">
              Every layer tells a story written over millennia. Rock strata record
              the planet&rsquo;s autobiography — a slow accumulation of pressure, heat,
              and time compressed into visible bands of color and texture.
            </p>
          </div>
        </div>
      </div>

      <div className="px-divider" />

      {/* ════════════════════════════════
          SECTION 3 — FLORA
          ════════════════════════════════ */}
      <div className="px-scene xl" id="px-flora">
        <div className="px-pin" style={{ background:"#060c08",display:"flex",alignItems:"center",paddingLeft:"clamp(2rem,8vw,7rem)" }}>

          {/* Sky */}
          <div style={{ position:"absolute",inset:0,background:"linear-gradient(180deg,#08160a 0%,#0c1e0e 40%,#10260f 100%)" }} />

          {/* Stars */}
          <div className="star-layer" id="sl-flora" style={{ opacity:0.45 }} />

          {/* Moon */}
          <div id="px-moon" style={{ position:"absolute",top:"10%",right:"22%",width:70,height:70,borderRadius:"50%",background:"radial-gradient(circle at 38% 38%,#f2ede6,#c9a96e 80%)",boxShadow:"0 0 50px rgba(201,169,110,.28)",filter:"blur(.6px)" }} />

          {/* Mountains — far */}
          <svg id="px-mt-far" viewBox="0 0 1440 360" preserveAspectRatio="none"
            style={{ position:"absolute",bottom:"30%",left:0,width:"100%",height:"auto",opacity:0.35 }}>
            <path d="M0,360 L100,180 L220,270 L340,110 L460,230 L580,70 L700,200 L820,90 L940,210 L1060,130 L1180,250 L1300,150 L1440,280 L1440,360Z" fill="#0a1e0a"/>
          </svg>

          {/* Mountains — mid */}
          <svg id="px-mt-mid" viewBox="0 0 1440 360" preserveAspectRatio="none"
            style={{ position:"absolute",bottom:"22%",left:0,width:"100%",height:"auto",opacity:0.65 }}>
            <path d="M0,360 L160,210 L290,310 L410,150 L530,270 L660,90 L790,230 L900,140 L1020,260 L1140,170 L1260,290 L1380,210 L1440,240 L1440,360Z" fill="#0d2812"/>
          </svg>

          {/* Trees — mid */}
          <svg id="px-tr-mid" viewBox="0 0 1440 480" preserveAspectRatio="none"
            style={{ position:"absolute",bottom:"7%",left:0,width:"100%",height:"auto",opacity:0.8 }}>
            <g fill="#08180a">
              {[[60,270,140],[160,220,260],[320,295,400],[450,245,550],[610,285,690],
                [750,235,850],[910,260,1000],[1060,240,1160],[1220,270,1320],[1360,250,1440]]
                .map(([x1,y,x2], i) => (
                  <polygon key={i} points={`${x1},480 ${(x1+x2)/2},${y} ${x2},480`}/>
                ))}
            </g>
          </svg>

          {/* Trees — fg */}
          <svg id="px-tr-fg" viewBox="0 0 1440 560" preserveAspectRatio="none"
            style={{ position:"absolute",bottom:0,left:0,width:"100%",height:"auto" }}>
            <g fill="#040d05">
              {[[0,320,110],[70,265,210],[220,290,400],[370,255,550],[540,318,720],
                [720,262,900],[880,298,1070],[1080,270,1260],[1260,305,1440]]
                .map(([x1,y,x2], i) => (
                  <polygon key={i} points={`${x1},560 ${(x1+x2)/2},${y} ${x2},560`}/>
                ))}
              <rect x="0" y="550" width="1440" height="20" />
            </g>
          </svg>

          {/* Fireflies */}
          <div id="px-fireflies" style={{ position:"absolute",inset:0,pointerEvents:"none" }} />

          {/* Text */}
          <div style={{ position:"relative",zIndex:10,maxWidth:460 }}>
            <span className="sec-num reveal" data-d="0">02</span>
            <span className="sec-label reveal" data-d="100">Nature · Flora</span>
            <h2 className="sec-title reveal" data-d="200">Where Silence<br/>Grows Tall</h2>
            <p className="sec-body reveal" data-d="350">
              In the hours before dawn, the forest breathes. Ancient trees stand
              as witnesses to centuries unseen — their roots deeper than memory,
              their canopy a cathedral of living darkness.
            </p>
          </div>
        </div>
      </div>

      <div className="px-divider" />

      {/* ════════════════════════════════
          SECTION 4 — AQUA
          ════════════════════════════════ */}
      <div className="px-scene" id="px-aqua">
        <div className="px-pin" style={{ background:"#030812",display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:"clamp(2rem,8vw,7rem)" }}>

          {/* Water gradient */}
          <div style={{ position:"absolute",inset:0,background:"linear-gradient(180deg,#030a15 0%,#040d1e 50%,#030810 100%)" }} />

          {/* Surface shimmer */}
          <div style={{ position:"absolute",top:0,left:0,right:0,height:180,background:"linear-gradient(180deg,rgba(15,55,90,.3),transparent)" }} />

          {/* Waves */}
          <div id="px-waves" style={{ position:"absolute",inset:0,pointerEvents:"none" }} />

          {/* Particles */}
          <div id="px-particles" style={{ position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none" }} />

          {/* Jellyfish */}
          <div id="px-jelly" style={{ position:"absolute",left:"16%",top:"26%" }}>
            <div className="jelly-bell" />
            <div style={{ display:"flex",justifyContent:"center",gap:5,marginTop:3,opacity:0.7 }}>
              {[55,75,45,85,60,50].map((h,i) => (
                <div key={i} style={{ width:1,height:h,background:"linear-gradient(to bottom,rgba(90,210,230,.4),transparent)" }}/>
              ))}
            </div>
          </div>

          {/* Text */}
          <div style={{ position:"relative",zIndex:10,textAlign:"right",maxWidth:480 }}>
            <span className="sec-num reveal" data-d="0">03</span>
            <span className="sec-label reveal" data-d="100" style={{ textAlign:"right" }}>Ocean · Abyss</span>
            <h2 className="sec-title reveal" data-d="200" style={{ textAlign:"right" }}>
              Pressure &amp;<br/>Silence Below
            </h2>
            <p className="sec-body reveal" data-d="350" style={{ marginLeft:"auto",textAlign:"right" }}>
              At depth, color bleeds from the world. Only blue remains, then
              darkness absolute. Bioluminescent creatures trace their own
              constellations through the void below the thermocline.
            </p>
          </div>
        </div>
      </div>

      <div className="px-divider" />

      {/* ════════════════════════════════
          SECTION 5 — TERRA (finale)
          ════════════════════════════════ */}
      <div className="px-scene" id="px-terra">
        <div className="px-pin" style={{ background:"#05050e",display:"flex",alignItems:"center",justifyContent:"center" }}>

          {/* Space bg */}
          <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at center,#0c0820 0%,#05050e 65%)" }} />

          {/* Stars */}
          <div className="star-layer" id="sl-terra" style={{ opacity:0.65 }} />

          {/* Burst */}
          <div id="px-burst" style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none" }} />

          {/* Glow */}
          <div id="px-nova-glow" style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,169,110,.07),transparent 65%)",pointerEvents:"none" }} />

          {/* Content */}
          <div style={{ position:"relative",zIndex:10,textAlign:"center" }}>
            <div className="reveal" data-d="0">
              <span className="sec-label" style={{ textAlign:"center",marginBottom:"1.5rem" }}>Terra · Finale</span>
            </div>
            <h2 className="finale-h reveal" data-d="150">
              The Journey<em>Continues</em>
            </h2>
            <p className="sec-body reveal" data-d="300" style={{ margin:"2rem auto",textAlign:"center" }}>
              Every end is a new depth to plumb, a new horizon to chase.
              The universe is not empty — it is full of unseen layers
              waiting to be discovered.
            </p>
            <div className="reveal" data-d="480">
              <a href="#px-cosmos" className="px-cta">
                <span>Begin Again</span>
                <span>↑</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer id="px-footer">
        <div className="foot-brand">Parallax · 2024</div>
        <div className="foot-note">A journey through depth</div>
      </footer>

    </div>
  );
}
