// The Discuss stop (stop 11): a conversation that changes the town. The language model is stood in for by a small server that
// speaks the Messages API and answers with a script, so no key is used and nothing is paid for; what is held is everything
// that is ours: the key is read from the app's environment when a message is sent (and its absence is an error that says so),
// the tools the model is given change the town exactly as the pages do (a fact, a rule, a person, a property, a setting),
// what they changed is said, the changes are the reader's to undo and save, and the page shows it all beside the town's graph.
//
// Run: node --test testing/app/discuss.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43269, FAKE = 43270;

// A stand-in for the service: `script` gets the request (parsed) and says what the model answers.
function fakeModel(script) {
  const seen = [];
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const parsed = JSON.parse(body);
      seen.push({ key: req.headers['x-api-key'], body: parsed });
      const answer = script(parsed, seen.length);
      res.writeHead(answer.status || 200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(answer.body));
    });
  });
  return new Promise((resolve) => server.listen(FAKE, '127.0.0.1', () => resolve({ seen, stop: () => server.close() })));
}
const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
const calls = (...uses) => ({ body: { stop_reason: 'tool_use', content: uses } });
const says = (text) => ({ body: { stop_reason: 'end_turn', content: [{ type: 'text', text }] } });
const lastResults = (parsed) => { const m = parsed.messages.at(-1); return Array.isArray(m.content) ? m.content.filter((b) => b.type === 'tool_result') : []; };

const env = (extra = {}) => ({ ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages`, ...extra });

test('the conversation changes the town with the pages\' own operations, says what it changed, and can be undone', async () => {
  const model = await fakeModel((req) => {
    const results = lastResults(req);
    if (!results.length) return calls(use('t1', 'describe_town', {}));
    const names = results.map((r) => r.tool_use_id);
    if (names.includes('t1')) {
      const town = JSON.parse(results[0].content);
      assert.ok(town.individuals.some((i) => i.id === 'Stan'), 'the model is told who is in the town');
      assert.ok(town.rules.some((r) => r.id === 'inverse' && typeof r.on === 'boolean') && town.settings.some((s) => s.name === 'BigSchoolMinSize'), 'its rules (each on or off) and its settings');
      return calls(use('t2', 'add_person', { name: 'Ike' }), use('t3', 'state_fact', { subject: 'Kyle', property: 'isParentOf', object: 'Ike' }),
        use('t4', 'switch_rule', { rule: 'inverse', on: true }), use('t5', 'set_setting', { name: 'BigSchoolMinSize', value: 5 }),
        use('t6', 'add_property', { label: 'school mascot', type: 'text', applies_to: 'school' }));
    }
    if (names.includes('t6')) return calls(use('t7', 'state_fact', { subject: 'SouthParkElementary', property: 'schoolMascot', object: 'Cows' }), use('t8', 'state_fact', { subject: 'Nobody', property: 'nonsense', object: 'x' }));
    return says('Done: Ike is Kyle\'s child, the inverse rule is on, a school is big above five students, and schools have a mascot.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const before = await app.api('GET', '/api/town-admin/changes');
    const r = await app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'Kyle has a little brother, Ike. Turn on the inverse rule, make big schools bigger and give schools a mascot.' }] });
    assert.match(r.reply, /Ike is Kyle's child/);
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_person', false], ['state_fact', false], ['switch_rule', false], ['set_setting', false], ['add_property', false], ['state_fact', false], ['state_fact', true]],
      'what was done is listed, the one that failed as a failure, and the reading of the town is not');
    assert.match(r.actions.at(-1).result, /Not a property|nonsense/, 'a failed tool says why, to the model and to the reader');
    assert.ok(model.seen.every((s) => s.key === 'test-key-not-real'), 'the key in the app\'s environment is the one sent, and only to the address named');
    assert.ok(model.seen[0].body.tools.length === 7 && /South Park/.test(model.seen[0].body.system));

    const page = await app.api('GET', '/api/page');
    const facts = page.facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(facts.includes('Kyle|isParentOf|Ike'), 'the fact is stated');
    assert.ok(facts.includes('SouthParkElementary|schoolMascot|Cows'), 'and so is a value of the property the conversation added');
    assert.ok(page.rules.find((x) => x.rule_id === 'inverse').is_enabled, 'the rule is on');
    const town = await app.api('GET', '/api/sdlaf');
    assert.ok(town.tables.Individuals.rows.some((i) => i.IndividualId === 'Ike'), 'the town has Ike');
    assert.equal(town.tables.Reasoning.rows[0].BigSchoolMinSize, 5, 'and the setting');
    assert.ok(town.tables.OtherProperties.rows.some((p) => p.OtherPropertyId === 'schoolMascot'), 'and the property');
    const after = await app.api('GET', '/api/town-admin/changes');
    assert.ok(after.unsaved > before.unsaved || (after.changes ?? 0) > (before.changes ?? 0) || JSON.stringify(after) !== JSON.stringify(before), 'the changes are unsaved changes, the reader\'s to save');
    // Undo goes change by change, like any change.
    await app.api('POST', '/api/edits/undo');
    const undone = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(!undone.includes('SouthParkElementary|schoolMascot|Cows'), 'the last change is undone');
  } finally { app.stop(); model.stop(); }
});

// (The link is a cousin: is sibling of was the example until 2026-12-13, when it became one of the ontology's own properties and adding it again
// was refused, "There already is a table isSiblingOf".)
test('a link the conversation adds can be symmetric: the symmetric rule concludes the other direction', async () => {
  const model = await fakeModel((req) => {
    const results = lastResults(req);
    if (!results.length) return calls(use('s1', 'add_property', { label: 'is cousin of', type: 'link', applies_to: 'person', symmetric: true }));
    if (results.some((r) => r.tool_use_id === 's1')) return calls(use('s2', 'state_fact', { subject: 'Stan', property: 'isCousinOf', object: 'Shelly' }), use('s3', 'switch_rule', { rule: 'symmetric', on: true }));
    return says('Cousins go both ways.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const r = await app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'Stan and Shelly are cousins, and cousins are symmetric.' }] });
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_property', false], ['state_fact', false], ['switch_rule', false]], JSON.stringify(r.actions));
    const page = await app.api('GET', '/api/page');
    const prop = (await app.api('GET', '/api/town-admin/tables/Properties')).rows.find((x) => x.PropertyId === 'isCousinOf');
    assert.ok(prop && prop.IsSymmetric === true, 'the property is symmetric: ' + JSON.stringify(prop));
    assert.ok(page.facts.some((f) => f.statement_id === 'Stan|isCousinOf|Shelly' && f.is_in_effect), 'the stated link');
    assert.ok(page.conclusions.some((c) => c.rule === 'symmetric' && c.target === 'Shelly|isCousinOf|Stan'), 'and the symmetric rule concludes the other direction');
    assert.ok(page.edges.some((e) => e.statement_id === 'Shelly|isCousinOf|Stan' && e.is_conclusion), 'which the graph draws');
  } finally { app.stop(); model.stop(); }
});

test('without ANTHROPIC_API_KEY there is no conversation, and the error says why; a service that refuses is reported as it said', async () => {
  const model = await fakeModel(() => ({ status: 401, body: { error: { message: 'invalid x-api-key' } } }));
  let app = await startApp({ engine: 'typescript', port: PORT, env: env({ ANTHROPIC_API_KEY: '' }) });
  try {
    await assert.rejects(() => app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'hello' }] }), /ANTHROPIC_API_KEY is not set/);
    assert.equal(model.seen.length, 0, 'nothing was sent anywhere');
  } finally { app.stop(); }
  app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    await assert.rejects(() => app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'hello' }] }), /answered 401: invalid x-api-key/);
    await assert.rejects(() => app.api('POST', '/api/discuss', { messages: [] }), /conversation so far/);
  } finally { app.stop(); model.stop(); }
});

test('the chat button ends the line of stops: its panel opens under it, changes the town, and goes as soon as anything else is clicked', async () => {
  const model = await fakeModel((req) => (lastResults(req).length ? says('Ike is Kyle\'s child now.') : calls(use('a1', 'state_fact', { subject: 'Kyle', property: 'isParentOf', object: 'Ike' }))));
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=postgres`);
  const chat = (expression) => `(() => { const d = document.querySelector('.chat-pop iframe')?.contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  const right = (expression) => `(() => { const d = document.getElementById('stop-town').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const open = () => page.run(`!document.querySelector('.chat-pop').hidden`);
  try {
    await page.size(1400, 800);
    const stops = (await app.api('GET', '/api/stops')).stops;
    assert.equal(stops.length, 10, 'the line is ten stops: Discuss is a button, not a stop');
    assert.ok(!stops.some((s) => s.StopId === 'discuss') && stops.some((s) => s.Label === 'South Park' && s.Number === 1), 'stop 1 is South Park');
    await page.until(`document.querySelectorAll('#steps.line .step').length === 10 && document.querySelector('#steps .chat-open')`, 'the line, with the chat button');
    assert.equal(await page.run(`[...document.querySelectorAll('#steps > *')].map((e) => e.className.split(' ')[0]).join()`), 'line-stops,chat-wrap', 'the button is the last thing on the row');
    assert.ok(await page.run(`document.querySelector('.chat-open').getBoundingClientRect().right > document.querySelector('.line-stops').getBoundingClientRect().right`), 'at its right end');
    assert.equal(await open(), false, 'it starts closed');
    await page.until(right(`d.querySelector('#graph [data-node="Kyle"]')`), 'the town beside it');
    assert.equal(await page.run(right(`!!d.querySelector('#graph [data-node="Ike"]')`)), false, 'Ike is not in the town yet');
    // A click on it opens the panel, with the conversation in it.
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the panel');
    await page.until(chat(`d.getElementById('said') && d.getElementById('send').textContent && d.querySelector('.turn.assistant')`), 'the conversation, with its greeting');
    await page.run(chat(`(() => { const box = d.getElementById('said'); box.value = 'Kyle has a little brother, Ike'; d.getElementById('ask').requestSubmit(); return true; })()`));
    await page.until(chat(`d.querySelector('.turn.assistant:last-child p')?.textContent.includes('Ike is Kyle')`), 'the reply');
    assert.match(await page.run(chat(`d.querySelector('.did li[data-tool="state_fact"]').textContent`)), /Stated: Kyle is parent of Ike/, 'what was changed is said under it');
    await page.until(right(`d.querySelector('#graph [data-node="Ike"]')`), 'Ike in the town\'s graph, without anybody touching it');
    assert.equal(await open(), true, 'still open while it is being used');
    // A click in the editor beside it (another frame) puts it away; the button brings it back with the same words.
    await page.click(...await centre('#stop-editor'));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the panel gone after a click in the editor');
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the panel again');
    assert.equal(await page.run(chat(`d.querySelectorAll('.turn.user').length`)), 1, 'the same conversation');
    // A click on the town's graph (a frame too: its left edge, which the panel does not cover), the page itself and Escape do the same.
    await page.click(...await page.run(`(() => { const r = document.getElementById('stop-town').getBoundingClientRect(); return [r.x + 30, r.y + 120]; })()`));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the panel still gone after a click in the graph');
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the panel a third time');
    await page.click(...await centre('#stop-name'));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the panel gone after a click on the page');
    await page.click(...await centre('.chat-open'));
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the panel once more');
    await page.run(chat(`d.getElementById('said').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`));
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the panel gone after Escape');
    // The conversation is kept for this tab: another stop and back is the same words.
    await page.run(`location.href = '/v2/?stop=docs'`);
    await page.until(`document.body.dataset.stop === 'docs' && document.querySelector('.chat-open')`, 'the Docs stop');
    await page.click(...await centre('.chat-open'));
    await page.until(chat(`d.querySelectorAll('.turn.user').length === 1`), 'the same conversation');
  } finally { await page.close(); app.stop(); model.stop(); }
});

test('when the line narrows its stops are numbers, and each says its whole name on hover', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=graph`);
  try {
    await page.size(1000, 800);
    await page.until(`document.querySelectorAll('#steps.line .step').length === 10`, 'the line');
    assert.equal(await page.run(`getComputedStyle(document.querySelectorAll('#steps .step .long')[2]).display`), 'none', 'a stop is only its number now (the one shown keeps its name)');
    assert.equal(await page.run(`getComputedStyle(document.querySelectorAll('#steps .step .long')[0]).display`), 'block', 'except South Park, which is always its name');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.chat-open .long')).display`), 'none', 'and the chat button an icon');
    const names = await page.run(`[...document.querySelectorAll('#steps .step')].map((s) => [s.title.split(':')[0], s.getAttribute('aria-label') || s.textContent.trim()])`);
    assert.deepEqual(names.map((n) => n[0]), ['South Park', 'Graph', 'OWL and SHACL', 'LinkML', 'Ontology editor', 'Concept editor', 'Postgres database', 'Rulebook editor', 'Excel', 'Docs'], 'the hover is the stop\'s whole name');
    assert.ok(await page.run(`document.querySelector('.chat-open').title.length > 30 && document.querySelector('.chat-open').getAttribute('aria-label') === 'Discuss'`), 'the button says what it is');
  } finally { await page.close(); app.stop(); }
});
