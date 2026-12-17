// Who lives where, and who goes to which school, worked out from the town model's rows (see index.html). This is the
// page's whole "application logic": it reads facts the model already says (who is whose parent, who is married to
// whom, who attends which school, whether a school is big) and arranges the town's day from them. It decides nothing
// about the facts themselves, and it holds no rule of the ontology.
//
//   plan(view) -> { toSchool, people, unknowns, households, schools, structures, empty, homeOf, shared, spouseOf, parents, friends, siblings, attends, why }
// where `view` is the model's own answer (GET /api/sdlaf): { tables: { Individuals: { rows }, ... } }.
//
// The street's rules, in the order of their priority (owner, 2026-12-13: "the house NUMBER overrides everything else. No house numbers then get matched with the same
// housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just explicitly setting their address"):
//   * people who say they live at the same physical address (`has address`: 101 Main St) live in one house, and the house has that address, whoever they are: it comes
//     before a marriage and before a parent's house (two spouses who say two addresses live at two);
//   * spouses live together, before anything below (a spouse who says no address lives at the address of the one who does);
//   * a child (someone with a parent in town) who says no address of their own lives at home with their parents, whether or not they go to a
//     school, unless they are a parent too: then they live with their own family, so a grandparent lives alone;
//   * a child whose parents live in two houses is in one or the other (`shared`: the street picks, at random);
//   * everybody else has a house of their own: someone with no parent, child or spouse in town.
//   Every house has a number: the address somebody in it says, or, for a house where nobody says one, the next number after the numbers stated (101 Main St when none
//   is: the first of them is 101), in the cast's order. A town whose street shows no addresses (the `address` feature off) has no numbers and no plates.
// Friends (`friends`: both ways) go to the park together every afternoon and play there until it is time to go home; a juggler (`juggler`) goes to the
// spot beside it instead, and ignores them. Siblings (`siblings`: `is sibling of` said, from either end) who live in one house fight each night.
// A person's favorite color (`has favorite color`) is on their `people` row, for the street to colour the outside of their picture with.
//
// What the street can draw (owner, 2026-12-13: "The UI just shows what it is given ... it has no understanding of what gives someone a sibling, or what
// makes someone a juggler, or a bus rider"): every drawing above is a feature of the town's StreetFeatures catalog (StreetFeatureId), and which are off is the
// town's (each row's SwitchField names a field of the one world row; street.js reads it and its gear writes it): `plan(view, { off })` takes the ids of the features switched off. An off
// feature is not drawn and has no effect on this plan (no friends, no juggler, no fights, no colour, no address, no cap, no big school, no bus, no empty
// sign, nobody at school); the fact stays in the model and on the graph, and the street decides nothing about it. With no `off`, everything is drawn.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.StreetPlan = factory(); })(this, function () {
  function plan(view, options = {}) {
    const rows = (name) => { if (!view.tables[name]) throw new Error(`The town model has no table ${name}`); return view.tables[name].rows; };
    const switchedOff = new Set(options.off || []);
    const draws = (feature) => !switchedOff.has(feature);
    // A class the town works out (Big school, Empty building) is computed from the facts whatever any switch says (a school with 5 students, 2 being enough, IS a big school);
    // the PAGES show it only while its switch (a field of the world row, named by its FactPatterns row) is on: it is the UI that checks what is on (owner, 2026-12-13).
    const worldRow = (view.tables.Reasoning && view.tables.Reasoning.rows[0]) || {};
    const hidden = new Set(((view.tables.FactPatterns && view.tables.FactPatterns.rows) || []).filter((r) => r.Kind === 'defined' && r.SwitchField && worldRow[r.SwitchField] === false).map((r) => r.FlagField));
    const shows = (flag) => !hidden.has(flag);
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
    // Somebody with a face and nothing else known about them (owner, 2026-12-17: "When we know nothing about an individual there should be list of unknowns
    // over on the right side. don't put them in a house."): no class, no link, no school, no age, grade or role, and nothing said about them or naming them
    // (a color, an address, a sibling). They wait beside the street, in `unknowns`, until something is said.
    const mentioned = new Set(rows('OtherFacts').flatMap((r) => [r.Subject, r.ObjectText]));
    const unknownPerson = (p) => !(p.IsPerson === true || p.IsStudent === true || mentioned.has(p.IndividualId)
      || ['StatedFactCount', 'ChildCount', 'ParentCount', 'SpouseCount', 'FriendCount', 'SchoolCount', 'StudentCount', 'CountOfGradeLevelRecords', 'CountOfRoleRecords'].some((f) => Number(p[f]) > 0));
    const unknowns = individuals.filter((p) => !schoolIds.has(p.IndividualId) && !places.has(p.IndividualId) && unknownPerson(p));
    const unknownIds = new Set(unknowns.map((p) => p.IndividualId));
    const people = individuals.filter((p) => !schoolIds.has(p.IndividualId) && !places.has(p.IndividualId) && !unknownIds.has(p.IndividualId));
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
    // Friends who are friends both ways: the link is stated from both ends, or stated from one and mirrored by the Symmetric rule (when that rule is off a
    // one-sided link is not a friendship: the street follows the rules). They are the ones who go and play together after school.
    const friendOf = new Map(people.map((p) => [p.IndividualId, new Set()]));
    const statedFriend = new Set((draws('friendsPlay') ? rows('Friendships') : []).map((r) => `${r.FriendA}>${r.FriendB}`));
    for (const r of draws('friendsPlay') ? rows('Friendships') : []) {
      if (r.FriendA === r.FriendB || !person.has(r.FriendA) || !person.has(r.FriendB)) continue;
      if (r.MirrorIsConcluded === true || statedFriend.has(`${r.FriendB}>${r.FriendA}`)) { friendOf.get(r.FriendA).add(r.FriendB); friendOf.get(r.FriendB).add(r.FriendA); }
    }
    // What a person says about themselves in a property with a text for a value (stated facts about it: the latest one is current).
    const said = (property) => {
      const latest = new Map();
      for (const r of rows('OtherFacts')) {
        if (r.Property !== property || !person.has(r.Subject)) continue;
        const text = String(r.ObjectText ?? '').trim().replace(/\s+/g, ' ');
        const was = latest.get(r.Subject);
        if (text && (!was || Number(r.StatedSeq) >= was.seq)) latest.set(r.Subject, { seq: Number(r.StatedSeq) || 0, text });
      }
      return new Map([...latest].map(([who, v]) => [who, v.text]));
    };
    const colorOf = draws('favoriteColor') ? said('hasFavoriteColor') : new Map(), addressOf = draws('address') ? said('hasAddress') : new Map();
    // The one who juggles: `is juggler` said true (yes, y or 1 will do). They go to the park every afternoon and ignore their friends there.
    const jugglers = new Set([...(draws('juggler') ? said('isJuggler') : [])].filter(([, v]) => /^(true|yes|y|1)$/i.test(v)).map(([who]) => who));
    // Siblings: two people of whom `is sibling of` is said (stated from either end: a sibling of mine is one I am a sibling of). A parent in
    // common is not enough (owner, 2026-12-13: "the sibling fight only happens if isSibling is true"). They fight, each night.
    const siblingsOf = new Map(people.map((p) => [p.IndividualId, new Set()]));
    for (const r of draws('siblingFights') ? rows('OtherFacts') : []) {
      if (r.Property !== 'isSiblingOf' || r.Subject === r.ObjectText || !person.has(r.Subject) || !person.has(r.ObjectText)) continue;
      siblingsOf.get(r.Subject).add(r.ObjectText); siblingsOf.get(r.ObjectText).add(r.Subject);
    }
    const attends = new Map();
    // Going to school is a feature too (goToSchool): off, nobody goes, so nobody walks or rides to a school and no bus runs; the schools and the facts stay.
    for (const r of draws('goToSchool') ? rows('Enrollments') : []) if (schoolIds.has(r.School) && person.has(r.Student) && !attends.has(r.Student)) attends.set(r.Student, r.School);

    // Households: the people joined by the rules above, in this order: the same address first; then spouses; then each child without an address of their own
    // to a parent. A join that would put two different addresses in one house is not made. A child who is a parent themselves lives with their own family,
    // so a grandparent lives alone. A child whose parents are in two houses lives in one of them or the other: `shared`.
    const group = new Map(people.map((p) => [p.IndividualId, p.IndividualId]));
    const find = (id) => { while (group.get(id) !== id) { group.set(id, group.get(group.get(id))); id = group.get(id); } return id; };
    // the address (the same words, whatever their spacing and case) a group of people is at, by its root
    const addressKey = (text) => text.toLowerCase();
    const groupAddress = new Map();
    const join = (a, b) => {
      const ra = find(a), rb = find(b);
      if (ra === rb) return true;
      const ka = groupAddress.get(ra), kb = groupAddress.get(rb);
      if (ka && kb && ka !== kb) return false;                 // two addresses: two houses
      group.set(ra, rb); if (ka || kb) groupAddress.set(rb, ka || kb);
      return true;
    };
    const why = new Map(people.map((p) => [p.IndividualId, []]));
    const atAddress = new Map();
    for (const p of people) { const a = addressOf.get(p.IndividualId); if (a) { const k = addressKey(a); if (!atAddress.has(k)) atAddress.set(k, []); atAddress.get(k).push(p.IndividualId); } }
    for (const [k, members] of atAddress) { groupAddress.set(find(members[0]), k); for (const m of members.slice(1)) join(m, members[0]); }
    for (const p of people) {
      const id = p.IndividualId;
      for (const s of spouses.get(id)) {
        if (join(id, s)) why.get(id).push(`spouse of ${label(s)}: they live together`);
        else why.get(id).push(`spouse of ${label(s)}, but they say different addresses: each lives at the one they say`);
      }
    }
    for (const p of people) { const a = addressOf.get(p.IndividualId); if (a) why.get(p.IndividualId).push(`lives at ${a}`); }
    const isParent = new Set([...parentsOf.values()].flat());
    const sharedWith = new Map();                       // child -> the people whose houses they may live in, the first being the default
    for (const p of people) {
      const id = p.IndividualId, school = attends.has(id) ? ` and goes to ${label(attends.get(id))}` : '';
      const parents = parentsOf.get(id);
      if (!parents.length) continue;
      if (addressOf.has(id)) {
        why.get(id).push(`child of ${parents.map(label).join(' and ')}, but says they live at ${addressOf.get(id)}${school}`);
        for (const home of parents) why.get(home).push(`${label(id)}, a child, says they live at ${addressOf.get(id)}`);   // so a parent is never told they have nobody in town
        continue;
      }
      if (isParent.has(id)) {
        why.get(id).push(`child of ${parents.map(label).join(' and ')}, but a parent too: lives with their own family${school}`);
        for (const home of parents) why.get(home).push(`${label(id)} has a family of their own: a grandparent lives alone`);
        continue;
      }
      // Every house the child may live in: each parent's (a parent's spouse is in it too, whatever else is true).
      const roots = new Map();
      for (const o of parents) if (!roots.has(find(o))) roots.set(find(o), o);
      const houses = [...roots.values()];
      join(id, houses[0]);
      why.get(id).push(`child of ${label(houses[0])}${school}: lives at home`);
      why.get(houses[0]).push(`${label(id)}, a child${school ? ' who goes to ' + label(attends.get(id)) : ''}, lives here`);
      if (houses.length > 1) {
        sharedWith.set(id, houses);
        why.get(id).push(`their parents live in two houses: ${label(id)} is at ${houses.map(label).join(' or ')}'s house, by chance`);
        for (const h of houses.slice(1)) why.get(h).push(`${label(id)} may be here: their parents live in two houses`);
      }
    }
    const order = new Map(people.map((p, i) => [p.IndividualId, i]));
    const byRoot = new Map();
    for (const p of people) { const root = find(p.IndividualId); if (!byRoot.has(root)) byRoot.set(root, []); byRoot.get(root).push(p.IndividualId); }
    const households = [...byRoot.values()].map((members) => {
      members.sort((a, b) => order.get(a) - order.get(b));
      // The house has the address somebody in it says (they all say the same one: a join of two addresses is never made).
      const says = members.filter((m) => addressOf.has(m)), address = says.length ? addressOf.get(says[0]) : null;
      return { id: members[0], members, address, said: address !== null, label: members.length === 1 ? label(members[0]) : `${members.slice(0, -1).map(label).join(', ')} & ${label(members.at(-1))}` };
    }).sort((a, b) => order.get(a.id) - order.get(b.id));
    // Every house has a number: the next one after those stated, for each house where nobody says an address, in the cast's order (a street with no `address` feature has none).
    if (draws('address')) {
      const stated = households.map((h) => /^(\d+)\b/.exec(h.address || '')).filter(Boolean).map((m) => Number(m[1]));
      let next = Math.max(100, ...stated) + 1;
      for (const h of households) if (h.address === null) h.address = `${next++} Main St`;
    }
    const homeOf = new Map();
    households.forEach((h, i) => h.members.forEach((m) => homeOf.set(m, i)));

    // Why somebody lives alone is said in the street's own words: nobody here is their parent, child or spouse.
    for (const h of households) if (h.members.length === 1 && !why.get(h.members[0]).length) why.get(h.members[0]).push('no parent, child or spouse in town: a house of their own');

    // The houses a child may be at, as indexes of `households` (the default one first), for each child whose parents live in two houses.
    const shared = {};
    for (const [child, houses] of sharedWith) { const idx = [...new Set(houses.map((h) => homeOf.get(h)))]; if (idx.length > 1) shared[child] = idx; }
    const spouseOf = Object.fromEntries([...spouses].map(([k, v]) => [k, v]));
    const schools = individuals.filter((p) => schoolIds.has(p.IndividualId)).map((s) => {
      const students = people.filter((p) => attends.get(p.IndividualId) === s.IndividualId).map((p) => p.IndividualId);
      // big: drawn big (a bigger building, a parking lot, the BIG sign); bus: the big school's bus runs, and its children wear the bus badge. The bus
      // is the big school's, so with no big school there is none, and with nobody going to school none runs. empty: the EMPTY sign and a bare playground.
      const big = s.IsBigSchool === true && shows('IsBigSchool') && draws('bigSchool');
      return { id: s.IndividualId, label: s.Label, image: s.PortraitImage ?? null, students, big, bus: big && draws('schoolBus') && draws('goToSchool'), minSize: s.BigSchoolMinSize ?? null,
        empty: s.IsEmptyBuilding === true && shows('IsEmptyBuilding') && draws('emptySchool') };
    });
    const busOf = new Map(schools.map((s) => [s.id, s.bus]));
    // Every thing that is not a person is a structure on the street, in the cast's order: a school (a place that is known to be one) or,
    // until something says more, a plain building (a place somebody attends that is no school yet). A new kind of structure is a new
    // `kind` here and a way of drawing it in street.js (STRUCTURES).
    const emptyIds = new Set(empty.map((p) => p.IndividualId));
    const structures = individuals.filter((p) => schoolIds.has(p.IndividualId) || places.has(p.IndividualId)).map((p) => (schoolIds.has(p.IndividualId)
      ? { id: p.IndividualId, kind: 'school', label: p.Label }
      : { id: p.IndividualId, kind: 'building', label: p.Label, empty: emptyIds.has(p.IndividualId) && draws('emptySchool') }));
    return { toSchool: draws('goToSchool'), structures, empty: empty.map((p) => ({ id: p.IndividualId, label: p.Label })), unknowns: unknowns.map((p) => ({ id: p.IndividualId, label: p.Label, image: p.PortraitImage ?? null })), unknown: unknown.map((p) => ({ id: p.IndividualId, label: p.Label, students: rows('Enrollments').filter((r) => r.School === p.IndividualId).map((r) => r.Student) })), people: people.map((p) => ({ id: p.IndividualId, label: p.Label, image: p.PortraitImage ?? null, bigSchool: p.AttendsBigSchool === true && busOf.get(attends.get(p.IndividualId)) === true, student: p.IsStudent === true && draws('studentCap'), color: colorOf.get(p.IndividualId) ?? null, juggler: jugglers.has(p.IndividualId), address: addressOf.get(p.IndividualId) ?? null })), households, schools,
      homeOf: Object.fromEntries(homeOf), shared, spouseOf, parents: Object.fromEntries(parentsOf), friends: Object.fromEntries([...friendOf].map(([k, v]) => [k, [...v]])), siblings: Object.fromEntries([...siblingsOf].map(([k, v]) => [k, [...v]])), attends: Object.fromEntries(attends), why: Object.fromEntries([...why].map(([k, v]) => [k, v])) };
  }
  return { plan };
});
