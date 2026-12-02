-- Brings the stage's existing tables level with the rules: the rows this release adds to tables the stage already has (the ancestor property and its rule, kind and axiom, the ancestor candidates, the rule switches, the page's new words and tools), the values of the three new columns, and the wording that changed. Rows the stage has are never overwritten, except the three wording rows that changed.

INSERT INTO rules (rule_id, label, explanation, is_enabled, sort_order, is_addition)
VALUES ('subproperty', 'Subproperty', 'A parent is also an ancestor.', FALSE, 6, TRUE) ON CONFLICT (rule_id) DO NOTHING;
INSERT INTO rules (rule_id, label, explanation, is_enabled, sort_order, is_addition)
VALUES ('transitive', 'Transitive', 'An ancestor of an ancestor is an ancestor.', FALSE, 7, TRUE) ON CONFLICT (rule_id) DO NOTHING;
INSERT INTO firing_kinds (firing_kind_id, rule, wording, sort_order)
VALUES ('subproperty', 'subproperty', 'subproperty rule', 7) ON CONFLICT (firing_kind_id) DO NOTHING;
INSERT INTO firing_kinds (firing_kind_id, rule, wording, sort_order)
VALUES ('transitive', 'transitive', 'transitive rule', 8) ON CONFLICT (firing_kind_id) DO NOTHING;
INSERT INTO properties (property_id, label, property_kind, datatype, is_user_addable, has_one_current_value, is_symmetric, is_transitive, domain_class, range_class, sort_order, value_node_label, current_value_wording, input_name, record_kind, record_order)
VALUES ('isAncestorOf', 'is ancestor of', 'object', '', FALSE, FALSE, FALSE, TRUE, NULL, NULL, 11, NULL, NULL, NULL, NULL, NULL) ON CONFLICT (property_id) DO NOTHING;
INSERT INTO property_axioms (property_axiom_id, kind, property, first, second)
VALUES ('subproperty:isParentOf~isAncestorOf', 'subproperty', 'isParentOf', 'isAncestorOf', NULL) ON CONFLICT (property_axiom_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|Randy', 'south-park', 'Marvin', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100270) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|Sharon', 'south-park', 'Marvin', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100271) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|Stan', 'south-park', 'Marvin', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100272) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|Shelly', 'south-park', 'Marvin', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100273) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|Kyle', 'south-park', 'Marvin', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100274) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Marvin|isAncestorOf|SouthParkElementary', 'south-park', 'Marvin', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100275) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|Marvin', 'south-park', 'Randy', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100276) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|Sharon', 'south-park', 'Randy', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100277) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|Stan', 'south-park', 'Randy', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100278) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|Shelly', 'south-park', 'Randy', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100279) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|Kyle', 'south-park', 'Randy', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100280) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Randy|isAncestorOf|SouthParkElementary', 'south-park', 'Randy', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100281) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|Marvin', 'south-park', 'Sharon', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100282) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|Randy', 'south-park', 'Sharon', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100283) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|Stan', 'south-park', 'Sharon', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100284) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|Shelly', 'south-park', 'Sharon', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100285) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|Kyle', 'south-park', 'Sharon', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100286) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Sharon|isAncestorOf|SouthParkElementary', 'south-park', 'Sharon', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100287) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|Marvin', 'south-park', 'Stan', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100288) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|Randy', 'south-park', 'Stan', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100289) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|Sharon', 'south-park', 'Stan', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100290) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|Shelly', 'south-park', 'Stan', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100291) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|Kyle', 'south-park', 'Stan', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100292) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Stan|isAncestorOf|SouthParkElementary', 'south-park', 'Stan', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100293) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|Marvin', 'south-park', 'Shelly', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100294) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|Randy', 'south-park', 'Shelly', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100295) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|Sharon', 'south-park', 'Shelly', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100296) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|Stan', 'south-park', 'Shelly', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100297) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|Kyle', 'south-park', 'Shelly', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100298) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Shelly|isAncestorOf|SouthParkElementary', 'south-park', 'Shelly', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100299) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|Marvin', 'south-park', 'Kyle', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100300) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|Randy', 'south-park', 'Kyle', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100301) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|Sharon', 'south-park', 'Kyle', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100302) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|Stan', 'south-park', 'Kyle', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100303) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|Shelly', 'south-park', 'Kyle', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100304) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('Kyle|isAncestorOf|SouthParkElementary', 'south-park', 'Kyle', 'isAncestorOf', 'SouthParkElementary', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100305) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Marvin', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Marvin', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100306) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Randy', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Randy', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100307) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Sharon', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Sharon', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100308) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Stan', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Stan', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100309) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Shelly', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Shelly', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100310) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO statements (statement_id, graph, subject, property, object_thing, object_value, is_listed, is_built_in, is_detail, is_stated, activation_seq, sort_order)
VALUES ('SouthParkElementary|isAncestorOf|Kyle', 'south-park', 'SouthParkElementary', 'isAncestorOf', 'Kyle', NULL, FALSE, FALSE, FALSE, FALSE, 0, 100311) ON CONFLICT (statement_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|Randy>Marvin|isAncestorOf|Randy', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|Randy', 'Marvin|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|Sharon>Marvin|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|Sharon', 'Marvin|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|Stan>Marvin|isAncestorOf|Stan', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|Stan', 'Marvin|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|Shelly>Marvin|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|Shelly', 'Marvin|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|Kyle>Marvin|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|Kyle', 'Marvin|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Marvin|isParentOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|Marvin>Randy|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'Randy|isAncestorOf|Marvin', 'Randy|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|Sharon>Randy|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'Randy|isAncestorOf|Sharon', 'Randy|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|Stan>Randy|isAncestorOf|Stan', 'subproperty', 'subproperty', 'Randy|isAncestorOf|Stan', 'Randy|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|Shelly>Randy|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'Randy|isAncestorOf|Shelly', 'Randy|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|Kyle>Randy|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'Randy|isAncestorOf|Kyle', 'Randy|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Randy|isParentOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|Marvin>Sharon|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|Marvin', 'Sharon|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|Randy>Sharon|isAncestorOf|Randy', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|Randy', 'Sharon|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|Stan>Sharon|isAncestorOf|Stan', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|Stan', 'Sharon|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|Shelly>Sharon|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|Shelly', 'Sharon|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|Kyle>Sharon|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|Kyle', 'Sharon|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Sharon|isParentOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|Marvin>Stan|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'Stan|isAncestorOf|Marvin', 'Stan|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|Randy>Stan|isAncestorOf|Randy', 'subproperty', 'subproperty', 'Stan|isAncestorOf|Randy', 'Stan|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|Sharon>Stan|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'Stan|isAncestorOf|Sharon', 'Stan|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|Shelly>Stan|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'Stan|isAncestorOf|Shelly', 'Stan|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|Kyle>Stan|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'Stan|isAncestorOf|Kyle', 'Stan|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Stan|isParentOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|Marvin>Shelly|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|Marvin', 'Shelly|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|Randy>Shelly|isAncestorOf|Randy', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|Randy', 'Shelly|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|Sharon>Shelly|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|Sharon', 'Shelly|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|Stan>Shelly|isAncestorOf|Stan', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|Stan', 'Shelly|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|Kyle>Shelly|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|Kyle', 'Shelly|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Shelly|isParentOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|Marvin>Kyle|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|Marvin', 'Kyle|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|Randy>Kyle|isAncestorOf|Randy', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|Randy', 'Kyle|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|Sharon>Kyle|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|Sharon', 'Kyle|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|Stan>Kyle|isAncestorOf|Stan', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|Stan', 'Kyle|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|Shelly>Kyle|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|Shelly', 'Kyle|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:Kyle|isParentOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'subproperty', 'subproperty', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isParentOf|SouthParkElementary', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isParentOf|Marvin', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isParentOf|Randy', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isParentOf|Sharon', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isParentOf|Stan', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isParentOf|Shelly', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('subproperty:SouthParkElementary|isParentOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'subproperty', 'subproperty', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isParentOf|Kyle', NULL) ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|Sharon>Marvin|isAncestorOf|Sharon', 'transitive', 'transitive', 'Marvin|isAncestorOf|Sharon', 'Marvin|isAncestorOf|Randy', 'Randy|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|Stan>Marvin|isAncestorOf|Stan', 'transitive', 'transitive', 'Marvin|isAncestorOf|Stan', 'Marvin|isAncestorOf|Randy', 'Randy|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|Shelly>Marvin|isAncestorOf|Shelly', 'transitive', 'transitive', 'Marvin|isAncestorOf|Shelly', 'Marvin|isAncestorOf|Randy', 'Randy|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|Kyle>Marvin|isAncestorOf|Kyle', 'transitive', 'transitive', 'Marvin|isAncestorOf|Kyle', 'Marvin|isAncestorOf|Randy', 'Randy|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isAncestorOf|Randy', 'Randy|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Sharon+Sharon|isAncestorOf|Randy>Marvin|isAncestorOf|Randy', 'transitive', 'transitive', 'Marvin|isAncestorOf|Randy', 'Marvin|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Sharon+Sharon|isAncestorOf|Stan>Marvin|isAncestorOf|Stan', 'transitive', 'transitive', 'Marvin|isAncestorOf|Stan', 'Marvin|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Sharon+Sharon|isAncestorOf|Shelly>Marvin|isAncestorOf|Shelly', 'transitive', 'transitive', 'Marvin|isAncestorOf|Shelly', 'Marvin|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Sharon+Sharon|isAncestorOf|Kyle>Marvin|isAncestorOf|Kyle', 'transitive', 'transitive', 'Marvin|isAncestorOf|Kyle', 'Marvin|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Sharon+Sharon|isAncestorOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isAncestorOf|Sharon', 'Sharon|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Stan+Stan|isAncestorOf|Randy>Marvin|isAncestorOf|Randy', 'transitive', 'transitive', 'Marvin|isAncestorOf|Randy', 'Marvin|isAncestorOf|Stan', 'Stan|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Stan+Stan|isAncestorOf|Sharon>Marvin|isAncestorOf|Sharon', 'transitive', 'transitive', 'Marvin|isAncestorOf|Sharon', 'Marvin|isAncestorOf|Stan', 'Stan|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Stan+Stan|isAncestorOf|Shelly>Marvin|isAncestorOf|Shelly', 'transitive', 'transitive', 'Marvin|isAncestorOf|Shelly', 'Marvin|isAncestorOf|Stan', 'Stan|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Stan+Stan|isAncestorOf|Kyle>Marvin|isAncestorOf|Kyle', 'transitive', 'transitive', 'Marvin|isAncestorOf|Kyle', 'Marvin|isAncestorOf|Stan', 'Stan|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Stan+Stan|isAncestorOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isAncestorOf|Stan', 'Stan|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Shelly+Shelly|isAncestorOf|Randy>Marvin|isAncestorOf|Randy', 'transitive', 'transitive', 'Marvin|isAncestorOf|Randy', 'Marvin|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Shelly+Shelly|isAncestorOf|Sharon>Marvin|isAncestorOf|Sharon', 'transitive', 'transitive', 'Marvin|isAncestorOf|Sharon', 'Marvin|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Shelly+Shelly|isAncestorOf|Stan>Marvin|isAncestorOf|Stan', 'transitive', 'transitive', 'Marvin|isAncestorOf|Stan', 'Marvin|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Shelly+Shelly|isAncestorOf|Kyle>Marvin|isAncestorOf|Kyle', 'transitive', 'transitive', 'Marvin|isAncestorOf|Kyle', 'Marvin|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Shelly+Shelly|isAncestorOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isAncestorOf|Shelly', 'Shelly|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Kyle+Kyle|isAncestorOf|Randy>Marvin|isAncestorOf|Randy', 'transitive', 'transitive', 'Marvin|isAncestorOf|Randy', 'Marvin|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Kyle+Kyle|isAncestorOf|Sharon>Marvin|isAncestorOf|Sharon', 'transitive', 'transitive', 'Marvin|isAncestorOf|Sharon', 'Marvin|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Kyle+Kyle|isAncestorOf|Stan>Marvin|isAncestorOf|Stan', 'transitive', 'transitive', 'Marvin|isAncestorOf|Stan', 'Marvin|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Kyle+Kyle|isAncestorOf|Shelly>Marvin|isAncestorOf|Shelly', 'transitive', 'transitive', 'Marvin|isAncestorOf|Shelly', 'Marvin|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|Kyle+Kyle|isAncestorOf|SouthParkElementary>Marvin|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Marvin|isAncestorOf|SouthParkElementary', 'Marvin|isAncestorOf|Kyle', 'Kyle|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Randy>Marvin|isAncestorOf|Randy', 'transitive', 'transitive', 'Marvin|isAncestorOf|Randy', 'Marvin|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Sharon>Marvin|isAncestorOf|Sharon', 'transitive', 'transitive', 'Marvin|isAncestorOf|Sharon', 'Marvin|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Stan>Marvin|isAncestorOf|Stan', 'transitive', 'transitive', 'Marvin|isAncestorOf|Stan', 'Marvin|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Shelly>Marvin|isAncestorOf|Shelly', 'transitive', 'transitive', 'Marvin|isAncestorOf|Shelly', 'Marvin|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Marvin|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Kyle>Marvin|isAncestorOf|Kyle', 'transitive', 'transitive', 'Marvin|isAncestorOf|Kyle', 'Marvin|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Marvin+Marvin|isAncestorOf|Sharon>Randy|isAncestorOf|Sharon', 'transitive', 'transitive', 'Randy|isAncestorOf|Sharon', 'Randy|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Marvin+Marvin|isAncestorOf|Stan>Randy|isAncestorOf|Stan', 'transitive', 'transitive', 'Randy|isAncestorOf|Stan', 'Randy|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Marvin+Marvin|isAncestorOf|Shelly>Randy|isAncestorOf|Shelly', 'transitive', 'transitive', 'Randy|isAncestorOf|Shelly', 'Randy|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Marvin+Marvin|isAncestorOf|Kyle>Randy|isAncestorOf|Kyle', 'transitive', 'transitive', 'Randy|isAncestorOf|Kyle', 'Randy|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Marvin+Marvin|isAncestorOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isAncestorOf|Marvin', 'Marvin|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Sharon+Sharon|isAncestorOf|Marvin>Randy|isAncestorOf|Marvin', 'transitive', 'transitive', 'Randy|isAncestorOf|Marvin', 'Randy|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Sharon+Sharon|isAncestorOf|Stan>Randy|isAncestorOf|Stan', 'transitive', 'transitive', 'Randy|isAncestorOf|Stan', 'Randy|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Sharon+Sharon|isAncestorOf|Shelly>Randy|isAncestorOf|Shelly', 'transitive', 'transitive', 'Randy|isAncestorOf|Shelly', 'Randy|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Sharon+Sharon|isAncestorOf|Kyle>Randy|isAncestorOf|Kyle', 'transitive', 'transitive', 'Randy|isAncestorOf|Kyle', 'Randy|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Sharon+Sharon|isAncestorOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isAncestorOf|Sharon', 'Sharon|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Stan+Stan|isAncestorOf|Marvin>Randy|isAncestorOf|Marvin', 'transitive', 'transitive', 'Randy|isAncestorOf|Marvin', 'Randy|isAncestorOf|Stan', 'Stan|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Stan+Stan|isAncestorOf|Sharon>Randy|isAncestorOf|Sharon', 'transitive', 'transitive', 'Randy|isAncestorOf|Sharon', 'Randy|isAncestorOf|Stan', 'Stan|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Stan+Stan|isAncestorOf|Shelly>Randy|isAncestorOf|Shelly', 'transitive', 'transitive', 'Randy|isAncestorOf|Shelly', 'Randy|isAncestorOf|Stan', 'Stan|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Stan+Stan|isAncestorOf|Kyle>Randy|isAncestorOf|Kyle', 'transitive', 'transitive', 'Randy|isAncestorOf|Kyle', 'Randy|isAncestorOf|Stan', 'Stan|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Stan+Stan|isAncestorOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isAncestorOf|Stan', 'Stan|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Shelly+Shelly|isAncestorOf|Marvin>Randy|isAncestorOf|Marvin', 'transitive', 'transitive', 'Randy|isAncestorOf|Marvin', 'Randy|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Shelly+Shelly|isAncestorOf|Sharon>Randy|isAncestorOf|Sharon', 'transitive', 'transitive', 'Randy|isAncestorOf|Sharon', 'Randy|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Shelly+Shelly|isAncestorOf|Stan>Randy|isAncestorOf|Stan', 'transitive', 'transitive', 'Randy|isAncestorOf|Stan', 'Randy|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Shelly+Shelly|isAncestorOf|Kyle>Randy|isAncestorOf|Kyle', 'transitive', 'transitive', 'Randy|isAncestorOf|Kyle', 'Randy|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Shelly+Shelly|isAncestorOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isAncestorOf|Shelly', 'Shelly|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Kyle+Kyle|isAncestorOf|Marvin>Randy|isAncestorOf|Marvin', 'transitive', 'transitive', 'Randy|isAncestorOf|Marvin', 'Randy|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Kyle+Kyle|isAncestorOf|Sharon>Randy|isAncestorOf|Sharon', 'transitive', 'transitive', 'Randy|isAncestorOf|Sharon', 'Randy|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Kyle+Kyle|isAncestorOf|Stan>Randy|isAncestorOf|Stan', 'transitive', 'transitive', 'Randy|isAncestorOf|Stan', 'Randy|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Kyle+Kyle|isAncestorOf|Shelly>Randy|isAncestorOf|Shelly', 'transitive', 'transitive', 'Randy|isAncestorOf|Shelly', 'Randy|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|Kyle+Kyle|isAncestorOf|SouthParkElementary>Randy|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Randy|isAncestorOf|SouthParkElementary', 'Randy|isAncestorOf|Kyle', 'Kyle|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Marvin>Randy|isAncestorOf|Marvin', 'transitive', 'transitive', 'Randy|isAncestorOf|Marvin', 'Randy|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Sharon>Randy|isAncestorOf|Sharon', 'transitive', 'transitive', 'Randy|isAncestorOf|Sharon', 'Randy|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Stan>Randy|isAncestorOf|Stan', 'transitive', 'transitive', 'Randy|isAncestorOf|Stan', 'Randy|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Shelly>Randy|isAncestorOf|Shelly', 'transitive', 'transitive', 'Randy|isAncestorOf|Shelly', 'Randy|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Randy|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Kyle>Randy|isAncestorOf|Kyle', 'transitive', 'transitive', 'Randy|isAncestorOf|Kyle', 'Randy|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Marvin+Marvin|isAncestorOf|Randy>Sharon|isAncestorOf|Randy', 'transitive', 'transitive', 'Sharon|isAncestorOf|Randy', 'Sharon|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Marvin+Marvin|isAncestorOf|Stan>Sharon|isAncestorOf|Stan', 'transitive', 'transitive', 'Sharon|isAncestorOf|Stan', 'Sharon|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Marvin+Marvin|isAncestorOf|Shelly>Sharon|isAncestorOf|Shelly', 'transitive', 'transitive', 'Sharon|isAncestorOf|Shelly', 'Sharon|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Marvin+Marvin|isAncestorOf|Kyle>Sharon|isAncestorOf|Kyle', 'transitive', 'transitive', 'Sharon|isAncestorOf|Kyle', 'Sharon|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Marvin+Marvin|isAncestorOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isAncestorOf|Marvin', 'Marvin|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Randy+Randy|isAncestorOf|Marvin>Sharon|isAncestorOf|Marvin', 'transitive', 'transitive', 'Sharon|isAncestorOf|Marvin', 'Sharon|isAncestorOf|Randy', 'Randy|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Randy+Randy|isAncestorOf|Stan>Sharon|isAncestorOf|Stan', 'transitive', 'transitive', 'Sharon|isAncestorOf|Stan', 'Sharon|isAncestorOf|Randy', 'Randy|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Randy+Randy|isAncestorOf|Shelly>Sharon|isAncestorOf|Shelly', 'transitive', 'transitive', 'Sharon|isAncestorOf|Shelly', 'Sharon|isAncestorOf|Randy', 'Randy|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Randy+Randy|isAncestorOf|Kyle>Sharon|isAncestorOf|Kyle', 'transitive', 'transitive', 'Sharon|isAncestorOf|Kyle', 'Sharon|isAncestorOf|Randy', 'Randy|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Randy+Randy|isAncestorOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isAncestorOf|Randy', 'Randy|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Stan+Stan|isAncestorOf|Marvin>Sharon|isAncestorOf|Marvin', 'transitive', 'transitive', 'Sharon|isAncestorOf|Marvin', 'Sharon|isAncestorOf|Stan', 'Stan|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Stan+Stan|isAncestorOf|Randy>Sharon|isAncestorOf|Randy', 'transitive', 'transitive', 'Sharon|isAncestorOf|Randy', 'Sharon|isAncestorOf|Stan', 'Stan|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Stan+Stan|isAncestorOf|Shelly>Sharon|isAncestorOf|Shelly', 'transitive', 'transitive', 'Sharon|isAncestorOf|Shelly', 'Sharon|isAncestorOf|Stan', 'Stan|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Stan+Stan|isAncestorOf|Kyle>Sharon|isAncestorOf|Kyle', 'transitive', 'transitive', 'Sharon|isAncestorOf|Kyle', 'Sharon|isAncestorOf|Stan', 'Stan|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Stan+Stan|isAncestorOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isAncestorOf|Stan', 'Stan|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Shelly+Shelly|isAncestorOf|Marvin>Sharon|isAncestorOf|Marvin', 'transitive', 'transitive', 'Sharon|isAncestorOf|Marvin', 'Sharon|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Shelly+Shelly|isAncestorOf|Randy>Sharon|isAncestorOf|Randy', 'transitive', 'transitive', 'Sharon|isAncestorOf|Randy', 'Sharon|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Shelly+Shelly|isAncestorOf|Stan>Sharon|isAncestorOf|Stan', 'transitive', 'transitive', 'Sharon|isAncestorOf|Stan', 'Sharon|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Shelly+Shelly|isAncestorOf|Kyle>Sharon|isAncestorOf|Kyle', 'transitive', 'transitive', 'Sharon|isAncestorOf|Kyle', 'Sharon|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Shelly+Shelly|isAncestorOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isAncestorOf|Shelly', 'Shelly|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Kyle+Kyle|isAncestorOf|Marvin>Sharon|isAncestorOf|Marvin', 'transitive', 'transitive', 'Sharon|isAncestorOf|Marvin', 'Sharon|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Kyle+Kyle|isAncestorOf|Randy>Sharon|isAncestorOf|Randy', 'transitive', 'transitive', 'Sharon|isAncestorOf|Randy', 'Sharon|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Kyle+Kyle|isAncestorOf|Stan>Sharon|isAncestorOf|Stan', 'transitive', 'transitive', 'Sharon|isAncestorOf|Stan', 'Sharon|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Kyle+Kyle|isAncestorOf|Shelly>Sharon|isAncestorOf|Shelly', 'transitive', 'transitive', 'Sharon|isAncestorOf|Shelly', 'Sharon|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|Kyle+Kyle|isAncestorOf|SouthParkElementary>Sharon|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Sharon|isAncestorOf|SouthParkElementary', 'Sharon|isAncestorOf|Kyle', 'Kyle|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Marvin>Sharon|isAncestorOf|Marvin', 'transitive', 'transitive', 'Sharon|isAncestorOf|Marvin', 'Sharon|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Randy>Sharon|isAncestorOf|Randy', 'transitive', 'transitive', 'Sharon|isAncestorOf|Randy', 'Sharon|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Stan>Sharon|isAncestorOf|Stan', 'transitive', 'transitive', 'Sharon|isAncestorOf|Stan', 'Sharon|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Shelly>Sharon|isAncestorOf|Shelly', 'transitive', 'transitive', 'Sharon|isAncestorOf|Shelly', 'Sharon|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Sharon|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Kyle>Sharon|isAncestorOf|Kyle', 'transitive', 'transitive', 'Sharon|isAncestorOf|Kyle', 'Sharon|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Marvin+Marvin|isAncestorOf|Randy>Stan|isAncestorOf|Randy', 'transitive', 'transitive', 'Stan|isAncestorOf|Randy', 'Stan|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Marvin+Marvin|isAncestorOf|Sharon>Stan|isAncestorOf|Sharon', 'transitive', 'transitive', 'Stan|isAncestorOf|Sharon', 'Stan|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Marvin+Marvin|isAncestorOf|Shelly>Stan|isAncestorOf|Shelly', 'transitive', 'transitive', 'Stan|isAncestorOf|Shelly', 'Stan|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Marvin+Marvin|isAncestorOf|Kyle>Stan|isAncestorOf|Kyle', 'transitive', 'transitive', 'Stan|isAncestorOf|Kyle', 'Stan|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Marvin+Marvin|isAncestorOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isAncestorOf|Marvin', 'Marvin|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Randy+Randy|isAncestorOf|Marvin>Stan|isAncestorOf|Marvin', 'transitive', 'transitive', 'Stan|isAncestorOf|Marvin', 'Stan|isAncestorOf|Randy', 'Randy|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Randy+Randy|isAncestorOf|Sharon>Stan|isAncestorOf|Sharon', 'transitive', 'transitive', 'Stan|isAncestorOf|Sharon', 'Stan|isAncestorOf|Randy', 'Randy|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Randy+Randy|isAncestorOf|Shelly>Stan|isAncestorOf|Shelly', 'transitive', 'transitive', 'Stan|isAncestorOf|Shelly', 'Stan|isAncestorOf|Randy', 'Randy|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Randy+Randy|isAncestorOf|Kyle>Stan|isAncestorOf|Kyle', 'transitive', 'transitive', 'Stan|isAncestorOf|Kyle', 'Stan|isAncestorOf|Randy', 'Randy|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Randy+Randy|isAncestorOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isAncestorOf|Randy', 'Randy|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Sharon+Sharon|isAncestorOf|Marvin>Stan|isAncestorOf|Marvin', 'transitive', 'transitive', 'Stan|isAncestorOf|Marvin', 'Stan|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Sharon+Sharon|isAncestorOf|Randy>Stan|isAncestorOf|Randy', 'transitive', 'transitive', 'Stan|isAncestorOf|Randy', 'Stan|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Sharon+Sharon|isAncestorOf|Shelly>Stan|isAncestorOf|Shelly', 'transitive', 'transitive', 'Stan|isAncestorOf|Shelly', 'Stan|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Sharon+Sharon|isAncestorOf|Kyle>Stan|isAncestorOf|Kyle', 'transitive', 'transitive', 'Stan|isAncestorOf|Kyle', 'Stan|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Sharon+Sharon|isAncestorOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isAncestorOf|Sharon', 'Sharon|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Shelly+Shelly|isAncestorOf|Marvin>Stan|isAncestorOf|Marvin', 'transitive', 'transitive', 'Stan|isAncestorOf|Marvin', 'Stan|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Shelly+Shelly|isAncestorOf|Randy>Stan|isAncestorOf|Randy', 'transitive', 'transitive', 'Stan|isAncestorOf|Randy', 'Stan|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Shelly+Shelly|isAncestorOf|Sharon>Stan|isAncestorOf|Sharon', 'transitive', 'transitive', 'Stan|isAncestorOf|Sharon', 'Stan|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Shelly+Shelly|isAncestorOf|Kyle>Stan|isAncestorOf|Kyle', 'transitive', 'transitive', 'Stan|isAncestorOf|Kyle', 'Stan|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Shelly+Shelly|isAncestorOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isAncestorOf|Shelly', 'Shelly|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Kyle+Kyle|isAncestorOf|Marvin>Stan|isAncestorOf|Marvin', 'transitive', 'transitive', 'Stan|isAncestorOf|Marvin', 'Stan|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Kyle+Kyle|isAncestorOf|Randy>Stan|isAncestorOf|Randy', 'transitive', 'transitive', 'Stan|isAncestorOf|Randy', 'Stan|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Kyle+Kyle|isAncestorOf|Sharon>Stan|isAncestorOf|Sharon', 'transitive', 'transitive', 'Stan|isAncestorOf|Sharon', 'Stan|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Kyle+Kyle|isAncestorOf|Shelly>Stan|isAncestorOf|Shelly', 'transitive', 'transitive', 'Stan|isAncestorOf|Shelly', 'Stan|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|Kyle+Kyle|isAncestorOf|SouthParkElementary>Stan|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Stan|isAncestorOf|SouthParkElementary', 'Stan|isAncestorOf|Kyle', 'Kyle|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Marvin>Stan|isAncestorOf|Marvin', 'transitive', 'transitive', 'Stan|isAncestorOf|Marvin', 'Stan|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Randy>Stan|isAncestorOf|Randy', 'transitive', 'transitive', 'Stan|isAncestorOf|Randy', 'Stan|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Sharon>Stan|isAncestorOf|Sharon', 'transitive', 'transitive', 'Stan|isAncestorOf|Sharon', 'Stan|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Shelly>Stan|isAncestorOf|Shelly', 'transitive', 'transitive', 'Stan|isAncestorOf|Shelly', 'Stan|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Stan|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Kyle>Stan|isAncestorOf|Kyle', 'transitive', 'transitive', 'Stan|isAncestorOf|Kyle', 'Stan|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Marvin+Marvin|isAncestorOf|Randy>Shelly|isAncestorOf|Randy', 'transitive', 'transitive', 'Shelly|isAncestorOf|Randy', 'Shelly|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Marvin+Marvin|isAncestorOf|Sharon>Shelly|isAncestorOf|Sharon', 'transitive', 'transitive', 'Shelly|isAncestorOf|Sharon', 'Shelly|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Marvin+Marvin|isAncestorOf|Stan>Shelly|isAncestorOf|Stan', 'transitive', 'transitive', 'Shelly|isAncestorOf|Stan', 'Shelly|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Marvin+Marvin|isAncestorOf|Kyle>Shelly|isAncestorOf|Kyle', 'transitive', 'transitive', 'Shelly|isAncestorOf|Kyle', 'Shelly|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Marvin+Marvin|isAncestorOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isAncestorOf|Marvin', 'Marvin|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Randy+Randy|isAncestorOf|Marvin>Shelly|isAncestorOf|Marvin', 'transitive', 'transitive', 'Shelly|isAncestorOf|Marvin', 'Shelly|isAncestorOf|Randy', 'Randy|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Randy+Randy|isAncestorOf|Sharon>Shelly|isAncestorOf|Sharon', 'transitive', 'transitive', 'Shelly|isAncestorOf|Sharon', 'Shelly|isAncestorOf|Randy', 'Randy|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Randy+Randy|isAncestorOf|Stan>Shelly|isAncestorOf|Stan', 'transitive', 'transitive', 'Shelly|isAncestorOf|Stan', 'Shelly|isAncestorOf|Randy', 'Randy|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Randy+Randy|isAncestorOf|Kyle>Shelly|isAncestorOf|Kyle', 'transitive', 'transitive', 'Shelly|isAncestorOf|Kyle', 'Shelly|isAncestorOf|Randy', 'Randy|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Randy+Randy|isAncestorOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isAncestorOf|Randy', 'Randy|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Sharon+Sharon|isAncestorOf|Marvin>Shelly|isAncestorOf|Marvin', 'transitive', 'transitive', 'Shelly|isAncestorOf|Marvin', 'Shelly|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Sharon+Sharon|isAncestorOf|Randy>Shelly|isAncestorOf|Randy', 'transitive', 'transitive', 'Shelly|isAncestorOf|Randy', 'Shelly|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Sharon+Sharon|isAncestorOf|Stan>Shelly|isAncestorOf|Stan', 'transitive', 'transitive', 'Shelly|isAncestorOf|Stan', 'Shelly|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Sharon+Sharon|isAncestorOf|Kyle>Shelly|isAncestorOf|Kyle', 'transitive', 'transitive', 'Shelly|isAncestorOf|Kyle', 'Shelly|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Sharon+Sharon|isAncestorOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isAncestorOf|Sharon', 'Sharon|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Stan+Stan|isAncestorOf|Marvin>Shelly|isAncestorOf|Marvin', 'transitive', 'transitive', 'Shelly|isAncestorOf|Marvin', 'Shelly|isAncestorOf|Stan', 'Stan|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Stan+Stan|isAncestorOf|Randy>Shelly|isAncestorOf|Randy', 'transitive', 'transitive', 'Shelly|isAncestorOf|Randy', 'Shelly|isAncestorOf|Stan', 'Stan|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Stan+Stan|isAncestorOf|Sharon>Shelly|isAncestorOf|Sharon', 'transitive', 'transitive', 'Shelly|isAncestorOf|Sharon', 'Shelly|isAncestorOf|Stan', 'Stan|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Stan+Stan|isAncestorOf|Kyle>Shelly|isAncestorOf|Kyle', 'transitive', 'transitive', 'Shelly|isAncestorOf|Kyle', 'Shelly|isAncestorOf|Stan', 'Stan|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Stan+Stan|isAncestorOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isAncestorOf|Stan', 'Stan|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Kyle+Kyle|isAncestorOf|Marvin>Shelly|isAncestorOf|Marvin', 'transitive', 'transitive', 'Shelly|isAncestorOf|Marvin', 'Shelly|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Kyle+Kyle|isAncestorOf|Randy>Shelly|isAncestorOf|Randy', 'transitive', 'transitive', 'Shelly|isAncestorOf|Randy', 'Shelly|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Kyle+Kyle|isAncestorOf|Sharon>Shelly|isAncestorOf|Sharon', 'transitive', 'transitive', 'Shelly|isAncestorOf|Sharon', 'Shelly|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Kyle+Kyle|isAncestorOf|Stan>Shelly|isAncestorOf|Stan', 'transitive', 'transitive', 'Shelly|isAncestorOf|Stan', 'Shelly|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|Kyle+Kyle|isAncestorOf|SouthParkElementary>Shelly|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Shelly|isAncestorOf|SouthParkElementary', 'Shelly|isAncestorOf|Kyle', 'Kyle|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Marvin>Shelly|isAncestorOf|Marvin', 'transitive', 'transitive', 'Shelly|isAncestorOf|Marvin', 'Shelly|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Randy>Shelly|isAncestorOf|Randy', 'transitive', 'transitive', 'Shelly|isAncestorOf|Randy', 'Shelly|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Sharon>Shelly|isAncestorOf|Sharon', 'transitive', 'transitive', 'Shelly|isAncestorOf|Sharon', 'Shelly|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Stan>Shelly|isAncestorOf|Stan', 'transitive', 'transitive', 'Shelly|isAncestorOf|Stan', 'Shelly|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Shelly|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Kyle>Shelly|isAncestorOf|Kyle', 'transitive', 'transitive', 'Shelly|isAncestorOf|Kyle', 'Shelly|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Marvin+Marvin|isAncestorOf|Randy>Kyle|isAncestorOf|Randy', 'transitive', 'transitive', 'Kyle|isAncestorOf|Randy', 'Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Marvin+Marvin|isAncestorOf|Sharon>Kyle|isAncestorOf|Sharon', 'transitive', 'transitive', 'Kyle|isAncestorOf|Sharon', 'Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Marvin+Marvin|isAncestorOf|Stan>Kyle|isAncestorOf|Stan', 'transitive', 'transitive', 'Kyle|isAncestorOf|Stan', 'Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Marvin+Marvin|isAncestorOf|Shelly>Kyle|isAncestorOf|Shelly', 'transitive', 'transitive', 'Kyle|isAncestorOf|Shelly', 'Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Marvin+Marvin|isAncestorOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Randy+Randy|isAncestorOf|Marvin>Kyle|isAncestorOf|Marvin', 'transitive', 'transitive', 'Kyle|isAncestorOf|Marvin', 'Kyle|isAncestorOf|Randy', 'Randy|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Randy+Randy|isAncestorOf|Sharon>Kyle|isAncestorOf|Sharon', 'transitive', 'transitive', 'Kyle|isAncestorOf|Sharon', 'Kyle|isAncestorOf|Randy', 'Randy|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Randy+Randy|isAncestorOf|Stan>Kyle|isAncestorOf|Stan', 'transitive', 'transitive', 'Kyle|isAncestorOf|Stan', 'Kyle|isAncestorOf|Randy', 'Randy|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Randy+Randy|isAncestorOf|Shelly>Kyle|isAncestorOf|Shelly', 'transitive', 'transitive', 'Kyle|isAncestorOf|Shelly', 'Kyle|isAncestorOf|Randy', 'Randy|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Randy+Randy|isAncestorOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isAncestorOf|Randy', 'Randy|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Sharon+Sharon|isAncestorOf|Marvin>Kyle|isAncestorOf|Marvin', 'transitive', 'transitive', 'Kyle|isAncestorOf|Marvin', 'Kyle|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Sharon+Sharon|isAncestorOf|Randy>Kyle|isAncestorOf|Randy', 'transitive', 'transitive', 'Kyle|isAncestorOf|Randy', 'Kyle|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Sharon+Sharon|isAncestorOf|Stan>Kyle|isAncestorOf|Stan', 'transitive', 'transitive', 'Kyle|isAncestorOf|Stan', 'Kyle|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Sharon+Sharon|isAncestorOf|Shelly>Kyle|isAncestorOf|Shelly', 'transitive', 'transitive', 'Kyle|isAncestorOf|Shelly', 'Kyle|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Sharon+Sharon|isAncestorOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isAncestorOf|Sharon', 'Sharon|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Stan+Stan|isAncestorOf|Marvin>Kyle|isAncestorOf|Marvin', 'transitive', 'transitive', 'Kyle|isAncestorOf|Marvin', 'Kyle|isAncestorOf|Stan', 'Stan|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Stan+Stan|isAncestorOf|Randy>Kyle|isAncestorOf|Randy', 'transitive', 'transitive', 'Kyle|isAncestorOf|Randy', 'Kyle|isAncestorOf|Stan', 'Stan|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Stan+Stan|isAncestorOf|Sharon>Kyle|isAncestorOf|Sharon', 'transitive', 'transitive', 'Kyle|isAncestorOf|Sharon', 'Kyle|isAncestorOf|Stan', 'Stan|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Stan+Stan|isAncestorOf|Shelly>Kyle|isAncestorOf|Shelly', 'transitive', 'transitive', 'Kyle|isAncestorOf|Shelly', 'Kyle|isAncestorOf|Stan', 'Stan|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Stan+Stan|isAncestorOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isAncestorOf|Stan', 'Stan|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Shelly+Shelly|isAncestorOf|Marvin>Kyle|isAncestorOf|Marvin', 'transitive', 'transitive', 'Kyle|isAncestorOf|Marvin', 'Kyle|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Shelly+Shelly|isAncestorOf|Randy>Kyle|isAncestorOf|Randy', 'transitive', 'transitive', 'Kyle|isAncestorOf|Randy', 'Kyle|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Shelly+Shelly|isAncestorOf|Sharon>Kyle|isAncestorOf|Sharon', 'transitive', 'transitive', 'Kyle|isAncestorOf|Sharon', 'Kyle|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Shelly+Shelly|isAncestorOf|Stan>Kyle|isAncestorOf|Stan', 'transitive', 'transitive', 'Kyle|isAncestorOf|Stan', 'Kyle|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|Shelly+Shelly|isAncestorOf|SouthParkElementary>Kyle|isAncestorOf|SouthParkElementary', 'transitive', 'transitive', 'Kyle|isAncestorOf|SouthParkElementary', 'Kyle|isAncestorOf|Shelly', 'Shelly|isAncestorOf|SouthParkElementary') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Marvin>Kyle|isAncestorOf|Marvin', 'transitive', 'transitive', 'Kyle|isAncestorOf|Marvin', 'Kyle|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Randy>Kyle|isAncestorOf|Randy', 'transitive', 'transitive', 'Kyle|isAncestorOf|Randy', 'Kyle|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Sharon>Kyle|isAncestorOf|Sharon', 'transitive', 'transitive', 'Kyle|isAncestorOf|Sharon', 'Kyle|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Stan>Kyle|isAncestorOf|Stan', 'transitive', 'transitive', 'Kyle|isAncestorOf|Stan', 'Kyle|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:Kyle|isAncestorOf|SouthParkElementary+SouthParkElementary|isAncestorOf|Shelly>Kyle|isAncestorOf|Shelly', 'transitive', 'transitive', 'Kyle|isAncestorOf|Shelly', 'Kyle|isAncestorOf|SouthParkElementary', 'SouthParkElementary|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Marvin+Marvin|isAncestorOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Marvin+Marvin|isAncestorOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Marvin+Marvin|isAncestorOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Marvin+Marvin|isAncestorOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Marvin+Marvin|isAncestorOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Randy+Randy|isAncestorOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isAncestorOf|Randy', 'Randy|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Randy+Randy|isAncestorOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isAncestorOf|Randy', 'Randy|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Randy+Randy|isAncestorOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isAncestorOf|Randy', 'Randy|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Randy+Randy|isAncestorOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isAncestorOf|Randy', 'Randy|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Randy+Randy|isAncestorOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isAncestorOf|Randy', 'Randy|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Sharon+Sharon|isAncestorOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Sharon+Sharon|isAncestorOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Sharon+Sharon|isAncestorOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Sharon+Sharon|isAncestorOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Sharon+Sharon|isAncestorOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isAncestorOf|Sharon', 'Sharon|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Stan+Stan|isAncestorOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isAncestorOf|Stan', 'Stan|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Stan+Stan|isAncestorOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isAncestorOf|Stan', 'Stan|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Stan+Stan|isAncestorOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isAncestorOf|Stan', 'Stan|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Stan+Stan|isAncestorOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isAncestorOf|Stan', 'Stan|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Stan+Stan|isAncestorOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isAncestorOf|Stan', 'Stan|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Shelly+Shelly|isAncestorOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Shelly+Shelly|isAncestorOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Shelly+Shelly|isAncestorOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Shelly+Shelly|isAncestorOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Shelly+Shelly|isAncestorOf|Kyle>SouthParkElementary|isAncestorOf|Kyle', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Kyle', 'SouthParkElementary|isAncestorOf|Shelly', 'Shelly|isAncestorOf|Kyle') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Kyle+Kyle|isAncestorOf|Marvin>SouthParkElementary|isAncestorOf|Marvin', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Marvin', 'SouthParkElementary|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Marvin') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Kyle+Kyle|isAncestorOf|Randy>SouthParkElementary|isAncestorOf|Randy', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Randy', 'SouthParkElementary|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Randy') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Kyle+Kyle|isAncestorOf|Sharon>SouthParkElementary|isAncestorOf|Sharon', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Sharon', 'SouthParkElementary|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Sharon') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Kyle+Kyle|isAncestorOf|Stan>SouthParkElementary|isAncestorOf|Stan', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Stan', 'SouthParkElementary|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Stan') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO firings (firing_id, kind, rule, target, first, second)
VALUES ('transitive:SouthParkElementary|isAncestorOf|Kyle+Kyle|isAncestorOf|Shelly>SouthParkElementary|isAncestorOf|Shelly', 'transitive', 'transitive', 'SouthParkElementary|isAncestorOf|Shelly', 'SouthParkElementary|isAncestorOf|Kyle', 'Kyle|isAncestorOf|Shelly') ON CONFLICT (firing_id) DO NOTHING;
INSERT INTO scenario_rule_settings (scenario_rule_setting_id, scenario, rule, is_enabled)
VALUES ('reset-original:subproperty', 'reset-original', 'subproperty', FALSE) ON CONFLICT (scenario_rule_setting_id) DO NOTHING;
INSERT INTO scenario_rule_settings (scenario_rule_setting_id, scenario, rule, is_enabled)
VALUES ('reset-original:transitive', 'reset-original', 'transitive', FALSE) ON CONFLICT (scenario_rule_setting_id) DO NOTHING;
INSERT INTO scenario_rule_settings (scenario_rule_setting_id, scenario, rule, is_enabled)
VALUES ('grade-example:subproperty', 'grade-example', 'subproperty', FALSE) ON CONFLICT (scenario_rule_setting_id) DO NOTHING;
INSERT INTO scenario_rule_settings (scenario_rule_setting_id, scenario, rule, is_enabled)
VALUES ('grade-example:transitive', 'grade-example', 'transitive', FALSE) ON CONFLICT (scenario_rule_setting_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('admin-intro', 'Every table of the rulebook, the ontology''s own first. Edit a stored value and the explainer follows at once, on every engine. Computed values are read-only: they come from the engine. Save keeps the rows as the next version.') ON CONFLICT (page_text_id) DO UPDATE SET text = EXCLUDED.text;
INSERT INTO page_texts (page_text_id, text)
VALUES ('admin-ontology-tables', 'The ontology') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('admin-other-tables', 'Behind the page ({count} tables)') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('admin-meta-tables', 'Meta tables ({count})') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('concepts-role-attributes', 'One row per table (ERBTables) and one per field (ERBFields), as the platform''s Schema module keeps them. On the row of a class, a property or a column that is a property is what its fields cannot say: its label, its wording on the page, whether it is symmetric or transitive, its inverse, the properties it is a kind of, its chain and its disjoint properties. The other columns follow the table or field the row is about.') ON CONFLICT (page_text_id) DO UPDATE SET text = EXCLUDED.text;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-computed', 'Show computed fields and values too') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-stored-only', 'Shown here: the stored fields and rows. {count} computed fields, and the copies of their values the file carries, are folded away.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-folded', '{count} computed fields, folded') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-tables', 'Show the tables behind the page too') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-table-folded', '{fields} fields and {rows} rows, folded') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('jsonfile-behind-folded', 'The {count} tables behind the page are one line each: pick one under Go to and it opens.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('hood-line', '{stated} facts in effect · {conclusions} conclusions · {consistent} · {complete}') ON CONFLICT (page_text_id) DO UPDATE SET text = EXCLUDED.text;
INSERT INTO page_texts (page_text_id, text)
VALUES ('hood-complete', 'nothing left to conclude') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('hood-incomplete', '{count} more to conclude') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('incomplete-note', 'The rules that are switched on conclude {count} more facts than this page shows: every rule is applied {rounds} times over, and these need more. What is shown is right; the list is not finished.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('rules-added-note', 'Two more rules, added by this rebuild. Her page has the five above.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('focus-descendants', 'descendants') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('bar-reasoner', 'Ask HermiT') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('reasoner-button', 'Write this ontology as OWL, hand it to the HermiT reasoner, and hold what it concludes against what this page concludes') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-running', 'Asking HermiT…') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-agree', 'HermiT, a description-logic reasoner, read this ontology as OWL and concludes what this page concludes: the same {facts} facts hold.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-agree-contradiction', 'HermiT read this ontology as OWL and finds it inconsistent: the contradiction this page shows.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-differ-contradiction', 'HermiT finds this ontology inconsistent, and this page shows no contradiction.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-differ-consistent', 'This page shows a contradiction, and HermiT finds the ontology consistent.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-differ', 'HermiT and this page differ on {count} facts. Only HermiT: {reasoner}. Only here: {here}.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-pending', 'HermiT concludes {count} more, the ones this page says are still to come ({facts}).') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-self', 'HermiT also concludes {count} links from a thing to itself ({facts}). Her page’s reasoner never concludes one, so this page does not.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-after-self', 'And {count} more that may follow from those links ({facts}).') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-check-unavailable', 'HermiT could not be asked: {reason}') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-download', 'Download as OWL') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('concepts-transitive', 'Transitive: carries along itself (an ancestor of an ancestor is an ancestor)') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('concepts-subproperty-of', 'A kind of (subproperty of)') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-import', 'Import OWL') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-imported', 'The ontology was read from the file: {rows} of its rows changed. Review them, then save or discard.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO page_texts (page_text_id, text)
VALUES ('owl-imported-same', 'The file says what the ontology already says: nothing changed.') ON CONFLICT (page_text_id) DO NOTHING;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('docs', 'Documentation in 16 languages', 'Every rule of the model in plain language, generated from the rulebook.', '/rulespeak/documentation.html', 'Read the documentation', 4, 'ontology') ON CONFLICT (rulebook_tool_id) DO UPDATE SET label = EXCLUDED.label, adds = EXCLUDED.adds, href = EXCLUDED.href, link_text = EXCLUDED.link_text, sort_order = EXCLUDED.sort_order, form = EXCLUDED.form;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('owl', 'OWL, both ways', 'The ontology as the OWL an ontologist opens: classes, properties with their axioms, the individuals, the facts in effect, and the links to schema.org, FOAF and RELATIONSHIP. Download it as Turtle, import a Turtle file, or ask HermiT whether it concludes what this page concludes.', NULL, NULL, 8, 'ontology') ON CONFLICT (rulebook_tool_id) DO NOTHING;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('editor', 'Rulebook editor', 'The generated editor for tables, fields and formulas, with its own database and API. Its Save writes the rulebook file, and this app takes it in as the next version.', 'editor', 'Open the rulebook editor', 9, 'ontology') ON CONFLICT (rulebook_tool_id) DO UPDATE SET label = EXCLUDED.label, adds = EXCLUDED.adds, href = EXCLUDED.href, link_text = EXCLUDED.link_text, sort_order = EXCLUDED.sort_order, form = EXCLUDED.form;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('rulebook', 'The rulebook', 'One JSON file holds the whole model, one field or one row per line. Everything on this page is built from it.', '/file.html?form=ontology', 'Open the file', 10, 'ontology') ON CONFLICT (rulebook_tool_id) DO UPDATE SET label = EXCLUDED.label, adds = EXCLUDED.adds, href = EXCLUDED.href, link_text = EXCLUDED.link_text, sort_order = EXCLUDED.sort_order, form = EXCLUDED.form;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('concept-owl', 'OWL, both ways', 'The same ontology as OWL: download it as Turtle, import a Turtle file (it comes in as the matching change of these tables), or ask HermiT whether it concludes what the rules here conclude.', NULL, NULL, 8, 'concept') ON CONFLICT (rulebook_tool_id) DO NOTHING;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('concept-editor', 'Rulebook editor', 'The generated editor for tables, fields and formulas, opened on the concept rulebook, with its own database and API. Its Save writes the concept rulebook file, and this app takes it into the ontology as the next version.', 'editor', 'Open the concept rulebook editor', 9, 'concept') ON CONFLICT (rulebook_tool_id) DO UPDATE SET label = EXCLUDED.label, adds = EXCLUDED.adds, href = EXCLUDED.href, link_text = EXCLUDED.link_text, sort_order = EXCLUDED.sort_order, form = EXCLUDED.form;
INSERT INTO rulebook_tools (rulebook_tool_id, label, adds, href, link_text, sort_order, form)
VALUES ('concept-rulebook', 'The rulebook', 'One JSON file holds the concept rulebook, one field or one row per line. The build writes it from the rulebook, and so does Save.', '/file.html?form=concept', 'Open the file', 10, 'concept') ON CONFLICT (rulebook_tool_id) DO UPDATE SET label = EXCLUDED.label, adds = EXCLUDED.adds, href = EXCLUDED.href, link_text = EXCLUDED.link_text, sort_order = EXCLUDED.sort_order, form = EXCLUDED.form;

-- the new columns on rows the stage already has
UPDATE properties SET is_transitive = (property_id = 'isAncestorOf') WHERE is_transitive IS NULL;
UPDATE rules SET is_addition = (rule_id IN ('subproperty', 'transitive')) WHERE is_addition IS NULL;
UPDATE graphs SET rounds = 6 WHERE rounds IS NULL;
