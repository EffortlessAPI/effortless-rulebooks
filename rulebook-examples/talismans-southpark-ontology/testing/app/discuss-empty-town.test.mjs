// The conversation can look at a town nobody lives in, and at one somebody has just moved into.
// Found 2026-12-13 while a video was filmed in which the town is built from nothing in the discussion: the assistant said, in its
// answer on camera, that its first attempts to describe the town "failed with an error about the name Stan". The model is stood in
// for here (no key, nothing paid for): it asks for the town when it is empty, adds a person, and asks again.
//
// Run: node --test testing/app/discuss-empty-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43291, FAKE = 43292;
const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
const calls = (...uses) => ({ body: { stop_reason: 'tool_use', content: uses } });
const says = (text) => ({ body: { stop_reason: 'end_turn', content: [{ type: 'text', text }] } });
const results = (parsed) => { const m = parsed.messages.at(-1); return Array.isArray(m.content) ? m.content.filter((b) => b.type === 'tool_result') : []; };

test('describe_town answers for an empty town, and after each person added to it', async () => {
  const told = [];
  let system = '';
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      system = JSON.parse(body).system;
      const got = results(JSON.parse(body));
      for (const r of got) told.push({ id: r.tool_use_id, error: !!r.is_error, content: typeof r.content === 'string' ? r.content : JSON.stringify(r.content) });
      const ids = got.map((r) => r.tool_use_id);
      const answer = !got.length ? calls(use('look-empty', 'describe_town', {}))
        : ids.includes('look-empty') ? calls(use('add-stan', 'add_person', { name: 'Stan' }), use('look-one', 'describe_town', {}))
          : ids.includes('look-one') ? calls(use('add-randy', 'add_person', { name: 'Randy' }), use('fact', 'state_fact', { subject: 'Randy', property: 'isParentOf', object: 'Stan' }), use('school', 'state_fact', { subject: 'Stan', property: 'attends', object: 'South Park Elementary' }), use('look-two', 'describe_town', {}))
            : says('Done.');
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(answer.body));
    });
  });
  await new Promise((r) => server.listen(FAKE, '127.0.0.1', r));
  const app = await startApp({ engine: 'typescript', port: PORT, env: { ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages` } });
  try {
    const town = await app.api('GET', '/api/sdlaf');
    await app.api('POST', '/api/sdlaf/edit', { edits: town.tables.Individuals.rows.map((r) => ({ op: 'remove', table: 'Individuals', key: r.IndividualId })) });
    const r = await app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'Randy is the parent of Stan.' }] });
    const look = (id) => told.find((t) => t.id === id);
    for (const id of ['look-empty', 'look-one', 'look-two']) assert.ok(look(id) && !look(id).error, `describe_town (${id}) was answered with an error: ${look(id)?.content.slice(0, 300)}`);
    assert.deepEqual(JSON.parse(look('look-empty').content).individuals, [], 'an empty town has no individuals');
    assert.deepEqual(JSON.parse(look('look-one').content).individuals.map((i) => i.id), ['Stan']);
    assert.deepEqual(JSON.parse(look('look-two').content).stated_facts.map((f) => f.sentence).sort(), ['Randy is parent of Stan', 'Stan attends South Park Elementary'], 'and the facts stated are in what is stated');
    // a place named in words is the cast's own school: its name as written, and its picture
    const school = (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.find((i) => i.Label === 'South Park Elementary');
    assert.ok(school, 'the school is in the town under the name it was given');
    assert.ok(school.PortraitImage, 'and it wears the school\'s picture');
    assert.deepEqual(r.actions.filter((a) => a.error), [], 'no tool was refused');
    // A place the conversation adds is named as a person writes it: the school it built on camera stood on the street as
    // "SouthParkElementary", because the only names it had been shown were ids.
    assert.match(String(system), /South Park Elementary/, 'the model is shown a name written in words');
    assert.doesNotMatch(String(system), /attends SouthParkElementary/, 'and no fact whose object is written as an id');
  } finally { app.stop(); server.close(); }
});
