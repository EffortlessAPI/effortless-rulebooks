// The left side of a stop whose form is a file (stop-file.html?stop=<StopId>): the stop's own words.
(async function () {
  const $ = (id) => document.getElementById(id);
  const res = await fetch('/api/stops');
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/stops answered ${res.status}`);
  const asked = new URLSearchParams(location.search).get('stop');
  const stop = body.stops.find((s) => s.StopId === asked);
  if (!stop) throw new Error(`The rulebook has no stop "${asked}"`);
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: stop.Form });
  await H.ready;
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = H.T(el.dataset.text);
  $('name').textContent = `${stop.Number} ${stop.Label}`;
  $('shows').textContent = stop.Shows;
  $('adds').textContent = H.T('stop-adds', { adds: stop.Adds });
})().catch((e) => { console.error(e); document.getElementById('name').textContent = e.message; });
