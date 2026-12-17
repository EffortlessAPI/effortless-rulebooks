// The concept form: the same live rows as ordinary tables (a table of individuals, a
// table per class, a table or a column per property, ERBTables and ERBFields), and
// every edit made there written as the matching change of the ontology's rows.
//
// What holds here, on each engine:
// * The concept form is a view: reading it changes nothing, and laying it back over
//   the live rows unchanged changes nothing.
// * It holds concepts, not the page: no Statements, no Properties, and the wiring
//   (symmetric, inverse, chain, disjoint) is cells of ERBTables, not a blob.
// * A new person, a new class, a new relationship to it, a new column, a fact added
//   or removed, a symmetric switch: each shows on the explainer page at once, the
//   rules conclude from it, and the concept form reads back what was put in.
// * What the ontology cannot hold is refused in words, and nothing is changed.
// * Save writes the rulebook file; every engine still agrees on every value.
// * Excel, both ways, on the concept rulebook: one cell edited in the concept
//   workbook comes back as the matching change of the ontology's rows.
//
// The mapping itself (orchestration/ontology_form.py) is tested by
// scripts/tests/test_ontology_form.py; this is the app around it.
//
// Run: node --test testing/app/concepts.test.mjs
// Nothing here writes the project's rulebook: saves go to a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { PROJECT, startApp, tempDir, townHub } from '../her-app/lib.mjs';

const HUB = townHub();   // the tests' own town over the committed build (lib.mjs townHub), never the project's own file
function copyOfHub() {
  const dir = tempDir('southpark-concepts-hub-');
  const file = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(HUB, file);
  return file;
}
const rows = (view, table) => view.concepts[table].data;
const row = (view, table, key) => rows(view, table).find((r) => String(Object.values(r)[0]) === key);
const role = (view, table) => view.description.tables.find((t) => t.name === table)?.role;
const facts = (page) => page.facts.filter((f) => f.is_in_effect).map((f) => `${f.subject_label} ${f.property_label} ${f.object_text}`);
const conclusions = (page) => page.conclusions.map((c) => `${c.target_subject_label} ${c.target_property_label} ${c.target_object_text}`).sort();

const PORTS = { typescript: 43281, postgres: 43282, owl: 43283 };
for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: the concept form is a view of the same rows, and an edit there shows on the explainer`, async () => {
    const file = copyOfHub();
    const app = await startApp({ engine, port: PORTS[engine], env: { RULEBOOK_PATH: file } });
    try {
      const { api } = app;
      const edit = (...edits) => api('POST', '/api/concepts/edit', edits);

      // 1. A view: concepts, not the page; reading it and laying it back change nothing.
      let view = await api('GET', '/api/concepts');
      assert.equal(view.changes.total, 0);
      assert.deepEqual(Object.keys(view.concepts).filter((k) => view.concepts[k].schema),
        ['__meta__', 'Things', 'Person', 'School', 'Student', 'isParentOf', 'isChildOf', 'isSpouseOf', 'isFriendOf', 'attends', 'hasAge',
          'isGrandparentOf', 'isAncestorOf', 'isSiblingOf', 'Portraits', 'ERBTables', 'ERBFields']);
      assert.deepEqual([role(view, 'Things'), role(view, 'Person'), role(view, 'isParentOf'), role(view, 'hasAge'), role(view, 'ERBTables')],
        ['individuals', 'class', 'relationship', 'values', 'attributes']);
      assert.deepEqual(rows(view, 'isParentOf').map((r) => `${r.Subject}>${r.Object}`), ['Marvin>Randy', 'Randy>Stan', 'Randy>Shelly']);
      assert.deepEqual(row(view, 'Person', 'Stan'), { PersonId: 'Stan', Thing: 'Stan', IsAsserted: true, hasFavoriteColor: 'royalblue', hasAddress: '102 Main St', isJuggler: null });   // the street's three: a color, a physical address and juggling (Shelly juggles)
      // The domain of hasGradeLevel and hasRole is Student (this rebuild's swap; her page's is Person), so their columns are Student's.
      assert.deepEqual(row(view, 'Student', 'Stan'), { StudentId: 'Stan', Thing: 'Stan', IsAsserted: false, hasGradeLevel: 4, hasRole: 'Student' });
      const parent = row(view, 'ERBTables', 'isParentOf');
      assert.deepEqual([parent.Label, parent.InverseOf, parent.DisjointWith, parent.IsSymmetric], ['is parent of', 'isChildOf', 'isSpouseOf', false]);
      assert.equal(row(view, 'ERBTables', 'isSpouseOf').IsSymmetric, true);
      // What this rebuild added: a parent is a kind of ancestor, and an ancestor of an ancestor is one (nobody has stated an ancestor).
      assert.deepEqual([parent.SubPropertyOf, parent.IsTransitive], ['isAncestorOf', false]);
      assert.deepEqual([role(view, 'isAncestorOf'), row(view, 'ERBTables', 'isAncestorOf').IsTransitive, rows(view, 'isAncestorOf').length], ['relationship', true, 0]);
      assert.deepEqual(rows(view, '__meta__').filter((r) => r.MetaKey === 'ontology-form').map((r) => [r.ValueType, r.StringValue, r.JsonValue]),
        [['string', 'concepts-of-an-ontology', null]], 'the one thing __meta__ says of the form is its name');
      const laid = await api('POST', '/api/concepts/rulebook', view.concepts);
      assert.equal(laid.changes.total, 0, 'the concept rulebook laid back over the rows it came from changes nothing');

      // 2. A new person, in a class, with a friend: on the page at once.
      let r = await edit(
        { op: 'insert', table: 'Things', values: { ThingId: 'Butters', Label: 'Butters' } },
        { op: 'insert', table: 'Person', values: { Thing: 'Butters' } },
        { op: 'insert', table: 'isFriendOf', values: { Subject: 'Butters', Object: 'Stan' } });
      assert.deepEqual(r.changes.tables.Things.added, ['Butters']);
      assert.ok(r.candidates.added > 0, 'the new individual got its candidate facts');
      let page = await api('GET', '/api/page');
      assert.ok(page.things.some((t) => t.label === 'Butters' && t.is_in_graph));
      assert.ok(facts(page).includes('Butters is friend of Stan') && facts(page).includes('Butters is a Person'));
      assert.deepEqual(row(r, 'isFriendOf', 'Butters|isFriendOf|Stan'), { isFriendOfId: 'Butters|isFriendOf|Stan', Subject: 'Butters', Object: 'Stan' });
      assert.equal(row(r, 'Person', 'Butters').IsAsserted, true);

      // 3. A different TYPE of thing: a class, a relationship whose object must be one, and a fact.
      r = await edit(
        { op: 'addClass', name: 'Concert', label: 'Concert' },
        { op: 'addProperty', name: 'performsAt', label: 'performs at', object: 'Concert' },
        { op: 'insert', table: 'Things', values: { ThingId: 'Lollapalooza', Label: 'Lollapalooza' } },
        { op: 'insert', table: 'performsAt', values: { Subject: 'Kyle', Object: 'Lollapalooza' } });
      assert.deepEqual([role(r, 'Concert'), role(r, 'performsAt')], ['class', 'relationship']);
      assert.deepEqual(r.description.properties.find((p) => p.id === 'performsAt'),
        { id: 'performsAt', home: 'table', table: 'performsAt', kind: 'object', datatype: null, single: false, domain: null, range: 'Concert', hasAttributes: true });
      // Open world: nobody said Lollapalooza is a Concert; the property's range implies it.
      assert.deepEqual(row(r, 'Concert', 'Lollapalooza'), { ConcertId: 'Lollapalooza', Thing: 'Lollapalooza', IsAsserted: false });
      page = await api('GET', '/api/page');
      assert.ok(page.properties.some((p) => p.label === 'performs at'), 'the Add fact form offers the new property');
      assert.ok(facts(page).includes('Kyle performs at Lollapalooza'));
      page = (await api('POST', '/api/rules/domain/switch', { on: false })).page;      // (the seed has it on)
      assert.ok(!conclusions(page).includes('Lollapalooza is a Concert'), 'with the rule off the page concludes nothing');
      page = (await api('POST', '/api/rules/domain/switch', { on: true })).page;
      assert.ok(conclusions(page).includes('Lollapalooza is a Concert'), 'the domain and range rule reads the new range');
      await api('POST', '/api/rules/domain/switch', { on: false });

      // 4. Symmetric is a cell of ERBTables: a new relationship made symmetric, and the rule reads it.
      r = await edit(
        { op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' },
        { op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { IsSymmetric: true } },
        { op: 'insert', table: 'isCousinOf', values: { Subject: 'Stan', Object: 'Shelly' } });
      page = (await api('POST', '/api/rules/symmetric/switch', { on: true })).page;
      assert.ok(conclusions(page).includes('Shelly is cousin of Stan'));
      r = await edit({ op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { IsSymmetric: false } });
      page = await api('GET', '/api/page');
      assert.ok(!conclusions(page).includes('Shelly is cousin of Stan'), 'no longer symmetric');
      await api('POST', '/api/rules/symmetric/switch', { on: false });

      // 4b. The two axioms this rebuild added, made from the concept form like the others: a cousin is a kind of
      // relative, and being a relative carries along itself.
      r = await edit(
        { op: 'addProperty', name: 'isRelativeOf', label: 'is relative of' },
        { op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { SubPropertyOf: 'isRelativeOf' } },
        { op: 'patch', table: 'ERBTables', key: 'isRelativeOf', values: { IsTransitive: true } },
        { op: 'insert', table: 'isRelativeOf', values: { Subject: 'Shelly', Object: 'Butters' } });
      assert.deepEqual([row(r, 'ERBTables', 'isCousinOf').SubPropertyOf, row(r, 'ERBTables', 'isRelativeOf').IsTransitive], ['isRelativeOf', true]);
      await api('POST', '/api/rules/subproperty/switch', { on: true });
      page = (await api('POST', '/api/rules/transitive/switch', { on: true })).page;
      assert.ok(conclusions(page).includes('Stan is relative of Shelly'), 'a cousin is a relative');
      assert.ok(conclusions(page).includes('Stan is relative of Butters'), 'and a relative of a relative is one');
      assert.equal(page.graph.is_complete, true);
      r = await edit({ op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { SubPropertyOf: null } });
      page = await api('GET', '/api/page');
      assert.ok(!conclusions(page).includes('Stan is relative of Shelly'), 'no longer a kind of relative');
      await assert.rejects(() => edit({ op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { SubPropertyOf: 'isCousinOf' } }), /a broader property is another property/);
      await api('POST', '/api/rules/subproperty/switch', { on: false });
      await api('POST', '/api/rules/transitive/switch', { on: false });

      // 5. A column: another fact about a person, with one current value.
      r = await edit(
        { op: 'addColumn', table: 'Person', name: 'favoriteFood', label: 'favorite food', datatype: 'string' },
        { op: 'patch', table: 'Person', key: 'Stan', values: { favoriteFood: 'Cheesy Poofs' } });
      assert.equal(row(r, 'Person', 'Stan').favoriteFood, 'Cheesy Poofs');
      assert.equal(row(r, 'ERBFields', 'Person.favoriteFood').Label, 'favorite food');
      r = await edit({ op: 'patch', table: 'Person', key: 'Stan', values: { favoriteFood: 'Snacky Cakes' } });
      assert.equal(row(r, 'Person', 'Stan').favoriteFood, 'Snacky Cakes');
      page = await api('GET', '/api/page');
      assert.ok(facts(page).includes('Stan favorite food Snacky Cakes') && !facts(page).includes('Stan favorite food Cheesy Poofs'));

      // 6. A fact removed is switched off; the page keeps it in its list, unticked.
      r = await edit({ op: 'remove', table: 'isParentOf', key: 'Marvin|isParentOf|Randy' });
      assert.deepEqual(rows(r, 'isParentOf').map((x) => `${x.Subject}>${x.Object}`), ['Randy>Stan', 'Randy>Shelly']);
      page = await api('GET', '/api/page');
      const marvin = page.facts.find((f) => f.statement_id === 'Marvin|isParentOf|Randy');
      assert.equal(marvin.is_in_effect, false);
      // ...and put back, it is the same fact again.
      r = await edit({ op: 'insert', table: 'isParentOf', values: { Subject: 'Marvin', Object: 'Randy' } });
      assert.ok(row(r, 'isParentOf', 'Marvin|isParentOf|Randy'));

      // 7. A link pointed at Things: attends no longer needs a school ("or a concert, or other things").
      r = await edit(
        { op: 'retarget', table: 'attends', field: 'Object', relatedTo: 'Things' },
        { op: 'insert', table: 'attends', values: { Subject: 'Butters', Object: 'Lollapalooza' } });
      assert.equal(r.description.properties.find((p) => p.id === 'attends').range, null);
      assert.equal(row(r, 'School', 'Lollapalooza'), undefined, 'attending it does not make it a school any more');

      // 8. What the ontology cannot hold is refused in words, and nothing changes.
      const before = (await api('GET', '/api/town-admin/changes')).changes.total;
      await assert.rejects(() => edit({ op: 'insert', table: 'isFriendOf', values: { Subject: 'Nobody', Object: 'Stan' } }), /'Nobody', which is not in Things/);
      await assert.rejects(() => edit({ op: 'addClass', name: 'Person' }), /already is a table Person/);
      await assert.rejects(() => edit({ op: 'patch', table: 'ERBTables', key: 'isParentOf', values: { InverseOf: 'isUncleOf' } }), /'isUncleOf', which is not a property/);
      assert.equal((await api('GET', '/api/town-admin/changes')).changes.total, before);

      // 9. Save keeps the next version (no file); Make v1 writes it into the rulebook file, and the concept form of the saved rows is the same.
      const saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
      assert.ok(saved.rows > 0);
      await api('POST', `/api/versions/${saved.version}/make-first`);
      const onDisk = JSON.parse(fs.readFileSync(file, 'utf8'));
      assert.ok(onDisk.Things.data.some((t) => t.ThingId === 'Concert' && t.Kind === 'class'));
      assert.ok(onDisk.Properties.data.some((p) => p.PropertyId === 'performsAt' && p.RangeClass === 'Concert'));
      view = await api('GET', '/api/concepts');
      assert.equal(view.changes.total, 0);
      assert.equal(row(view, 'Person', 'Stan').favoriteFood, 'Snacky Cakes');

      // 10. Every available engine still agrees on every computed value.
      const compared = await api('POST', '/api/conformance');
      assert.ok(compared.engines.length >= 2);
      assert.equal(compared.differingCount + compared.missingRowCount, 0, JSON.stringify(compared.differing.slice(0, 5), null, 1));
    } finally {
      app.stop();
    }
  });
}

// The concept rulebook is a rulebook: the catalog's rulebook-to-xlsx and xlsx-to-rulebook take
// it as they take any other. One cell edited in the concept workbook (Stan's role, a cell of
// the Student sheet) comes back as the matching change of the ontology's rows. The workbook keeps
// each text once (xl/sharedStrings.xml) and "Student" is also the class's own name, so the one cell
// is pointed at a new text of its own, on its own sheet, and every other cell keeps the old one.
const EDIT_ONE_CELL = `
import sys, zipfile, re, html
src, dst, sheet, old, new = sys.argv[1:6]
zin = zipfile.ZipFile(src)
book = zin.read('xl/workbook.xml').decode('utf-8')
rels = zin.read('xl/_rels/workbook.xml.rels').decode('utf-8')
rid = re.search(r'<sheet [^>]*name="' + re.escape(sheet) + r'"[^>]*r:id="([^"]+)"', book).group(1)
target = re.search(r'<Relationship [^>]*Id="' + re.escape(rid) + r'"[^>]*Target="([^"]+)"', rels) or re.search(r'<Relationship [^>]*Target="([^"]+)"[^>]*Id="' + re.escape(rid) + r'"', rels)
part = 'xl/' + target.group(1).lstrip('/').replace('xl/', '', 1)
strings = zin.read('xl/sharedStrings.xml').decode('utf-8')
items = re.findall(r'<si>(.*?)</si>', strings, re.S)
index = [n for n, si in enumerate(items) if html.unescape(re.sub(r'<[^>]+>', '', si)) == old]
if len(index) != 1:
    sys.exit(f'expected the text once among the shared strings, found it {len(index)} times')
cells = zin.read(part).decode('utf-8')
pattern = r'(<c [^>]*t="s"[^>]*>\\s*<v>)' + str(index[0]) + r'(</v>)'
hits = len(re.findall(pattern, cells))
if hits != 1:
    sys.exit(f'expected one cell holding the text on the sheet {sheet}, found {hits}')
cells = re.sub(pattern, lambda m: m.group(1) + str(len(items)) + m.group(2), cells)
strings = strings.replace('</sst>', '<si><t>' + html.escape(new) + '</t></si></sst>')
strings = re.sub(r'uniqueCount="(\\d+)"', lambda m: 'uniqueCount="' + str(int(m.group(1)) + 1) + '"', strings)
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for info in zin.infolist():
        data = zin.read(info.filename)
        if info.filename == 'xl/sharedStrings.xml': data = strings.encode('utf-8')
        elif info.filename == part: data = cells.encode('utf-8')
        zout.writestr(info, data)
`;
async function job(base, kind, body) {
  const answer = await fetch(`${base}/api/town-admin/jobs/${kind}`, { method: 'POST', ...(body ? { body } : { headers: { 'content-type': 'application/json' } }) });
  const started = await answer.json();
  assert.equal(answer.status, 200, started.error);
  for (;;) {
    const now = await (await fetch(`${base}/api/town-admin/jobs/${kind}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}

test('Excel, both ways, on the concept rulebook: a cell edited in the concept workbook is the matching change of the ontology', async () => {
  const port = 43284;
  const app = await startApp({ port, env: { RULEBOOK_PATH: copyOfHub(), XLSX_IMPORT_TIMEOUT_MS: '90000' } });
  try {
    const base = `http://127.0.0.1:${port}`;
    const exported = await job(base, 'concept-export');
    assert.equal(exported.ok, true, exported.error);
    assert.equal(exported.result.file, 'talismans-southpark-ontology-concepts.xlsx');
    const download = await fetch(`${base}/api/town-admin/jobs/concept-export/download`);
    assert.equal(download.status, 200, 'the finished export downloads');
    const dir = tempDir('southpark-concepts-xlsx-');
    const original = path.join(dir, 'exported.xlsx'), edited = path.join(dir, 'edited.xlsx');
    fs.writeFileSync(original, Buffer.from(await download.arrayBuffer()));
    const sheets = spawnSync('python3', ['-c', 'import sys, zipfile, re; print(",".join(re.findall(r\'<sheet [^>]*name="([^"]+)"\', zipfile.ZipFile(sys.argv[1]).read("xl/workbook.xml").decode())))', original], { encoding: 'utf8' });
    for (const sheet of ['Things', 'Person', 'Student', 'isParentOf', 'ERBTables', 'ERBFields']) assert.ok(sheets.stdout.split(',').includes(sheet), `the workbook has a ${sheet} sheet`);
    assert.ok(!sheets.stdout.split(',').includes('Statements'), 'and none of the ontology form\'s');

    const change = spawnSync('python3', ['-c', EDIT_ONE_CELL, original, edited, 'Student', 'Student', 'Fourth grader'], { encoding: 'utf8' });
    assert.equal(change.status, 0, change.stderr);
    const asThePageSendsIt = (file) => { const b = fs.readFileSync(file); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };

    const imported = await job(base, 'concept-import', asThePageSendsIt(edited));
    assert.equal(imported.ok, true, imported.error);
    const changed = imported.result.changes.tables;
    assert.deepEqual(changed.Statements.added, ['Stan|hasRole|Fourth grader']);
    assert.deepEqual(changed.Statements.changed, [{ key: 'Stan|hasRole|Student', fields: { IsStated: [true, false] } }]);
    assert.deepEqual(Object.keys(changed).sort(), ['Firings', 'Statements'], 'nothing else of the ontology changed');
    const view = await app.api('GET', '/api/concepts');
    assert.equal(row(view, 'Student', 'Stan').hasRole, 'Fourth grader');

    // The same workbook unedited changes nothing.
    await app.api('POST', '/api/town-admin/discard');
    const same = await job(base, 'concept-import', asThePageSendsIt(original));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.changes.total, 0);
  } finally {
    app.stop();
  }
});

// The concept rulebook is also a file: the one its own rulebook editor
// (./start.sh --concept-editor) opens and saves. It is the concept form of version 1: the build
// and Make v1 write it, Save never does (Save keeps a version in the app's database). An edit made
// in the file (here: what that editor's Save leaves, a new column with a value, a new class table, a
// new row, the rows' keys in another order, computed copies baked in) is loaded back as the
// matching change of the ontology. A file that changed on disk is someone's edit: it is never
// overwritten unseen.
test('the concept rulebook file: Make v1 writes it, an edit made in it is loaded into the ontology, and it is never overwritten unseen', async () => {
  const hub = copyOfHub();
  const conceptFile = path.join(path.dirname(hub), 'talismans-southpark-ontology-concepts.json');   // beside the copy, never the project's
  const app = await startApp({ engine: 'typescript', port: 43285, env: { RULEBOOK_PATH: hub } });
  try {
    const { api } = app;
    let view = await api('GET', '/api/concepts');
    assert.deepEqual(view.file, { file: path.relative(PROJECT, conceptFile), exists: false, changedOnDisk: false, why: null });
    await assert.rejects(() => api('POST', '/api/concepts/load-file'), /There is no concept rulebook file yet/);

    // Save keeps the next version and writes no file; Make v1 writes the rulebook, and its concept form beside it.
    await api('POST', '/api/concepts/edit', [{ op: 'insert', table: 'Things', values: { ThingId: 'Butters', Label: 'Butters' } }]);
    let saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(saved.version, 2);
    assert.equal(fs.existsSync(conceptFile), false, 'Save writes no concept file');
    const made = await api('POST', '/api/versions/2/make-first');
    assert.match(made.message, /concept rulebook was written/);
    let onDisk = JSON.parse(fs.readFileSync(conceptFile, 'utf8'));
    assert.ok(onDisk.Things.data.some((t) => t.ThingId === 'Butters'));
    assert.ok(!('Statements' in onDisk) && 'ERBTables' in onDisk);
    view = await api('GET', '/api/concepts');
    assert.deepEqual([view.file.exists, view.file.changedOnDisk], [true, false]);
    assert.deepEqual(onDisk, view.concepts, 'the file is the concept form of the saved rows');

    // The file edited elsewhere, as a rulebook editor leaves it, while there is an unsaved change
    // here. (With nothing unsaved the app takes the file in by itself: testing/app/editors.test.mjs.)
    await api('POST', '/api/rules/inverse/switch', { on: false });   // on in the tests' town, so off is a change
    assert.equal((await api('GET', '/api/town-admin/changes')).changes.total, 1, 'one unsaved change here');
    onDisk.Person.schema.push({ name: 'nickname', datatype: 'string', type: 'raw', nullable: true, Description: 'What friends call them.' });
    onDisk.Person.data = onDisk.Person.data.map((r) => ({ nickname: r.PersonId === 'Stan' ? 'Stan the Man' : null, ...r }));   // keys in another order
    onDisk.Concert = { Description: 'Concerts.', schema: [
      { name: 'ConcertId', datatype: 'string', type: 'raw', nullable: false },
      { name: 'Thing', datatype: 'string', type: 'relationship', nullable: false, RelatedTo: 'Things' },
      { name: 'IsAsserted', datatype: 'boolean', type: 'raw', nullable: false }],
    data: [{ ConcertId: 'Lollapalooza', Thing: 'Lollapalooza', IsAsserted: true }] };
    onDisk.Things.data.push({ ThingId: 'Lollapalooza', Label: 'Lollapalooza', SortOrder: 30, Portrait: null });
    onDisk.isFriendOf.data.push({ isFriendOfId: 'typed by hand', Subject: 'Butters', Object: 'Kyle' });   // the key is the mapping's to make
    for (const r of onDisk.Portraits.data) r.Name = r.DisplayName;                                             // a computed copy, baked in
    fs.writeFileSync(conceptFile, JSON.stringify(onDisk, null, 4));
    view = await api('GET', '/api/concepts');
    assert.equal(view.file.changedOnDisk, true);
    assert.ok(view.changes.total > 0 && !view.changes.tables.Properties, 'it waits: the unsaved change here is still the only one');

    // Save leaves a file it has not seen alone (it writes none).
    saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(saved.version, 2);
    assert.ok(JSON.parse(fs.readFileSync(conceptFile, 'utf8')).Concert, 'the edit is still in the file');

    // Loaded, it is the matching change of the ontology.
    const loaded = await api('POST', '/api/concepts/load-file');
    const changed = loaded.changes.tables;
    assert.deepEqual(changed.Properties.added, ['nickname']);
    assert.deepEqual(changed.Things.added.sort(), ['Concert', 'Lollapalooza']);
    for (const fact of ['Stan|nickname|Stan the Man', 'Lollapalooza|isA|Concert']) assert.ok(changed.Statements.added.includes(fact), fact);
    assert.ok([...changed.Statements.added, ...changed.Statements.changed.map((c) => c.key)].includes('Butters|isFriendOf|Kyle'));
    assert.equal(loaded.file.changedOnDisk, false);
    assert.equal(row(loaded, 'Person', 'Stan').nickname, 'Stan the Man');
    assert.equal(row(loaded, 'ERBFields', 'Person.nickname').Label, 'nickname', 'a column with no attributes of its own takes its name as its wording');
    assert.equal(role(loaded, 'Concert'), 'class');
    const page = await api('GET', '/api/page');
    assert.ok(facts(page).includes('Stan nickname Stan the Man') && facts(page).includes('Butters is friend of Kyle'));

    // Saved, and made version 1, the file is written again, as the concept form of what was saved.
    saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(saved.version, 3);
    await api('POST', '/api/versions/3/make-first');
    view = await api('GET', '/api/concepts');
    assert.deepEqual(JSON.parse(fs.readFileSync(conceptFile, 'utf8')), view.concepts);

    // And a file changed on disk can be overwritten from the rows (version 1, all saved), on request.
    fs.writeFileSync(conceptFile, '{"not": "this"}');
    assert.equal((await api('GET', '/api/concepts')).file.changedOnDisk, true);
    const written = await api('POST', '/api/concepts/write-file');
    assert.equal(written.file.changedOnDisk, false);
    assert.deepEqual(JSON.parse(fs.readFileSync(conceptFile, 'utf8')), written.concepts);
  } finally {
    app.stop();
  }
});

// The two forms are the same facts, so each has the same tools: an explainer, documentation,
// Excel, a rulebook editor, the rulebook file. A tool that is listed has to be there.
test('both forms of the rulebook list the same tools, and every link a tool gives answers', async () => {
  const port = 43286;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  try {
    const lists = {};
    for (const form of ['ontology', 'concept']) lists[form] = (await app.api('GET', `/api/tools?form=${form}`)).tools;
    assert.ok(lists.ontology.length >= 8, `the ontology form lists its tools: ${lists.ontology.length}`);
    assert.deepEqual(lists.concept.map((t) => t.label).sort(), lists.ontology.map((t) => t.label).sort(), 'the same tools, by name, on both sides');
    assert.deepEqual((await app.api('GET', '/api/page')).tools, lists.ontology, 'the explainer page lists the ontology form\'s tools');
    for (const [form, tools] of Object.entries(lists)) {
      for (const tool of tools) {
        if (!tool.href || tool.href === 'editor') continue;   // the rulebook editor is a container, started on its own
        const res = await fetch(`http://127.0.0.1:${port}${tool.href.split('#')[0]}`);
        assert.equal(res.status, 200, `the ${form} form's "${tool.label}" links to ${tool.href}, which answered ${res.status}`);
        assert.ok((await res.text()).length > 200, `${tool.href} has something in it`);
      }
    }
    // The concept form's documentation and explainer are about the concept rulebook's own tables.
    const hrefOf = (id) => lists.concept.find((t) => t.rulebook_tool_id === id).href;
    for (const id of ['concept-docs', 'concept-explainer']) {
      assert.notEqual(hrefOf(id), lists.ontology.find((t) => t.label === lists.concept.find((c) => c.rulebook_tool_id === id).label).href, `${id} is not the ontology form's page`);
    }
    assert.match(await (await fetch(`http://127.0.0.1:${port}${hrefOf('concept-docs')}`)).text(), /is ?parent ?of: one row per fact in effect/i, 'the concept documentation describes a property\'s table');
    await assert.rejects(app.api('GET', '/api/tools?form=accounting'), /no form/);
  } finally { app.stop(); }
});

// The concept rulebook's explainer is about the concept rulebook: every table of it. Found
// 2026-11-27: the explainer listed 6 of the 13, leaving out every table whose name starts
// with a lowercase letter (a property's table is named for the property: isParentOf).
test('the concept rulebook\'s explainer lists every table of the concept rulebook', () => {
  const dir = path.join(PROJECT, 'concept-rulebook', 'explainer', 'rulebook-explainer-dag');
  const window = {};
  window.window = window;
  const context = vm.createContext(window);
  for (const file of ['embedded-graph.js', 'dag-resolver.js']) vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), context, { filename: file });
  const listed = JSON.parse(JSON.stringify(window.EffortlessDagResolver.listTables())).map((t) => t.table).sort();
  const concepts = JSON.parse(fs.readFileSync(path.join(PROJECT, 'concept-rulebook', 'talismans-southpark-ontology-concepts.json'), 'utf8'));
  const tables = Object.keys(concepts).filter((k) => !k.startsWith('_') && concepts[k] && Array.isArray(concepts[k].schema)).sort();
  assert.ok(tables.includes('isParentOf') && tables.length >= 13, `the concept rulebook has its property tables: ${tables.join(', ')}`);
  assert.deepEqual(listed, tables, 'the explainer lists the concept rulebook\'s tables, all of them');
});

// Save inside a rulebook editor writes the rulebook file it was opened on. Found 2026-11-27:
// the generated API saved into effortless-rulebook.json whatever the file was called, so Save
// answered "ENOENT ... effortless-rulebook.json" for both of this project's rulebooks. The
// container's entrypoint has to tell the API the file's name.
test('both rulebook editors tell their API which rulebook file to save into', () => {
  for (const folder of ['effortless-rulebook', 'concept-rulebook']) {
    const entrypoint = fs.readFileSync(path.join(PROJECT, folder, 'docker', 'container-entrypoint.sh'), 'utf8');
    assert.match(entrypoint, /^\s*export RULEBOOK_FILE_PATH="\$RULEBOOK_PATH"/m, `${folder}/docker/container-entrypoint.sh exports RULEBOOK_FILE_PATH`);
  }
});
