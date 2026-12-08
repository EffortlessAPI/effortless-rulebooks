// The settings of the line of stops (settings.html): today, the way back to the previous app.
(async function () {
  const $ = (id) => document.getElementById(id);
  const res = await fetch('/api/stops');
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/stops answered ${res.status}`);
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: 'ontology', stops: body.stops });
  const { texts } = await H.ready;
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = H.T(el.dataset.text);
  document.title = H.T('settings-title');
  window.RulebookAdmin.nameKinds(H.T, texts);
})().catch((e) => { console.error(e); document.querySelector('h1').textContent = e.message; });
