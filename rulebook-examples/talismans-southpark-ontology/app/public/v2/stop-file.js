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
  // The file goes out and comes back through the header's own controls (the ones in More, kept for this): the button
  // presses the export, and what is dropped or chosen is handed to the import, which is the one way a file is taken in.
  const exporter = $('export'), importer = $('import');
  const wear = () => { $('file-download').textContent = exporter.textContent.trim(); $('file-download').disabled = !!exporter.disabled; $('drop').classList.toggle('off', !!importer.disabled); };
  wear();
  new MutationObserver(wear).observe(exporter, { childList: true, characterData: true, subtree: true, attributes: true });
  $('file-download').addEventListener('click', () => exporter.click());
  const give = (files) => {
    if (!files.length) return;
    const handed = new DataTransfer();
    handed.items.add(files[0]);
    importer.files = handed.files;
    importer.dispatchEvent(new Event('change', { bubbles: true }));
  };
  $('drop-input').addEventListener('change', (e) => { give(e.target.files); e.target.value = ''; });
  const drop = $('drop');
  for (const type of ['dragenter', 'dragover']) drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add('over'); });
  for (const type of ['dragleave', 'drop']) drop.addEventListener(type, () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); give(e.dataTransfer.files); });
})().catch((e) => { console.error(e); document.getElementById('name').textContent = e.message; });
