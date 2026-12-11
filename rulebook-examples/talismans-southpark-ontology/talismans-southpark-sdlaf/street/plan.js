// Who lives where, and who goes to which school, worked out from the town model's rows (see index.html). This is the
// page's whole "application logic": it reads facts the model already says (who is whose parent, who is married to
// whom, who attends which school, whether a school is big) and arranges the town's day from them. It decides nothing
// about the facts themselves, and it holds no rule of the ontology.
//
//   plan(view, { apart }) -> { people, households, schools, structures, empty, homeOf, attends, shared, spouseOf, why }
// `apart` lists the people who were taken out of their house (the street keeps them): they and their spouse live in two houses.
// where `view` is the model's own answer (GET /api/sdlaf): { tables: { Individuals: { rows }, ... } }.
//
// The street's rules:
//   * spouses live together (unless one was taken out of the house: then a house each);
//   * a child (someone with a parent in town) lives at home with their parents, whether or not they go to a school, unless they are a
//     parent too: then they live with their own family, so a grandparent lives alone;
//   * a child whose parents live in two houses is in one or the other (`shared`: the street picks, at random);
//   * everybody else has a house of their own: someone with no parent, child or spouse in town.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.StreetPlan = factory(); })(this, function () {
  function plan(view, options = {}) {
    const rows = (name) => { if (!view.tables[name]) throw new Error(`The town model has no table ${name}`); return view.tables[name].rows; };
    const individuals = rows('Individuals');
    const schoolIds = new Set(individuals.filter((p) => p.IsSchool === true).map((p) => p.IndividualId));
    // A place somebody attends that nothing says is a school yet (a rule concludes it) is no house and no person: it is said so.
    const attended = new Set(rows('Enrollments').map((r) => r.School));
    const unknown = individuals.filter((p) => attended.has(p.IndividualId) && !schoolIds.has(p.IndividualId));
    // An individual with nothing about it (not known to be a person or a student, no portrait, no parent, child, spouse, friend or school, nothing
    // stated on it) is not a person yet: it is an empty building, until something is said about it (a thing typed in is one).
    const nothing = (p) => !(p.IsPerson === true || p.IsStudent === true || p.PortraitImage || ['StatedFactCount', 'ChildCount', 'ParentCount', 'SpouseCount', 'FriendCount', 'SchoolCount', 'StudentCount'].some((f) => Number(p[f]) > 0));
    const empty = individuals.filter((p) => !schoolIds.has(p.IndividualId) && !attended.has(p.IndividualId) && nothing(p));
    const places = new Set([...unknown, ...empty].map((p) => p.IndividualId));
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

    // Households: the people joined by the rules above, in two steps: spouses first (but not a spouse who was taken out of the house: `apart`),
    // then each child to a parent. A child who is a parent themselves lives with their own family, so a grandparent lives alone. A child
    // whose parents (or a parent and the parent's spouse, who live apart) are in two houses lives in one of them or the other: `shared`.
    const group = new Map(people.map((p) => [p.IndividualId, p.IndividualId]));
    const find = (id) => { while (group.get(id) !== id) { group.set(id, group.get(group.get(id))); id = group.get(id); } return id; };
    const join = (a, b) => { group.set(find(a), find(b)); };
    const why = new Map(people.map((p) => [p.IndividualId, []]));
    const apart = new Set(options.apart || []);
    const apartFrom = (a, b) => apart.has(a) || apart.has(b);
    for (const p of people) {
      const id = p.IndividualId;
      for (const s of spouses.get(id)) {
        if (apartFrom(id, s)) why.get(id).push(`spouse of ${label(s)}, but they live apart: a house each`);
        else { join(id, s); why.get(id).push(`spouse of ${label(s)}: they live together`); }
      }
    }
    const isParent = new Set([...parentsOf.values()].flat());
    const sharedWith = new Map();                       // child -> the people whose houses they may live in, the first being the default
    for (const p of people) {
      const id = p.IndividualId, school = attends.has(id) ? ` and goes to ${label(attends.get(id))}` : '';
      const parents = parentsOf.get(id);
      if (!parents.length) continue;
      if (isParent.has(id)) {
        why.get(id).push(`child of ${parents.map(label).join(' and ')}, but a parent too: lives with their own family${school}`);
        for (const home of parents) why.get(home).push(`${label(id)} has a family of their own: a grandparent lives alone`);
        continue;
      }
      // Every house the child may live in: each parent's, and the house of a parent's spouse who lives apart from them.
      const options_ = [];
      for (const home of parents) {
        options_.push(home);
        for (const s of spouses.get(home)) if (apartFrom(home, s)) options_.push(s);
      }
      const roots = new Map();
      for (const o of options_) if (!roots.has(find(o))) roots.set(find(o), o);
      const houses = [...roots.values()];
      join(id, houses[0]);
      why.get(id).push(`child of ${label(houses[0])}${school}: lives at home`);
      why.get(houses[0]).push(`${label(id)}, a child${school ? ' who goes to ' + label(attends.get(id)) : ''}, lives here`);
      if (houses.length > 1) {
        sharedWith.set(id, houses);
        why.get(id).push(`their parents live apart: ${label(id)} is at ${houses.map(label).join(' or ')}'s house, by chance`);
        for (const h of houses.slice(1)) why.get(h).push(`${label(id)} may be here: their parents live apart`);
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

    // Why somebody lives alone is said in the street's own words: nobody here is their parent, child or spouse.
    for (const h of households) if (h.members.length === 1 && !why.get(h.members[0]).length) why.get(h.members[0]).push('no parent, child or spouse in town: a house of their own');

    // The houses a child may be at, as indexes of `households` (the default one first), for each child whose parents live apart.
    const shared = {};
    for (const [child, houses] of sharedWith) { const idx = [...new Set(houses.map((h) => homeOf.get(h)))]; if (idx.length > 1) shared[child] = idx; }
    const spouseOf = Object.fromEntries([...spouses].map(([k, v]) => [k, v]));
    const schools = individuals.filter((p) => schoolIds.has(p.IndividualId)).map((s) => {
      const students = people.filter((p) => attends.get(p.IndividualId) === s.IndividualId).map((p) => p.IndividualId);
      return { id: s.IndividualId, label: s.Label, image: s.PortraitImage ?? null, students, empty: students.length === 0, big: s.IsBigSchool === true, atLeast: s.BigSchoolAtLeast ?? null,
        empty: s.IsEmptyBuilding === true };
    });
    // Every thing that is not a person is a structure on the street, in the cast's order: a school (a place that is known to be one) or,
    // until something says more, a plain building (a place somebody attends that is no school yet). A new kind of structure is a new
    // `kind` here and a way of drawing it in street.js (STRUCTURES).
    const emptyIds = new Set(empty.map((p) => p.IndividualId));
    const structures = individuals.filter((p) => schoolIds.has(p.IndividualId) || places.has(p.IndividualId)).map((p) => (schoolIds.has(p.IndividualId)
      ? { id: p.IndividualId, kind: 'school', label: p.Label }
      : { id: p.IndividualId, kind: 'building', label: p.Label, empty: emptyIds.has(p.IndividualId) }));
    return { structures, empty: empty.map((p) => ({ id: p.IndividualId, label: p.Label })), unknown: unknown.map((p) => ({ id: p.IndividualId, label: p.Label, students: rows('Enrollments').filter((r) => r.School === p.IndividualId).map((r) => r.Student) })), people: people.map((p) => ({ id: p.IndividualId, label: p.Label, image: p.PortraitImage ?? null, bigSchool: p.AttendsBigSchool === true, student: p.IsStudent === true })), households, schools,
      homeOf: Object.fromEntries(homeOf), shared, spouseOf, parents: Object.fromEntries(parentsOf), apart: [...apart], attends: Object.fromEntries(attends), why: Object.fromEntries([...why].map(([k, v]) => [k, v])) };
  }
  return { plan };
});
