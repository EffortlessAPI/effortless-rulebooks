// The lap (SLICE-PLAN.md, "One Model, Ten Forms"): from Start blank, one change at each stop of the line, made the
// way that stop makes it, and after EVERY change the town goes out as each kind of file and comes back unchanged
// (owner, 2026-12-08: "a full set of test suites that actually does the full round trip making changes at each
// step, and making sure that we can still re-upload the new version without getting an error, and with everything
// else still following along with the expected results").
//
// What holds after every step:
// * the facts stated and the facts concluded are the ones expected, on her page and in the town alike;
// * the ontology's OWL, the concept form's LinkML data and the town's workbook, each downloaded and taken straight
//   back in, are taken without an error and change nothing: not a fact, not a conclusion, not the count to save.
//
// This drives the server the way each stop's page does (the pages themselves are held by stops-page.test.mjs).
// A step that a stop cannot make yet is a `todo` below, with what is missing: never a silent gap.
//
// Run: node --test testing/app/lap.test.mjs        (several minutes: every step runs the catalog's tools)
// Nothing here writes the project's rulebooks or databases: the app runs on temporary copies of the committed ones.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';

const PORT = 43266, BASE = `http://127.0.0.1:${PORT}`, ENGINE = 'typescript';
function copyOfHub() {
  const file = path.join(tempDir('southpark-lap-'), path.basename(townHub()));
  fs.copyFileSync(townHub(), file);
  return file;
}
const asked = { 'X-ERB-Backend': ENGINE };
async function job(kind, body) {
  const answer = await fetch(`${BASE}/api/town-admin/jobs/${kind}`, { method: 'POST', headers: body ? asked : { ...asked, 'content-type': 'application/json' }, ...(body ? { body } : {}) });
  const started = await answer.json();
  assert.equal(answer.status, 200, `${kind}: ${started.error}`);
  for (;;) {
    const now = await (await fetch(`${BASE}/api/town-admin/jobs/${kind.split('?')[0]}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}
const download = async (kind, file) => {
  const res = await fetch(`${BASE}/api/town-admin/jobs/${kind}/download${file ? `?file=${file}` : ''}`);
  assert.equal(res.status, 200, `the ${kind} download`);
  return Buffer.from(await res.arrayBuffer());
};

test('the lap: one change at each stop, and after each the town goes out as OWL, LinkML and Excel and comes back the same', { timeout: 30 * 60 * 1000 }, async (t) => {
  const app = await startApp({ engine: ENGINE, port: PORT, env: { RULEBOOK_PATH: copyOfHub(), XLSX_IMPORT_TIMEOUT_MS: '120000',
    SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const api = app.api;
  // The app is stopped when every step has run, and each stop is handed what is expected AS OF that stop (stop() copies the two lists). Node 24's
  // t.test() does not wait for its subtest (the runner queues the subtests and runs them in order after this function returns), so with the app
  // stopped in a finally and one growing list shared by every stop, the first step was asked for the last step's facts of an app already stopped.
  t.after(() => app.stop());
  // How the town stands: what is stated (her page), what is concluded (the town's own list), and what there is to save.
  const state = async () => {
    const page = await api('GET', '/api/page'), town = await api('GET', '/api/sdlaf');
    return { stated: page.facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`).sort(),
      concluded: [...town.conclusions].sort(), hers: page.graph.count_of_conclusions, contradictions: town.contradictions.length,
      rules: [...page.rules, ...page.addedRules].filter((r) => r.is_enabled).map((r) => r.rule_id).sort() };
  };
  const unsaved = async () => (await api('GET', '/api/town-admin/changes')).unsavedTotal;
  const rule = async (label, on) => {
    const page = await api('GET', '/api/page');
    const found = [...page.rules, ...page.addedRules].find((r) => r.label === label);
    assert.ok(found, `her page has no rule ${label}`);
    await api('POST', `/api/rules/${found.rule_id}/switch`, { on });
  };

  // Each kind of file out and straight back in: no error, and nothing changes.
  const trips = {
    async 'the ontology as OWL'() {
      const res = await fetch(`${BASE}/api/owl/ontology.ttl?view=1`, { headers: asked });
      assert.equal(res.status, 200, 'the OWL download');
      const back = await fetch(`${BASE}/api/owl/import`, { method: 'POST', headers: { ...asked, 'content-type': 'text/turtle' }, body: await res.text() });
      const answer = await back.json();
      assert.equal(back.status, 200, `the OWL taken back in: ${answer.error}`);
    },
    async 'the concept form as LinkML data'() {
      const out = await job('concept-linkml-export');
      assert.ok(out.ok, `LinkML out: ${out.error}`);
      const back = await job('concept-linkml-import?name=data.json', await download('concept-linkml-export', 'data'));
      assert.ok(back.ok, `LinkML data taken back in: ${back.error}`);
    },
    async 'the town as a workbook'() {
      const out = await job('model-export');
      assert.ok(out.ok, `Excel out: ${out.error}`);
      const back = await job('model-import', await download('model-export'));
      assert.ok(back.ok, `the workbook taken back in: ${back.error}`);
    },
  };
  async function roundTrips(step) {
    for (const [what, trip] of Object.entries(trips)) {
      await t.test(`${step}: ${what} goes out and comes back the same`, async () => {
        const before = { ...(await state()), unsaved: await unsaved() };
        await trip();
        assert.deepEqual({ ...(await state()), unsaved: await unsaved() }, before, `${what} came back as a different town`);
      });
    }
  }
  // One stop: its change, what the town then says, and the three round trips.
  async function stop(name, change, { stated, concluded }) {
    const expect = { stated: [...stated], concluded: [...concluded] };
    await t.test(`${name}: the change`, async () => {
      await change();
      const now = await state();
      assert.deepEqual(now.stated, [...expect.stated].sort(), `${name}: what is stated`);
      for (const fact of expect.concluded) assert.ok(now.concluded.includes(fact), `${name}: ${fact} is concluded (concluded: ${now.concluded.join('; ') || 'nothing'})`);
      assert.equal(now.concluded.length, expect.concluded.length, `${name}: nothing else is concluded (${now.concluded.join('; ')})`);
      assert.equal(now.hers, now.concluded.length, `${name}: her page counts the conclusions the town lists`);
      assert.equal(now.contradictions, 0, `${name}: no contradiction`);
    });
    await roundTrips(name);
  }

  {
    const stated = [], concluded = [];
    // How version 1 stands before anything is changed: the tests' own town (lib.mjs townHub), which the last step goes back to.
    let first = null;
    await stop('Start blank', async () => { first = await state(); await api('POST', '/api/scenarios/blank/run'); }, { stated, concluded });

    stated.push('Marvin isParentOf Randy');
    await stop('2 Graph', () => api('POST', '/api/facts', { subject: 'Marvin', property: 'isParentOf', object: 'Randy' }), { stated, concluded });

    // The Turtle, with one fact typed in. (The lap's own change here is the inverse axiom; it is in the file whether
    // its rule is on or off, so today a rule cannot be switched on from the text: see the todo below.)
    stated.push('Randy isParentOf Stan');
    await stop('3 OWL and SHACL', async () => {
      const text = await (await fetch(`${BASE}/api/owl/ontology.ttl?view=1`, { headers: asked })).text();
      const stan = /(\S+:Stan) a owl:NamedIndividual/.exec(text)?.[1];
      assert.ok(stan, 'the Turtle names Stan');
      const back = await fetch(`${BASE}/api/owl/import`, { method: 'POST', headers: { ...asked, 'content-type': 'text/turtle' }, body: `${text}\nsouthpark:Randy southpark:isParentOf ${stan} .\n` });
      assert.equal(back.status, 200, (await back.json()).error);
    }, { stated, concluded });

    stated.push('Randy isParentOf Shelly');
    await stop('4 LinkML', async () => {
      assert.ok((await job('concept-linkml-export')).ok);
      const data = JSON.parse(await download('concept-linkml-export', 'data'));
      data.isParentOf.push({ isParentOfId: 'Randy|isParentOf|Shelly', Subject: 'Randy', Object: 'Shelly' });
      const back = await job('concept-linkml-import?name=data.json', Buffer.from(JSON.stringify(data)));
      assert.ok(back.ok, back.error);
    }, { stated, concluded });

    // The ontology's own tables: the Inverse and the Property chain rules, switched on in the Rules table.
    concluded.push('Randy|isChildOf|Marvin', 'Stan|isChildOf|Randy', 'Shelly|isChildOf|Randy', 'Marvin|isGrandparentOf|Stan', 'Marvin|isGrandparentOf|Shelly');
    await stop('5 Ontology editor', async () => {
      for (const id of ['inverse', 'chain']) await api('PATCH', `/api/town-admin/tables/Rules/rows/${id}`, { IsEnabled: true });
    }, { stated, concluded });

    // The concept form: a row in the table of the property attends; and the Domain and range rule.
    stated.push('Stan attends South Park Elementary');     // her page words a fact with its object's label
    concluded.push('Stan|isA|Student', 'SouthParkElementary|isA|School');
    await stop('6 Concept editor', async () => {
      await api('POST', '/api/concepts/edit', [{ op: 'insert', table: 'attends', values: { attendsId: 'Stan|attends|SouthParkElementary', Subject: 'Stan', Object: 'SouthParkElementary' } }]);
      await rule('Domain and range', true);
    }, { stated, concluded });

    // The town's own tables, as the Postgres stop and the graph beside every stop write them: one marriage.
    stated.push('Sharon isSpouseOf Randy');
    await stop('7 Postgres database', () => api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Marriages',
      values: { MarriageId: 'Sharon|isSpouseOf|Randy', Reasoning: 'south-park', PartnerA: 'Sharon', PartnerB: 'Randy' } }] }), { stated, concluded });

    // The town's rule switches, as the pop-up over the graph sets them: Symmetric.
    concluded.push('Randy|isSpouseOf|Sharon');
    await stop('1 South Park', () => api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { SymmetricIsOn: true } }] }), { stated, concluded });

    await t.test('10 Docs: the rules in plain language are there to read', async () => {
      const { stops } = await api('GET', '/api/stops');
      const res = await fetch(BASE + stops.find((s) => s.StopId === 'docs').EditorPath);
      assert.equal(res.status, 200);
    });

    await t.test('the lap can be saved as a version, and version 1 is still the town it started from', async () => {
      const saved = await api('POST', '/api/town-admin/save', { name: 'The lap' });
      assert.equal(await unsaved(), 0, saved.message);
      const mine = await state();
      assert.deepEqual(mine.stated, [...stated].sort());
      await api('POST', '/api/versions/1/switch');
      // Version 1 is the tests' own town (testing/fixtures/full-town.json: 22 stated facts, every rule on), not the lap's five facts.
      assert.equal(first.stated.length, 22, `the town the lap started from states its 22 facts (${first.stated.join('; ')})`);
      assert.deepEqual(await state(), first, 'version 1 says what it said before the lap: its facts, its conclusions and its rules');
    });

    // What a stop cannot do yet. Each is a test to write when the thing is built; until then it is listed, not hidden.
    const notYet = {
      '3 OWL: a rule is switched on by typing its axiom into the Turtle': 'the file always carries every axiom: a switch on each item, and files that hold only what is on, are not built',
      '8 Rulebook editor: a row saved in the town\'s generated editor is taken in': 'on 2026-12-08 the app answered "saved from outside, but it is not of rulebook v1" and took nothing',
      '9 Excel: two rows typed into the town\'s workbook are taken in': 'the workbook goes out and comes back unchanged at every step above; an edit made in a workbook is held only for the ontology form (app.test.mjs)',
      'an upload is a merge that leaves what the file does not name': 'today each file is the whole town',
    };
    for (const [what, why] of Object.entries(notYet)) await t.test(what, { todo: why }, () => { assert.fail(why); });
  }
});
