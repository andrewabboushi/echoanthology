/* The story path: which buildings are open, worked out from the stars already saved.
   Nothing here writes to a building's save, so old saves need no converting and nothing that opened can close again.
   Used by the Bay (index.html), the five buildings (path/stop.js), the Schoolhouse, the Launch Pad and The Garage. */
"use strict";
const Path = (() => {
  const NEED = 12, ALL = 18, KEY = "story1";
  const STOPS = [
    { id: "science", n: "Science Dome", the: "the Science Dome", key: "scienceDome1", who: "Fizz", col: "#7b5cff", part: "the lamp" },
    { id: "engineering", n: "Build Yard", the: "the Build Yard", key: "buildYard1", who: "Gizmo", col: "#ff9f1c", part: "the motor and gears" },
    { id: "math", n: "Number Peaks", the: "Number Peaks", key: "numberPeaks2", who: "Numi", col: "#f4555a", part: "the timing" },
    { id: "tech", n: "Tech Tower", the: "Tech Tower", key: "techTower1", who: "Pixel", col: "#22a9dc", part: "the signal" },
    { id: "robot-lab", n: "Robot Lab", the: "the Robot Lab", key: "robotAcademy2", old: "robotAcademy", who: "Bolt", col: "#f2b705", part: "the delivery" }
  ];
  const PRIZES = [{ id: "launch-pad", n: "Launch Pad", the: "the Launch Pad", key: "expeditions1" }, { id: "garage", n: "The Garage", the: "The Garage", key: "garage1" }];
  const isO = v => !!v && typeof v === "object" && !Array.isArray(v);
  const store = () => { try { return window.localStorage; } catch (e) { return null; } };
  function read(key, st) { try { const o = JSON.parse((st || store()).getItem(key) || "null"); return isO(o) ? o : null; } catch (e) { return null; } }
  /* stars per stage as whole numbers 1 to 3; anything odd in the save is ignored */
  function stars(o, max) { const z = {}; if (isO(o)) for (const k in o) if (/^\d{1,2}$/.test(k) && +k < max) { const n = Math.round(+o[k]); if (n >= 1) z[+k] = Math.min(3, n); } return z; }
  const sum = z => Object.values(z).reduce((a, b) => a + b, 0);

  function look(st) {
    const story = read(KEY, st) || {}, seen = isO(story.seen) ? story.seen : {};
    const stops = STOPS.map(s => {
      const o = read(s.key, st), z = stars(o ? o.stars : s.old ? read(s.old, st) : null, ALL);
      let n = 0; for (let i = 0; i < NEED; i++) if (z[i]) n++;
      return { ...s, name: s.n, z, stars: sum(z), n, left: NEED - n, any: Object.keys(z).length > 0, done: n === NEED, open: false };
    });
    stops.forEach((s, i) => s.open = !i || s.any || stops[i - 1].done);
    const all = stops.every(s => s.done), next = stops.findIndex(s => !s.done), grad = !!(all && seen.grad);
    const prizes = PRIZES.map(p => { const o = read(p.key, st) || {}, z = stars(o.stars, p.id === "garage" ? 36 : 30), begun = Object.values(isO(o.prog) ? o.prog : {}).some(q => isO(q) && Array.isArray(q.d) && q.d.length); return { ...p, name: p.n, stars: sum(z), any: sum(z) > 0 || begun, open: grad || sum(z) > 0 || begun }; });
    return { stops, prizes, seen, all, grad, next, stars: stops.concat(prizes).reduce((a, s) => a + s.stars, 0) };
  }
  /* is a place (hub id) open? Places off the path always are. */
  function open(id, L) { L = L || look(); const s = L.stops.concat(L.prizes).find(s => s.id === id); return s ? s.open : true; }
  /* the next story moment the user has earned but not seen: "intro", "part0".."part3", "grad" or null.
     The opening always comes first, once, whatever stars are saved. */
  function due(L) {
    L = L || look(); if (!L.seen.intro && !L.seen.grad) return "intro"; if (L.all) return L.seen.grad ? null : "grad";
    const won = L.stops.map((s, i) => s.done && i < 4 && !L.seen["part" + i] ? i : -1).filter(i => i >= 0);
    return won.length ? "part" + won[won.length - 1] : null;
  }
  function mark(what, st) { st = st || store(); const o = read(KEY, st) || {}, L = look(st); o.seen = isO(o.seen) ? o.seen : {}; o.seen[what] = 1; o.seen.intro = 1; L.stops.forEach((s, i) => { if (s.done && i < 4) o.seen["part" + i] = 1; }); try { st.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  const stages = n => n + (n === 1 ? " stage" : " stages");
  /* what clears the fog from a closed place, in words */
  function why(id, L) {
    L = L || look(); const i = L.stops.findIndex(s => s.id === id);
    if (i > 0) { const p = L.stops[i - 1]; return p.open ? `${p.any ? `Finish ${p.left} more` : "Finish 12"} ${p.left === 1 ? "stage" : "stages"} in ${p.the} to clear this fog.` : `This is stop ${i + 1}. Your next stop is ${L.stops[L.next].the}.`; }
    return L.all ? "Switch the lighthouse on to open this." : "This opens when the lighthouse is lit again.";
  }
  return { NEED, ALL, KEY, STOPS, PRIZES, clean: stars, look, open, due, mark, why, stages, read };
})();
if (typeof module !== "undefined") module.exports = Path;
