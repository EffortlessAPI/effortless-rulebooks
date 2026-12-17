// Leave town (a person's card on the town's graph) takes the person out of the ontology with what names them elsewhere: the
// competency questions about them and their links to other vocabularies, as the ontology editor's own delete of the row does.
// Until 2026-12-11 it refused Marvin ("Marvin cannot be removed: CompetencyQuestions cq-04 names it"), so on the graph beside a
// stop he could not be taken out of the story, while the ontology editor's bin took him and left the questions naming nobody.
//
// Run: node --test testing/app/leave-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

test('Marvin leaves town from his card, and the questions that named him go with him; Undo brings all of it back', async () => {
  const app = await startApp({ engine: 'typescript', port: 43307 });
  try {
    const things = async () => (await app.api('GET', '/api/town-admin/tables/Things')).rows.map((r) => r.ThingId);
    const questions = async () => (await app.api('GET', '/api/town-admin/tables/CompetencyQuestions')).rows.map((r) => r.CompetencyQuestionId);
    assert.ok((await things()).includes('Marvin'));
    assert.ok((await questions()).includes('cq-04'), 'the seed asks whether Marvin is Stan\'s grandparent');

    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Individuals', key: 'Marvin' }] });
    assert.ok(!(await things()).includes('Marvin'), 'he is gone from the ontology');
    assert.ok(!(await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.some((r) => r.IndividualId === 'Marvin'), 'and from the town');
    const left = await questions();
    assert.ok(!left.includes('cq-04') && !left.includes('cq-07'), `the questions about him went with him: ${left.join(', ')}`);
    assert.ok(left.includes('cq-01'), 'and the others stay');

    await app.api('POST', '/api/edits/undo');
    assert.ok((await things()).includes('Marvin'), 'Undo brings him back');
    assert.ok((await questions()).includes('cq-04'), 'and the questions');
  } finally { app.stop(); }
});
