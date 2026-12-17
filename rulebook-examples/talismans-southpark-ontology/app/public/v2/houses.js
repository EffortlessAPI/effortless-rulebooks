// How a saved version of a town is drawn, wherever it is: a house as the street draws one, with who was in town at its windows; the time since
// it was saved, in words; what it says, in a line each; and the engine it runs on, as a switch. Used by the site's own list of versions
// (once towns.js, retired 2026-12-17) and by a person's towns at home (home.js). It decides nothing about a town: every figure is handed to it.
//   const draw = window.Houses({ T, esc, texts: () => texts });        // T: the page's words; texts: every page text, for an engine's short name
window.Houses = function ({ T, esc, texts }) {
  // ------------------------------------------------------------------ the time since a save, in words
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const daysAgo = (iso) => Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / 86400000);
  function ago(iso) {
    const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (minutes < 1) return T('towns-ago-now');
    if (minutes < 60) return T('towns-ago-minutes', { n: minutes });
    if (daysAgo(iso) === 0 || minutes < 60 * 12) return T('towns-ago-hours', { n: Math.floor(minutes / 60) });
    if (daysAgo(iso) === 1) return T('towns-ago-yesterday');
    return T('towns-ago-days', { n: daysAgo(iso) });
  }
  const exactly = (iso) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  function dayOf(v) {
    if (!v.savedAt || v.isOriginal) return T('towns-day-start');
    const n = daysAgo(v.savedAt);
    if (n === 0) return T('towns-day-today');
    if (n === 1) return T('towns-day-yesterday');
    return new Date(v.savedAt).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // ------------------------------------------------------------------ a house
  // Drawn as the street draws one (a coloured wall, a brown roof, a white gable with its number): four windows, and whoever was in
  // town at them. With more people than windows the last window says how many more. The house the town is on has its lights on.
  const WALLS = ['#f2b8a2', '#a9d3ff', '#c9e4a3', '#f7e08a', '#d9b8f0', '#9fe0d6'];
  // Four windows; a town of five or more has a fifth, over the door.
  const FOUR = [[40, 92], [164, 92], [40, 136], [164, 136]], FIVE = [[40, 92], [102, 92], [164, 92], [40, 136], [164, 136]];
  function houseSvg(v, { pending = false, model = false } = {}) {
    const people = (v.data?.people || []).filter((p) => p.kind !== 'place'), WINDOWS = people.length > 4 ? FIVE : FOUR;
    const shown = people.length > WINDOWS.length ? people.slice(0, WINDOWS.length - 1) : people;
    const more = people.length - shown.length;
    const id = `h${String(v.key ?? v.number ?? v.id).replace(/[^a-zA-Z0-9]/g, '')}${pending ? 'p' : ''}`;      // (each window's clip needs a name of its own on the page)
    const wall = model ? '#eef3f8' : WALLS[(Number(v.number) || 0) % WALLS.length];
    const windows = WINDOWS.map(([x, y], i) => {
      const who = shown[i], clip = `${id}w${i}`;
      const inside = who
        ? (who.image ? `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="36" height="34" rx="3"/></clipPath><image href="${esc(who.image)}" x="${x}" y="${y}" width="36" height="34" preserveAspectRatio="xMidYMin slice" clip-path="url(#${clip})"/>`
          : `<text class="initial" x="${x + 18}" y="${y + 23}">${esc(who.label.slice(0, 1))}</text>`)
        : (i === WINDOWS.length - 1 && more ? `<text class="more-count" x="${x + 18}" y="${y + 22}">+${more}</text>` : '');
      const title = who ? who.label : (i === WINDOWS.length - 1 && more ? T('towns-more-people', { count: more }) : T('towns-empty-window'));
      return `<g class="window${who || (i === WINDOWS.length - 1 && more) ? ' lit' : ''}"><title>${esc(title)}</title><rect class="pane" x="${x}" y="${y}" width="36" height="34" rx="3"/>${inside}<rect class="frame" x="${x}" y="${y}" width="36" height="34" rx="3"/></g>`;
    }).join('');
    const plate = v.number ? `v${v.number}` : '';
    return `<svg class="house" viewBox="0 0 240 190" role="img" aria-hidden="true">
      <rect class="lawn" x="0" y="172" width="240" height="18"/>
      <g class="chimney"><rect x="166" y="30" width="18" height="34"/><circle class="puff p1" cx="175" cy="22" r="6"/><circle class="puff p2" cx="181" cy="10" r="8"/></g>
      <rect class="wall" x="28" y="78" width="184" height="96" fill="${wall}"/>
      <line class="floor" x1="28" x2="212" y1="130" y2="130"/>
      <polygon class="roof" points="14,82 120,16 226,82"/>
      <polygon class="gable" points="92,62 120,28 148,62"/>
      ${plate ? `<rect class="plate" x="${120 - (plate.length * 4.2 + 8)}" y="48" width="${plate.length * 8.4 + 16}" height="18" rx="4"/><text class="plate-text" x="120" y="61.5">${esc(plate)}</text>` : ''}
      <rect class="door" x="107" y="134" width="26" height="40"/><circle class="knob" cx="127" cy="155" r="1.8"/>
      ${windows}
      ${pending ? '<g class="scaffold"><line x1="20" x2="20" y1="70" y2="174"/><line x1="220" x2="220" y1="70" y2="174"/><line x1="20" x2="220" y1="104" y2="104"/><line x1="20" x2="220" y1="146" y2="146"/></g>' : ''}
    </svg>`;
  }

  const ICON = {
    rules: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 12.5V3.2c0-.7.5-1.2 1.2-1.2h7.8v9H4.7c-.7 0-1.2.6-1.2 1.3s.5 1.2 1.2 1.2h7.8M6.2 5h3.8M6.2 7.2h3.8"/></svg>',
    facts: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><ellipse cx="8" cy="3.6" rx="5" ry="2"/><path d="M3 3.6v8.8c0 1.1 2.2 2 5 2s5-.9 5-2V3.6M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/></svg>',
  };
  // The engine a house runs on: the one it was saved with, or the one picked on the house. On the house the town is on, it is the engine it runs on now,
  // and a press changes it at once (POST /api/engine). Drawn as a switch: one of the rulebook's engines.
  const engineLabel = (e) => texts()[`engine-short-${e.id}`] ?? e.label;
  function engineSwitch(engines, current, attrs, { off = false } = {}) {
    return `<div class="runs-on" title="${esc(T('towns-engine-hint'))}"><span class="runs-label">${esc(T('towns-engine'))}</span><span class="switch engine-pick" role="radiogroup" aria-label="${esc(T('towns-engine'))}">${engines.map((e) =>
      `<button type="button" role="radio" aria-checked="${e.id === current}" aria-pressed="${e.id === current}" ${attrs}="${esc(e.id)}"${e.ok && !off ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : `${e.label}: ${e.reason}`)}">${esc(engineLabel(e))}</button>`).join('')}</span></div>`;
  }
  const nameOf = (v) => v.name || (v.isOriginal ? T('towns-original') : T('towns-unnamed'));
  const whenOf = (v) => (v.savedAt ? ago(v.savedAt) : T('towns-original'));
  // A house's first line: its number and how long ago it was saved (owner's sketch: "[ v2 - saved just now ] [ v1 - saved 10m ago ]").
  const savedLine = (v) => `v${v.number} · ${v.savedAt ? T('towns-saved', { ago: ago(v.savedAt) }) : T('towns-original')}`;
  // What a house says, in a line each: who and how much, the rules, and what changed since the version it was saved from.
  function saysLines(v) {
    const people = v.data.people.filter((p) => p.kind !== 'place').length;
    const who = people === 0 ? T('towns-people-none') : people === 1 ? T('towns-people-one') : T('towns-people', { count: people });
    const stated = v.data.facts === 1 ? T('towns-facts-one') : T('towns-facts', { stated: v.data.facts });
    const follow = v.data.concluded == null ? '' : v.data.concluded === 1 ? T('towns-follow-one') : T('towns-follow', { count: v.data.concluded });
    const rules = [T('towns-rules', { on: v.rules.on.length, count: v.rules.count }), v.rules.bigSchoolMinSize == null ? '' : T('towns-big', { count: v.rules.bigSchoolMinSize })].filter(Boolean).join(' · ');
    const rulesHover = v.rules.all.map((r) => `${r.on ? '✓' : '–'} ${r.label}`).join('\n');
    const factsHover = v.data.kinds.map((k) => `${k.count} × ${k.label}`).join('\n');
    let since = '';
    if (v.since && !v.mix) {              // (a mix says what it is a mix of, which is more than what it changed)
      const s = v.since, list = (names) => names.join(', ');
      const parts = [
        s.came.length ? T('towns-since-came', { names: list(s.came) }) : '', s.left.length ? T('towns-since-left', { names: list(s.left) }) : '',
        s.rulesOn.length ? T('towns-since-rules-on', { names: list(s.rulesOn) }) : '', s.rulesOff.length ? T('towns-since-rules-off', { names: list(s.rulesOff) }) : '',
        s.facts > 0 ? T('towns-since-facts-more', { count: s.facts }) : s.facts < 0 ? T('towns-since-facts-fewer', { count: -s.facts }) : '',
        s.bigSchoolMinSize != null ? T('towns-since-big', { count: s.bigSchoolMinSize }) : '',
      ].filter(Boolean);
      since = `<p class="since"><b>${esc(T('towns-since', { number: s.number }))}</b> ${esc(parts.length ? parts.join(' · ') : T('towns-since-quiet'))}</p>`;
    }
    return `<p class="says" title="${esc(factsHover)}">${esc([who, stated, follow].filter(Boolean).join(' · '))}</p><p class="says rules-line" title="${esc(rulesHover)}">${esc(rules)}</p>${since}`;
  }

  // The mix: which house gives the rules and which the facts, the engine it will run on, and the button that opens it. mix: { rules, facts, engine } (what
  // the page calls a house); find(what): that house, or nothing; empty(part): what a side nobody picked says; ready: whether it can be opened now.
  function drawMix({ bar, mix, find, engines, engine, ready, empty }) {
    const any = mix.rules !== null || mix.facts !== null;
    bar.hidden = !any;
    document.body.classList.toggle('mixing', any);
    document.body.classList.toggle('mix-wants-facts', mix.rules !== null && mix.facts === null);
    document.body.classList.toggle('mix-wants-rules', mix.facts !== null && mix.rules === null);
    if (!any) return;
    const brings = { rules: (v) => T('towns-rules', { on: v.rules.on.length, count: v.rules.count }), facts: (v) => { const n = v.data.people.filter((x) => x.kind !== 'place').length; return `${n === 1 ? T('towns-people-one') : n ? T('towns-people', { count: n }) : T('towns-people-none')}, ${v.data.facts === 1 ? T('towns-facts-one') : T('towns-facts', { stated: v.data.facts })}`; } };
    const slot = (part, label) => {
      const v = mix[part] === null ? null : find(mix[part]);
      return `<span class="mix-slot${v ? ' filled' : ''}">${ICON[part]}<span class="mix-label">${esc(label)}</span> ${v
        ? `${v.number ? `<b>v${v.number}</b> ` : ''}${esc(nameOf(v))} <span class="when">${esc(whenOf(v))} · ${esc(brings[part](v))}</span><button type="button" class="mix-drop" data-drop="${part}" aria-label="${esc(T('towns-mix-clear'))}">×</button>`
        : `<i>${esc(empty(part))}</i>`}</span>`;
    };
    bar.innerHTML = `<b class="mix-title">${esc(T('towns-mix-title'))}</b>${slot('rules', T('towns-mix-rules-slot'))}<span class="mix-plus" aria-hidden="true">+</span>${slot('facts', T('towns-mix-facts-slot'))}
      ${engineSwitch(engines, engine, 'data-mix-engine')}
      <span class="mix-actions"><button type="button" class="primary" id="mix-go"${ready ? '' : ' disabled'}>${esc(T('towns-mix-go'))}</button><button type="button" class="linkish" id="mix-clear">${esc(T('towns-mix-clear'))}</button></span>
      <p class="mix-hint">${esc(T('towns-mix-hint'))}</p>`;
  }
  return { ago, exactly, daysAgo, dayOf, houseSvg, ICON, WALLS, engineSwitch, nameOf, whenOf, savedLine, saysLines, drawMix };
};
