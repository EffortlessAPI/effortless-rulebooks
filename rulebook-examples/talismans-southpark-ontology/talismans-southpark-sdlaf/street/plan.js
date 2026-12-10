// Who lives where, and who goes to which school, worked out from the town model's rows (see index.html). This is the
// page's whole "application logic": it reads facts the model already says (who is whose parent, who is married to
// whom, who attends which school, whether a school is big) and arranges the town's day from them. It decides nothing
// about the facts themselves, and it holds no rule of the ontology.
//
//   plan(view) -> { people, households, schools, homeOf, attends, why }
// where `view` is the model's own answer (GET /api/sdlaf): { tables: { Individuals: { rows }, ... } }.
//
// The street's rules:
//   * spouses live together;
//   * a child (someone with a parent in town) who attends a school lives at home with that parent;
//   * everybody else has a house of their own: grandparents, children with no parent in town, and children who do
//     not attend a school.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.StreetPlan = factory(); })(this, function () {
  function plan(view) {
    const rows = (name) => { if (!view.tables[name]) throw new Error(`The town model has no table ${name}`); return view.tables[name].rows; };
    const individuals = rows('Individuals');
    const schoolIds = new Set(individuals.filter((p) => p.IsSchool === true).map((p) => p.IndividualId));
    // A place somebody attends that nothing says is a school yet (a rule concludes it) is no house and no person: it is said so.
    const attended = new Set(rows('Enrollments').map((r) => r.School));
    const unknown = individuals.filter((p) => attended.has(p.IndividualId) && !schoolIds.has(p.IndividualId));
    const places = new Set(unknown.map((p) => p.IndividualId));
    const people = individuals.filter((p) => !schoolIds.has(p.IndividualId) && !places.has(p.IndividualId));
    const person = new Map(people.map((p) => [p.IndividualId, p]));
    const label = (id) => (person.get(id) || individuals.find((p) => p.IndividualId === id) || { Label: id }).Label;

    // A parent is one whose link holds (stated, or concluded by a rule that is on): the street follows the rules.
    const parentsOf = new Map(people.map((p) => [p.IndividualId, []]));
    for (const r of rows('Parenthoods')) {
      if (r.ParentOfHolds === true && r.Parent !== r.Child && person.has(r.Parent) && person.has(r.Child)) parentsOf.get(r.Child).push(r.Parent);
    }
    const spouses = new Map(people.map((p) => [p.IndividualId, []]));
    for (const r of rows('Marriages')) {
      if (r.PartnerA !== r.PartnerB && person.has(r.PartnerA) && person.has(r.PartnerB)) { spouses.get(r.PartnerA).push(r.PartnerB); spouses.get(r.PartnerB).push(r.PartnerA); }
    }
    const attends = new Map();
    for (const r of rows('Enrollments')) if (schoolIds.has(r.School) && person.has(r.Student) && !attends.has(r.Student)) attends.set(r.Student, r.School);

    // Households: the people joined by the two rules above.
    const group = new Map(people.map((p) => [p.IndividualId, p.IndividualId]));
    const find = (id) => { while (group.get(id) !== id) { group.set(id, group.get(group.get(id))); id = group.get(id); } return id; };
    const join = (a, b) => { group.set(find(a), find(b)); };
    const why = new Map(people.map((p) => [p.IndividualId, []]));
    for (const p of people) {
      const id = p.IndividualId;
      for (const s of spouses.get(id)) { join(id, s); why.get(id).push(`spouse of ${label(s)}: they live together`); }
      const home = parentsOf.get(id)[0];
      if (home && attends.has(id)) {
        join(id, home);
        why.get(id).push(`child of ${label(home)} and goes to ${label(attends.get(id))}: lives at home`);
        why.get(home).push(`${label(id)}, a child who goes to ${label(attends.get(id))}, lives here`);
      }
    }
    const order = new Map(people.map((p, i) => [p.IndividualId, i]));
    const byRoot = new Map();
    for (const p of people) { const root = find(p.IndividualId); if (!byRoot.has(root)) byRoot.set(root, []); byRoot.get(root).push(p.IndividualId); }
    const households = [...byRoot.values()].map((members) => {
      members.sort((a, b) => order.get(a) - order.get(b));
      return { id: members[0], members, label: members.length === 1 ? label(members[0]) : `${members.slice(0, -1).map(label).join(', ')} & ${label(members.at(-1))}` };
    }).sort((a, b) => order.get(a.id) - order.get(b.id));
    const homeOf = new Map();
    households.forEach((h, i) => h.members.forEach((m) => homeOf.set(m, i)));

    // Why somebody lives alone is said in the street's own words.
    const hasChildWithChild = (id) => people.some((c) => parentsOf.get(c.IndividualId).includes(id) && people.some((g) => parentsOf.get(g.IndividualId).includes(c.IndividualId)));
    for (const h of households) {
      if (h.members.length !== 1) continue;
      const id = h.members[0];
      why.get(id).push(hasChildWithChild(id) ? 'a grandparent: lives alone'
        : !parentsOf.get(id).length ? 'no parent in town: a house of their own'
        : attends.has(id) ? 'a house of their own'
        : 'a child who is not in a school: a house of their own');
    }

    const schools = individuals.filter((p) => schoolIds.has(p.IndividualId)).map((s) => {
      const students = people.filter((p) => attends.get(p.IndividualId) === s.IndividualId).map((p) => p.IndividualId);
      return { id: s.IndividualId, label: s.Label, image: s.PortraitImage ?? null, students, big: s.IsBigSchool === true, moreThan: s.BigSchoolMoreThan ?? null };
    });
    return { unknown: unknown.map((p) => ({ id: p.IndividualId, label: p.Label })), people: people.map((p) => ({ id: p.IndividualId, label: p.Label, image: p.PortraitImage ?? null })), households, schools,
      homeOf: Object.fromEntries(homeOf), attends: Object.fromEntries(attends), why: Object.fromEntries([...why].map(([k, v]) => [k, v])) };
  }
  return { plan };
});
