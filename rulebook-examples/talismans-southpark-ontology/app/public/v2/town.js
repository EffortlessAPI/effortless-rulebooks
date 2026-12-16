// A house that was opened (town.html#<what home was told when it opened it>): the person's town engine, a copy of the site that is theirs, in a frame.
// The copy is another site. It tells this page two things (admin-shared.js, in a copy): that a version was saved in it, which this
// page has the front keep as the next house, and that its logo was pressed, which is the way home. Going home leaves the engine running with the town
// in it (owner, 2026-12-15). What its person does in it is said to the front (touch); an engine nobody has done anything in for thirty minutes is
// switched off, and what was not saved in it goes with it.
(async function () {
  const $ = (id) => document.getElementById(id);
  const post = async (url, body) => { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || `${url} answered ${r.status}`); return j; };
  const texts = (await (await fetch('/api/frame?form=ontology')).json()).texts;
  const T = (key, values) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`); return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key]; };
  let open;
  try { open = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch { open = null; }
  if (!open?.copy || !open?.url) { location.replace('/v2/towns.html'); return; }
  const origin = new URL(open.url).origin;
  document.title = T('town-open-title');
  $('opening').textContent = T('town-open-opening');
  const frame = $('town');
  frame.addEventListener('load', () => { frame.hidden = false; $('opening').hidden = true; }, { once: true });
  frame.src = open.url;
  // The ticket was for this one opening: it is not left in the address, where a reload or a shared link would show it again.
  history.replaceState(null, '', `${location.pathname}#${encodeURIComponent(JSON.stringify({ copy: open.copy, url: `${origin}/v2/` }))}`);
  const say = (text) => { const el = $('kept'); el.textContent = text; el.hidden = !text; if (text) setTimeout(() => { if (el.textContent === text) el.hidden = true; }, 6000); };
  const home = async () => { try { await post(`/api/copies/${open.copy}/pull`); } finally { location.href = '/v2/towns.html'; } };
  window.addEventListener('message', async (e) => {
    if (e.origin !== origin) return;
    try {
      if (e.data?.type === 'town-saved') { const { kept } = await post(`/api/copies/${open.copy}/pull`); if (kept.length) say(T('town-open-kept', { number: kept[kept.length - 1] })); }
      if (e.data?.type === 'town-home') await home();
    } catch (err) { console.error(err); say(err.message); }
  });
  // The engine is held by what its person does, never by the page being open (owner, 2026-12-16): the town tells this page when something was done in
  // it (town-active, from the copy's own pages), and so does this page's own input; it is said to the front at most every fifteen seconds. Every minute
  // the page only asks whether the engine is still there, and goes home when it is not.
  let saidActive = 0;
  const touch = async (active) => {
    if (active) { if (Date.now() - saidActive < 15000) return; saidActive = Date.now(); } else if (document.hidden) return;
    try { const { open: still } = await post(`/api/copies/${open.copy}/touch`, { active }); if (!still) location.href = '/v2/towns.html'; } catch (err) { console.error(err); }
  };
  window.addEventListener('message', (e) => { if (e.origin === origin && e.data?.type === 'town-active') touch(true); });
  for (const kind of ['pointerdown', 'keydown', 'wheel', 'touchstart']) document.addEventListener(kind, () => touch(true), { capture: true, passive: true });
  await touch(true);
  setInterval(() => touch(false), 60000); // effortless: not-a-schedule (the open page asks whether its engine is still there)
})().catch((e) => { console.error(e); document.getElementById('opening').textContent = e.message; });
