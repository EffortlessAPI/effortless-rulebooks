// South Park Street (see index.html). The facts come from the town model (GET /api/sdlaf); plan.js works out who lives
// with whom and who goes to which school; this file draws the street and runs the day: nothing is stored, and nothing
// about the facts is decided here. A change to the town (any tab, the graph beside this page) is picked up within a
// couple of seconds and the people walk to their new places.
(function () {
  const SVG = 'http://www.w3.org/2000/svg';
  const $ = (id) => document.getElementById(id);
  const mk = (name, attrs = {}, parent) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (parent) parent.append(e); return e; };
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const engine = () => localStorage.getItem('erb.backend') || '';
  const say = (text) => { $('message').textContent = text || ''; };

  // ---------------------------------------------------------------------------------------------- the day
  // u is the day, from 0 to 1. The clock runs unevenly (the night is short), so the day is a list of (u, hour) points.
  const CLOCK = [[0, 6.5], [0.10, 7], [0.30, 8.5], [0.55, 15], [0.75, 16.5], [1, 30.5]];
  const GO = 0.10, ARRIVE = 0.285, IN_CLASS = 0.30, BELL = 0.55, HOME_BY = 0.75;
  const hourOf = (u) => { for (let i = 1; i < CLOCK.length; i++) if (u <= CLOCK[i][0]) { const [u0, h0] = CLOCK[i - 1], [u1, h1] = CLOCK[i]; return h0 + ((u - u0) / (u1 - u0)) * (h1 - h0); } return CLOCK.at(-1)[1]; };
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const phaseOf = (u) => (u < GO ? 'Waking up' : u < IN_CLASS ? 'Heading to school' : u < BELL ? 'At school' : u < HOME_BY ? 'Heading home' : 'Evening at home');
  const SKY = [[0, '#142041'], [5, '#142041'], [6.5, '#f4a96b'], [8, '#8ecbff'], [16, '#8ecbff'], [17.8, '#f19a6e'], [19.3, '#142041'], [24, '#142041']];
  const mix = (a, b, f) => { const c = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [x, y] = [c(a), c(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(',')})`; };
  const skyOf = (hour) => { const h = hour % 24; for (let i = 1; i < SKY.length; i++) if (h <= SKY[i][0]) return mix(SKY[i - 1][1], SKY[i][1], (h - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0])); return SKY.at(-1)[1]; };

  // ---------------------------------------------------------------------------------------------- the street
  // People stand with their feet on the lawn's edge and the sidewalk: a head is 17 above the body's 45 below the middle of it.
  const H = 368, WALK_Y = 256, CURB_Y = 258, LANE_Y = 330, LAWN_Y = 252, DOOR_Y = 250, PARK_Y = 276, HOUSE_TOP = 154, FLOOR_Y = 204, UP_Y = 180, DOWN_Y = 227, INSIDE = 0.7, IN_X = 36;
  const PALETTE = ['#f2b8a2', '#a9d3ff', '#c9e4a3', '#f7e08a', '#d9b8f0', '#9fe0d6'];
  let plan = null, L = null, playing = true, fast = false, speed = 4, u = 0.05, day = 1, last = 0;
  const people = new Map();          // id -> { g, cur: {x, y}, lit }
  let buses = [];                    // one per big school
  const wasBig = new Map();          // school id -> was it big when the street was last drawn (the neon sign flickers when that changes)
  const flickering = new Map();      // school id -> { on, at }: a flicker that began at `at` (performance.now())

  const polyLength = (poly) => poly.slice(1).reduce((n, p, i) => n + Math.hypot(p.x - poly[i].x, p.y - poly[i].y), 0);
  function along(poly, f) {
    let left = clamp01(f) * polyLength(poly);
    for (let i = 1; i < poly.length; i++) {
      const d = Math.hypot(poly[i].x - poly[i - 1].x, poly[i].y - poly[i - 1].y);
      if (left <= d || i === poly.length - 1) { const k = d ? Math.min(1, left / d) : 1; return { x: poly[i - 1].x + (poly[i].x - poly[i - 1].x) * k, y: poly[i - 1].y + (poly[i].y - poly[i - 1].y) * k }; }
      left -= d;
    }
    return poly.at(-1);
  }

  // A route for a bus: the points it visits in order (a point with a `key` is a stop with people getting on or off), driven between
  // u0 and u1. Every stop takes the same time, the drives take as long as their length.
  function route(points, u0, u1) {
    const DWELL = 170;
    const raw = points.slice(1).reduce((n, p, i) => n + Math.abs(p.x - points[i].x), 0) + points.filter((p) => p.dwell).length * DWELL;
    const scale = (u1 - u0) / (raw || 1);
    const frames = [{ u: u0, x: points[0].x }], dwells = new Map();
    let t = u0;
    points.forEach((p, i) => {
      if (i) { t += Math.abs(p.x - points[i - 1].x) * scale; frames.push({ u: t, x: p.x }); }
      if (p.dwell) { const a = t; t += DWELL * scale; frames.push({ u: t, x: p.x }); dwells.set(p.key, [a, t]); }
    });
    return { frames, dwells, x(at) { if (at <= frames[0].u) return frames[0].x; for (let i = 1; i < frames.length; i++) if (at <= frames[i].u) { const [a, b] = [frames[i - 1], frames[i]]; return b.u === a.u ? b.x : a.x + ((at - a.u) / (b.u - a.u)) * (b.x - a.x); } return frames.at(-1).x; } };
  }

  // A school becoming big or small is staged, so it reads in order. Becoming small: the BIG sign flickers out first (the building is
  // still big), and then the building is small. Becoming big: the building grows first, and then the neon sign flickers on. `visualBig`
  // is how big a school is drawn; the plan's `big` (the town's answer) is what the lists and the bus's reasons say at once.
  const GROW_MS = 700;
  const staging = new Map(), seenBig = new Map(), stageTimers = new Map();
  function watchBig() {
    const now = performance.now();
    for (const s of plan.schools) {
      const was = seenBig.get(s.id);
      if (was !== undefined && was !== s.big) {
        staging.set(s.id, { kind: s.big ? 'up' : 'down', at: now });
        for (const t of stageTimers.get(s.id) || []) clearTimeout(t);
        const again = () => { if (plan && L) { layout(); drawStatic(); syncPeople(); notes(); } };
        stageTimers.set(s.id, (s.big ? [GROW_MS + 20, GROW_MS + FLICKER_MS + 40] : [FLICKER_MS + 40]).map((ms) => setTimeout(again, ms)));
      }
      seenBig.set(s.id, s.big);
    }
  }
  function visualBig(id, planBig) {
    const st = staging.get(id), e = st ? performance.now() - st.at : Infinity;
    if (st?.kind === 'down') { if (e < FLICKER_MS) return true; staging.delete(id); return false; }
    if (st?.kind === 'up' && e >= GROW_MS + FLICKER_MS) staging.delete(id);
    return planBig;
  }

  function layout() {
    // A child whose parents live apart may be at either house: each has a place for them (a guest where they do not live by default),
    // and which house they are at is chosen at random whenever the street is laid out and at every new day.
    const guests = plan.households.map(() => []);
    for (const [child, idx] of Object.entries(plan.shared)) for (const i of idx.slice(1)) guests[i].push(child);
    const houses = plan.households.map((h, i) => ({ ...h, guests: guests[i], w: Math.max(120, (h.members.length + guests[i].length) * 38 + 30) }));
    let x = 40;
    houses.forEach((h, i) => { const all = [...h.members, ...h.guests]; h.i = i; h.x = x; h.cx = x + h.w / 2; x += h.w + 30; h.spots = Object.fromEntries(all.map((m, j) => [m, { x: h.cx + (j - (all.length - 1) / 2) * Math.min(38, (h.w - 30) / Math.max(1, all.length)), y: LAWN_Y }])); });
    x += 40;
    // The street's other structures, in the cast's order: a school has a playground beside it, a plain building has none.
    watchBig();
    const schoolOf = new Map(plan.schools.map((s) => [s.id, { ...s, big: visualBig(s.id, s.big) }]));      // a school is as big as it is drawn: see `visualBig`
    const structures = plan.structures.map((st) => (st.kind === 'school'
      ? { ...schoolOf.get(st.id), kind: 'school', w: schoolOf.get(st.id).big ? Math.max(230, schoolOf.get(st.id).students.length * 36 + 50) + 110 : Math.max(190, schoolOf.get(st.id).students.length * 36 + 50), play: schoolOf.get(st.id).big ? 150 : 100 }
      : { ...st, w: 190, play: 0 }));
    for (const st of structures) { st.x = x; st.cx = x + st.w / 2; x += st.w + (st.play ? st.play + 10 : 0) + 40; }
    const schools = structures.filter((st) => st.kind === 'school'), buildings = structures.filter((st) => st.kind !== 'school');
    schools.forEach((s) => { s.spots = Object.fromEntries(s.students.map((m, j) => [m, { x: s.cx + (j - (s.students.length - 1) / 2) * Math.min(34, (s.w - 50) / Math.max(1, s.students.length)), y: LAWN_Y }])); });
    L = { W: Math.max(960, x), houses, schools, buildings, home: new Map(), school: new Map(), paths: new Map(), buses: new Map() };
    // Where each lives inside a house (up to four): children upstairs, parents downstairs, in the corners; anybody over that shares a corner.
    for (const h of houses) {
      const kids = [...h.members, ...h.guests].filter((m) => (plan.parents[m] || []).some((p) => h.members.includes(p) || h.guests.includes(p)) || h.guests.includes(m));
      const adults = [...h.members, ...h.guests].filter((m) => !kids.includes(m));
      const corner = (right, up) => ({ x: right ? h.cx + IN_X : h.cx - IN_X, y: up ? UP_Y : DOWN_Y });
      const slots = { down: [corner(false, false), corner(true, false), corner(true, true), corner(false, true)], up: [corner(false, true), corner(true, true), corner(true, false), corner(false, false)] };
      h.nests = {};
      const taken = [];
      const give = (m, order) => { const i = order.findIndex((c) => !taken.includes(c)); const c = order[i === -1 ? taken.length % 4 : i]; taken.push(c); h.nests[m] = c; };
      for (const m of adults) give(m, slots.down);
      for (const m of kids) give(m, slots.up);
    }
    houses.forEach((h) => h.members.forEach((m) => L.home.set(m, h)));
    for (const [child, idx] of Object.entries(plan.shared)) L.home.set(child, houses[idx[Math.floor(Math.random() * idx.length)]]);
    schools.forEach((s) => s.students.forEach((m) => L.school.set(m, s)));
    // Who walks and who rides
    const longest = [];
    for (const s of schools) for (const m of s.students) {
      const a = L.home.get(m).spots[m], b = s.spots[m];
      const walk = [a, { x: a.x, y: WALK_Y }, { x: b.x, y: WALK_Y }, b];
      L.paths.set(m, walk);
      longest.push(polyLength(walk));
    }
    L.pace = Math.max(300, ...longest) / 0.12;       // how far somebody walks in a whole day: the longest walk takes 0.12 of it
    for (const s of schools.filter((z) => z.big && z.students.length)) {
      const stops = [...new Set(s.students.map((m) => L.home.get(m).i))].sort((p, q) => houses[p].cx - houses[q].cx);
      const at = (i) => ({ x: houses[i].cx, key: i, dwell: true });
      L.buses.set(s.id, {
        school: s,
        park: { x: s.x + s.w + 10 + 75, y: PARK_Y },          // the school's parking lot, in front of its playground

        morning: route([{ x: s.cx }, ...stops.map(at), { x: s.cx }], GO, ARRIVE),
        afternoon: route([{ x: s.cx, key: 'school', dwell: true }, ...[...stops].reverse().map(at), { x: s.cx }], BELL, HOME_BY),
      });
    }
  }

  // Where a bus is at the moment `at` of the day: parked in the school's lot, out of it and along the road to the school's front a
  // little before it is wanted, on its route, and back into the lot when it is not in use.
  const DRIVE = 0.02;
  function busAt(bus, at) {
    const s = bus.school, lot = bus.park, front = { x: s.cx, y: LANE_Y }, out = [lot, { x: lot.x, y: LANE_Y }, front], back = [...out].reverse();
    const road = (x) => ({ x, y: LANE_Y });
    if (at < GO - DRIVE) return lot;
    if (at < GO) return along(out, (at - (GO - DRIVE)) / DRIVE);
    if (at < ARRIVE) return road(bus.morning.x(at));
    if (at < ARRIVE + 0.014) return front;
    if (at < ARRIVE + 0.014 + DRIVE) return along(back, (at - ARRIVE - 0.014) / DRIVE);
    if (at < BELL - DRIVE) return lot;
    if (at < BELL) return along(out, (at - (BELL - DRIVE)) / DRIVE);
    if (at < HOME_BY) return road(bus.afternoon.x(at));
    if (at < HOME_BY + DRIVE) return along(back, (at - HOME_BY) / DRIVE);
    return lot;
  }

  // Where somebody is at the moment u of the day, and how they got there: 'home', 'walk', 'ride' (on the bus) or 'school'.
  function where(id, at) {
    const home = L.home.get(id), a = home.spots[id], s = L.school.get(id);
    if (!s) return { ...a, mode: 'home', s: 1 };
    const b = s.spots[id], bus = L.buses.get(s.id);
    if (!bus) {
      const path = L.paths.get(id), time = polyLength(path) / L.pace;
      if (at < ARRIVE - time) return { ...a, mode: 'home', s: 1 };
      if (at < ARRIVE) return { ...along(path, (at - (ARRIVE - time)) / time), mode: 'walk', s: 1 };
      if (at < BELL) return { ...b, mode: 'school', s: 1 };
      if (at < BELL + time) return { ...along([...path].reverse(), (at - BELL) / time), mode: 'walk', s: 1 };
      return { ...a, mode: 'home', s: 1 };
    }
    const slot = s.students.indexOf(id), ride = (x) => ({ x: x - 27 + (slot % 6) * 11, y: LANE_Y - 7, mode: 'ride', s: 0.5 });
    const [ma, mb] = bus.morning.dwells.get(home.i), [aa, ab] = bus.afternoon.dwells.get(home.i), [sa, sb] = bus.afternoon.dwells.get('school');
    const onTime = (a0, b0, f) => a0 + (b0 - a0) * f;
    if (at < onTime(ma, mb, 0.6)) return at < ma ? { ...a, mode: 'home', s: 1 } : { ...along([a, { x: a.x, y: WALK_Y }, { x: home.cx, y: CURB_Y }], (at - ma) / ((mb - ma) * 0.6)), mode: 'walk', s: 1 };
    if (at < ARRIVE) return ride(bus.morning.x(at));
    if (at < ARRIVE + 0.014) return { ...along([{ x: s.cx, y: CURB_Y }, { x: b.x, y: WALK_Y }, b], (at - ARRIVE) / 0.014), mode: 'walk', s: 1 };
    if (at < BELL) return { ...b, mode: 'school', s: 1 };
    if (at < onTime(sa, sb, 0.6)) return { ...along([b, { x: b.x, y: WALK_Y }, { x: s.cx, y: CURB_Y }], (at - BELL) / ((sb - sa) * 0.6)), mode: 'walk', s: 1 };
    if (at < aa) return ride(bus.afternoon.x(at));
    if (at < onTime(aa, ab, 0.85)) return { ...along([{ x: home.cx, y: CURB_Y }, { x: a.x, y: WALK_Y }, a], (at - aa) / ((ab - aa) * 0.85)), mode: 'walk', s: 1 };
    return { ...a, mode: 'home', s: 1 };
  }

  // ---------------------------------------------------------------------------------------------- drawing
  const svg = $('street');
  const layers = {};
  for (const name of ['back', 'ground', 'places', 'buses', 'people']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
  const defs = mk('defs', {}, svg);
  const clip = mk('clipPath', { id: 'face' }, defs); mk('circle', { r: 16 }, clip);
  const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
  const trim = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

  // How each kind of structure is drawn (a new kind of structure is one more entry, and a `kind` in plan.js).
  const STRUCTURES = {
    school(s) {
      // A small school is a small kind of building: one low floor, narrow, sandy. A big school is another kind: two floors, wider (layout),
      // brick red, a taller flagpole, the neon sign in the middle of the front. Each carries its name in white on the dark bar across its top.
      // A school nobody attends is the town's "Empty building" (Individuals.IsEmptyBuilding): shuttered, and it takes whoever is dropped on it.
      const st = staging.get(s.id), growing = st?.kind === 'up' && performance.now() - st.at < GROW_MS;
      const g = mk('g', { class: `school${s.big ? ' big' : ''}${s.empty ? ' empty' : ''}${growing ? ' grow' : ''}`, 'data-school': s.id }, layers.places), top = s.big ? 122 : 186, roof = top - 14;
      if (growing) g.style.animationDelay = `-${Math.round(performance.now() - st.at)}ms`;
      if (s.empty) mk('title', {}, g).textContent = `${s.label}: an empty building, nobody attends yet. Drop somebody here and they will.`;
      mk('rect', { x: s.x, y: top, width: s.w, height: 252 - top, fill: s.big ? '#a8412f' : '#e3c27a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: s.x - 6, y: roof, width: s.w + 12, height: 26, fill: '#1c2a3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      const sign = mk('text', { class: 'sign school-name', x: s.cx, y: roof + 18 }, g); sign.textContent = trim(s.label, Math.floor(s.w / 8));      // on the dark bar
      mk('rect', { x: s.cx - (s.big ? 16 : 12), y: DOOR_Y - (s.big ? 44 : 36), width: s.big ? 32 : 24, height: s.big ? 44 : 36, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      const rows = s.big ? [top + 20, top + 86] : [top + 22];
      for (const wy of rows) for (let wx = s.x + 16; wx < s.x + s.w - 30; wx += 44) if (Math.abs(wx + 11 - s.cx) > (s.big ? 38 : 26)) mk('rect', { class: 'window', x: wx, y: wy, width: 22, height: 22 }, g);
      mk('line', { x1: s.cx, x2: s.cx, y1: roof, y2: roof - 40, stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('polygon', { points: `${s.cx},${roof - 40} ${s.cx + 30},${roof - 31} ${s.cx},${roof - 22}`, fill: s.big ? '#d83a2e' : '#4b32c3' }, g);
      playground(g, s.x + s.w + 10, s.play / 150);
      if (s.big) parkingLot(g, s.x + s.w + 10);
      neon(g, s, s.big ? top + 44 : top + 12);
    },
    building(b) {
      const g = mk('g', { class: 'building', 'data-building': b.id }, layers.places);
      mk('rect', { x: b.x, y: 178, width: b.w, height: 74, fill: '#cdbf9f', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: b.x - 5, y: 170, width: b.w + 10, height: 10, fill: '#7c7566', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: b.cx - 11, y: DOOR_Y - 32, width: 22, height: 32, fill: '#5b6b7d', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      for (const wx of [b.x + 16, b.x + b.w - 40]) mk('rect', { class: 'window', x: wx, y: 192, width: 24, height: 22 }, g);
      const sign = mk('text', { class: 'sign', x: b.cx, y: 164 }, g); sign.textContent = trim(b.label, 26);
      mk('title', {}, g).textContent = b.empty ? `${b.label}: an empty building. Nothing is known about it yet: say something about it and it becomes more.` : `${b.label}: a building. Nothing says it is a school yet.`;
    },
  };
  // A school's playground, beside the building: a fence round a yard with swings, a slide and a seesaw. A small school's is a smaller one
  // (k of the big school's, standing on the same ground).
  function playground(parent, x0, k = 1) {
    const g = mk('g', { class: 'playground', transform: `translate(${x0} 252) scale(${k}) translate(${-x0} -252)` }, parent), ink = { stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linecap': 'round' };
    mk('title', {}, g).textContent = 'The playground';
    mk('rect', { x: x0, y: 236, width: 150, height: 16, fill: '#e9d9a8' }, g);                         // the sand
    for (let i = 0; i <= 10; i++) mk('line', { x1: x0 + i * 15, x2: x0 + i * 15, y1: 238, y2: 252, ...ink, 'stroke-width': 1.5 }, g);
    mk('line', { x1: x0, x2: x0 + 150, y1: 242, y2: 242, ...ink, 'stroke-width': 1.5 }, g);           // the fence
    // swings
    mk('polyline', { points: `${x0 + 8},236 ${x0 + 28},204 ${x0 + 48},236`, fill: 'none', ...ink }, g);
    mk('line', { x1: x0 + 28, x2: x0 + 28, y1: 204, y2: 204, ...ink }, g);
    mk('line', { x1: x0 + 14, x2: x0 + 42, y1: 206, y2: 206, ...ink }, g);
    for (const sx of [x0 + 20, x0 + 36]) { mk('line', { x1: sx, x2: sx, y1: 206, y2: 226, ...ink, 'stroke-width': 1 }, g); mk('rect', { x: sx - 5, y: 226, width: 10, height: 3, fill: '#d83a2e', stroke: '#1c2a3a', 'stroke-width': 1 }, g); }
    // slide
    mk('rect', { x: x0 + 70, y: 208, width: 16, height: 28, fill: '#f6c21a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('polygon', { points: `${x0 + 86},212 ${x0 + 112},236 ${x0 + 104},236 ${x0 + 86},222`, fill: '#4b9bd8', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('line', { x1: x0 + 70, x2: x0 + 86, y1: 208, y2: 208, ...ink }, g);
    // seesaw
    mk('polygon', { points: `${x0 + 122},236 ${x0 + 128},226 ${x0 + 134},236`, fill: '#6b4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    mk('line', { x1: x0 + 114, x2: x0 + 142, y1: 230, y2: 222, ...ink, 'stroke-width': 3 }, g);
  }
  // The bus's parking lot, in front of the playground (a big school sends a bus): asphalt, painted bays, a sign.
  function parkingLot(parent, x0) {
    const g = mk('g', { class: 'parking-lot' }, parent);
    mk('title', {}, g).textContent = 'The school bus parks here when it is not in use';
    mk('rect', { x: x0, y: 256, width: 150, height: 30, rx: 3, fill: '#5c6672', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    for (const x of [x0 + 4, x0 + 146]) mk('line', { x1: x, x2: x, y1: 258, y2: 284, stroke: '#f4f8fb', 'stroke-width': 2 }, g);
    mk('line', { x1: x0 + 4, x2: x0 + 146, y1: 258, y2: 258, stroke: '#f4f8fb', 'stroke-width': 1.5, 'stroke-dasharray': '10 6' }, g);
    const word = mk('text', { class: 'lot-sign', x: x0 + 75, y: 283 }, g); word.textContent = 'BUS';
  }
  // BIG is a neon sign in the middle of the building. When the school becomes big it flickers on, when it stops being big it flickers
  // out (and stays dark until the street is drawn again): for FLICKER_MS, and a drawing of the street while it is going on joins it
  // part way, so the flicker is not cut short by whatever else changed. The first drawing shows the sign as it is, with no flicker.
  const FLICKER_MS = 1500;
  function neon(parent, s, top = 178) {
    // Down: flickering out over the building that is still big. Up: not there while the building grows, then flickering on.
    const st = staging.get(s.id), e = st ? performance.now() - st.at : Infinity;
    let flicker = null;
    if (st?.kind === 'down' && e < FLICKER_MS) flicker = { on: false, at: e };
    else if (st?.kind === 'up') { if (e < GROW_MS) return; if (e < GROW_MS + FLICKER_MS) flicker = { on: true, at: e - GROW_MS }; }
    if (!flicker && !s.big) return;
    const lit = flicker ? flicker.on : s.big;
    const n = mk('g', { class: `neon${flicker ? (lit ? ' flicker-on' : ' flicker-off') : ''}`, 'data-neon': lit ? 'on' : 'off' }, parent);
    if (flicker) n.style.animationDelay = `-${Math.round(flicker.at)}ms`;
    mk('rect', { class: 'plate', x: s.cx - 25, y: top, width: 50, height: 28, rx: 4 }, n);
    mk('rect', { class: 'tube', x: s.cx - 22, y: top + 3, width: 44, height: 22, rx: 3 }, n);
    const word = mk('text', { x: s.cx, y: top + 20 }, n); word.textContent = 'BIG';
    mk('title', {}, n).textContent = 'A big school: a bus takes the children there and back';
  }

  // The trees are under the summary, a strip of their own, so the street, the day and the summary fit the screen together.
  function drawTrees() {
    const t = $('trees');
    t.setAttribute('viewBox', `0 0 ${L.W} 84`);
    while (t.firstChild) t.removeChild(t.firstChild);
    mk('rect', { x: 0, y: 0, width: L.W, height: 84, fill: '#f8fbfd' }, t);
    for (let x = 60; x < L.W; x += 170) {
      const g = mk('g', { transform: `translate(${x + ((x / 170) % 2) * 40} ${46 + ((x / 170) % 3) * 8})` }, t);
      mk('rect', { x: -4, y: 20, width: 8, height: 16, fill: '#6b4a2b' }, g);
      for (const [dy, w] of [[8, 30], [-6, 24], [-18, 17]]) mk('polygon', { points: `0,${dy - 18} ${-w / 2},${dy + 8} ${w / 2},${dy + 8}`, fill: '#2f6b4f' }, g);
      mk('polygon', { points: '0,-36 -7,-24 7,-24', fill: '#fff' }, g);
    }
  }

  function drawStatic() {
    for (const n of ['back', 'ground', 'places', 'buses']) clear(layers[n]);
    svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
    const sky = mk('rect', { id: 'sky', x: 0, y: 0, width: L.W, height: 300, fill: '#8ecbff' }, layers.back);
    mk('circle', { id: 'sun', r: 22, fill: '#ffe27a' }, layers.back);
    const ranges = [['#9fb3c8', 80, 150], ['#7f97b0', 110, 120]];
    ranges.forEach(([colour, step, height], r) => {
      const pts = [`0,250`];
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); pts.push(`${x + step / 2},${250 - peak}`, `${x + step},250`); }
      mk('polygon', { points: pts.join(' '), fill: colour }, layers.back);
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); mk('polygon', { points: `${x + step / 2},${250 - peak} ${x + step / 2 - 16},${250 - peak + 26} ${x + step / 2 + 16},${250 - peak + 26}`, fill: '#fff' }, layers.back); }
    });
    // ground: lawns, sidewalk, road, the far side
    mk('rect', { x: 0, y: 250, width: L.W, height: 36, fill: '#f4f8fb' }, layers.ground);
    mk('rect', { x: 0, y: 286, width: L.W, height: 14, fill: '#dfe7ef' }, layers.ground);
    mk('rect', { x: 0, y: 300, width: L.W, height: 52, fill: '#4a5562' }, layers.ground);
    mk('line', { x1: 0, x2: L.W, y1: 326, y2: 326, stroke: '#f4d35e', 'stroke-width': 3, 'stroke-dasharray': '26 18' }, layers.ground);
    mk('rect', { x: 0, y: 352, width: L.W, height: 12, fill: '#dfe7ef' }, layers.ground);
    mk('rect', { x: 0, y: 364, width: L.W, height: H - 364, fill: '#f8fbfd' }, layers.ground);
    drawTrees();
    for (const h of L.houses) {
      const g = mk('g', { class: 'house', 'data-house': h.i }, layers.places);
      // Two floors, for up to four people: the children upstairs, the parents downstairs, in the corners (see `nests`).
      mk('rect', { x: h.x + 6, y: HOUSE_TOP, width: h.w - 12, height: 252 - HOUSE_TOP, fill: PALETTE[h.i % PALETTE.length], stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('line', { x1: h.x + 6, x2: h.x + h.w - 6, y1: FLOOR_Y, y2: FLOOR_Y, stroke: '#1c2a3a', 'stroke-width': 1, 'stroke-opacity': 0.35 }, g);
      mk('polygon', { points: `${h.x - 6},${HOUSE_TOP + 2} ${h.cx},${HOUSE_TOP - 44} ${h.x + h.w + 6},${HOUSE_TOP + 2}`, fill: '#8a4b3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('polygon', { points: `${h.cx - 30},${HOUSE_TOP - 22} ${h.cx},${HOUSE_TOP - 44} ${h.cx + 30},${HOUSE_TOP - 22}`, fill: '#fff' }, g);
      mk('rect', { x: h.cx - 9, y: DOOR_Y - 30, width: 18, height: 30, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      h.windows = [h.x + 14, h.x + h.w - 36].map((wx) => mk('rect', { class: 'window', x: wx, y: HOUSE_TOP + 14, width: 22, height: 20 }, g));
    }
    for (const st of [...L.schools, ...L.buildings]) STRUCTURES[st.kind](st);
    buses = [...L.buses.values()].map((b) => {
      const g = mk('g', { class: 'bus', 'data-bus': b.school.id }, layers.buses);
      mk('rect', { x: -42, y: -22, width: 84, height: 30, rx: 7, fill: '#f6c21a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      for (let i = 0; i < 6; i++) mk('rect', { x: -36 + i * 12, y: -18, width: 9, height: 12, fill: '#cfe8ff', stroke: '#1c2a3a', 'stroke-width': 1 }, g);
      for (const wx of [-26, 26]) mk('circle', { cx: wx, cy: 9, r: 6, fill: '#1c2a3a' }, g);
      g.setAttribute('transform', `translate(${b.park.x} ${b.park.y})`);
      return { g, bus: b };
    });
  }

  const COATS = ['#e8573b', '#3b8ee8', '#46b36b', '#f0b429', '#a05bd6', '#2fb5b0', '#e86aa6', '#8a6d3b'];
  function bodyOf(outer, id) {
    const parent = mk('g', { class: 'torso' }, outer);
    const sum = [...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0), coat = COATS[sum % COATS.length], ink = { stroke: '#1c2a3a', 'stroke-width': 1.4, 'stroke-linejoin': 'round' };
    const limb = (name, x, y, rect, fill) => { const l = mk('g', { class: name, transform: `translate(${x} ${y})` }, parent); for (const r of rect) mk(r[0], { ...r[1], fill, ...ink }, l); return l; };
    // legs first (behind the coat), then the coat, then the arms over it
    const legL = limb('leg', -4, 33, [['rect', { x: -2.5, y: 0, width: 5, height: 9, rx: 1.5 }], ['rect', { x: -3.5, y: 8, width: 8, height: 4, rx: 2 }]], '#34495e');
    const legR = limb('leg', 4, 33, [['rect', { x: -2.5, y: 0, width: 5, height: 9, rx: 1.5 }], ['rect', { x: -3.5, y: 8, width: 8, height: 4, rx: 2 }]], '#34495e');
    mk('rect', { class: 'coat', x: -10, y: 14, width: 20, height: 22, rx: 7, fill: coat, ...ink }, parent);
    const armL = limb('arm', -9, 17, [['rect', { x: -3, y: -1, width: 5, height: 13, rx: 2.5 }], ['circle', { cx: -0.5, cy: 13, r: 2.6 }]], coat);
    const armR = limb('arm', 9, 17, [['rect', { x: -2, y: -1, width: 5, height: 13, rx: 2.5 }], ['circle', { cx: 0.5, cy: 13, r: 2.6 }]], coat);
    return { torso: parent, legL, legR, armL, armR };
  }
  function syncPeople() {
    for (const [id, p] of people) if (!plan.people.some((q) => q.id === id)) { p.g.remove(); people.delete(id); }
    for (const q of plan.people) {
      let p = people.get(q.id);
      if (!p) {
        const g = mk('g', { class: 'person', 'data-person': q.id }, layers.people);
        // A body under the head (South Park's: a big head on a small body): a coat, arms and legs that swing when they walk. It is drawn
        // first, so the head is over it; the colour of the coat is the person's own, from their name.
        const parts = bodyOf(g, q.id);
        const body = mk('g', { class: 'body' }, g);
        mk('circle', { class: 'ring', r: 17 }, body);
        const initial = mk('text', { class: 'initial', y: 5 }, body); initial.textContent = String(q.label).slice(0, 1);
        if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, body); img.setAttribute('referrerpolicy', 'no-referrer'); }
        const name = mk('text', { class: 'name', y: 52 }, g); name.textContent = q.label;
        // Inside the house, where they are small, the name is bigger in proportion and white, so it stands out against the wall.
        const inside = mk('text', { class: 'name-in', y: 35 }, g); inside.textContent = q.label;
        mk('title', {}, g);
        // The pencil, as on the town's graph: pointed at (or pressed), that person's card opens right here, beside them. It is the town page's
        // own card (that page, framed: ?frame=card), never a card in some other part of the screen.
        {
          const pencil = mk('g', { class: 'pencil', transform: 'translate(13 -13)' }, g);
          mk('circle', { r: 9, fill: '#17635a', stroke: '#fff', 'stroke-width': 1.5 }, pencil);
          mk('path', { d: 'M-4 4 L-3 1 L2 -4 L4 -2 L-1 3 Z M1 -3 L3 -1', fill: '#fff', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, pencil);
          mk('title', {}, pencil).textContent = `Edit ${q.label}`;
          let wait = null;
          const open = () => showCard(q.id, g);
          pencil.addEventListener('pointerenter', () => { clearTimeout(wait); wait = setTimeout(open, 220); });
          pencil.addEventListener('pointerleave', () => clearTimeout(wait));
          pencil.addEventListener('pointerdown', (e) => { e.stopPropagation(); clearTimeout(wait); open(); });
        }
        g.addEventListener('pointerdown', (e) => startDrag(q.id, e));
        g.addEventListener('pointerenter', () => highlight(q.id, true));
        g.addEventListener('pointerleave', () => highlight(q.id, false));
        p = { g, cur: null, parts };
        people.set(q.id, p);
      }
      p.g.querySelector('title').textContent = `${q.label}: ${(plan.why[q.id] || []).join('; ')}`;
      // A child at a big school wears a little bus on their picture: the bus takes them there and back.
      const badge = p.g.querySelector('.badge');
      if (q.bigSchool && !badge) {
        const b = mk('g', { class: 'badge', transform: 'translate(11 11)' }, p.g.querySelector('.body'));
        mk('circle', { r: 9, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.5 }, b);
        mk('rect', { x: -7, y: -4.5, width: 14, height: 8, rx: 2, fill: '#f6c21a', stroke: '#1c2a3a', 'stroke-width': 1 }, b);
        for (const wx of [-5, -1.5, 2]) mk('rect', { x: wx, y: -3, width: 3, height: 3, fill: '#cfe8ff' }, b);
        for (const wx of [-4, 4]) mk('circle', { cx: wx, cy: 4, r: 1.7, fill: '#1c2a3a' }, b);
        mk('title', {}, b).textContent = 'Goes to a big school: the school bus takes them there and back';
      } else if (!q.bigSchool && badge) badge.remove();
    }
  }
  // Dragging, in two ways. Anybody dragged onto a school or any other building attends it from then on, and what is big is worked out
  // again at once (the town's own rows say so, on the engine picked in the header). Who lives in which house is who is married: a spouse
  // who is at home is dragged out of the house and the marriage is gone (the town's own row, so every tab says it); somebody who has no
  // spouse is dragged onto a house and is married to the one who lives there with no spouse. A drop anywhere else puts them back.
  let drag = null, lastView = null;
  const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
  const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
  const placeIdOf = (el) => el.dataset.school || el.dataset.building;
  const placeAt = (e) => { const el = under(e, '.school, .building'); return el ? placeIdOf(el) : null; };
  const houseAt = (e) => { const h = under(e, '.house'); return h ? Number(h.dataset.house) : null; };
  const spousesHere = (id) => (plan.spouseOf[id] || []).filter((sp) => L.home.get(sp) && L.home.get(sp).i === L.home.get(id)?.i);
  // Who somebody dropped on a house would be married to: a grown-up of that house with no spouse, who is no parent or child of theirs.
  const partnerAt = (id, house) => {
    if (house === null || !plan || !plan.households[house]) return null;
    const members = plan.households[house].members;
    const related = (a, b) => (plan.parents[a] || []).includes(b) || (plan.parents[b] || []).includes(a);
    return members.find((m) => m !== id && !(plan.spouseOf[m] || []).length && !related(id, m) && !(plan.parents[m] || []).some((q) => members.includes(q))) ?? null;
  };
  const canMarry = (id, house) => house !== null && house !== drag.home && !(plan.spouseOf[id] || []).length && partnerAt(id, house) !== null;
  function startDrag(id, e) {
    if (e.button !== 0 || drag || !L || !plan) return;
    const p = people.get(id);
    if (!p) return;
    e.preventDefault();
    drag = { id, from: plan.attends[id] ?? null, home: L.home.get(id).i, mode: where(id, u).mode, pointer: e.pointerId, pos: toSvg(e) };
    p.g.classList.add('dragging');
    layers.people.append(p.g);
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('dragging');
  }
  svg.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    drag.pos = toSvg(e);
    const place = placeAt(e), house = houseAt(e);
    for (const el of svg.querySelectorAll('.school, .building')) el.classList.toggle('drop', !!place && placeIdOf(el) === place && place !== drag.from);
    // A house that would take them in as a spouse lights up.
    for (const el of svg.querySelectorAll('.house')) el.classList.toggle('drop', !place && house !== null && Number(el.dataset.house) === house && canMarry(drag.id, house));
  });
  const endDrag = async (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    const { id, from, home, mode } = drag, p = people.get(id), dropped = e.type === 'pointerup';
    const place = dropped ? placeAt(e) : null, house = dropped ? houseAt(e) : null;
    const marry = dropped && !place && canMarry(id, house) ? partnerAt(id, house) : null;
    for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
    svg.classList.remove('dragging');
    try { svg.releasePointerCapture(e.pointerId); } catch { /* already let go */ }
    const done = () => { drag = null; p.hold = false; p.g.classList.remove('dragging'); };
    const putBack = () => { drag = null; p?.g.classList.remove('dragging'); };
    if (place) {                           // onto a school or a building: they attend it
      if (place === from) return putBack();
      p.hold = true;                       // stays where it was dropped until the town has answered
      try { await moveStudent(id, from, place); } catch (err) { console.error(err); say(err.message); } finally { done(); }
      return;
    }
    // Not onto a building: out of the house (a spouse who is at home, dropped anywhere but their own house), or onto the house of
    // somebody they can be married to.
    const leaving = dropped && mode === 'home' && spousesHere(id).length > 0 && house !== home;
    if (!leaving && marry === null) return putBack();
    p.hold = true;                         // stays where it was dropped until the town has answered
    try { await (leaving ? separate(id) : marryTo(id, marry)); } catch (err) { console.error(err); say(err.message); } finally { done(); }
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  // One request to the town: its edits, then the street and the graph beside it look again at once.
  async function postEdits(edits) {
    const res = await fetch('/api/sdlaf/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: JSON.stringify({ edits }) });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `/api/sdlaf/edit answered ${res.status}`);
    await refresh();
    if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin);       // the town's graph beside this page draws again at once
  }
  // The marriages of somebody who is at home with a spouse are taken away: they live in a house of their own from then on.
  async function separate(id) {
    const here = new Set(spousesHere(id));
    const edits = lastView.tables.Marriages.rows.filter((r) => (r.PartnerA === id && here.has(r.PartnerB)) || (r.PartnerB === id && here.has(r.PartnerA))).map((r) => ({ op: 'remove', table: 'Marriages', key: r.MarriageId }));
    if (edits.length) await postEdits(edits);
  }
  async function marryTo(id, partner) {
    const reasoning = lastView.tables.Individuals.rows.find((r) => r.IndividualId === id).Reasoning;
    await postEdits([{ op: 'insert', table: 'Marriages', values: { MarriageId: `${partner}|isSpouseOf|${id}`, Reasoning: reasoning, PartnerA: partner, PartnerB: id } }]);
  }
  async function moveStudent(id, from, to) {
    // They attend the place they were dropped on, and no other: every other row of theirs goes (a place that is no school yet counts too,
    // which `from` does not know), and one is added unless they attend it already. Nothing to change is no request.
    const rows = lastView.tables.Enrollments.rows;
    const mine = rows.filter((r) => r.Student === id);
    const edits = mine.filter((r) => r.School !== to).map((r) => ({ op: 'remove', table: 'Enrollments', key: r.EnrollmentId }));
    // The world a new row belongs to is the town's one (every row of the town says it).
    const reasoning = mine[0]?.Reasoning ?? lastView.tables.Individuals.rows.find((r) => r.IndividualId === id).Reasoning;
    if (!mine.some((r) => r.School === to)) edits.push({ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${id}|attends|${to}`, Reasoning: reasoning, Student: id, School: to } });
    if (!edits.length) return;
    await postEdits(edits);
  }
  // One individual's card, beside the avatar it is of: the town page in a frame (?frame=card), kept loaded and asked for the next by a message. It goes
  // with its Close, Escape or a press anywhere else, and a change made in it is the street's to look at (and the stop's graph's).
  let cardFrame = null, cardPop = null, cardReady = false, cardFor = null;
  function showCard(id, g) {
    if (!cardPop) {
      cardPop = document.createElement('div');
      cardPop.id = 'card-pop';
      cardFrame = document.createElement('iframe');
      cardFrame.title = 'A card';
      cardFrame.src = `/sdlaf.html?frame=card${engine() ? `&backend=${encodeURIComponent(engine())}` : ''}`;
      cardPop.append(cardFrame);
      document.body.append(cardPop);
      window.addEventListener('message', (e) => {
        if (e.origin !== location.origin || e.source !== cardFrame.contentWindow) return;
        if (e.data?.type === 'erb-card-ready') { cardReady = true; if (cardFor) cardFrame.contentWindow.postMessage({ type: 'erb-card', id: cardFor }, location.origin); }
        if (e.data?.type === 'erb-card-close') hideCard();
        if (e.data?.type === 'erb-changed') { guard(); if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); }
      });
      document.addEventListener('pointerdown', (e) => { if (cardPop && !cardPop.hidden && !cardPop.contains(e.target) && !e.target.closest('.pencil')) hideCard(); }, true);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideCard(); });
    }
    cardFor = id;
    const r = g.getBoundingClientRect(), w = Math.min(360, innerWidth - 16), h = Math.min(520, innerHeight - 16);
    cardPop.style.width = `${w}px`; cardPop.style.height = `${h}px`;
    cardPop.style.left = `${Math.max(8, r.right + 10 + w <= innerWidth ? r.right + 10 : Math.min(innerWidth - w - 8, r.left - 10 - w))}px`;
    cardPop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top - 20))}px`;
    cardPop.hidden = false;
    if (cardReady) cardFrame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin);
  }
  function hideCard() { if (cardPop) cardPop.hidden = true; cardFor = null; }
  function highlight(id, on) {
    people.get(id)?.g.classList.toggle('lit', on);
    for (const li of document.querySelectorAll(`[data-lives~="${CSS.escape(id)}"]`)) li.classList.toggle('lit', on);
  }

  function notes() {
    const name = (id) => plan.people.find((p) => p.id === id).label;
    $('lives').innerHTML = plan.households.map((h) => `<li data-lives="${esc(h.members.join(' '))}"><b>${esc(h.label)}</b><small>${h.members.map((m) => `${esc(name(m))}: ${esc((plan.why[m] || [''])[0])}`).join(' · ')}</small></li>`).join('')
      || '<li>Nobody lives on this street yet.</li>';
    // Every school and building, with how many go there: a school by its students (and whether it sends a bus), a place somebody
    // attends that nothing says is a school, and the empty buildings: individuals nothing is known about.
    const count = (n) => `${n} student${n === 1 ? '' : 's'}`;
    const names = (ids) => ids.map((m) => esc(plan.people.find((p) => p.id === m)?.label ?? m)).join(', ');
    $('schools').innerHTML = plan.schools.map((s) => `<li data-lives="${esc(s.students.join(' '))}"><b>${esc(s.label)}</b><span class="tag ${s.students.length ? (s.big ? '' : 'walk') : 'empty'}">${!s.students.length ? 'empty building' : s.big ? 'bus' : 'on foot'}</span>
      <small>${!s.students.length ? 'A school, and nobody goes here yet: 0 students.' : `${count(s.students.length)}: ${names(s.students)}. ${s.big ? `A big school${s.atLeast != null ? ` (${esc(s.atLeast)} students or more)` : ''}: a bus takes them there and back.` : `${s.students.length === 1 ? 'Walks' : 'They walk'} there and back${s.atLeast != null ? ` (it takes ${esc(s.atLeast)} for a bus)` : ''}.`}`}</small></li>`).join('')
      + plan.unknown.map((p) => `<li data-lives="${esc(p.students.join(' '))}"><b>${esc(p.label)}</b><span class="tag">building</span><small>${count(p.students.length)} attend${p.students.length === 1 ? 's' : ''} it (${names(p.students)}), but nothing says it is a school yet, so nobody walks there.</small></li>`).join('')
      + plan.empty.map((p) => `<li><b>${esc(p.label)}</b><span class="tag empty">empty building</span><small>Nothing is known about it: it is no person and nobody goes there. Say something about it (a student attends it, a fact is stated) and it becomes more.</small></li>`).join('')
      || '<li>There is no school or building in town yet: a place becomes a school when somebody attends it, once the rule that concludes it is on.</li>';
  }

  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000 || 0);
    last = now;
    if (playing && plan) {
      u += (dt * speed) / 60;
      // A new day: the children whose parents live apart are at one house or the other again, by chance.
      if (u >= 1) { u -= 1; day++; if (L && Object.keys(plan.shared).length) { layout(); drawStatic(); } }
    }
    if (plan && L) render(dt);
    requestAnimationFrame(frame);
  }
  // At school the children play in the playground (the day's time at school is play): on the swings, up the ladder and down the slide, on the
  // seesaw, or running about in the sand, each kind for the next child in turn. The place is in the playground's own coordinates (150 wide,
  // its ground at 252), scaled with the playground, so a small school's smaller playground has them smaller and closer.
  function playSpot(id, sec) {
    const s = L.school.get(id), j = Math.max(0, s.students.indexOf(id)), k = s.play / 150, x0 = s.x + s.w + 10, ph = j * 1.9;
    const at = (lx, ly) => ({ x: x0 + lx * k, y: 252 + (ly - 252) * k, s: 0.5 + 0.12 * k });
    const lerp = (a, b, f) => a + (b - a) * f;
    switch (j % 6) {
      case 0: case 1: { const a = Math.sin(sec * 2.3 + ph); return at((j % 6 ? 36 : 20) + a * 8, 213 + (1 - Math.cos(a)) * 6); }            // a swing
      case 2: {                                                                                                                              // ladder, slide, walk back
        const c = (((sec + ph) % 6) + 6) % 6 / 6;
        if (c < 0.3) return at(78, lerp(228, 198, c / 0.3));
        if (c < 0.5) return at(lerp(88, 112, (c - 0.3) / 0.2), lerp(200, 226, (c - 0.3) / 0.2));
        return at(lerp(112, 78, (c - 0.5) / 0.5), 228);
      }
      case 3: return at(114, 214 + Math.sin(sec * 2 + ph) * 5);                                                                              // the seesaw, one end
      case 4: return at(142, 206 - Math.sin(sec * 2 + ph - 0.2) * 5);                                                                        // and the other
      default: return at(75 + Math.sin(sec * 0.9 + ph) * 58, 234 + Math.sin(sec * 1.7 + ph) * 4);                                           // running about
    }
  }

  function render(dt) {
    const hour = hourOf(u), night = hour % 24 >= 18.8 || hour % 24 < 5.6;
    svg.classList.toggle('night', night);
    $('sky')?.setAttribute('fill', skyOf(hour));
    const sun = $('sun');
    if (sun) {
      const h = hour % 24, daytime = h >= 6 && h <= 18.5, f = daytime ? (h - 6) / 12.5 : ((h < 6 ? h + 24 : h) - 18.5) / 11.5;
      sun.setAttribute('fill', daytime ? '#ffe27a' : '#f4f1d0');
      sun.setAttribute('cx', 40 + f * (L.W - 80)); sun.setAttribute('cy', 150 - Math.sin(Math.PI * clamp01(f)) * 100);
    }
    $('when').textContent = `Day ${day} · ${String(Math.floor(hour % 24)).padStart(2, '0')}:${String(Math.floor((hour % 1) * 60)).padStart(2, '0')} · ${phaseOf(u)}`;
    if (document.activeElement !== $('clock')) $('clock').value = u;
    const alpha = 1 - Math.exp(-dt * 14), home = new Set();
    for (const [id, p] of people) {
      const t = where(id, u);
      if (t.mode === 'home') home.add(L.home.get(id).i);
      // At home they live in the house, small: a little version of themselves behind the wall. To go out they come to the front door and
      // come out of it, growing a body as they do; to go home they walk to the door and shrink back in. (Where they are, `where`, is the
      // street's; this is how they are drawn getting there.)
      const house = L.home.get(id), nest = house.nests[id], door = { x: house.cx, y: DOOR_Y - 2 };
      if (!p.cur) { p.cur = t.mode === 'home' ? { ...nest } : { x: t.x, y: t.y }; p.inside = t.mode === 'home'; }
      const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 7;
      let goal = t;
      const playing = t.mode === 'school' && L.school.get(id)?.play;
      if (playing) goal = playSpot(id, performance.now() / 1000);
      if (t.mode === 'home') { goal = p.inside ? nest : door; if (!p.inside && near(p.cur, door)) p.inside = true; }
      else if (p.inside) { goal = door; if (near(p.cur, door)) p.inside = false; }
      if (drag?.id === id) p.cur = { x: drag.pos.x, y: drag.pos.y - 6 };            // carried by the pointer
      else if (!p.hold) { p.cur.x += (goal.x - p.cur.x) * alpha; p.cur.y += (goal.y - p.cur.y) * alpha; }
      // How big they are comes from how far out of the house they are: small inside, full size on the lawn.
      const grown = drag?.id === id || playing ? 1 : Math.max(0, Math.min(1, (p.cur.y - nest.y) / (LAWN_Y - nest.y)));
      const wantSize = playing ? goal.s : INSIDE + (1 - INSIDE) * grown;
      p.size = p.size === undefined ? wantSize : p.size + (wantSize - p.size) * alpha;
      const size = p.size;
      p.parts.torso.setAttribute('opacity', String(Math.max(0, Math.min(1, (grown - 0.45) / 0.4))));
      p.g.classList.toggle('tiny', grown < 0.6);
      const bob = t.mode === 'walk' ? Math.sin(performance.now() / 70 + id.length) * 2 : 0;
      p.g.setAttribute('transform', `translate(${p.cur.x.toFixed(1)} ${(p.cur.y + bob).toFixed(1)}) scale(${drag?.id === id ? 1.15 : size * t.s})`);
      p.g.querySelector('.name').style.display = t.mode === 'ride' || grown < 0.85 ? 'none' : '';
      p.g.querySelector('.name-in').style.display = t.mode === 'ride' || grown >= 0.85 ? 'none' : '';
      p.g.dataset.mode = t.mode;
      // Walking: legs and arms swing, the other way round from each other; standing or riding, they hang still.
      const swing = t.mode === 'walk' ? Math.sin(performance.now() / 95 + id.length * 1.7) * 28 : 0;
      p.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing})`); p.parts.legR.setAttribute('transform', `translate(4 33) rotate(${-swing})`);
      p.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${-swing * 0.8})`); p.parts.armR.setAttribute('transform', `translate(9 17) rotate(${swing * 0.8})`);
    }
    for (const h of L.houses) for (const w of h.windows) w.classList.toggle('occupied', home.has(h.i));
    for (const { g, bus } of buses) {
      const p = busAt(bus, u);
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    }
  }

  // ---------------------------------------------------------------------------------------------- the town
  let seen = '';
  // The street for a view of the town.
  function apply(view) {
    lastView = view;
    const next = window.StreetPlan.plan(view), key = JSON.stringify(next);
    if (key === seen) return;
    seen = key; plan = next;
    // The setting shows what the town says (unless it is being typed).
    if (document.activeElement !== $('big-at-least')) $('big-at-least').value = view.tables.Reasoning.rows[0].BigSchoolAtLeast;
    $('hint').textContent = plan.unknown.length ? `${plan.unknown.map((p) => p.label).join(' and ')} ${plan.unknown.length === 1 ? 'is' : 'are'} attended, but nothing says ${plan.unknown.length === 1 ? 'it is a school' : 'they are schools'} yet: a rule concludes that (the Domain and range rule). Until then nobody walks there.` : '';
    layout(); drawStatic(); syncPeople(); notes();
    say('');
  }
  async function refresh() {
    const res = await fetch('/api/sdlaf', { headers: engine() ? { 'X-ERB-Backend': engine() } : {} });
    const view = await res.json();
    if (!res.ok) throw new Error(view.error || `/api/sdlaf answered ${res.status}`);
    apply(view);
  }
  // What a big school is: how many students make one, the town's own setting, changed here and in the town's graph alike.
  $('big-at-least').addEventListener('change', async (e) => {
    const n = Number(e.target.value);
    try {
      if (!Number.isInteger(n) || n < 1) throw new Error('A big school needs at least 1 student: a whole number');
      const world = lastView.tables.Reasoning.rows[0].ReasoningId;
      const res = await fetch('/api/sdlaf/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: JSON.stringify({ edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolAtLeast: n } }] }) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || `/api/sdlaf/edit answered ${res.status}`);
      await refresh();
      if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin);
    } catch (err) { console.error(err); say(err.message); e.target.value = lastView.tables.Reasoning.rows[0].BigSchoolAtLeast; }
  });
  const guard = () => refresh().catch((e) => { console.error(e); say(e.message); });
  $('play').addEventListener('click', () => { playing = !playing; $('play').textContent = playing ? 'Pause' : 'Play'; $('play').setAttribute('aria-pressed', String(playing)); });
  // The day runs at 4x; FF makes it 10x until it is pressed again. The choice is kept in this browser.
  const FAST_KEY = 'southpark.street.fast';
  try { fast = localStorage.getItem(FAST_KEY) === 'true'; } catch { /* a private window: not kept */ }
  const setSpeed = () => { speed = fast ? 10 : 4; $('ff').setAttribute('aria-pressed', String(fast)); try { localStorage.setItem(FAST_KEY, String(fast)); } catch { /* not kept */ } };
  $('ff').addEventListener('click', () => { fast = !fast; setSpeed(); });
  setSpeed();
  $('clock').addEventListener('input', (e) => { u = Number(e.target.value); });
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') guard(); });
  setInterval(guard, 2500);
  // For the tests: the day set by hand, and where somebody is right now (not where they are being drawn on the way).
  window.street = {
    setTime(at) { u = at; playing = false; $('play').textContent = 'Play'; for (const p of people.values()) p.cur = null; },
    speed: () => speed,
    where: (id, at = u) => where(id, at),
    plan: () => plan,
    layout: () => L,
    busAt: (bus, at = u) => busAt(bus, at),
    drop: (id, school) => moveStudent(id, plan.attends[id] ?? null, school),
    redraw() { layout(); drawStatic(); syncPeople(); notes(); },
  };
  guard().then(() => requestAnimationFrame(frame));
})();
