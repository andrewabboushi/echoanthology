/* The page of one stop on the path, shared by the five buildings. A building keeps its own stages, drawings and save;
   it hands them over with Stop.home({...}) and this file draws the page, its one line of directions and the stage 12 card. */
"use strict";
const Stop = (() => {
  const el = id => document.getElementById(id), N = Path.NEED;
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>';
  /* the building's page, once per id: what the finished part is called, and the line when it is done */
  const READY = { science: "The lamp is ready", engineering: "The motor and gears are ready", math: "The timing is set", tech: "The signal is set", "robot-lab": "Everything is ready to deliver" };
  let O = null;
  if (window.parent && window.parent !== window) window.parent.postMessage({ bay: "here" }, "*");
  const got = i => !!O.ST.stars[i], count = (a, b) => { let n = 0; for (let i = a; i < b; i++) if (got(i)) n++; return n; };
  const locked = i => i > 0 && !got(i - 1), at = () => Path.STOPS.findIndex(s => s.id === O.id);
  /* the Bay listens for these; on its own, a building's page goes back by link */
  function bay(what) { if (window.parent && window.parent !== window) window.parent.postMessage({ bay: what, from: O.id }, "*"); else location.href = "../index.html"; }

  function line() {
    const L = Path.look(), k = at(), me = L.stops[k], next = L.stops[k + 1], n = count(0, N), left = N - n, x = count(N, Path.ALL);
    if (!me.open) return { t: `The fog is still here. ${Path.why(O.id, L)}`, fog: 1 };
    if (left) { const m = `Finish ${left} ${n ? "more " : ""}${left === 1 ? "stage" : "stages"} `;
      return { t: m + (!next ? (L.stops.slice(0, 4).every(s => s.done) ? "to relight the lighthouse." : "to get the new light delivered.") : next.open ? `to help ${me.who} finish ${me.part}.` : `to clear the fog from ${next.the}.`), go: firstOpen() }; }
    if (x < Path.ALL - N) return { t: `${READY[O.id]}. ${x ? "Keep going deeper" : "Six extra stages go deeper"}, whenever you like.`, go: firstOpen() };
    return { t: me.stars < Path.ALL * 3 ? "Every stage finished! Play any of them again to win more stars." : `Every stage and every star. ${me.who} is amazed!` };
  }
  const firstOpen = () => { for (let i = 0; i < Path.ALL; i++) if (!got(i)) return i; return -1; };

  function home(o) {
    O = o; O.ST.stars = Path.clean(O.ST.stars, Path.ALL); const L = line(), n = count(0, N), now = L.fog ? -1 : firstOpen(), me = Path.STOPS[at()];
    const stage = i => { const s = O.ST.stars[i] || 0, shut = !!L.fog || locked(i); return `<li><button type="button" class="sp-s${s ? " ok" : ""}${i === now ? " now" : ""}" data-i="${i}" ${shut ? "disabled" : ""} aria-label="Stage ${i + 1}, ${O.LV[i].n}${s ? `, finished with ${s} ${s === 1 ? "star" : "stars"}` : i === now ? ", next" : ", not open yet"}"><b>${s ? TICK : i + 1}</b>${O.LV[i].n}${s ? `<i aria-hidden="true">${"★".repeat(s)}</i>` : ""}</button></li>`; };
    const world = w => `<section style="--c:${O.W[w].c}"><h2>${O.W[w].n}</h2><ol>${[0, 1, 2].map(k => stage(w * 3 + k)).join("")}</ol></section>`;
    const deep = n < N ? "Two extra worlds. They open after stage 12." : "Two extra worlds, whenever you like.";
    el("home").className = "sp"; el("home").innerHTML = `<header class="sp-bar"><button type="button" class="sp-back" id="spBack">‹ Back to<br> the Bay</button>
      <div class="sp-next"><div class="sp-who" aria-hidden="true"><svg viewBox="0 0 120 140">${O.guide}</svg></div><div><h1>${O.name}</h1><p id="spLine">${L.t}</p></div>${L.go >= 0 ? `<button type="button" class="sp-go" id="spGo">Play</button>` : ""}</div>
      <div class="sp-ring" role="img" aria-label="${n} of 12 stages finished, ${O.total()} stars">${lampRing(Array.from({ length: N }, (_, i) => ({ col: me.col, k: got(i) ? 1 : 0 })), STAR + `<text x="50" y="76">${O.total()}</text>`)}</div></header>
      <main class="sp-main"><div class="sp-w">${[0, 1, 2, 3].map(world).join("")}</div><p class="sp-more"><b>Go deeper</b> <small>${deep}</small></p><div class="sp-w">${world(4)}${world(5)}</div>
      <div id="spExtra"></div><div class="sp-foot"><button type="button" id="mute">Sound: ${O.ST.mute ? "off" : "on"}</button></div></main>`;
    el("spBack").onclick = () => bay("home"); if (el("spGo")) el("spGo").onclick = () => { O.snd("click"); O.start(L.go); };
    el("home").querySelectorAll("[data-i]").forEach(b => b.onclick = () => { O.snd("click"); O.start(+b.dataset.i); });
    el("mute").onclick = () => { O.ST.mute = !O.ST.mute; O.save(); el("mute").textContent = "Sound: " + (O.ST.mute ? "off" : "on"); O.snd("click"); };
    if (O.extra) O.extra(el("spExtra"));
    el("home").hidden = false; el("play").hidden = true; el("win").hidden = true;
  }

  /* the same building open in a second window: take over the stars it saves, so an older copy never overwrites newer ones */
  addEventListener("storage", e => { if (!O || e.key !== Path.STOPS[at()].key) return; const s = Path.read(e.key); O.ST.stars = Path.clean(s && s.stars, Path.ALL); if (!el("home").hidden) O.home(); });

  /* the win card: was = Stop.before() taken before the stars were saved */
  const before = () => ({ path: count(0, N) === N, w: O.W.map((_, w) => [0, 1, 2].every(k => got(w * 3 + k))) });
  let opened = false;
  function after(was, cur) {
    const k = at(), w = Math.floor(cur / 3), L = Path.look(), next = L.stops[k + 1]; opened = !was.path && count(0, N) === N; let say = "";
    if (!was.w[w] && [0, 1, 2].every(j => got(w * 3 + j))) say = `New badge: ${O.W[w].b}! `;
    el("winMap").hidden = false;
    if (opened) {
      const h = el("win").querySelector("h2"); h.dataset.t = h.dataset.t || h.textContent; h.textContent = READY[O.id] + "!";
      say += L.all ? "All five parts are done. It is time to light the lighthouse!" : next && !L.stops[k + 1].any ? `The fog is lifting from ${next.the}.` : "That is one more part of the new light.";
      el("winMap").textContent = "Keep going here"; el("winNext").textContent = L.all ? "Light the lighthouse" : "See what opened";
    } else { const last = cur >= Path.ALL - 1; el("winMap").textContent = "All stages"; el("winMap").hidden = last; el("winNext").textContent = last ? "All stages" : "Next stage →"; }
    el("winNews").textContent = say;
  }
  function begin() { opened = false; const h = el("win").querySelector("h2"); if (h.dataset.t) h.textContent = h.dataset.t; el("winNews").textContent = ""; }
  function winNext(cur) { O.snd("click"); if (opened) bay("opened"); else if (cur < Path.ALL - 1) O.start(cur + 1); else O.home(); }
  function winMap() { O.snd("click"); if (opened) O.start(N); else O.home(); }
  /* a link to one stage: play it if it is open, else stay on this page and say why */
  function link(hash) {
    const m = /^#level-(\d+)$/.exec(hash); if (!m) return; const i = m[1] - 1; if (!O.LV[i] || i >= Path.ALL) return; const L = Path.look();
    if (L.stops[at()].open && !locked(i)) return setTimeout(() => O.start(i));
    if (L.stops[at()].open) el("spLine").textContent = `${O.LV[i].n} is stage ${i + 1}. Next up here is stage ${firstOpen() + 1}, ${O.LV[firstOpen()].n}.`;
  }
  const num = i => i < N ? `${i + 1} of ${N}` : i + 1;
  return { home, before, after, begin, winNext, winMap, link, num, locked };
})();
