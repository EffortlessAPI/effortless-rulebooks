// South Park Street (see index.html). The facts come from the town model (GET /api/sdlaf); plan.js works out who lives
// with whom and who goes to which school; this file draws the street and runs the day: nothing is stored, and nothing
// about the facts is decided here. A change to the town (any tab, the graph beside this page) is picked up within a
// couple of seconds and the people walk to their new places.
(function () {
  const SVG = 'http://www.w3.org/2000/svg';
  const $ = (id) => document.getElementById(id);
  const mk = (name, attrs = {}, parent) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (parent) parent.append(e); return e; };
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // The town is computed by the engine it runs on (the app's own; nothing is kept in the browser), unless this page's address names one (?backend=).
  const engine = () => new URLSearchParams(location.search).get('backend') || '';
  const say = (text) => { $('message').textContent = text || ''; };

  // ---------------------------------------------------------------------------------------------- the day
  // u is the day, from 0 to 1. The clock runs unevenly (the night is short), so the day is a list of (u, hour) points.
  const CLOCK = [[0, 6.5], [0.10, 7], [0.30, 8.5], [0.55, 15], [0.75, 16.5], [1, 30.5]];
  const GO = 0.10, ARRIVE = 0.285, IN_CLASS = 0.30, BELL = 0.55, HOME_BY = 0.75;
  const hourOf = (u) => { for (let i = 1; i < CLOCK.length; i++) if (u <= CLOCK[i][0]) { const [u0, h0] = CLOCK[i - 1], [u1, h1] = CLOCK[i]; return h0 + ((u - u0) / (u1 - u0)) * (h1 - h0); } return CLOCK.at(-1)[1]; };
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  // The night (the hours the picture is dark for) goes by one and a half times as fast as the day (owner, 2026-12-13): nothing happens on
  // the street then, and whoever watches is waiting for the morning. `advance` is the clock's one step: where the day is after dt seconds.
  const NIGHT_PACE = 1.5;
  const isNight = (at) => { const h = hourOf(at) % 24; return h >= 18.8 || h < 5.6; };
  const advance = (at, dt, sp) => at + (dt * sp * (isNight(at) ? NIGHT_PACE : 1)) / 60;
  const phaseOf = (u) => (u < GO ? 'Waking up' : u < IN_CLASS ? 'Heading to school' : u < BELL ? 'At school' : u < HOME_BY ? 'Heading home' : 'Evening at home');
  const SKY = [[0, '#142041'], [5, '#142041'], [6.5, '#f4a96b'], [8, '#8ecbff'], [16, '#8ecbff'], [17.8, '#f19a6e'], [19.3, '#142041'], [24, '#142041']];
  const mix = (a, b, f) => { const c = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [x, y] = [c(a), c(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(',')})`; };
  const skyOf = (hour) => { const h = hour % 24; for (let i = 1; i < SKY.length; i++) if (h <= SKY[i][0]) return mix(SKY[i - 1][1], SKY[i][1], (h - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0])); return SKY.at(-1)[1]; };

  // ---------------------------------------------------------------------------------------------- the street
  // People stand with their feet on the lawn's edge and the sidewalk: a head is 17 above the body's 45 below the middle of it.
  // Two rows of buildings, the houses on top and the schools and other buildings on a second row, with a U of street round the right side: a road
  // under the houses, a road down the right, and a road under the second row. The second row is the first one moved down by DY, so everything
  // of a building (a school, its playground, its lot) is drawn where it was, in a group moved down by DY.
  const DY = 310, H = 364 + DY + 14, WALK_Y = 256, CURB_Y = 258, LANE_Y = 330, LAWN_Y = 252, DOOR_Y = 250, PARK_Y = 276, HOUSE_TOP = 100, DOWN_Y = 218, INSIDE = 0.88;     // a house is taller and wider the more people live in it: see `houseSize`
  // Children get to school and stand at its front for a couple of seconds (so you can see who they are, and move one to another school), then
  // play, then come back to the front and stand a couple of seconds more before they go home or the bus comes. The two seconds are the clock's:
  // the day goes by 2x, 4x or 10x, so the standing is that much of the day (never more than a tenth of it).
  const STAND = 0.067, TRANSIT = 0.035;      // 2 s at the slowest speed standing at the front; the walk in through the door, round behind the wall and out to the playground
  const schoolTimes = () => { const t1 = ARRIVE + STAND, t2 = t1 + TRANSIT, t4 = BELL - STAND, t3 = t4 - TRANSIT; return { t1, t2, t3, t4 }; };
  const PALETTE = ['#f2b8a2', '#a9d3ff', '#c9e4a3', '#f7e08a', '#d9b8f0', '#9fe0d6'];
  // Whether the note is closed is the town's (Reasoning.StreetNoteIsClosed: part of a version, an unsaved change), never the browser's (owner, 2026-12-14).
  function toggleWords(closed) {
    wordsClosed = closed;
    layout(); drawStatic(); syncPeople(); notes();        // the note's slot in the row of houses comes and goes with it
    patchWorld({ StreetNoteIsClosed: closed });
  }
  let wordsClosed = true;             // the note starts closed (its ? in the corner opens it), and a town that says nothing about it has it closed (owner, 2026-12-16)
  let stopWords = null;                // a stop's own words (its number and name, and what it shows), when this page is a stop's: they take the place of one more house in the row
  let townPace = null;               // the speed the town last said (Reasoning.StreetSpeed): the day follows it when it changes
  let plan = null, L = null, playing = true, level = 1, speed = 2, u = 0.05, day = 1, last = 0;
  const DEFAULT_PACE = 2;          // the day starts at 2x, and a town that says no speed runs at it (owner, 2026-12-16: "the speed should be 2x by default")
  const SPEEDS = [1, 2, 4, 10];    // the day starts at DEFAULT_PACE; each press of the clock goes faster, and after the fastest it is back to 1x, with nothing shown (owner, 2026-12-13)
  const people = new Map();          // id -> { g, cur: {x, y}, lit }
  const fightClouds = new Map();     // 'a|b' -> the cloud over two siblings who are fighting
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

  // A route for a bus: the points it visits in order, along the street (a point with a `key` and `dwell` is a stop with people getting on or
  // off; a point with `rev` is reached driving backwards), driven between u0 and u1. Every stop takes the same time, the drives take as
  // long as their length. `at(u)` is where it is and which way its front points (hx, hy): the way it is going, or the opposite in reverse.
  function route(points, u0, u1) {
    const DWELL = 170;
    const raw = points.slice(1).reduce((n, p, i) => n + Math.hypot(p.x - points[i].x, p.y - points[i].y), 0) + points.filter((p) => p.dwell).length * DWELL;
    const scale = (u1 - u0) / (raw || 1);
    const heading = (a, b, rev) => { const d = Math.hypot(b.x - a.x, b.y - a.y) || 1, k = rev ? -1 : 1; return { hx: (k * (b.x - a.x)) / d, hy: (k * (b.y - a.y)) / d }; };
    const first = points.length > 1 ? heading(points[0], points[1], points[1].rev) : { hx: -1, hy: 0 };
    const frames = [{ u: u0, x: points[0].x, y: points[0].y, ...first }], dwells = new Map();
    let t = u0;
    points.forEach((p, i) => {
      if (i) { t += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y) * scale; frames.push({ u: t, x: p.x, y: p.y, ...heading(points[i - 1], p, p.rev) }); }
      if (p.dwell) { const a = t, last = frames.at(-1); t += DWELL * scale; frames.push({ u: t, x: p.x, y: p.y, hx: last.hx, hy: last.hy }); dwells.set(p.key, [a, t]); }
    });
    return { frames, dwells, at(when) {
      if (when <= frames[0].u) return { x: frames[0].x, y: frames[0].y, hx: frames[0].hx, hy: frames[0].hy };
      for (let i = 1; i < frames.length; i++) if (when <= frames[i].u) {
        const [a, b] = [frames[i - 1], frames[i]], f = b.u === a.u ? 1 : (when - a.u) / (b.u - a.u);
        return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, hx: b.hx, hy: b.hy };
      }
      const e = frames.at(-1);
      return { x: e.x, y: e.y, hx: e.hx, hy: e.hy };
    } };
  }
  // Round the corners of a street route (the bus turns, it does not pivot): every corner is swung through a curve; stops (and the points
  // of a turn-around) are left as they are.
  function rounded(points, r = 15) {
    const out = [points[0]];
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i], a = points[i - 1], b = points[i + 1];
      const straight = (b.x - p.x) * (p.y - a.y) === (b.y - p.y) * (p.x - a.x);
      if (p.dwell || p.turn || straight) { out.push(p); continue; }
      const la = Math.hypot(p.x - a.x, p.y - a.y), lb = Math.hypot(b.x - p.x, b.y - p.y), k = Math.min(r, la / 2, lb / 2);
      const p1 = { x: p.x + ((a.x - p.x) * k) / la, y: p.y + ((a.y - p.y) * k) / la }, p2 = { x: p.x + ((b.x - p.x) * k) / lb, y: p.y + ((b.y - p.y) * k) / lb };
      out.push(p1);
      for (let t = 1; t < 6; t++) { const f = t / 6; out.push({ x: (1 - f) * (1 - f) * p1.x + 2 * (1 - f) * f * p.x + f * f * p2.x, y: (1 - f) * (1 - f) * p1.y + 2 * (1 - f) * f * p.y + f * f * p2.y }); }
      out.push(p2);
    }
    out.push(points.at(-1));
    return out;
  }
  // A half circle round the end of the street, from one lane to the other (the way a bus turns round): the points of it.
  function uTurn(x, yTop, yBottom, westward = true) {
    const cy = (yTop + yBottom) / 2, ry = (yBottom - yTop) / 2, rx = 30, pts = [];          // wider than it is tall: a turning circle at the end of the street
    for (let i = 0; i <= 14; i++) { const a = (-Math.PI / 2) + (westward ? -1 : 1) * (Math.PI * i) / 14; pts.push({ x: x + rx * Math.cos(a), y: cy + ry * Math.sin(a), turn: true }); }
    return pts;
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
    // A house grows with the people in it: wider by 56 a head, and a storey's worth taller (more room between the floors for the words of the links) from the third.
    const houseSize = (n) => ({ w: Math.max(176, n * 56 + 44), top: HOUSE_TOP - 12 * Math.min(2, Math.max(0, n - 2)) });
    const houses = plan.households.map((h, i) => { const n = h.members.length + guests[i].length, z = houseSize(n); return { ...h, guests: guests[i], w: z.w, top: z.top, up: z.top + 32, floor: z.top + 84, inX: Math.min(60, z.w / 2 - 34) }; });
    let x = 40;
    houses.forEach((h, i) => { const all = [...h.members, ...h.guests]; h.i = i; h.x = x; h.cx = x + h.w / 2; x += h.w + 30; h.spots = Object.fromEntries(all.map((m, j) => [m, { x: h.cx + (j - (all.length - 1) / 2) * Math.min(56, (h.w - 44) / Math.max(1, all.length)), y: LAWN_Y }])); });
    // To the right of the houses, a playground of the street's own (the school's are at the schools): the friends who go to a school come here after it, and play.
    const park = { x0: x, k: 1.1, w: 150 * 1.1 };
    x += park.w + 110;         // (and room beside it for the juggler)
    // The stop's words stand at the far right of the row, after the park, with room of their own so they never cover a house (owner, 2026-12-13: "on the far right of the screen. with an x").
    // Closed, it is a yellow question mark in the scene's top right corner, beside the clock and the full-screen button, and takes no room in the row.
    const words = stopWords && !wordsClosed ? { x, w: 176 } : null;
    if (words) x += words.w + 30;
    const row1End = x + 10;
    x = 70;                           // the second row starts further in: there is an alley at the side of every building, where the children cross over
    // The street's other structures, in the cast's order: a school has a playground beside it, a plain building has none.
    watchBig(); watchEmpty();
    const schoolOf = new Map(plan.schools.map((s) => [s.id, { ...s, big: visualBig(s.id, s.big) }]));      // a school is as big as it is drawn: see `visualBig`
    const structures = plan.structures.map((st) => (st.kind === 'school'
      ? { ...schoolOf.get(st.id), kind: 'school', w: schoolOf.get(st.id).big ? Math.max(230, schoolOf.get(st.id).students.length * 36 + 50) + 110 : Math.max(230, schoolOf.get(st.id).students.length * 36 + 50), play: schoolOf.get(st.id).big ? 150 : 100 }
      : { ...st, w: 190, play: 0 }));
    for (const st of structures) { st.x = x; st.cx = x + st.w / 2; st.zx = st.x - 24; x += st.w + (st.play ? st.play + 10 : 0) + 56; }
    const schools = structures.filter((st) => st.kind === 'school'), buildings = structures.filter((st) => st.kind !== 'school');
    // They stand in front of the school, to the right of the front door: the bus's place is to the left of it.
    schools.forEach((s) => { s.lotX = s.cx - 22 - 48; s.spots = Object.fromEntries(s.students.map((m, j) => [m, { x: s.cx + 34 + j * 34, y: LAWN_Y + DY }])); });
    const W = Math.max(560, row1End, x) + 110, RX = W - 74;       // the street's right side runs down at RX
    L = { pads: [], W, RX, DY, words, park, players: new Map(), houses, schools, buildings, home: new Map(), school: new Map(), paths: new Map(), buses: new Map() };
    // Where each lives inside a house (up to four): children upstairs, parents downstairs, in the corners; anybody over that shares a corner.
    for (const h of houses) {
      const kids = [...h.members, ...h.guests].filter((m) => (plan.parents[m] || []).some((p) => h.members.includes(p) || h.guests.includes(p)) || h.guests.includes(m));
      const adults = [...h.members, ...h.guests].filter((m) => !kids.includes(m));
      const corner = (right, up) => ({ x: right ? h.cx + h.inX : h.cx - h.inX, y: up ? h.up : DOWN_Y });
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
      // Out of the house, along the sidewalk to the zebra crossing at the side of the school, across the street, down the alley beside the
      // building to the front, and along it to where they stand.
      const a = L.home.get(m).spots[m], b = s.spots[m];
      const walk = [a, { x: a.x, y: WALK_Y }, { x: s.zx, y: WALK_Y }, { x: s.zx, y: WALK_Y + DY }, { x: b.x, y: WALK_Y + DY }, b];
      L.paths.set(m, walk);
      longest.push(polyLength(walk));
    }
    L.pace = Math.max(300, ...longest) / 0.12;       // how far somebody walks in a whole day: the longest walk takes 0.12 of it
    // Every afternoon, when the bell goes, friends (friends both ways) go to the park, play there, and walk home from it before home time; the one who is a
    // juggler goes to the spot just beside the park instead and juggles, and ignores their friends. Whoever goes to a school walks from its front (crossing at
    // the side of it), everybody else from the house. The walks are made quicker when the park is far, so there is always time to play.
    const juggles = (m) => !!plan.people.find((q) => q.id === m)?.juggler;
    const mates = (m) => (plan.friends[m] || []).filter((f) => !juggles(f));
    const going = plan.people.map((q) => q.id).filter((m) => juggles(m) || (mates(m).length && !juggles(m)));
    const spotJ = { x: park.x0 + park.w + 46, y: LAWN_Y };
    let slot = 0;
    going.forEach((m) => {
      const s = L.school.get(m), a = L.home.get(m).spots[m], px = park.x0 + park.w / 2, jug = juggles(m);
      const here = jug ? { x: spotJ.x, y: spotJ.y } : (() => { const q = playAt(slot, 0, park.x0, 252, park.k); return { x: q.x, y: q.y }; })();
      const mySlot = jug ? -1 : slot++;
      const out = s ? [s.spots[m], { x: s.spots[m].x, y: WALK_Y + DY }, { x: s.zx, y: WALK_Y + DY }, { x: s.zx, y: WALK_Y }, { x: px, y: WALK_Y }, here]
        : [a, { x: a.x, y: WALK_Y }, { x: px, y: WALK_Y }, here];
      const path2 = [here, { x: px, y: WALK_Y }, { x: a.x, y: WALK_Y }, a];
      const walks = (polyLength(out) + polyLength(path2)) / L.pace, f = Math.min(1, 0.1 / walks);
      L.players.set(m, { slot: mySlot, juggle: jug, path1: out, path2, t1: polyLength(out) / L.pace * f, t2: polyLength(path2) / L.pace * f });
    });
    L.juggleSpot = spotJ;
    // A bus stays on the street, which is a U round the right side, and keeps to its right (the lanes are the halves of each road). It leaves its
    // place in front of the school (to the left of the front door), goes to the end of the street under the second row, turns round, goes
    // east, up the right side and west along the road under the houses (a stop at each house with a child, nearest the right side first),
    // to the end of it, turns round, and comes back the same way to the school's front. It passes its place, and backs into it, side on.
    const LAW = LANE_Y - 16, LAE = LANE_Y + 8, LBW = LAW + DY, LBE = LAE + DY, VS = RX - 13, VN = RX + 13;
    for (const s of schools.filter((z) => z.big && z.bus && z.students.length)) {          // the big school's bus (the plan says whether it runs: a feature the town can switch off)
      const stops = [...new Set(s.students.map((m) => L.home.get(m).i))].sort((p, q) => houses[q].cx - houses[p].cx);
      const park = { x: s.lotX, y: PARK_Y + DY }, stop = { x: s.lotX - 46, y: LBW };
      const endB = 72, endA = Math.max(72, houses[stops.at(-1)].cx - 70);          // (room at the west end for the bus to turn on its circle without leaving the picture)
      const lap = (first) => rounded([first,
        { x: endB + 12, y: LBW }, ...uTurn(endB + 12, LBW, LBE), { x: VN, y: LBE }, { x: VN, y: LAW },
        ...stops.map((i) => ({ x: houses[i].cx, y: LAW, key: i, dwell: true })),
        { x: endA + 12, y: LAW }, ...uTurn(endA + 12, LAW, LAE), { x: VS, y: LAE }, { x: VS, y: LBW }, stop], 30);
      L.pads.push({ x: endB + 12 - 10, y: (LBW + LBE) / 2 }, { x: endA + 12 - 10, y: (LAW + LAE) / 2 });
      const toSchool = { ...stop };
      L.buses.set(s.id, {
        school: s, park, stop,
        // the morning: out of the place, round the street, to the school's front (where the children get off)
        morning: route([park, { x: stop.x, y: LBW }, ...lap({ x: stop.x, y: LBW }).slice(1)], GO, ARRIVE),
        // the afternoon: from the school's front (where they get on) the same way round, to the school's front again
        afternoon: route(lap({ ...toSchool, key: 'school', dwell: true }).map((p, i) => (i === 0 ? { ...p, key: 'school', dwell: true } : p)), BELL, HOME_BY),
        out: route([park, { x: stop.x, y: LBW }], BELL - 0.02, BELL),
        in1: route([stop, { x: stop.x - 46, y: LBW }, { ...park, rev: true }], ARRIVE + 0.014, ARRIVE + 0.014 + 0.02),
        in2: route([stop, { x: stop.x - 46, y: LBW }, { ...park, rev: true }], HOME_BY, HOME_BY + 0.02),
      });
    }
  }

  // Where a bus is at the moment `at` of the day, and which way it points: in its place in front of the school, out of it (a little before the
  // children come out), round the street, at the school's front, and backed into its place (it passes it, and reverses in, side on).
  const DRIVE = 0.02;
  function busAt(bus, at) {
    const parked = { x: bus.park.x, y: bus.park.y, hx: -1, hy: 0 };
    if (at < GO) return parked;
    if (at < ARRIVE) return bus.morning.at(at);
    if (at < ARRIVE + 0.014) return { x: bus.stop.x, y: bus.stop.y, hx: -1, hy: 0 };
    if (at < ARRIVE + 0.014 + DRIVE) return bus.in1.at(at);
    if (at < BELL - DRIVE) return parked;
    if (at < BELL) return bus.out.at(at);
    if (at < HOME_BY) return bus.afternoon.at(at);
    if (at < HOME_BY + DRIVE) return bus.in2.at(at);
    return parked;
  }

  // Where somebody is at the moment u of the day, and how they got there: 'home', 'walk', 'ride' (on the bus), 'school' or 'park'. A friend who
  // goes to a school goes to the park when the school is out (the bus does not take them), plays there, and walks home from it.
  const PARK_HOME_BY = HOME_BY - 0.015;
  function where(id, at) {
    const g = L.players.get(id);
    if (!g || at < BELL) return routine(id, at);
    const start = BELL + g.t1, back = Math.max(start, PARK_HOME_BY - g.t2);
    if (at < start) return { ...along(g.path1, (at - BELL) / g.t1), mode: 'walk', s: 1 };
    if (at < back) return { ...g.path1.at(-1), mode: g.juggle ? 'juggle' : 'park', s: 1 };
    if (at < PARK_HOME_BY) return { ...along(g.path2, (at - back) / g.t2), mode: 'walk', s: 1 };
    return { ...L.home.get(id).spots[id], mode: 'home', s: 1 };
  }
  function routine(id, at) {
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
    const slot = s.students.indexOf(id), ride = (p) => (Math.abs(p.hx) >= Math.abs(p.hy)
      ? { x: p.x - 27 + (slot % 6) * 11, y: p.y - 7, mode: 'ride', s: 0.5, bus: s.id, slot }            // side on: along the windows
      : { x: p.x - 9 + (slot % 3) * 9, y: p.y - 11, mode: 'ride', s: 0.45, bus: s.id, slot });         // end on: in the windscreen
    const [ma, mb] = bus.morning.dwells.get(home.i), [aa, ab] = bus.afternoon.dwells.get(home.i), [sa, sb] = bus.afternoon.dwells.get('school');
    const onTime = (a0, b0, f) => a0 + (b0 - a0) * f;
    if (at < onTime(ma, mb, 0.6)) return at < ma ? { ...a, mode: 'home', s: 1 } : { ...along([a, { x: a.x, y: WALK_Y }, { x: home.cx, y: CURB_Y }], (at - ma) / ((mb - ma) * 0.6)), mode: 'walk', s: 1 };
    if (at < ARRIVE) return ride(bus.morning.at(at));
    if (at < ARRIVE + 0.014) return { ...along([{ x: bus.stop.x, y: CURB_Y + DY }, { x: b.x, y: WALK_Y + DY }, b], (at - ARRIVE) / 0.014), mode: 'walk', s: 1 };
    if (at < BELL) return { ...b, mode: 'school', s: 1 };
    if (at < onTime(sa, sb, 0.6)) return { ...along([b, { x: b.x, y: WALK_Y + DY }, { x: bus.stop.x, y: CURB_Y + DY }], (at - BELL) / ((sb - sa) * 0.6)), mode: 'walk', s: 1 };
    if (at < aa) return ride(bus.afternoon.at(at));
    if (at < onTime(aa, ab, 0.85)) return { ...along([{ x: home.cx, y: CURB_Y }, { x: a.x, y: WALK_Y }, a], (at - aa) / ((ab - aa) * 0.85)), mode: 'walk', s: 1 };
    return { ...a, mode: 'home', s: 1 };
  }

  // ---------------------------------------------------------------------------------------------- drawing
  const svg = $('street');
  const layers = {};
  for (const name of ['back', 'ground', 'places', 'row2', 'buses', 'links', 'people', 'fx', 'link-words']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
  layers.row2.setAttribute('transform', `translate(0 ${DY})`);     // the second row of buildings: the first moved down
  const defs = mk('defs', {}, svg);
  const clip = mk('clipPath', { id: 'face' }, defs); mk('circle', { r: 16 }, clip);
  for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {     // the arrowheads of the links the graph beside a stop asks for (showRelated): the graph's own
    const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
    mk('path', { d: 'M0 0L10 5L0 10z' }, m);
  }
  const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
  const trim = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

  // The pencil of a school or any other building, as a person's has: pointed at (or pressed) it opens that individual's card right beside it, the town page's own.
  function structurePencil(parent, id, label, x, y) {
    const pencil = mk('g', { class: 'pencil', transform: `translate(${x} ${y})` }, parent);
    mk('circle', { r: 10, fill: '#17635a', stroke: '#fff', 'stroke-width': 1.5 }, pencil);
    mk('path', { d: 'M-4 4 L-3 1 L2 -4 L4 -2 L-1 3 Z M1 -3 L3 -1', fill: '#fff', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, pencil);
    mk('title', {}, pencil).textContent = `Edit ${label}`;
    let wait = null;
    const open = () => showCard(id, pencil);
    pencil.addEventListener('pointerenter', () => { clearTimeout(wait); wait = setTimeout(open, 220); });
    pencil.addEventListener('pointerleave', () => clearTimeout(wait));
    pencil.addEventListener('pointerdown', (e) => { e.stopPropagation(); clearTimeout(wait); open(); });
  }
  // How each kind of structure is drawn (a new kind of structure is one more entry, and a `kind` in plan.js).
  const STRUCTURES = {
    school(s) {
      // A small school is a small kind of building: one low floor, narrow, sandy. A big school is another kind: two floors, wider (layout),
      // brick red, a taller flagpole, the neon sign in the middle of the front. Each carries its name in white on the dark bar across its top.
      // A school nobody attends is the town's "Empty building" (Individuals.IsEmptyBuilding): shuttered, and it takes whoever is dropped on it.
      const st = staging.get(s.id), growing = st?.kind === 'up' && performance.now() - st.at < GROW_MS;
      const g = mk('g', { class: `school${s.big ? ' big' : ''}${s.empty ? ' empty' : ''}${growing ? ' grow' : ''}`, 'data-school': s.id }, layers.row2), top = s.big ? 122 : 186, roof = top - 14;
      if (growing) g.style.animationDelay = `-${Math.round(performance.now() - st.at)}ms`;
      if (s.empty) mk('title', {}, g).textContent = `${s.label}: an empty building, nobody attends yet. Drop somebody here and they will.`;
      mk('rect', { x: s.x, y: top, width: s.w, height: 252 - top, fill: s.big ? '#a8412f' : '#e3c27a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: s.x - 6, y: roof, width: s.w + 12, height: 26, fill: '#1c2a3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      const sign = mk('text', { class: 'sign school-name', x: s.cx, y: roof + 18 }, g); sign.textContent = trim(s.label, Math.floor(s.w / 8));      // on the dark bar
      mk('rect', { x: s.cx - (s.big ? 16 : 12), y: DOOR_Y - (s.big ? 44 : 36), width: s.big ? 32 : 24, height: s.big ? 44 : 36, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      const rows = s.big ? [top + 20, top + 86] : [top + 22];
      s.windowRects = [];
      const clearOf = s.big ? 38 : emptyNeonShows(s) ? 46 : 26;          // the middle of the front is kept clear for a sign
      for (const wy of rows) for (let wx = s.x + 16; wx < s.x + s.w - 30; wx += 44) if (Math.abs(wx + 11 - s.cx) > clearOf) { mk('rect', { class: 'window', x: wx, y: wy, width: 22, height: 22 }, g); s.windowRects.push({ x: wx, y: wy, width: 22, height: 22 }); }
      s.windowRects.push({ x: s.cx - (s.big ? 16 : 12), y: DOOR_Y - (s.big ? 44 : 36), width: s.big ? 32 : 24, height: s.big ? 44 : 36 });          // the front door is a place to be seen too
      mk('line', { x1: s.cx, x2: s.cx, y1: roof, y2: roof - 40, stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('polygon', { points: `${s.cx},${roof - 40} ${s.cx + 30},${roof - 31} ${s.cx},${roof - 22}`, fill: s.big ? '#d83a2e' : '#4b32c3' }, g);
      playground(g, s.x + s.w + 10, s.play / 150, { equipment: !s.empty });          // an empty school's yard is bare (owner, 2026-12-13)
      structurePencil(g, s.id, s.label, s.x + s.w + 4, roof - 2);
      if (s.big) parkingLot(g, s.lotX - 48);          // in front of the school, to the left of the front door
      neon(g, s, s.big ? top + 44 : top + 12);
      emptyNeon(g, s, DOOR_Y - 34);
    },
    building(b) {
      const g = mk('g', { class: 'building', 'data-building': b.id }, layers.row2);
      mk('rect', { x: b.x, y: 178, width: b.w, height: 74, fill: '#cdbf9f', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: b.x - 5, y: 170, width: b.w + 10, height: 10, fill: '#7c7566', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('rect', { x: b.cx - 11, y: DOOR_Y - 32, width: 22, height: 32, fill: '#5b6b7d', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      for (const wx of [b.x + 16, b.x + b.w - 40]) mk('rect', { class: 'window', x: wx, y: 192, width: 24, height: 22 }, g);
      const sign = mk('text', { class: 'sign', x: b.cx, y: 164 }, g); sign.textContent = trim(b.label, 26);
      mk('title', {}, g).textContent = b.empty ? `${b.label}: an empty building. Nothing is known about it yet: say something about it and it becomes more.` : `${b.label}: a building. Nothing says it is a school yet.`;
      structurePencil(g, b.id, b.label, b.x + b.w + 2, 168);
    },
  };
  // A school's playground, beside the building: a fence round a yard with swings, a slide and a seesaw. A small school's is a smaller one
  // (k of the big school's, standing on the same ground).
  // An empty school's (nobody attends it) is the sand and the fence alone: its swings, slide and seesaw are gone until somebody attends.
  function playground(parent, x0, k = 1, { equipment = true } = {}) {
    const g = mk('g', { class: `playground${equipment ? '' : ' bare'}`, transform: `translate(${x0} 252) scale(${k}) translate(${-x0} -252)` }, parent), ink = { stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linecap': 'round' };
    mk('title', {}, g).textContent = equipment ? 'The playground' : 'The playground of an empty school: its swings, slide and seesaw are gone until somebody attends it';
    mk('rect', { x: x0, y: 236, width: 150, height: 16, fill: '#e9d9a8' }, g);                         // the sand
    for (let i = 0; i <= 10; i++) mk('line', { x1: x0 + i * 15, x2: x0 + i * 15, y1: 238, y2: 252, ...ink, 'stroke-width': 1.5 }, g);
    mk('line', { x1: x0, x2: x0 + 150, y1: 242, y2: 242, ...ink, 'stroke-width': 1.5 }, g);           // the fence
    if (!equipment) return g;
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
    return g;
  }
  // The bus's parking lot, in front of the playground (a big school sends a bus): asphalt, painted bays, a sign.
  function parkingLot(parent, x0) {
    const g = mk('g', { class: 'parking-lot' }, parent);
    mk('title', {}, g).textContent = 'The school bus parks here when it is not in use';
    mk('rect', { x: x0, y: 256, width: 96, height: 30, rx: 3, fill: '#5c6672', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    for (const x of [x0 + 3, x0 + 93]) mk('line', { x1: x, x2: x, y1: 258, y2: 284, stroke: '#f4f8fb', 'stroke-width': 2 }, g);
    mk('line', { x1: x0 + 3, x2: x0 + 93, y1: 258, y2: 258, stroke: '#f4f8fb', 'stroke-width': 1.5, 'stroke-dasharray': '10 6' }, g);
    const word = mk('text', { class: 'lot-sign', x: x0 + 48, y: 283 }, g); word.textContent = 'BUS';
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
  // EMPTY is a neon sign too (owner, 2026-12-11: "Just like we get the BIG sign, we need an EMPTY sign"), across the front of a school
  // nobody attends: the town's Empty building (Individuals.IsEmptyBuilding, the plan's `empty`). It flickers on when the school becomes
  // empty (after the BIG sign has flickered out, when the last student of a big school goes) and out when somebody attends it again, for
  // FLICKER_MS; a drawing of the street while it flickers joins it part way, as the BIG sign does. The first drawing shows it as it is.
  const emptyStage = new Map(), seenEmpty = new Map();
  function watchEmpty() {
    const now = performance.now();
    for (const s of plan.schools) {
      const was = seenEmpty.get(s.id);
      if (was !== undefined && was !== s.empty) {
        const wait = s.empty && staging.get(s.id)?.kind === 'down' ? FLICKER_MS : 0;
        emptyStage.set(s.id, { on: s.empty, at: now + wait });
        setTimeout(() => { if (plan && L) { layout(); drawStatic(); syncPeople(); notes(); } }, wait + FLICKER_MS + 40);      // drawn as it is, after
      }
      seenEmpty.set(s.id, s.empty);
    }
  }
  function emptyNeonShows(s) {
    const st = emptyStage.get(s.id);
    return st && performance.now() - st.at < FLICKER_MS ? true : s.empty;
  }
  function emptyNeon(parent, s, top) {
    const st = emptyStage.get(s.id), e = st ? performance.now() - st.at : Infinity;
    const flicker = st && e < FLICKER_MS ? st : null;
    if (st && !flicker) emptyStage.delete(s.id);
    if (!flicker && !s.empty) return;
    const lit = flicker ? flicker.on : true;
    const n = mk('g', { class: `empty-neon${flicker ? (lit ? ' flicker-on' : ' flicker-off') : ''}`, 'data-empty-neon': lit ? 'on' : 'off' }, parent);
    if (flicker) n.style.animationDelay = `${Math.round(-e)}ms`;          // later than now (after the BIG sign has gone out), or part way
    mk('rect', { class: 'plate', x: s.cx - 38, y: top, width: 76, height: 28, rx: 4 }, n);
    mk('rect', { class: 'tube', x: s.cx - 35, y: top + 3, width: 70, height: 22, rx: 3 }, n);
    const word = mk('text', { x: s.cx, y: top + 20 }, n); word.textContent = 'EMPTY';
    mk('title', {}, n).textContent = `${s.label}: an empty building, nobody attends it. Drop somebody here and they will.`;
  }

  // Trees and shrubs fill the yard behind the second row and beside the buildings, in the same places every time for the same street, never in
  // the alley the children walk down (beside each building), in front of a building, or in the playground. They grow as a wood does, not on a grid
  // (owner, 2026-12-17: "very repetitive and not realistic at all, even for a cartoon"): groves with clearings between them, a few loners, several kinds
  // (tall spruces, broad firs, bare winter trees, bushes, rocks and tufts poking through the snow), each of its own height, width, green and lean,
  // smaller further back, with snow on every tier and a shadow on the ground.
  function drawPlants() {
    const g = mk('g', { id: 'plants' }, layers.ground), keep = [];
    for (const st of [...L.schools, ...L.buildings]) {
      // Plants may stand behind a building (it hides them), but not over its roof, sign or flag.
      const tall = st.kind === 'school' ? (st.big ? 168 : 112) : 82;
      keep.push({ x0: st.x - 14, x1: st.x + st.w + 14 + (st.play ? st.play + 16 : 0), y0: 252 + DY - tall, y1: 252 + DY + 70 });
      keep.push({ x0: st.cx - 18, x1: st.cx + 18, y0: 252 + DY - tall - 60, y1: 252 + DY });          // the flag
      keep.push({ x0: st.zx - 22, x1: st.zx + 22, y0: 340, y1: 252 + DY + 70 });
    }
    let seed = (Math.floor(L.W) % 997) + 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const pick = (list) => list[Math.floor(rnd() * list.length)];
    const y0 = 380, y1 = 252 + DY + 24, x0 = 10, x1 = L.RX - 40;
    // Groves: a few centres, each a soft patch; a spot is planted with the chance the groves around it give, so the yard has woods and clearings.
    const groves = Array.from({ length: Math.max(3, Math.round((x1 - x0) / 170)) }, () => ({ x: x0 + rnd() * (x1 - x0), y: y0 + rnd() * (y1 - y0), r: 45 + rnd() * 70, w: 0.6 + rnd() * 0.5 }));
    const density = (x, y) => Math.min(0.95, 0.07 + groves.reduce((d, c) => d + c.w * Math.exp(-((x - c.x) ** 2 + ((y - c.y) * 1.6) ** 2) / (2 * c.r * c.r)), 0));
    const spots = [];
    for (let y = y0; y < y1; y += 17) for (let x = x0 + rnd() * 18; x < x1; x += 16 + rnd() * 18) {
      const px = x + (rnd() - 0.5) * 12, py = y + (rnd() - 0.5) * 12, d = density(px, py);
      if (rnd() > d || keep.some((r) => px > r.x0 && px < r.x1 && py > r.y0 && py < r.y1)) continue;
      if (spots.some((o) => Math.abs(o.px - px) < 13 && Math.abs(o.py - py) < 7)) continue;          // no two on one spot
      // In a wood the trees are tall and close; in the open it is bushes, a bare tree, a rock or a tuft.
      const r = rnd(), kind = d > 0.45 ? (r < 0.55 ? 'spruce' : r < 0.8 ? 'fir' : r < 0.9 ? 'bush' : 'bare') : (r < 0.25 ? 'spruce' : r < 0.4 ? 'bare' : r < 0.65 ? 'bush' : r < 0.82 ? 'tuft' : 'rock');
      spots.push({ px, py, kind, k: (0.55 + 0.35 * (py - y0) / (y1 - y0)) * (0.75 + rnd() * 0.55) });
    }
    const greens = ['#2f6b4f', '#2a5f47', '#36785a', '#24543f', '#3d7f5c', '#2c6650'];
    const jag = (cx, top, bottom, half, teeth) => {     // one tier of a conifer: a triangle with a sawn lower edge
      const pts = [`${cx},${top}`];
      for (let i = 0; i <= teeth; i++) { const t = i / teeth, x = cx + half - 2 * half * t; pts.push(`${(x).toFixed(1)},${(bottom - (i % 2 ? 4 + rnd() * 3 : 0)).toFixed(1)}`); }
      return pts.join(' ');
    };
    const snowCap = (cx, top, half, depth) => {          // snow lying on a tier: its top, with a ragged lower edge
      const pts = [`${cx},${top}`, `${(cx + half).toFixed(1)},${(top + depth).toFixed(1)}`];
      for (let i = 1; i < 5; i++) { const t = i / 5; pts.push(`${(cx + half - 2 * half * t).toFixed(1)},${(top + depth - (i % 2 ? 2 + rnd() * 3 : -1 - rnd() * 2)).toFixed(1)}`); }
      pts.push(`${(cx - half).toFixed(1)},${(top + depth).toFixed(1)}`);
      return pts.join(' ');
    };
    for (const { px, py, kind, k } of spots.sort((a, b) => a.py - b.py)) {
      const at = mk('g', { transform: `translate(${px.toFixed(1)} ${py.toFixed(1)})`, 'data-plant': kind }, g);
      const p = mk('g', { transform: `scale(${(rnd() < 0.5 ? -k : k).toFixed(2)} ${k.toFixed(2)}) rotate(${((rnd() - 0.5) * 6).toFixed(1)} 0 36)` }, at);
      const shadow = (rx) => mk('ellipse', { cx: 4, cy: 37, rx, ry: rx * 0.22, fill: '#9fb3c8', opacity: 0.45 }, p);
      if (kind === 'spruce' || kind === 'fir') {
        const fir = kind === 'fir', h = (fir ? 44 : 56) + rnd() * 28, w = (fir ? 50 : 34) + rnd() * 14, tiers = 3 + Math.floor(rnd() * (fir ? 2 : 3)), green = pick(greens);
        shadow(w * 0.55);
        mk('rect', { x: -2.5, y: 26, width: 5, height: 11, fill: pick(['#6b4a2b', '#5a3d22', '#7a5533']) }, p);
        const top = 28 - h;
        for (let i = 0; i < tiers; i++) {
          const t0 = top + (h * 0.78 * i) / tiers - (i ? 4 : 0), t1 = top + (h * 0.78 * (i + 1)) / tiers + 10, half = (w / 2) * (0.45 + 0.55 * (i + 1) / tiers);
          mk('polygon', { points: jag(0, t0, t1, half, 6 + 2 * Math.floor(rnd() * 2)), fill: green }, p);
          mk('polygon', { points: jag(0, t0 + 2, t1, half * 0.5, 4), fill: '#000', opacity: 0.12, transform: `translate(${(half * 0.45).toFixed(1)} 0)` }, p);     // the side away from the sun
          if (rnd() < 0.85) mk('polygon', { points: snowCap(0, t0, half * (0.55 + rnd() * 0.25), (t1 - t0) * (0.3 + rnd() * 0.25)), fill: '#fff' }, p);
        }
      } else if (kind === 'bare') {
        const h = 40 + rnd() * 22, trunk = pick(['#5a3d22', '#6b4a2b', '#4c3420']);
        shadow(13);
        const branch = (x, y, len, ang, width, depth) => {
          const x2 = x + Math.sin(ang) * len, y2 = y - Math.cos(ang) * len;
          mk('line', { x1: x.toFixed(1), y1: y.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: trunk, 'stroke-width': width.toFixed(1), 'stroke-linecap': 'round' }, p);
          if (depth > 2 && rnd() < 0.7) mk('line', { x1: (x - 0.5).toFixed(1), y1: (y - 0.8).toFixed(1), x2: (x2 - 0.5).toFixed(1), y2: (y2 - 0.8).toFixed(1), stroke: '#fff', 'stroke-width': (width * 0.35).toFixed(1), 'stroke-linecap': 'round' }, p);
          if (depth > 0) for (let i = 0; i < 2 + (rnd() < 0.3 ? 1 : 0); i++) branch(x2, y2, len * (0.6 + rnd() * 0.2), ang + (i ? 1 : -1) * (0.3 + rnd() * 0.5), width * 0.62, depth - 1);
        };
        branch(0, 37, h * 0.42, (rnd() - 0.5) * 0.15, 5.5, 3);
      } else if (kind === 'bush') {
        const n = 3 + Math.floor(rnd() * 3), w = 22 + rnd() * 18, green = pick(greens);
        shadow(w * 0.7);
        const blobs = Array.from({ length: n }, (_, i) => ({ x: -w / 2 + (w * (i + 0.5)) / n + (rnd() - 0.5) * 5, r: 7 + rnd() * 6 }));
        for (const b of blobs) mk('circle', { cx: b.x.toFixed(1), cy: (35 - b.r * 0.8).toFixed(1), r: b.r.toFixed(1), fill: green }, p);
        for (const b of blobs) mk('circle', { cx: (b.x + b.r * 0.35).toFixed(1), cy: (35 - b.r * 0.6).toFixed(1), r: (b.r * 0.7).toFixed(1), fill: '#000', opacity: 0.1 }, p);
        for (const b of blobs) if (rnd() < 0.8) mk('ellipse', { cx: (b.x - b.r * 0.15).toFixed(1), cy: (35 - b.r * 1.55).toFixed(1), rx: (b.r * 0.75).toFixed(1), ry: (b.r * 0.32).toFixed(1), fill: '#fff' }, p);
      } else if (kind === 'rock') {
        const w = 10 + rnd() * 10;
        shadow(w * 0.6);
        mk('path', { d: `M${-w / 2} 37 Q${-w / 2} ${30 - rnd() * 4} ${-w / 6} ${27 - rnd() * 4} Q${w / 4} ${25 - rnd() * 3} ${w / 2} 37 Z`, fill: pick(['#8b949c', '#7d868f', '#9aa2a9']) }, p);
        mk('path', { d: `M${-w / 3} ${30} Q${-w / 8} ${26} ${w / 4} ${28}`, stroke: '#fff', 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }, p);
      } else {
        for (let i = 0; i < 4 + Math.floor(rnd() * 4); i++) {
          const x = (rnd() - 0.5) * 12;
          mk('path', { d: `M${x.toFixed(1)} 37 q${((rnd() - 0.5) * 6).toFixed(1)} -${(5 + rnd() * 7).toFixed(1)} ${((rnd() - 0.5) * 8).toFixed(1)} -${(7 + rnd() * 7).toFixed(1)}`, stroke: pick(['#5f7f4a', '#6e8a52', '#4f6e3f', '#8a7a4a']), 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }, p);
        }
      }
    }
  }
  // How light it is, 0 at night to 1 by day: the ground, the sidewalks, the road, the mountains and the plants go dark with the sky.
  const DAY = [[0, 0], [5, 0], [6.5, 0.55], [8, 1], [16, 1], [17.8, 0.55], [19.3, 0], [24, 0]];
  const daylight = (hour) => { const h = hour % 24; for (let i = 1; i < DAY.length; i++) if (h <= DAY[i][0]) { const [h0, f0] = DAY[i - 1], [h1, f1] = DAY[i]; return f0 + ((h - h0) / (h1 - h0)) * (f1 - f0); } return 0; };
  let lit = -1;
  function lightTheGround(f) {
    if (Math.abs(f - lit) < 0.015) return;
    lit = f;
    const set = (sel, day, night) => { for (const el of document.querySelectorAll(sel)) el.setAttribute('fill', mix(night, day, f)); };
    set('#lawn', '#f4f8fb', '#1d2a44'); set('.sidewalk', '#dfe7ef', '#2a3856'); set('.road', '#4a5562', '#262d39'); set('#trees-bg', '#f8fbfd', '#1b2740');
    const dim = (id, lowest) => { const el = document.getElementById(id); if (el) el.style.filter = `brightness(${(lowest + (1 - lowest) * f).toFixed(2)})`; };
    dim('mountains', 0.4); dim('plants', 0.42);
  }
  // The trees are under the summary, a strip of their own, so the street, the day and the summary fit the screen together.
  function drawTrees() {
    const t = $('trees');
    t.setAttribute('viewBox', `0 0 ${L.W} 84`);
    while (t.firstChild) t.removeChild(t.firstChild);
    mk('rect', { id: 'trees-bg', x: 0, y: 0, width: L.W, height: 84, fill: '#f8fbfd' }, t);
    for (let x = 60; x < L.W; x += 170) {
      const g = mk('g', { transform: `translate(${x + ((x / 170) % 2) * 40} ${46 + ((x / 170) % 3) * 8})` }, t);
      mk('rect', { x: -4, y: 20, width: 8, height: 16, fill: '#6b4a2b' }, g);
      for (const [dy, w] of [[8, 30], [-6, 24], [-18, 17]]) mk('polygon', { points: `0,${dy - 18} ${-w / 2},${dy + 8} ${w / 2},${dy + 8}`, fill: '#2f6b4f' }, g);
      mk('polygon', { points: '0,-36 -7,-24 7,-24', fill: '#fff' }, g);
    }
  }

  // The big-school setting sits in the field inside the U of the road (top right of it, under the road along the houses), so it takes no room of its own
  // and nothing of the sky: its place is the street's own point, followed to the screen whatever the frame's shape.
  function placeSetting() {
    const m = svg.getScreenCTM(), box = svg.parentElement.getBoundingClientRect(), pill = document.querySelector('.setting.in-scene');
    if (!m || !pill || !L) return;
    pill.style.left = `${m.a * (L.RX - 26 - 14) + m.e - box.left}px`;
    pill.style.top = `${m.d * 358 + m.f - box.top}px`;
  }
  new ResizeObserver(() => placeSetting()).observe(svg);

  function drawStatic() {
    for (const n of ['back', 'ground', 'places', 'row2', 'buses']) clear(layers[n]);
    svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
    placeSetting();
    const sky = mk('rect', { id: 'sky', x: 0, y: 0, width: L.W, height: 300, fill: '#8ecbff' }, layers.back);
    mk('circle', { id: 'sun', r: 22, fill: '#ffe27a' }, layers.back);
    const mountains = mk('g', { id: 'mountains' }, layers.back);        // dimmed at night
    const ranges = [['#9fb3c8', 80, 150], ['#7f97b0', 110, 120]];
    ranges.forEach(([colour, step, height], r) => {
      const pts = [`0,250`];
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); pts.push(`${x + step / 2},${250 - peak}`, `${x + step},250`); }
      mk('polygon', { points: pts.join(' '), fill: colour }, mountains);
      for (let x = -40, k = r * 3; x < L.W + step; x += step, k++) { const peak = height * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7))); mk('polygon', { points: `${x + step / 2},${250 - peak} ${x + step / 2 - 16},${250 - peak + 26} ${x + step / 2 + 16},${250 - peak + 26}`, fill: '#fff' }, mountains); }
    });
    // The ground: snow everywhere under the mountains, and the street, a U: the road under the houses, the road down the right side, the road
    // under the second row (the second row's strips are the first's moved down by DY). Zebra stripes where the children cross, at the side of each building.
    mk('rect', { id: 'lawn', x: 0, y: 250, width: L.W, height: H - 250, fill: '#f4f8fb' }, layers.ground);
    const RX0 = L.RX - 26, RX1 = L.RX + 26;
    for (const dy of [0, DY]) {
      mk('rect', { class: 'sidewalk', x: 0, y: 286 + dy, width: L.W, height: 14, fill: '#dfe7ef' }, layers.ground);
      mk('rect', { class: 'sidewalk', x: 0, y: 352 + dy, width: L.W, height: 12, fill: '#dfe7ef' }, layers.ground);
      mk('rect', { class: 'road', x: 0, y: 300 + dy, width: RX1, height: 52, fill: '#4a5562' }, layers.ground);
      mk('line', { x1: 0, x2: L.RX, y1: 326 + dy, y2: 326 + dy, stroke: '#f4d35e', 'stroke-width': 3, 'stroke-dasharray': '26 18' }, layers.ground);
    }
    mk('rect', { class: 'road', x: RX0, y: 300, width: 52, height: 52 + DY, fill: '#4a5562' }, layers.ground);
    mk('line', { x1: L.RX, x2: L.RX, y1: 326, y2: 326 + DY, stroke: '#f4d35e', 'stroke-width': 3, 'stroke-dasharray': '26 18' }, layers.ground);
    for (const pad of L.pads) mk('ellipse', { class: 'road', cx: pad.x, cy: pad.y, rx: 44, ry: 29, fill: '#4a5562' }, layers.ground);          // where a bus turns round
    for (const st of [...L.schools, ...L.buildings]) {
      const z = mk('g', { class: 'zebra' }, layers.ground);
      for (let yy = 304; yy < 350; yy += 9) mk('rect', { x: st.zx - 15, y: yy, width: 30, height: 5, fill: '#fff', opacity: 0.92 }, z);
    }
    drawPlants();
    drawTrees();
    lit = -1;          // the ground is coloured for the hour again
    for (const h of L.houses) {
      const g = mk('g', { class: 'house', 'data-house': h.i }, layers.places);
      // Two floors, for up to four people: the children upstairs, the parents downstairs, in the corners (see `nests`).
      mk('rect', { x: h.x + 6, y: h.top, width: h.w - 12, height: 252 - h.top, fill: PALETTE[h.i % PALETTE.length], stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('line', { x1: h.x + 6, x2: h.x + h.w - 6, y1: h.floor, y2: h.floor, stroke: '#1c2a3a', 'stroke-width': 1, 'stroke-opacity': 0.35 }, g);
      mk('polygon', { points: `${h.x - 6},${h.top + 2} ${h.cx},${h.top - 62} ${h.x + h.w + 6},${h.top + 2}`, fill: '#8a4b3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('polygon', { points: `${h.cx - 30},${h.top - 28} ${h.cx},${h.top - 62} ${h.cx + 30},${h.top - 28}`, fill: '#fff' }, g);
      mk('rect', { x: h.cx - 9, y: DOOR_Y - 30, width: 18, height: 30, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      // A house somebody gave an address is marked with it, on a plate on the roof; a house with none has no plate.
      if (h.address) {
        const text = trim(h.address, Math.max(8, Math.floor((h.w - 40) / 6))), plateW = Math.min(h.w - 24, text.length * 6.4 + 14);
        mk('rect', { class: 'address-plate', x: h.cx - plateW / 2, y: h.top - 25, width: plateW, height: 17, rx: 4 }, g);
        const t = mk('text', { class: 'address', x: h.cx, y: h.top - 12.5 }, g); t.textContent = text;
        mk('title', {}, g).textContent = `${h.address}: ${h.members.map((m) => plan.people.find((q) => q.id === m)?.label ?? m).join(', ')} live here`;
      }
      h.windows = [h.x + 14, h.x + h.w - 36].map((wx) => mk('rect', { class: 'window', x: wx, y: h.top + 14, width: 22, height: 20 }, g));
    }
    // The park: a playground of the street's own to the right of the houses, with a sign (the friends who go to a school play here after it).
    { const g = playground(layers.places, L.park.x0, L.park.k); g.classList.add('park'); g.querySelector('title').textContent = 'The park: the friends who go to a school play here after it'; }
    { const sign = mk('text', { class: 'sign park-name', x: L.park.x0 + L.park.w / 2, y: 252 - 66 }, layers.places); sign.textContent = 'Park'; }
    if (L.words) {
      const fo = mk('foreignObject', { class: 'stop-words', x: L.words.x, y: HOUSE_TOP - 20, width: L.words.w, height: 252 - HOUSE_TOP + 20 }, layers.places);
      // A yellow note with an x: closed, it is a yellow question mark in the same place, and the note comes back when that is pressed (kept in this browser).
      const box = document.createElement('div');
      box.className = 'stop-words-text';
      box.innerHTML = `<button type="button" class="words-toggle" aria-label="Close this note" title="Close this note: a question mark in the top right corner opens it again">×</button><b>${esc(stopWords.title)}</b> <span>${esc(stopWords.text)}</span>`;
      box.querySelector('button').addEventListener('click', () => toggleWords(true));
      fo.appendChild(box);
    }
    // The question mark that opens the note again: in the scene's top right corner, beside the clock (owner, 2026-12-13).
    const ask = $('words-open');
    ask.hidden = !(stopWords && wordsClosed);
    if (stopWords) ask.title = `${stopWords.title}: ${stopWords.text}`;
    for (const st of [...L.schools, ...L.buildings]) STRUCTURES[st.kind](st);
    // Inside a school somebody is behind its wall: they show only where there is a window (or the open front door), in the street's own coordinates.
    for (const old of [...defs.querySelectorAll('clipPath[id^="in-"], clipPath[id^="bus-clip-"]')]) old.remove();
    L.schools.forEach((st, i) => {
      st.clipId = `in-${i}`;
      const c = mk('clipPath', { id: st.clipId }, defs);
      for (const r of st.windowRects || []) mk('rect', { ...r, y: r.y + DY }, c);
    });
    buses = [...L.buses.values()].map((b) => {
      const g = mk('g', { class: 'bus', 'data-bus': b.school.id }, layers.buses), body = mk('g', { class: 'bus-body' }, g);
      const p0 = busAt(b, u);
      // The windows of the bus, in the street's coordinates, moved every frame: the children who ride in it show at them and nowhere else.
      const clip = mk('clipPath', { id: `bus-clip-${b.school.id}` }, defs), windows = [];
      for (let i = 0; i < 7; i++) windows.push(mk('polygon', { points: '0,0 0,0 0,0' }, clip));
      return { g, body, bus: b, clipId: `bus-clip-${b.school.id}`, windows, h: { x: p0.hx, y: p0.hy } };
    });
  }

  // A school bus as a box seen from the street: a yellow body of faces drawn for the way it points (it turns through every angle: a side, a
  // corner of it, the front, the rear), with its windows, lights and wheels on the faces that show. The ground is squashed (K) as a view from a
  // little above squashes it. `geom(hx, hy)` gives the corners; `drawBus` draws it in a group of its own, every frame.
  const BUS = { A: 40, B: 15, Z0: 4, Z1: 35, K: 0.55 };
  function busGeom(hx, hy) {
    const n = Math.hypot(hx, hy) || 1, fx = hx / n, fy = hy / n, rx = -fy, ry = fx;      // forward and right, on the ground (x east, y toward the viewer)
    const P = (sf, sr, z) => ({ x: fx * BUS.A * sf + rx * BUS.B * sr, y: (fy * BUS.A * sf + ry * BUS.B * sr) * BUS.K - z });
    return { fx, fy, rx, ry, P };
  }
  function drawBus(g, hx, hy) {
    while (g.firstChild) g.removeChild(g.firstChild);
    const G = busGeom(hx, hy), { fx, fy, ry, P } = G, K = BUS.K, ink = '#1c2a3a';
    const quad = (pts, fill, extra = {}) => mk('polygon', { points: pts.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '), fill, stroke: ink, 'stroke-width': 1.4, 'stroke-linejoin': 'round', ...extra }, g);
    const wheel = (sf, sr) => { const c = P(sf, sr, 6); mk('ellipse', { cx: c.x, cy: c.y, rx: 6.2, ry: 6.8, fill: ink }, g); mk('ellipse', { cx: c.x, cy: c.y, rx: 2.4, ry: 2.6, fill: '#9aa5b1' }, g); };
    mk('polygon', { points: [[-1.05, -1.1], [1.05, -1.1], [1.05, 1.1], [-1.05, 1.1]].map(([sf, sr]) => { const q = P(sf, sr, 0); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(' '), fill: 'rgba(0,0,0,0.22)' }, g);     // its shadow
    // The faces that face the viewer, the far ones first.
    const faces = [];
    if (ry > 0.02) faces.push({ kind: 'side', sr: 1, d: ry * BUS.B * K });
    if (ry < -0.02) faces.push({ kind: 'side', sr: -1, d: -ry * BUS.B * K });
    if (fy > 0.02) faces.push({ kind: 'front', d: fy * BUS.A * K });
    if (fy < -0.02) faces.push({ kind: 'rear', d: -fy * BUS.A * K });
    faces.sort((a, b) => a.d - b.d);
    const { Z0, Z1 } = BUS, shade = { side: '#f6c21a', front: '#f2b90b', rear: '#dda70c' };
    for (const f of faces) {
      if (f.kind === 'side') {
        const sr = f.sr;
        quad([P(-1, sr, Z0), P(1, sr, Z0), P(1, sr, Z1 - 5), P(0.82, sr, Z1), P(-1, sr, Z1)], f.d > 0 ? shade.side : '#e6b10d');
        for (const z of [15, 11]) { const a = P(-1, sr, z), b = P(1, sr, z); mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: ink, 'stroke-width': 1.2 }, g); }
        for (let i = 0; i < 6; i++) { const s0 = -0.9 + i * 0.235, s1 = s0 + 0.19; quad([P(s0, sr, 20), P(s1, sr, 20), P(s1, sr, 31), P(s0, sr, 31)], '#cfe8ff', { 'stroke-width': 1 }); }
        quad([P(0.9, sr, 20), P(0.99, sr, 20), P(0.99, sr, 27), P(0.9, sr, 29)], '#cfe8ff', { 'stroke-width': 1 });      // the windscreen's edge
        wheel(-0.58, sr); wheel(0.6, sr);
        const b2 = P(1, sr, 5); mk('circle', { cx: b2.x, cy: b2.y, r: 2.2, fill: '#ffe27a', stroke: ink, 'stroke-width': 0.8 }, g);
      } else if (f.kind === 'front') {
        quad([P(1, -1, Z0), P(1, 1, Z0), P(1, 1, Z1), P(1, -1, Z1)], shade.front);
        quad([P(1, -0.82, 18), P(1, 0.82, 18), P(1, 0.82, 31), P(1, -0.82, 31)], '#cfe8ff', { 'stroke-width': 1.1 });
        { const a = P(1, 0, 18), b = P(1, 0, 31); mk('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: ink, 'stroke-width': 1.1 }, g); }
        for (const sr of [-0.72, 0.72]) { const c = P(1, sr, 11); mk('circle', { cx: c.x, cy: c.y, r: 3.3, fill: '#ffe27a', stroke: ink, 'stroke-width': 1 }, g); const r = P(1, sr, 38); mk('circle', { cx: r.x, cy: r.y, r: 2.3, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
        quad([P(1, -0.34, 5), P(1, 0.34, 5), P(1, 0.34, 12), P(1, -0.34, 12)], ink);
        quad([P(1.02, -1.02, 2), P(1.02, 1.02, 2), P(1.02, 1.02, 6), P(1.02, -1.02, 6)], ink, { 'stroke-width': 0.6 });
        wheel(0.6, -1); wheel(0.6, 1);
      } else {
        quad([P(-1, -1, Z0), P(-1, 1, Z0), P(-1, 1, Z1), P(-1, -1, Z1)], shade.rear);
        quad([P(-1, -0.78, 20), P(-1, 0.78, 20), P(-1, 0.78, 31), P(-1, -0.78, 31)], '#cfe8ff', { 'stroke-width': 1.1 });
        for (const sr of [-0.82, 0.82]) { const c = P(-1, sr, 11); quad([P(-1, sr - 0.1, 9), P(-1, sr + 0.1, 9), P(-1, sr + 0.1, 14), P(-1, sr - 0.1, 14)], '#e53935', { 'stroke-width': 0.8 }); void c; const r = P(-1, sr, 38); mk('circle', { cx: r.x, cy: r.y, r: 2.3, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
        quad([P(-1.02, -1.02, 2), P(-1.02, 1.02, 2), P(-1.02, 1.02, 6), P(-1.02, -1.02, 6)], ink, { 'stroke-width': 0.6 });
        wheel(-0.58, -1); wheel(-0.58, 1);
      }
    }
    quad([P(-1, -1, Z1), P(1, -1, Z1), P(1, 1, Z1), P(-1, 1, Z1)], '#ffd84a');                                    // the roof
    for (const sf of [0.8, -0.85]) { const l = P(sf, 0, Z1 + 2.5); mk('circle', { cx: l.x, cy: l.y, r: 2.4, fill: '#e53935', stroke: ink, 'stroke-width': 0.8 }, g); }
    return G;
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
    for (const [id, p] of people) if (!plan.people.some((q) => q.id === id)) { p.wrap.remove(); people.delete(id); }
    for (const q of plan.people) {
      let p = people.get(q.id);
      if (!p) {
        const wrap = mk('g', { class: 'clipper' }, layers.people);          // in the street's coordinates, so it can show only the windows of a school
        const g = mk('g', { class: 'person', 'data-person': q.id }, wrap);
        // A body under the head (South Park's: a big head on a small body): a coat, arms and legs that swing when they walk. It is drawn
        // first, so the head is over it; the colour of the coat is the person's own, from their name.
        const parts = bodyOf(g, q.id);
        const body = mk('g', { class: 'body' }, g);
        mk('circle', { class: 'ring', r: 17 }, body);
        // The outside of the picture, coloured with the person's favorite color when they have one (see syncPeople).
        mk('circle', { class: 'fav-edge', r: 22 }, body);
        mk('circle', { class: 'fav', r: 19.5 }, body);
        const initial = mk('text', { class: 'initial', y: 5 }, body); initial.textContent = String(q.label).slice(0, 1);
        if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, body); img.setAttribute('referrerpolicy', 'no-referrer'); }
        const name = mk('text', { class: 'name', y: 52 }, g); name.textContent = q.label;
        // Inside the house, where they are small, the name is bigger in proportion and white, so it stands out against the wall.
        const inside = mk('text', { class: 'name-in', y: 31 }, g); inside.textContent = q.label;
        // The juggler's clown hat (a striped red cone with a yellow pompom) and three balls: shown while they juggle (see render).
        const clown = mk('g', { class: 'clown', display: 'none' }, g);
        mk('polygon', { points: '-11,-13 11,-13 0,-46', fill: '#e53935', stroke: '#1c2a3a', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, clown);
        mk('polygon', { points: '-8,-21 8,-21 6.4,-27 -6.4,-27', fill: '#ffd84a' }, clown);
        mk('polygon', { points: '-4.6,-34 4.6,-34 3,-40 -3,-40', fill: '#ffd84a' }, clown);
        mk('ellipse', { cx: 0, cy: -13, rx: 13, ry: 3.4, fill: '#4b32c3', stroke: '#1c2a3a', 'stroke-width': 1.2 }, clown);
        mk('circle', { cx: 0, cy: -47, r: 4.6, fill: '#ffd84a', stroke: '#1c2a3a', 'stroke-width': 1.2 }, clown);
        const balls = mk('g', { class: 'balls', display: 'none' }, g);
        for (const fill of ['#e53935', '#3b8ee8', '#46b36b']) mk('circle', { r: 4.2, fill, stroke: '#1c2a3a', 'stroke-width': 1.2 }, balls);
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
        p = { g, wrap, cur: null, parts };
        people.set(q.id, p);
      }
      // A favorite color (any color the browser knows: a name, #rrggbb ...) colours the outside of the picture; one it does not know is said, not drawn.
      const color = q.color && CSS.supports('color', q.color) ? q.color : null;
      p.g.classList.toggle('has-color', !!color);
      color ? p.g.style.setProperty('--fav', color) : p.g.style.removeProperty('--fav');
      const colorSaid = q.color ? (color ? `favorite color ${q.color}` : `says their favorite color is ${q.color}, which is not a color the street knows`) : '';
      p.g.querySelector('title').textContent = `${q.label}: ${[...(plan.why[q.id] || []), colorSaid].filter(Boolean).join('; ')}`;
      // A child at a big school wears a little bus on their picture: the bus takes them there and back.
      const badge = p.g.querySelector('.badge');
      if (q.bigSchool && !badge) {
        // A bright orange disc with a white bus on it and a white rim: a badge, which cannot be taken for the colour of somebody's clothes.
        const b = mk('g', { class: 'badge', transform: 'translate(13 13)' }, p.g.querySelector('.body'));
        mk('circle', { r: 12.5, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.5 }, b);
        mk('circle', { r: 10, fill: '#ff6a00' }, b);
        mk('rect', { x: -7.5, y: -5, width: 15, height: 9, rx: 2.2, fill: '#fff' }, b);
        for (const wx of [-5.5, -1.3, 2.9]) mk('rect', { x: wx, y: -3.4, width: 3.2, height: 3.2, rx: 0.6, fill: '#ff6a00' }, b);
        for (const wx of [-4.2, 4.2]) mk('circle', { cx: wx, cy: 4.6, r: 1.9, fill: '#fff', stroke: '#ff6a00', 'stroke-width': 0.8 }, b);
        mk('title', {}, b).textContent = 'Goes to a big school: the school bus takes them there and back';
      } else if (!q.bigSchool && badge) badge.remove();
      // A student (stated, or concluded by the town: Domain and range) wears a little graduation cap on a badge: their credentials, as the bus is
      // the big school's. Blue with a white rim, on the other side of the picture from the bus, so both can be worn.
      const cap = p.g.querySelector('.student-badge');
      if (q.student && !cap) {
        const b = mk('g', { class: 'student-badge', transform: 'translate(-13 13)' }, p.g.querySelector('.body'));
        mk('circle', { r: 12.5, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.5 }, b);
        mk('circle', { r: 10, fill: '#1f4fd8' }, b);
        mk('path', { d: 'M-4.5 0 V4 Q0 7 4.5 4 V0', fill: '#fff' }, b);                    // the cap's band
        mk('path', { d: 'M0 -6.5 L9 -2.2 L0 2 L-9 -2.2 Z', fill: '#fff', stroke: '#1f4fd8', 'stroke-width': 0.6, 'stroke-linejoin': 'round' }, b);   // the board
        mk('path', { d: 'M7.4 -1.4 V4.2', stroke: '#ffc400', 'stroke-width': 1.3, 'stroke-linecap': 'round' }, b);                       // the tassel
        mk('circle', { cx: 7.4, cy: 4.8, r: 1.3, fill: '#ffc400' }, b);
        mk('title', {}, b).textContent = 'A student';
      } else if (!q.student && cap) cap.remove();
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
  const aside = new Map();       // somebody set aside by hand: id -> { x, y, mode } (held while their mode stays the mode they were in)
  function startDrag(id, e) {
    if (e.button !== 0 || drag || !L || !plan) return;
    const p = people.get(id);
    if (!p) return;
    e.preventDefault();
    drag = { id, from: plan.attends[id] ?? null, home: L.home.get(id).i, mode: where(id, u).mode, pointer: e.pointerId, pos: toSvg(e) };
    p.g.classList.add('dragging');
    layers.people.append(p.wrap);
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
    // Dropped on bare ground, where it changes nothing in the town: they are SET ASIDE there (owner, 2026-12-13: "we need to be able to move them out of the way if they are
    // blocking something. It can forget when they go away"): they stay where they were put for as long as they are doing what they were doing, and the street forgets it when they go.
    if (dropped && !leaving && marry === null) aside.set(id, { x: drag.pos.x, y: drag.pos.y - 6, mode });
    if (!leaving && marry === null) return putBack();
    p.hold = true;                         // stays where it was dropped until the town has answered
    try { await (leaving ? separate(id) : marryTo(id, marry)); } catch (err) { console.error(err); say(err.message); } finally { done(); }
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  // One request to the town: its edits, then the street and the graph beside it look again at once.
  async function postEdits(edits, landed = () => {}) {
    const res = await fetch('/api/sdlaf/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: JSON.stringify({ edits }) });
    const body = await res.json();
    landed();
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
    // Looking again first: a card that was last drawn a while ago is made from the town as it is now, not as it was.
    if (cardReady) { cardFrame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); cardFrame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin); }
  }
  // The card on show looks again whenever anything of the town changed (the street asks the town every few seconds, and the stop's page
  // says at once when the graph beside it changed something), so what it shows never lags what the rest of the page shows.
  const lookAgainAtCard = () => { if (cardFrame && cardReady && cardPop && !cardPop.hidden) cardFrame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); };
  function hideCard() { if (cardPop) cardPop.hidden = true; cardFor = null; }
  function highlight(id, on) {
    people.get(id)?.g.classList.toggle('lit', on);
    for (const li of document.querySelectorAll(`[data-lives~="${CSS.escape(id)}"]`)) li.classList.toggle('lit', on);
  }

  // ---- the links the town's graph beside a stop asks for (erb-links): every link of a name pointed at there, the one link of a
  // predicate pointed at, and the links of the lines marked with Ctrl-click. They are drawn here between the people (and the schools
  // and buildings) as they move, the way the graph draws them: a straight line with an arrow to its object and its words beside it, a
  // stated link solid, a concluded one dashed, a contradiction red, and several between the same two fanned apart. The links are the
  // graph's own facts, handed over with the message: the street works none of them out.
  let related = null;
  function showRelated(links, focus) {
    clear(layers.links); clear(layers['link-words']);
    for (const p of people.values()) p.g.classList.remove('related');
    // The graph steps back everybody who is not the one picked or linked to them; so does the street (focus: those who stay in view).
    const keep = focus?.length ? new Set(focus) : null;
    for (const [id, p] of people) p.g.classList.toggle('stepback', !!keep && !keep.has(id));
    for (const g of document.querySelectorAll('[data-school], [data-building]')) g.classList.toggle('stepback', !!keep && !keep.has(g.dataset.school ?? g.dataset.building));
    related = null;
    if (!links?.length) return;
    const pairs = new Map();
    const lines = links.filter((l) => l.s !== l.o).map((l) => {
      const kind = l.bad ? 'bad' : l.state === 'stated' ? 'stated' : 'concluded', [first, second] = [l.s, l.o].sort();
      const g = mk('g', { class: `relation ${kind}`, 'data-s': l.s, 'data-o': l.o }, layers.links);
      const line = { ...l, kind, first, second, g, halo: mk('path', { class: 'halo' }, g), path: mk('path', { class: 'line', 'marker-end': `url(#rel-arrow-${kind})` }, g) };
      line.text = mk('text', { class: `relation tag ${kind}` }, layers['link-words']);        // (its words over the people)
      line.text.textContent = l.words;
      const key = `${first}|${second}`;
      if (!pairs.has(key)) pairs.set(key, []);
      pairs.get(key).push(line);
      return line;
    });
    for (const group of pairs.values()) group.forEach((line, i) => { line.i = i; line.n = group.length; });
    for (const id of new Set(lines.flatMap((l) => [l.s, l.o]))) people.get(id)?.g.classList.add('related');
    related = { lines };
    drawRelated();
  }
  // Where a link ends: a person's head as drawn now (and how far its edge is from the middle), or the front of a school or building.
  function anchorOf(id) {
    const p = people.get(id);
    if (p?.cur) return { x: p.cur.x, y: p.cur.y, r: 17 * (p.size ?? 1) + 2 };
    const st = L && [...L.schools, ...L.buildings].find((x) => x.id === id);
    if (st) { const top = st.kind === 'school' ? (st.big ? 122 : 186) : 178; return { x: st.cx, y: (top + 252) / 2 + DY, r: 0 }; }
    return null;
  }
  function drawRelated() {
    if (!related) return;
    for (const line of related.lines) {
      const A = anchorOf(line.first), B = anchorOf(line.second);
      line.g.style.display = line.text.style.display = A && B ? '' : 'none';
      if (!A || !B) continue;
      // As on the graph (drawGraph in sdlaf.js): one link between two is straight; several fan out, each bent 32 further than the last,
      // its words on the outer side of its own line.
      const vx = B.x - A.x, vy = B.y - A.y, len = Math.hypot(vx, vy) || 1, px = -vy / len, py = vx / len;
      const fan = (line.i - (line.n - 1) / 2) * 32;
      const c = { x: (A.x + B.x) / 2 + px * fan * 2, y: (A.y + B.y) / 2 + py * fan * 2 };
      const toward = (from, to, by) => { const d = Math.hypot(to.x - from.x, to.y - from.y) || 1; return { x: from.x + ((to.x - from.x) / d) * by, y: from.y + ((to.y - from.y) / d) * by }; };
      const a = toward(A, c, A.r), b = toward(B, c, B.r), [from, to] = line.s === line.first ? [a, b] : [b, a];
      const d = `M${from.x.toFixed(1)} ${from.y.toFixed(1)}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
      line.halo.setAttribute('d', d); line.path.setAttribute('d', d);
      const u = line.n === 1 ? 0.5 : 0.5 + (line.i - (line.n - 1) / 2) * (0.36 / (line.n - 1)), lift = Math.sign(fan) * 7;
      line.m = { x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u ** 2 * b.x + px * lift, y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u ** 2 * b.y + py * lift };
      if (line.w === undefined) line.w = line.text.getComputedTextLength() + 6;
    }
    // The words of links close together are moved apart (up or down, whichever is nearer), so each can be read.
    const shown = related.lines.filter((l) => l.m && l.text.style.display !== 'none');
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < shown.length; i++) for (let j = 0; j < i; j++) {
        const P = shown[j].m, Q = shown[i].m, gap = 13 - Math.abs(Q.y - P.y);
        if (Math.abs(Q.x - P.x) < (shown[i].w + shown[j].w) / 2 && gap > 0) { const k = Q.y >= P.y ? 1 : -1; Q.y += (k * gap) / 2; P.y -= (k * gap) / 2; }
      }
    }
    for (const l of shown) { l.text.setAttribute('x', l.m.x.toFixed(1)); l.text.setAttribute('y', (l.m.y + 3.5).toFixed(1)); }
  }
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-links') showRelated(e.data.links, e.data.focus); });

  // Whoever nothing is known about has no house: they wait in a list at the right side of the street, a face and a name each, and a click opens
  // their card to say something about them (then they move in).
  function unknownsList() {
    const box = $('unknowns');
    box.hidden = !plan.unknowns.length;
    box.innerHTML = plan.unknowns.length ? `<h3 title="Nothing is known about them yet: no link, no school, no address. Say something about one of them and they move into the street.">Unknown</h3>`
      + plan.unknowns.map((p) => `<button type="button" class="unknown" data-unknown="${esc(p.id)}" title="Nothing is known about ${esc(p.label)} yet. Click to say something about them.">${p.image ? `<img src="${esc(p.image)}" alt="">` : '<span class="face">?</span>'}<span>${esc(p.label)}</span></button>`).join('') : '';
    for (const b of box.querySelectorAll('[data-unknown]')) b.addEventListener('pointerdown', (e) => fromList(b, e));
  }
  // Somebody in the list is dragged out of it the way a person on the street is: onto a school or a building they attend it, onto a house with a grown-up
  // who has no spouse they marry them; either is something known, so they move in. A press that does not move opens their card.
  function fromList(b, e) {
    if (e.button !== 0) return;
    e.preventDefault();
    const id = b.dataset.unknown, start = { x: e.clientX, y: e.clientY };
    const ghost = b.cloneNode(true); ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
    let moved = false;
    const at = (ev) => { ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`; };
    const lit = (ev) => {
      const place = placeAt(ev), house = place ? null : houseAt(ev);
      for (const el of svg.querySelectorAll('.school, .building')) el.classList.toggle('drop', !!place && placeIdOf(el) === place);
      for (const el of svg.querySelectorAll('.house')) el.classList.toggle('drop', house !== null && Number(el.dataset.house) === house && partnerAt(id, house) !== null);
      return { place, house };
    };
    const move = (ev) => { if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 5) { moved = true; ghost.hidden = false; } if (moved) { at(ev); lit(ev); } };
    const up = async (ev) => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
      ghost.remove();
      if (!moved || ev.type !== 'pointerup') { if (!moved) showCard(id, b); return; }
      const { place, house } = lit(ev);
      for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
      const partner = house === null ? null : partnerAt(id, house);
      try { if (place) await moveStudent(id, null, place); else if (partner !== null) await marryTo(id, partner); } catch (err) { console.error(err); say(err.message); }
    };
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  }
  function notes() {
    unknownsList();
    const name = (id) => plan.people.find((p) => p.id === id).label;
    $('lives').innerHTML = plan.households.map((h) => `<li data-lives="${esc(h.members.join(' '))}"><b>${esc(h.label)}</b>${h.address ? `<span class="tag">${esc(h.address)}</span>` : ''}<small>${h.members.map((m) => `${esc(name(m))}: ${esc((plan.why[m] || [''])[0])}`).join(' · ')}</small></li>`).join('')
      || '<li>Nobody lives on this street yet.</li>';
    // Every school and building, with how many go there: a school by its students (and whether it sends a bus), a place somebody
    // attends that nothing says is a school, and the empty buildings: individuals nothing is known about.
    const count = (n) => `${n} student${n === 1 ? '' : 's'}`;
    const names = (ids) => ids.map((m) => esc(plan.people.find((p) => p.id === m)?.label ?? m)).join(', ');
    $('schools').innerHTML = plan.schools.map((s) => `<li data-lives="${esc(s.students.join(' '))}"><b>${esc(s.label)}</b><span class="tag ${!plan.toSchool ? 'empty' : s.students.length ? (s.bus ? '' : 'walk') : 'empty'}">${!plan.toSchool ? 'nobody goes' : !s.students.length ? 'empty building' : s.bus ? 'bus' : 'on foot'}</span>
      <small>${!plan.toSchool ? 'Going to school is switched off in the street\'s settings: everybody stays home today.' : !s.students.length ? 'A school, and nobody goes here yet: 0 students.' : `${count(s.students.length)}: ${names(s.students)}. ${s.bus ? `A big school${s.minSize != null ? ` (${esc(s.minSize)} students or more)` : ''}: a bus takes them there and back.` : `${s.students.length === 1 ? 'Walks' : 'They walk'} there and back${s.minSize != null ? ` (it takes ${esc(s.minSize)} for a bus)` : ''}.`}`}</small></li>`).join('')
      + plan.unknown.map((p) => `<li data-lives="${esc(p.students.join(' '))}"><b>${esc(p.label)}</b><span class="tag">building</span><small>${count(p.students.length)} attend${p.students.length === 1 ? 's' : ''} it (${names(p.students)}), but nothing says it is a school yet, so nobody walks there.</small></li>`).join('')
      + plan.empty.map((p) => `<li><b>${esc(p.label)}</b><span class="tag empty">empty building</span><small>Nothing is known about it: it is no person and nobody goes there. Say something about it (a student attends it, a fact is stated) and it becomes more.</small></li>`).join('')
      || '<li>There is no school or building in town yet: a place becomes a school when somebody attends it, once the rule that concludes it is on.</li>';
  }

  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000 || 0);
    last = now;
    if (playing && plan) {
      u = advance(u, dt, speed);
      // A new day: the children whose parents live apart are at one house or the other again, by chance.
      if (u >= 1) { u -= 1; day++; if (L && Object.keys(plan.shared).length) { layout(); drawStatic(); } }
    }
    if (plan && L) render(dt);
    requestAnimationFrame(frame);
  }
  // At school the children play in the playground (the day's time at school is play): on the swings, up the ladder and down the slide, on the
  // seesaw, or running about in the sand, each kind for the next child in turn. The place is in the playground's own coordinates (150 wide,
  // its ground at 252), scaled with the playground, so a small school's smaller playground has them smaller and closer.
  // The way in from the front of a school to its playground: to the front door, up inside, along behind the wall at the height of the
  // windows, down at the far side and out of the wall into the playground. They go back the same way.
  function schoolPath(s, b) {
    const row = 219 + DY, x0 = s.x + s.w + 10;
    return [{ x: b.x, y: b.y }, { x: s.cx, y: LAWN_Y + DY }, { x: s.cx, y: 232 + DY }, { x: s.cx, y: row }, { x: s.x + s.w - 14, y: row }, { x: s.x + s.w - 14, y: 240 + DY }, { x: s.x + s.w + 8, y: 244 + DY }, { x: x0 + 8, y: 238 + DY }];
  }
  function playSpot(id, sec) {
    const s = L.school.get(id);
    return playAt(Math.max(0, s.students.indexOf(id)), sec, s.x + s.w + 10, 252 + DY, s.play / 150);
  }
  // Where the j-th child at a playground (its sand begins at x0, on the line y0, as big as k times the drawing of it) is at the moment `sec`: on a swing, on the
  // slide, on the seesaw, or running about.
  function playAt(j, sec, x0, y0, k) {
    const ph = j * 1.9;
    const at = (lx, ly) => ({ x: x0 + lx * k, y: y0 + (ly - 252) * k, s: 0.5 + 0.12 * k });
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
    const hour = hourOf(u), night = isNight(u);
    svg.classList.toggle('night', night);
    lightTheGround(daylight(hour));
    $('sky')?.setAttribute('fill', skyOf(hour));
    const sun = $('sun');
    if (sun) {
      const h = hour % 24, daytime = h >= 6 && h <= 18.5, f = daytime ? (h - 6) / 12.5 : ((h < 6 ? h + 24 : h) - 18.5) / 11.5;
      sun.setAttribute('fill', daytime ? '#ffe27a' : '#f4f1d0');
      sun.setAttribute('cx', 40 + f * (L.W - 80)); sun.setAttribute('cy', 150 - Math.sin(Math.PI * clamp01(f)) * 100);
    }
    const clock = `Day ${day} · ${String(Math.floor(hour % 24)).padStart(2, '0')}:${String(Math.floor((hour % 1) * 60)).padStart(2, '0')} · ${phaseOf(u)}`;
    $('wall-clock').title = `${clock}. ${speed === 1 ? 'The day runs at its own pace' : `The day runs at ${speed}x`}: press for ${SPEEDS[(level + 1) % SPEEDS.length] === 1 ? 'the day at its own pace again' : `${SPEEDS[(level + 1) % SPEEDS.length]}x`}.`;
    $('wall-clock').dataset.time = clock;
    $('hour-hand').setAttribute('transform', `rotate(${((hour % 12) / 12) * 360})`);
    $('minute-hand').setAttribute('transform', `rotate(${(hour % 1) * 360})`);
    const alpha = 1 - Math.exp(-dt * 14), home = new Set();
    // The buses first (the children who ride are in them): where each is and which way it points (it turns gradually, through every angle: it is
    // drawn for the angle it has), and the windows the riders show at.
    const busOf = new Map();
    for (const b of buses) {
      const p = busAt(b.bus, u), k = 1 - Math.exp(-dt * 9);
      b.h.x += (p.hx - b.h.x) * k; b.h.y += (p.hy - b.h.y) * k;
      b.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      const G = drawBus(b.body, b.h.x, b.h.y), pt = (q) => `${(p.x + q.x).toFixed(1)},${(p.y + q.y).toFixed(1)}`;
      b.g.dataset.heading = String(Math.round((Math.atan2(G.fy, G.fx) * 180) / Math.PI));
      // The windows that show: the side facing the viewer (six), or the windscreen / rear window when the bus is end on.
      const side = Math.abs(G.fx) >= 0.4, sr = G.ry >= 0 ? 1 : -1, wins = [], shield = [];
      for (let i = 0; i < 6; i++) { const s0 = -0.9 + i * 0.235, s1 = s0 + 0.19; wins.push([G.P(s0, sr, 20), G.P(s1, sr, 20), G.P(s1, sr, 31), G.P(s0, sr, 31)]); }
      const end = G.fy >= 0 ? 1 : -1, w = end > 0 ? 0.82 : 0.78;
      shield.push([G.P(end, -w, end > 0 ? 18 : 20), G.P(end, w, end > 0 ? 18 : 20), G.P(end, w, 31), G.P(end, -w, 31)]);
      b.windows.forEach((el, i) => {
        const quad = side ? wins[i] : (i === 0 ? shield[0] : null);
        if (quad) { el.setAttribute('points', quad.map(pt).join(' ')); el.setAttribute('display', 'inline'); } else el.setAttribute('display', 'none');
      });
      const centre = (quad) => ({ x: p.x + quad.reduce((a, q) => a + q.x, 0) / 4, y: p.y + quad.reduce((a, q) => a + q.y, 0) / 4 });
      b.seats = side ? wins.map(centre) : [-0.5, 0, 0.5].map((sr2) => ({ x: p.x + G.P(end, sr2, 25).x, y: p.y + G.P(end, sr2, 25).y }));
      b.side = side;
      b.tf = { x: p.x, y: p.y };
      busOf.set(b.bus.school.id, b);
    }
    // Siblings who live in one house fight each night (they shake, and a cloud of dust and stars hides the two of them): `fighting` is who, in pairs.
    const fights = [];
    if (night) for (const [a, kin] of Object.entries(plan.siblings || {})) for (const b of kin) {
      if (a < b && L.home.get(a) === L.home.get(b) && where(a, u).mode === 'home' && where(b, u).mode === 'home') fights.push([a, b]);
    }
    const fighting = new Set(fights.flat()), now = performance.now();
    for (const [id, p] of people) {
      const t = where(id, u);
      // On the bus: in it, at its windows, carried exactly (not following it): they come to the window from where they were, then stay in it.
      if (t.mode === 'ride' && busOf.has(t.bus) && p.cur) {
        const b = busOf.get(t.bus), side = b.side;
        const pos = b.seats[t.slot % b.seats.length];
        if (!p.ride) p.ride = { k: 0, from: { x: p.cur.x, y: p.cur.y } };
        p.ride.k = Math.min(1, p.ride.k + dt * 4);
        const e = p.ride.k * p.ride.k * (3 - 2 * p.ride.k);
        p.cur = { x: p.ride.from.x + (pos.x - p.ride.from.x) * e, y: p.ride.from.y + (pos.y - p.ride.from.y) * e };
        const want = side ? 0.24 : 0.3;
        p.size = p.size === undefined ? want : p.size + (want - p.size) * alpha;
        if (p.ride.k > 0.8) p.wrap.setAttribute('clip-path', `url(#${b.clipId})`); else p.wrap.removeAttribute('clip-path');
        p.inside = false;
        p.parts.torso.setAttribute('opacity', '0');
        p.g.setAttribute('transform', `translate(${p.cur.x.toFixed(1)} ${p.cur.y.toFixed(1)}) scale(${p.size.toFixed(3)})`);
        p.g.querySelector('.name').style.display = 'none'; p.g.querySelector('.name-in').style.display = 'none';
        p.g.dataset.mode = 'ride';
        continue;
      }
      p.ride = null;
      if (t.mode === 'home') home.add(L.home.get(id).i);
      // At home they live in the house, small: a little version of themselves behind the wall. To go out they come to the front door and
      // come out of it, growing a body as they do; to go home they walk to the door and shrink back in. (Where they are, `where`, is the
      // street's; this is how they are drawn getting there.)
      const house = L.home.get(id), nest = house.nests[id], door = { x: house.cx, y: DOOR_Y - 2 };
      if (!p.cur) { p.cur = t.mode === 'home' ? { ...nest } : { x: t.x, y: t.y }; p.inside = t.mode === 'home'; }
      const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 7;
      let goal = t;
      // At school: stand at the front (to be seen, and moved), walk in through the front door, along behind the wall (they show at the
      // windows) and out at the side to the playground; play; and back the same way to stand at the front again.
      const sch = t.mode === 'school' ? L.school.get(id) : null;
      let phase = 0;
      if (sch?.play) { const { t1, t2, t3, t4 } = schoolTimes(); phase = u < t1 ? 0 : u < t2 ? 1 : u < t3 ? 2 : u < t4 ? 3 : 4; }
      const playing = phase === 2;
      if (sch?.play && phase >= 1 && phase <= 3) {
        const { t1, t2, t3, t4 } = schoolTimes(), path = schoolPath(sch, t);
        goal = phase === 1 ? along(path, (u - t1) / TRANSIT) : phase === 3 ? along([...path].reverse(), (u - t3) / TRANSIT) : playSpot(id, performance.now() / 1000);
        if (phase === 2) goal = playSpot(id, performance.now() / 1000);
      }
      if (t.mode === 'park') goal = playAt(L.players.get(id).slot, performance.now() / 1000, L.park.x0, 252, L.park.k);
      if (t.mode === 'home') { goal = p.inside ? nest : door; if (!p.inside && near(p.cur, door)) p.inside = true; }
      else if (p.inside) { goal = door; if (near(p.cur, door)) p.inside = false; }
      if (aside.has(id) && aside.get(id).mode !== t.mode) aside.delete(id);          // they have gone: the street forgets where they were put
      if (drag?.id === id) p.cur = { x: drag.pos.x, y: drag.pos.y - 6 };            // carried by the pointer
      else if (aside.has(id)) { p.cur = { x: aside.get(id).x, y: aside.get(id).y }; p.inside = false; }       // where they were put, out of the way
      else if (!p.hold) { p.cur.x += (goal.x - p.cur.x) * alpha; p.cur.y += (goal.y - p.cur.y) * alpha; }
      // How big they are comes from how far out of the house they are: small inside, full size on the lawn.
      const grown = drag?.id === id || sch || t.mode === 'park' || t.mode === 'juggle' ? 1 : Math.max(0, Math.min(1, (p.cur.y - nest.y) / (LAWN_Y - nest.y)));
      // Behind a school's wall (in it, and not yet out at the side) they show only at its windows and door.
      let clipId = null;
      for (const s2 of L.schools) if (p.cur.x >= s2.x && p.cur.x <= s2.x + s2.w && p.cur.y < 246 + DY && p.cur.y > (s2.big ? 122 : 186) + DY) { clipId = s2.clipId; break; }
      if (clipId) p.wrap.setAttribute('clip-path', `url(#${clipId})`); else p.wrap.removeAttribute('clip-path');
      const yard = sch?.play && p.cur.x > sch.x + sch.w;
      // (the play spot's own size only for somebody who is at one: a child still inside the house when the day is moved into
      // play time is on the way to the front door, which has no size, and a size that is not a number stays one for good)
      const atPlay = (t.mode === 'park' || (sch && phase === 2)) && goal.s !== undefined;
      const wantSize = clipId ? 0.5 : (sch?.play && phase >= 1) && yard ? 0.5 + 0.12 * sch.play / 150 : atPlay ? goal.s : INSIDE + (1 - INSIDE) * grown;
      p.size = p.size === undefined ? wantSize : p.size + (wantSize - p.size) * alpha;
      const size = p.size;
      p.parts.torso.setAttribute('opacity', String(Math.max(0, Math.min(1, (grown - 0.45) / 0.4))));
      p.g.classList.toggle('tiny', grown < 0.6);
      const bob = t.mode === 'walk' ? Math.sin(performance.now() / 70 + id.length) * 2 : 0;
      const shake = fighting.has(id) ? Math.sin(now / 38 + id.length * 2.1) * 2.4 : 0, jump = fighting.has(id) ? Math.abs(Math.sin(now / 90 + id.length)) * -2.5 : 0;
      p.g.setAttribute('transform', `translate(${(p.cur.x + shake).toFixed(1)} ${(p.cur.y + bob + jump).toFixed(1)}) scale(${drag?.id === id ? 1.15 : size * t.s})`);
      // The juggler, once there: a clown hat on, and three balls going round over their hands.
      const juggling = t.mode === 'juggle';
      p.g.querySelector('.clown').setAttribute('display', juggling ? 'inline' : 'none');
      const balls = p.g.querySelector('.balls');
      balls.setAttribute('display', juggling ? 'inline' : 'none');
      if (juggling) [...balls.children].forEach((b, i) => { const a = now / 330 + (i * Math.PI * 2) / 3; b.setAttribute('cx', (21 * Math.sin(a)).toFixed(1)); b.setAttribute('cy', (8 - 24 * Math.max(0, Math.cos(a)) - 2 * Math.abs(Math.sin(a))).toFixed(1)); });
      const big = grown >= 0.85 && size > 0.8;
      p.g.querySelector('.name').style.display = t.mode === 'ride' || clipId || !big ? 'none' : '';
      p.g.querySelector('.name-in').style.display = t.mode === 'ride' || clipId || big ? 'none' : '';
      p.g.dataset.mode = t.mode;
      // Walking: legs and arms swing, the other way round from each other; standing or riding, they hang still.
      const swing = t.mode === 'walk' || (sch && (phase === 1 || phase === 3)) ? Math.sin(performance.now() / 95 + id.length * 1.7) * 28 : 0;
      p.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing})`); p.parts.legR.setAttribute('transform', `translate(4 33) rotate(${-swing})`);
      p.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${-swing * 0.8})`); p.parts.armR.setAttribute('transform', `translate(9 17) rotate(${swing * 0.8})`);
    }
    for (const h of L.houses) for (const w of h.windows) w.classList.toggle('occupied', home.has(h.i));
    // The fight itself: one cloud for each pair, over the two of them (small, as they are inside the house).
    const live = new Set();
    for (const [a, b] of fights) {
      const pa = people.get(a), pb = people.get(b);
      if (!pa?.cur || !pb?.cur) continue;
      const key = `${a}|${b}`; live.add(key);
      let c = fightClouds.get(key);
      if (!c) {
        c = mk('g', { class: 'fight', 'data-fight': key }, layers.fx);
        for (const [x, y, r] of [[-7, 2, 7], [6, 3, 8], [0, -5, 7.5], [-1, 7, 6]]) mk('circle', { cx: x, cy: y, r, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.2 }, c);
        for (const [x, y, k] of [[-14, -8, 1], [14, -6, 0.8], [3, -16, 0.9]]) mk('polygon', { class: 'star', points: '0,-5 1.4,-1.4 5,0 1.4,1.4 0,5 -1.4,1.4 -5,0 -1.4,-1.4', transform: `translate(${x} ${y}) scale(${k})`, fill: '#ffd84a', stroke: '#1c2a3a', 'stroke-width': 0.8 }, c);
        mk('title', {}, c).textContent = `${a} and ${b} are fighting: they are siblings, and it is night`;
        fightClouds.set(key, c);
      }
      const k = 0.6 + 0.08 * Math.sin(now / 70);
      c.setAttribute('transform', `translate(${((pa.cur.x + pb.cur.x) / 2).toFixed(1)} ${((pa.cur.y + pb.cur.y) / 2 - 6).toFixed(1)}) rotate(${(Math.sin(now / 110) * 9).toFixed(1)}) scale(${k.toFixed(2)})`);
    }
    for (const [key, c] of fightClouds) if (!live.has(key)) { c.remove(); fightClouds.delete(key); }
    drawRelated();
  }

  // ---------------------------------------------------------------------------------------------- the town
  let seen = '';
  // The street for a view of the town.
  let signature = '';
  function apply(view, mine = false) {
    lastView = view;
    // The street's own settings are the town's: which features are off, whether the note is closed, how fast the day goes. `mine` is a change made here a moment
    // ago, drawn before the town has answered.
    const w = world();
    if (w && !mine && !writing) {
      if (!fromAddress) { const next = townOff(); if (next.size !== off.size || [...next].some((id) => !off.has(id))) { off = next; renderSettings(); } }
      const closed = w.row.StreetNoteIsClosed !== false; if (closed !== wordsClosed) { wordsClosed = closed; seen = ''; }
      const pace = w.row.StreetSpeed;
      if (pace !== townPace) { townPace = pace; level = pace == null ? SPEEDS.indexOf(DEFAULT_PACE) : Math.max(0, SPEEDS.indexOf(pace)); setSpeed(); if (pace != null && !SPEEDS.includes(pace)) say(`The town says the day goes by at ${pace}x, a speed the clock does not have (${SPEEDS.join(', ')}): it runs at 1x.`); }
    }
    const sig = JSON.stringify(view.tables);
    if (sig !== signature) { signature = sig; lookAgainAtCard(); }
    const next = window.StreetPlan.plan(view, { off }), key = JSON.stringify(next);
    if (key === seen) return;
    seen = key; plan = next;
    $('hint').textContent = plan.unknown.length ? `${plan.unknown.map((p) => p.label).join(' and ')} ${plan.unknown.length === 1 ? 'is' : 'are'} attended, but nothing says ${plan.unknown.length === 1 ? 'it is a school' : 'they are schools'} yet: a rule concludes that (the Domain and range rule). Until then nobody walks there.` : '';
    layout(); drawStatic(); syncPeople(); notes();
    renderSettings();
    say('');
  }
  async function refresh() {
    const asked = epoch;
    const res = await fetch('/api/sdlaf', { headers: engine() ? { 'X-ERB-Backend': engine() } : {} });
    const view = await res.json();
    if (!res.ok) throw new Error(view.error || `/api/sdlaf answered ${res.status}`);
    apply(view, asked !== epoch);
  }
  // ---------------------------------------------------------------------------------------------- the street's settings (the gear)
  // What the street can draw (the town's StreetFeatures catalog, grouped by StreetFeatureGroups) is switched on and off here, and each switch is a field of the town's
  // one world row (the feature's SwitchField; owner, 2026-12-14: a town is a complete snapshot, "there don't need to be ANY browser based settings"): a change is an
  // edit of the town like any other, so it is an unsaved change, part of the version a Save makes, and undone by Undo. A feature is off only when its field says false.
  // `?features=all|none|a,b|-a,-b` (on this page or the stop's) is for a film or a test: it writes nothing, and the panel is read-only while it is in force.
  const world = () => { const t = lastView?.tables?.Reasoning; return t && t.rows.length === 1 ? { table: t.name, key: t.rows[0][t.key], row: t.rows[0] } : null; };
  // While a change made here is on its way to the town, an answer asked for before it landed is older than the street: `writing` counts the street's own writes
  // in flight, and apply() leaves the settings as they are until the last of them has come back (its own refresh then brings the town's answer).
  // And an answer asked for before a write began or landed, arriving after it, is older too: `epoch` moves at both, and refresh() hands apply() such an answer as
  // one whose settings are not to be taken.
  let writing = 0, epoch = 0;
  const patchWorld = (values) => {
    const w = world(); if (!w) return Promise.resolve();
    let flying = true; const land = () => { if (flying) { flying = false; writing -= 1; epoch += 1; } };
    writing += 1; epoch += 1;
    return postEdits([{ op: 'patch', table: w.table, key: w.key, values }], land).catch((e) => { console.error(e); say(e.message); }).finally(land);
  };
  const townOff = () => { const w = world(); return new Set(w ? catalog().features.filter((f) => w.row[f.SwitchField] === false).map((f) => f.StreetFeatureId) : []); };
  const asked = (() => { for (const w of [window, window.top]) { try { const q = new URLSearchParams(w.location.search).get('features'); if (q !== null) return q; } catch { /* another origin */ } } return null; })();
  let fromAddress = asked !== null;
  const catalog = () => { const t = lastView?.tables; if (!t || !t.StreetFeatures) return { groups: [], features: [] }; return { groups: [...(t.StreetFeatureGroups?.rows || [])].sort((a, b) => a.SortOrder - b.SortOrder), features: [...t.StreetFeatures.rows].sort((a, b) => a.SortOrder - b.SortOrder) }; };
  const overrideOff = (q) => {
    const ids = catalog().features.map((f) => f.StreetFeatureId), words = q.split(',').map((x) => x.trim()).filter(Boolean);
    if (q === 'all' || q === '') return new Set();
    if (q === 'none') return new Set(ids);
    for (const w of words) if (!ids.includes(w.replace(/^-/, ''))) console.warn(`?features names ${w}, which the street cannot draw`);
    if (words.every((w) => w.startsWith('-'))) return new Set(words.map((w) => w.slice(1)));
    return new Set(ids.filter((id) => !words.includes(id)));
  };
  let off = new Set();
  const setOff = (next) => {
    if (fromAddress) return;
    const was = off, w = world(); off = new Set(next);
    const values = Object.fromEntries(catalog().features.filter((f) => was.has(f.StreetFeatureId) !== off.has(f.StreetFeatureId)).map((f) => [f.SwitchField, !off.has(f.StreetFeatureId)]));
    seen = ''; apply(lastView, true); renderSettings();
    if (w && Object.keys(values).length) patchWorld(values);
  };
  let settingsOpen = false;
  const words = (key, values) => { const t = (lastView?.tables.PageTexts?.rows || []).find((r) => r.PageTextId === key); if (!t) throw new Error(`The town has no page text ${key}`); return values ? t.Text.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t.Text; };
  function renderSettings() {
    const gear = $('street-gear'), panel = $('street-settings'), { groups, features } = catalog();
    if (!features.length) { gear.hidden = true; panel.hidden = true; return; }
    if (fromAddress && !renderSettings.applied) { renderSettings.applied = true; off = overrideOff(asked); apply(lastView); }
    gear.hidden = false;
    const on = features.filter((f) => !off.has(f.StreetFeatureId)).length, count = features.length;
    const switchedOff = count - on, badge = gear.querySelector('.gear-count');
    badge.hidden = switchedOff === 0; badge.textContent = String(switchedOff); badge.title = words('street-settings-off-badge', { count: switchedOff });
    gear.title = fromAddress ? words('street-settings-from-address') : words(on === count ? 'street-settings-open' : 'street-settings-open-partial', { on, count });
    gear.setAttribute('aria-label', `${words('street-settings-title')}, ${on} of ${count}`);
    gear.setAttribute('aria-expanded', String(settingsOpen));
    panel.hidden = !settingsOpen; panel.classList.toggle('locked', fromAddress);
    if (!settingsOpen) return;
    const known = new Set(groups.map((g) => g.StreetFeatureGroupId));
    const sections = [...groups.map((g) => ({ id: g.StreetFeatureGroupId, label: g.Label, about: g.Description })), ...(features.some((f) => !known.has(f.StreetFeatureGroup)) ? [{ id: '', label: words('street-settings-other'), about: '' }] : [])]
      .map((g) => ({ ...g, items: features.filter((f) => (g.id === '' ? !known.has(f.StreetFeatureGroup) : f.StreetFeatureGroup === g.id)) })).filter((g) => g.items.length);
    const offBar = switchedOff && !fromAddress ? `<div class="ss-off"><span>${esc(words('street-settings-off-count', { count: switchedOff }))}</span><button type="button" class="ss-on" data-all>${esc(words('street-settings-turn-on'))}</button></div>` : '';
    panel.innerHTML = offBar + `<div class="ss-head"><b>${esc(words('street-settings-title'))} <span class="ss-count">${on} of ${count}</span></b><span class="ss-bulk"><button type="button" class="linkish" data-all title="${esc(words('street-settings-all'))}">All</button><button type="button" class="linkish" data-none title="${esc(words('street-settings-none'))}">None</button></span></div>` +
      sections.map((g) => { const n = g.items.filter((f) => !off.has(f.StreetFeatureId)).length;
        return `<section data-group="${esc(g.id)}"><div class="ss-group"><label title="${esc(words('street-settings-group-hint', { description: g.about }))}"><input type="checkbox" data-group-box="${esc(g.id)}" ${n === g.items.length ? 'checked' : ''}>${esc(g.label)} <span class="ss-count">${n} of ${g.items.length}</span></label><span class="ss-bulk"><button type="button" class="linkish" data-group-all="${esc(g.id)}">All</button><button type="button" class="linkish" data-group-none="${esc(g.id)}">None</button></span></div>` +
          `<ul>${g.items.map((f) => `<li><label title="${esc(f.Description)}"><input type="checkbox" data-feature="${esc(f.StreetFeatureId)}" ${off.has(f.StreetFeatureId) ? '' : 'checked'}>${esc(f.Label)}</label></li>`).join('')}</ul></section>`; }).join('') +
      `<div class="ss-foot">${fromAddress ? `<button type="button" class="linkish" data-saved>${esc(words('street-settings-from-address'))}</button>` : `<span>${esc(words('street-settings-footer'))}</span>`}</div>`;
    for (const box of panel.querySelectorAll('[data-group-box]')) { const g = sections.find((x) => x.id === box.dataset.groupBox); const n = g.items.filter((f) => !off.has(f.StreetFeatureId)).length; box.indeterminate = n > 0 && n < g.items.length; box.setAttribute('aria-checked', box.indeterminate ? 'mixed' : String(box.checked)); }
    for (const b of panel.querySelectorAll('input')) b.disabled = fromAddress;
  }
  function openSettings(open) { settingsOpen = open; renderSettings(); if (!open) $('street-gear').focus?.(); }
  $('street-gear').addEventListener('click', () => { settingsOpen = !settingsOpen; renderSettings(); });
  $('street-settings').addEventListener('click', (e) => {
    const t = e.target, ids = catalog().features.map((f) => f.StreetFeatureId), inGroup = (g) => catalog().features.filter((f) => (g === '' ? !catalog().groups.some((x) => x.StreetFeatureGroupId === f.StreetFeatureGroup) : f.StreetFeatureGroup === g)).map((f) => f.StreetFeatureId);
    if (t.closest('[data-saved]')) { fromAddress = false; off = townOff(); seen = ''; const u = new URL(location.href); u.searchParams.delete('features'); history.replaceState(null, '', u); apply(lastView); renderSettings(); return; }
    if (fromAddress) return;
    if (t.closest('[data-all]')) return setOff([]);
    if (t.closest('[data-none]')) return setOff(ids);
    const ga = t.closest('[data-group-all]'); if (ga) return setOff([...off].filter((id) => !inGroup(ga.dataset.groupAll).includes(id)));
    const gn = t.closest('[data-group-none]'); if (gn) return setOff([...new Set([...off, ...inGroup(gn.dataset.groupNone)])]);
    const gb = t.closest('[data-group-box]'); if (gb) { const mine = inGroup(gb.dataset.groupBox), allOn = mine.every((id) => !off.has(id)); return setOff(allOn ? [...new Set([...off, ...mine])] : [...off].filter((id) => !mine.includes(id))); }
    const fb = t.closest('[data-feature]'); if (fb) { const next = new Set(off); if (next.has(fb.dataset.feature)) next.delete(fb.dataset.feature); else next.add(fb.dataset.feature); return setOff(next); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && settingsOpen) openSettings(false); });
  document.addEventListener('pointerdown', (e) => { if (settingsOpen && !e.target.closest('#street-settings, #street-gear')) { settingsOpen = false; renderSettings(); } });
  window.southparkStreet = {
    features: () => { const ids = catalog().features.map((f) => f.StreetFeatureId); return { on: ids.filter((id) => !off.has(id)), off: ids.filter((id) => off.has(id)) }; },
    setFeatures: ({ off: next = [] } = {}) => setOff(next),
    openSettings: (open = true) => openSettings(open),
  };
  const guard = () => refresh().catch((e) => { console.error(e); say(e.message); });
  // The day goes at 1x, and a press of the clock in the corner makes it faster (2x, 4x, 10x), shown beside the clock while it is faster; after the fastest the next press
  // is back to 1x, with nothing shown. The speed is the town's (Reasoning.StreetSpeed): part of a version, never the browser's.
  const setSpeed = () => {
    speed = SPEEDS[level];
    const b = $('wall-clock'), badge = $('clock-speed');
    b.dataset.level = String(level);
    b.dataset.speed = String(speed);
    badge.hidden = speed === 1;
    badge.textContent = `${speed}x`;
    b.setAttribute('aria-label', `The time of day: the day runs at ${speed}x. Press for ${SPEEDS[(level + 1) % SPEEDS.length]}x.`);
  };
  $('words-open').addEventListener('click', () => toggleWords(false));
  $('wall-clock').addEventListener('click', () => { level = (level + 1) % SPEEDS.length; setSpeed(); townPace = speed; patchWorld({ StreetSpeed: speed }); });
  setSpeed();
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') { guard(); lookAgainAtCard(); } });
  setInterval(guard, 2500);
  // For the tests: the day set by hand, and where somebody is right now (not where they are being drawn on the way).
  window.street = {
    setTime(at) { u = at; playing = false; for (const p of people.values()) p.cur = null; },
    asides: () => [...aside].map(([id, a]) => ({ id, ...a })),
    speed: () => speed,
    time: () => u,
    setPace(x) { level = Math.max(0, SPEEDS.indexOf(x)); setSpeed(); },
    jump(at) { u = at; },                    // the day moved to a time, the way the clock's hand would be (nobody is put back at home)
    resume() { playing = true; },
    advance: (at, dt, sp = speed) => advance(at, dt, sp),
    where: (id, at = u) => where(id, at),
    fights: () => [...fightClouds.keys()],
    plan: () => plan,
    layout: () => L,
    busAt: (bus, at = u) => busAt(bus, at),
    drop: (id, school) => moveStudent(id, plan.attends[id] ?? null, school),
    redraw() { layout(); drawStatic(); syncPeople(); notes(); },
    related: () => (related ? related.lines.map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state, d: l.path.getAttribute('d') || '' })) : []),
  };
  // Framed as a stop's own page, its words are the stop's row (number, name and what it shows), standing in the row of houses as one more house; the stop's page then
  // draws no line of its own above the sides. A stop's row that does not name this page is an error to be seen, never a title made up here.
  if (document.documentElement.classList.contains('in-frame')) {
    fetch('/api/stops').then((r) => { if (!r.ok) throw new Error(`GET /api/stops answered ${r.status}`); return r.json(); }).then(({ stops }) => {
      const me = stops.find((st) => st.EditorPath.split('?')[0] === location.pathname);
      if (!me) throw new Error(`No stop shows ${location.pathname}`);
      stopWords = { title: `${me.Number} ${me.Label}`, text: me.Shows };
      frameElement?.closest('.stop-pane')?.classList.add('own-label');
      if (plan && L) { layout(); drawStatic(); syncPeople(); notes(); }       // the row has one more place now
    }).catch((e) => { console.error(e); say(e.message); });
  }
  guard().then(() => requestAnimationFrame(frame));
})();
