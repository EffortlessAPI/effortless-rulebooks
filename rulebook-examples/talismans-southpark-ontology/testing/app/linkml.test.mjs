// LinkML, both ways, on each form of the rulebook (the ontology form, the concept form, the town's model), through
// the catalog's own tools: rulebook-to-linkml writes the form as a LinkML schema and its rows as LinkML data, and
// linkml-to-rulebook lays LinkML data back into the form's rows.
//
// What holds here:
// * The schema is the form's tables as classes, each field an attribute, each formula carried as it is written
//   (erb:formula), under the ontology's own namespace.
// * The data is the form's rows. Read back unchanged it changes nothing; one value changed in it is that one
//   change, taken the form's own way (an edit of the concept form or of the model comes back as her facts), and it
//   arrives as unsaved changes.
// * What the form has no table for is refused in the tool's own words, and nothing is changed.
// * The header's More menu has the three controls, each saying what kind it is.
//
// The mapping itself is the tool's (Versioned-Stable-SSoTme-Tools, tools/effortless/rulebook-to-linkml, whose own
// tests hold it to LinkML's validator); this is the app around it.
//
// Run: node --test testing/app/linkml.test.mjs
// Nothing here writes the project's rulebook: each app runs on a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committed, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const SLUG = 'talismans-southpark-ontology', MODEL = 'talismans-southpark-sdlaf';
function copyOfHub(name) {
  const file = path.join(tempDir(name), 'effortless-rulebook.json');
  fs.copyFileSync(townHub(), file);
  return file;
}
async function job(base, kind, body) {
  const answer = await fetch(`${base}/api/town-admin/jobs/${kind}`, { method: 'POST', ...(body ? { body } : { headers: { 'content-type': 'application/json' } }) });
  const started = await answer.json();
  assert.equal(answer.status, 200, started.error);
  for (;;) {
    const now = await (await fetch(`${base}/api/town-admin/jobs/${kind.split('?')[0]}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}
// A finished export's two files, as text.
async function exported(base, kind, name) {
  const done = await job(base, kind);
  assert.equal(done.ok, true, done.error);
  assert.deepEqual(done.result.files, { schema: `${name}.linkml.yaml`, data: `${name}.data.json` });
  const file = async (which) => {
    const res = await fetch(`${base}/api/town-admin/jobs/${kind}/download?file=${which}`);
    assert.equal(res.status, 200, `the ${which} downloads`);
    assert.match(res.headers.get('content-disposition'), new RegExp(`filename="${done.result.files[which].replaceAll('.', '\\.')}"`));
    return res.text();
  };
  return { schema: await file('schema'), data: await file('data') };
}
// As the page sends a file it read: bytes, with no content type.
const bytes = (text) => new TextEncoder().encode(text).buffer;

test('the ontology form as LinkML: its tables are classes, its formulas are carried, and one value changed in the data is that one change', async () => {
  const port = 43274, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub('southpark-linkml-') } });
  try {
    assert.equal((await fetch(`${base}/api/town-admin/jobs/linkml-export/download?file=schema`)).status, 400, 'nothing to download before an export');
    const { schema, data } = await exported(base, 'linkml-export', SLUG);
    // The schema: the ontology's own IRI, a class per table, a link as a range, a formula as it is written.
    assert.match(schema, /^id: https:\/\/effortlessapi\.github\.io\/effortless-rulebooks\/ns\/southpark$/m);
    assert.match(schema, /^  Statements:$/m);
    assert.match(schema, /^  Things:$/m);
    assert.match(schema, /^        range: Things$/m, 'a link is a range: the other table\'s class');
    const rulebook = JSON.parse(fs.readFileSync(townHub(), 'utf8'));
    const holds = rulebook.Statements.schema.find((f) => f.name === 'Holds');
    assert.ok(schema.includes(`erb:formula: ${holds.formula}`) || schema.includes(`erb:formula: '${holds.formula.replaceAll("'", "''")}'`), 'Statements.Holds carries its formula as the rulebook writes it');
    assert.ok(!schema.includes('equals_expression'), 'and nothing is translated into LinkML\'s own expressions');
    // The data: one list per table, the rows as they are stored.
    const rows = JSON.parse(data);
    assert.deepEqual(Object.keys(rows).slice(0, 5), Object.keys(rulebook).filter((k) => rulebook[k]?.schema).slice(0, 5));
    assert.equal(rows.Things.find((t) => t.ThingId === 'Stan').Label, 'Stan');

    // Read back as it was written, it changes nothing.
    const same = await job(base, 'linkml-import?name=town.data.json', bytes(data));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.changes.total, 0);
    assert.deepEqual(same.result.schemaDiffers, []);

    // One value changed in the data is that one change, unsaved.
    rows.Things.find((t) => t.ThingId === 'Stan').Label = 'Stanley';
    const imported = await job(base, 'linkml-import?name=town.data.json', bytes(JSON.stringify(rows)));
    assert.equal(imported.ok, true, imported.error);
    assert.deepEqual(imported.result.changes.tables, { Things: { added: [], removed: [], changed: [{ key: 'Stan', fields: { Label: ['Stan', 'Stanley'] } }] } });
    assert.equal(imported.result.message, 'Imported 1 changed rows from the LinkML data. Review them, then save.');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).changes.total, 1, 'it waits to be saved or discarded');

    // The same data as YAML (JSON is YAML) is read the same way.
    await app.api('POST', '/api/town-admin/discard');
    const yaml = await job(base, 'linkml-import?name=town.data.yaml', bytes(JSON.stringify(rows)));
    assert.equal(yaml.ok, true, yaml.error);
    assert.equal(yaml.result.changes.total, 1);

    // Data for a table the rulebook does not have is refused in the tool's words, and nothing changes.
    await app.api('POST', '/api/town-admin/discard');
    const refused = await job(base, 'linkml-import?name=other.data.json', bytes(JSON.stringify({ Teachers: [{ TeacherId: 'garrison' }] })));
    assert.equal(refused.ok, false);
    assert.match(refused.error, /The data lists 'Teachers', which is no table of the schema/);
    assert.equal((await app.api('GET', '/api/town-admin/changes')).changes.total, 0);
  } finally {
    app.stop();
  }
});

test('the concept form as LinkML: a class per class of the ontology, and a role changed in the data is the matching change of the ontology', async () => {
  const port = 43275, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub('southpark-linkml-concepts-') } });
  try {
    const { schema, data } = await exported(base, 'concept-linkml-export', `${SLUG}-concepts`);
    for (const table of ['Things', 'Person', 'Student', 'isParentOf', 'ERBTables', 'ERBFields']) assert.match(schema, new RegExp(`^  ${table}:$`, 'm'), `the schema has a ${table} class`);
    assert.doesNotMatch(schema, /^  Statements:$/m, 'and none of the ontology form\'s');
    const rows = JSON.parse(data);
    const stan = rows.Student.find((r) => Object.values(r)[0] === 'Stan');
    assert.equal(stan.hasRole, 'Student');
    stan.hasRole = 'Fourth grader';
    const imported = await job(base, 'concept-linkml-import?name=concepts.data.json', bytes(JSON.stringify(rows)));
    assert.equal(imported.ok, true, imported.error);
    const changed = imported.result.changes.tables;
    assert.deepEqual(changed.Statements.added, ['Stan|hasRole|Fourth grader']);
    assert.deepEqual(changed.Statements.changed, [{ key: 'Stan|hasRole|Student', fields: { IsStated: [true, false] } }]);
    assert.deepEqual(Object.keys(changed).sort(), ['Firings', 'Statements'], 'nothing else of the ontology changed');
    // The data as it was written changes nothing.
    await app.api('POST', '/api/town-admin/discard');
    const same = await job(base, 'concept-linkml-import?name=concepts.data.json', bytes(data));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.changes.total, 0);
  } finally {
    app.stop();
  }
});

test('the town\'s model as LinkML: its lookups and aggregations are carried, and a role changed in the data is a fact changed on her page', async () => {
  const port = 43276, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub('southpark-linkml-model-'), SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    // A fact whose words are nowhere else in the data, so that changing it is one value.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'hasRole', object: 'Goalkeeper' });
    const { schema, data } = await exported(base, 'model-linkml-export', MODEL);
    const model = JSON.parse(fs.readFileSync(committed(`${MODEL}/effortless-rulebook/${MODEL}-rulebook.json`), 'utf8'));
    for (const kind of ['lookup', 'aggregation', 'calculated']) {
      const field = Object.values(model).flatMap((t) => t?.schema || []).find((f) => f.type === kind && f.formula);
      assert.match(schema, new RegExp(`erb:fieldType: ${kind}$`, 'm'), `a ${kind} field says what it is`);
      assert.ok(schema.includes(field.formula.replaceAll("'", "''")), `and ${field.name} carries its formula as the model writes it`);
    }
    assert.match(schema, /^  Parenthoods:$/m);
    assert.equal(data.split('Goalkeeper').length - 1, 1, 'the role is stated once in the data');
    const rolesOnHerPage = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.property === 'hasRole' && f.is_in_effect).map((f) => f.statement_id).sort();

    const imported = await job(base, 'model-linkml-import?name=model.data.json', bytes(data.replace('Goalkeeper', 'Striker')));
    assert.equal(imported.ok, true, imported.error);
    assert.deepEqual(imported.result.schemaDiffers, []);
    assert.ok(imported.result.wrote > 0);
    assert.match(imported.result.message, /^The LinkML data was read\. Rows of Talisman's ontology changed to match it: \d+\.$/);
    const town = await app.api('GET', '/api/sdlaf');
    assert.equal(town.tables.Individuals.rows.find((r) => r.IndividualId === 'Kyle').Role, 'Striker');
    assert.deepEqual(await rolesOnHerPage(), ['Kyle|hasRole|Striker', 'Stan|hasRole|Student'], 'her page states the role the data gave');

    // The data as it was exported puts the first role back; read a second time it changes nothing.
    const back = await job(base, 'model-linkml-import?name=model.data.json', bytes(data));
    assert.equal(back.ok, true, back.error);
    assert.deepEqual(await rolesOnHerPage(), ['Kyle|hasRole|Goalkeeper', 'Stan|hasRole|Student']);
    const same = await job(base, 'model-linkml-import?name=model.data.json', bytes(data));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.wrote, 0);
  } finally {
    app.stop();
  }
});

// The header every page wears (admin-shared.js): More has LinkML beside Excel and OWL, on every form.
test('the header\'s More menu: LinkML schema and data to download, LinkML data to read back, each control saying what kind it is', async () => {
  const port = 43277;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub('southpark-linkml-page-') } });
  const controls = `(() => ({
    title: document.getElementById('linkml-menu').title,
    schema: [document.getElementById('linkml-schema').textContent, document.getElementById('linkml-schema').dataset.kind, document.getElementById('linkml-schema').disabled],
    data: [document.getElementById('linkml-data').textContent, document.getElementById('linkml-data').dataset.kind, document.getElementById('linkml-data').disabled],
    read: [document.getElementById('linkml-import-text').textContent, document.getElementById('linkml-import-label').dataset.kind, document.getElementById('linkml-import').accept] }))()`;
  let page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  try {
    await page.until(`document.getElementById('linkml-schema').textContent && !document.body.classList.contains('busy')`, 'the ontology form, loaded');
    assert.deepEqual(await page.run(controls), {
      title: 'The ontology form: its schema and its rows as LinkML, and LinkML data read back',
      schema: ['LinkML schema', 'download', false], data: ['LinkML data', 'download', false],
      read: ['Import LinkML data', 'upload', '.json,.yaml,.yml'] });
    // Pressing "LinkML data" runs the export; the header says which file is on its way.
    await page.run(`document.getElementById('more-menu').open = true; document.getElementById('linkml-data').click()`);
    await page.until(`document.getElementById('message').textContent === 'The LinkML is ready: downloading ${SLUG}.data.json.'`, 'the data was written');
    assert.equal((await page.run(controls)).data[2], false, 'and the button is free again');
    // The model's page has the same three, acting on the model.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/sdlaf.html`);
    await page.until(`document.getElementById('linkml-schema').textContent`, 'the model\'s page, loaded');
    assert.equal((await page.run(controls)).title, 'The town as a model: its schema and its rows as LinkML, and LinkML data read back');
    await page.run(`document.getElementById('more-menu').open = true; document.getElementById('linkml-schema').click()`);
    await page.until(`document.getElementById('message').textContent === 'The LinkML is ready: downloading ${MODEL}.linkml.yaml.'`, 'the model\'s schema was written');
  } finally {
    app.stop();
    await page.close();
  }
});

// Until 2026-12-08 the header's own Import LinkML data ran the job on the server and then showed "Cannot read
// properties of undefined (reading 'started')": the upload names its file after the job's kind
// (linkml-import?name=data.json) and the page looked the whole address up among its jobs, so it never watched the
// job and never loaded what it took in. Found by the LinkML stop of the line, which starts the same job.
test('the header\'s Import LinkML data: a data file picked there is taken, and the page says what the tool answered', async () => {
  const port = 43278, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub('southpark-linkml-upload-') } });
  const page = await openPage(`${base}/admin.html`, { timeoutMs: 60000 });
  try {
    await page.until(`document.getElementById('linkml-import-text').textContent && !document.body.classList.contains('busy')`, 'the ontology form, loaded');
    // The form's own data, with one fact switched on in it, picked in the header's file control as a reader would.
    const out = await job(base, 'linkml-export');
    assert.ok(out.ok, out.error);
    const data = JSON.parse(await (await fetch(`${base}/api/town-admin/jobs/linkml-export/download?file=data`)).text());
    const fact = data.Statements.find((s) => s.StatementId === 'Kyle|isFriendOf|Shelly');
    assert.ok(fact && !fact.IsStated, 'the candidate fact is there, not stated');
    fact.IsStated = true;
    await page.run(`(() => {
      const picked = new DataTransfer();
      picked.items.add(new File([${JSON.stringify(JSON.stringify(data))}], 'data.json', { type: 'application/json' }));
      const input = document.getElementById('linkml-import');
      input.files = picked.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    })()`);
    await page.until(`document.getElementById('message').textContent && !document.getElementById('linkml-import').disabled`, 'the header says how the import ended');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');
    assert.match(await page.run(`document.getElementById('message').textContent`), /^Imported \d+ changed rows from the LinkML data/);
    await page.until(`!document.getElementById('save').disabled`, 'and the page has loaded the change: there is something to save');
  } finally { await page.close(); app.stop(); }
});
