// The left side of the Discuss stop (stop-discuss.html): a conversation with the model that changes the town. The words kept
// between messages are this browser tab's (sessionStorage), so another stop and back is the same conversation. What the model
// did is the server's list of what it changed (POST /api/discuss answers it), shown under each reply; the town's graph beside this
// page shows the town itself, and is told to look when something changed.
(function () {
  const $ = (id) => document.getElementById(id);
  const KEPT = 'southpark.discuss';
  let turns = [];             // { role: 'user' | 'assistant', content, actions? }
  try { turns = JSON.parse(sessionStorage.getItem(KEPT) || '[]'); } catch { /* not kept */ }
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: 'ontology', onEngine: () => null, reload: () => null, quiet: () => true });
  const save = () => { try { sessionStorage.setItem(KEPT, JSON.stringify(turns)); } catch { /* not kept */ } };
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let busy = false;
  // In the panel under the header's chat button (admin-shared.js): the button hears when a request is running, and Escape here closes
  // the panel (a key pressed in a frame never reaches the page around it).
  const tellPanel = (message) => { if (window.parent !== window) window.parent.postMessage(message, location.origin); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tellPanel({ type: 'erb-chat-close' }); });
  window.addEventListener('message', (e) => {
    if (e.origin === location.origin && e.data?.type === 'erb-focus') { window.focus(); $('said').focus(); }
  });

  function draw() {
    const T = H.T;
    $('log').innerHTML = [{ role: 'assistant', content: T('stop-discuss-hello'), hello: true }, ...turns].map((m) =>
      `<li class="turn ${m.role}"><b>${esc(T(m.role === 'user' ? 'stop-discuss-you' : 'stop-discuss-bot'))}</b><p>${esc(m.content).replace(/\n/g, '<br>')}</p>${(m.actions || []).length
        ? `<ul class="did"><li class="did-title">${esc(T('stop-discuss-changed'))}</li>${m.actions.map((a) => `<li class="${a.error ? 'bad' : ''}" data-tool="${esc(a.tool)}">${esc(a.result)}</li>`).join('')}</ul>` : ''}</li>`).join('')
      + (busy ? `<li class="turn assistant working"><b>${esc(T('stop-discuss-bot'))}</b><p>${esc(T('stop-discuss-working'))}</p></li>` : '');
    $('log').lastElementChild?.scrollIntoView({ block: 'end' });
    $('send').disabled = busy;
    tellPanel({ type: 'erb-chat-busy', busy });
  }
  async function send(text) {
    turns.push({ role: 'user', content: text });
    busy = true; save(); draw(); H.say('');
    try {
      const engine = H.engine();
      const res = await fetch('/api/discuss', { method: 'POST', headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) },
        body: JSON.stringify({ messages: turns.map(({ role, content }) => ({ role, content })) }) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || `/api/discuss answered ${res.status}`);
      turns.push({ role: 'assistant', content: body.reply || '…', actions: body.actions });
      if (body.actions.some((a) => !a.error)) await H.refresh();       // the header counts what is unsaved; the town beside this is told to look
    } catch (e) {
      console.error(e);
      turns.pop();                                                     // the words that got no answer are put back to be edited
      $('said').value = text;
      H.say(e.message, true);
    } finally { busy = false; save(); draw(); }
  }
  $('ask').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('said').value.trim();
    if (!text || busy) return;
    $('said').value = '';
    send(text);
  });
  $('said').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('ask').requestSubmit(); } });
  $('clear').addEventListener('click', () => { turns = []; save(); draw(); });
  (async () => {
    await H.ready;
    $('send').textContent = H.T('stop-discuss-send');
    $('clear').textContent = H.T('stop-discuss-clear');
    $('said').placeholder = H.T('stop-discuss-placeholder');
    draw();
    $('said').focus();
  })().catch((e) => { console.error(e); H.say(e.message, true); });
})();
