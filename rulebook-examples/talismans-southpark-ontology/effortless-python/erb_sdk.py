"""
ERB SDK (GENERATED - DO NOT EDIT)
=================================
Generated from: effortless-rulebook/talisman-s-south-park-ontology-explainer-rulebook.json

A calc_<table>_<field>() function per calculated field, a
compute_<table>_fields(record) per table, and the table registry main.py
runs. Every formula is compiled; lookups and aggregations are compiled to
the specs in ERB_TABLES, which erb_runtime.erb_run computes over the whole
dataset. Nothing here parses a formula or reads the rulebook.
"""

import erb_runtime as _erb

# The ERB build parameters this SDK was generated under
# (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured.
ERB_BUILD_PARAMETERS = {'erbDateDiff': 'calendar', 'erbTimezone': 'UTC', 'erbDateTimeText': 'iso8601', 'erbBlankLogic': 'coerce', 'erbWholeNumber': 'by-field-type'}
_erb.configure(ERB_BUILD_PARAMETERS)


# =============================================================================
# __META__
# Project-level metadata. Transpiler-ignored name/value rows.
# =============================================================================

# Level 1

def calc___meta___name(meta_key):
    """
    Order 1. Mirrors MetaKey so the row is addressable by Name.
    
    Formula: ={{MetaKey}}
    """
    return meta_key


def compute___meta___fields(record: dict) -> dict:
    """
    Compute all calculated fields for __meta__.
    
    Project-level metadata. Transpiler-ignored name/value rows.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc___meta___name(result.get('meta_key'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# GRAPHS
# The explainer page as one graph: its wording variables and its totals.
# =============================================================================

# Level 1

def calc_graphs_name(label):
    """
    Order 1. Display name of the graph.
    
    Formula: ={{Label}}
    """
    return label

def calc_graphs_is_consistent(count_of_violations):
    """
    Order 19. True when no enabled disjointness rule is violated.
    
    Formula: ={{CountOfViolations}} = 0
    """
    return _erb.erb_eq(count_of_violations, 0)

def calc_graphs_is_complete(count_of_pending_conclusions):
    """
    Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail.
    
    Formula: ={{CountOfPendingConclusions}} = 0
    """
    return _erb.erb_eq(count_of_pending_conclusions, 0)

def calc_graphs_conclusions_message(count_of_conclusions, no_conclusions_text):
    """
    Order 19. The empty-state message for the conclusions panel, blank when there are conclusions.
    
    Formula: =IF({{CountOfConclusions}} = 0, {{NoConclusionsText}}, "")
    """
    return (no_conclusions_text if _erb.erb_bool3(_erb.erb_eq(count_of_conclusions, 0)) else '')

def calc_graphs_has_facts_to_add(count_of_facts_to_add):
    """
    Order 6. True while some listed fact can still be added.
    
    Formula: ={{CountOfFactsToAdd}} > 0
    """
    return _erb.erb_cmp(count_of_facts_to_add, '>', 0)

def calc_graphs_next_activation_seq(max_activation_seq):
    """
    Order 2. The activation number the next switched-on fact takes.
    
    Formula: ={{MaxActivationSeq}} + 1
    """
    return _erb.erb_integer(_erb.erb_add(max_activation_seq, 1))

def calc_graphs_next_listed_sort_order(max_listed_sort_order):
    """
    Order 3. The list position a newly added fact takes.
    
    Formula: ={{MaxListedSortOrder}} + 1
    """
    return _erb.erb_integer(_erb.erb_add(max_listed_sort_order, 1))

def calc_graphs_next_candidate_sort_order(max_sort_order):
    """
    Order 2. The sort order a new candidate fact, or a fact removed from the list, takes.
    
    Formula: ={{MaxSortOrder}} + 1
    """
    return _erb.erb_integer(_erb.erb_add(max_sort_order, 1))


def compute_graphs_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Graphs.
    
    The explainer page as one graph: its wording variables and its totals.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_graphs_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_consistent'] = calc_graphs_is_consistent(result.get('count_of_violations'))
    except Exception as _field_exc:
        result['is_consistent'] = None
        result.setdefault('_erb_errors', {})['is_consistent'] = str(_field_exc)
    try:
        result['is_complete'] = calc_graphs_is_complete(result.get('count_of_pending_conclusions'))
    except Exception as _field_exc:
        result['is_complete'] = None
        result.setdefault('_erb_errors', {})['is_complete'] = str(_field_exc)
    try:
        result['conclusions_message'] = calc_graphs_conclusions_message(result.get('count_of_conclusions'), result.get('no_conclusions_text'))
    except Exception as _field_exc:
        result['conclusions_message'] = None
        result.setdefault('_erb_errors', {})['conclusions_message'] = str(_field_exc)
    try:
        result['has_facts_to_add'] = calc_graphs_has_facts_to_add(result.get('count_of_facts_to_add'))
    except Exception as _field_exc:
        result['has_facts_to_add'] = None
        result.setdefault('_erb_errors', {})['has_facts_to_add'] = str(_field_exc)
    try:
        result['next_activation_seq'] = calc_graphs_next_activation_seq(result.get('max_activation_seq'))
    except Exception as _field_exc:
        result['next_activation_seq'] = None
        result.setdefault('_erb_errors', {})['next_activation_seq'] = str(_field_exc)
    try:
        result['next_listed_sort_order'] = calc_graphs_next_listed_sort_order(result.get('max_listed_sort_order'))
    except Exception as _field_exc:
        result['next_listed_sort_order'] = None
        result.setdefault('_erb_errors', {})['next_listed_sort_order'] = str(_field_exc)
    try:
        result['next_candidate_sort_order'] = calc_graphs_next_candidate_sort_order(result.get('max_sort_order'))
    except Exception as _field_exc:
        result['next_candidate_sort_order'] = None
        result.setdefault('_erb_errors', {})['next_candidate_sort_order'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'conclusions_message']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# RULES
# The rule switches: the five of her page, and the two this rebuild added (IsAddition).
# =============================================================================

# Level 1

def calc_rules_name(label):
    """
    Order 1. The rule's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_rules_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Rules.
    
    The rule switches: the five of her page, and the two this rebuild added (IsAddition).
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_rules_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FIRINGKINDS
# The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added.
# =============================================================================

# Level 1

def calc_firing_kinds_name(wording):
    """
    Order 1. The kind's wording.
    
    Formula: ={{Wording}}
    """
    return wording


def compute_firing_kinds_fields(record: dict) -> dict:
    """
    Compute all calculated fields for FiringKinds.
    
    The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_firing_kinds_name(result.get('wording'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# THINGS
# Every individual and class the page can draw.
# =============================================================================

# Level 1

def calc_things_name(label):
    """
    Order 1. The thing's name.
    
    Formula: ={{Label}}
    """
    return label

def calc_things_node_key(thing_id):
    """
    Order 1. The key the graph draws this thing under.
    
    Formula: ={{ThingId}}
    """
    return thing_id

def calc_things_is_in_graph(count_as_subject, count_as_object):
    """
    Order 18. True when the graph draws this thing.
    
    Formula: =OR({{CountAsSubject}} > 0, {{CountAsObject}} > 0)
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_cmp(count_as_subject, '>', 0)), _erb.erb_bool3(_erb.erb_cmp(count_as_object, '>', 0)))

def calc_things_node_kind(kind, count_as_place):
    """
    Order 18. How the graph draws the thing: a class, a place someone attends, or a person.
    
    Formula: =IF({{Kind}} = "", "", IF({{Kind}} = "class", "class", IF({{CountAsPlace}} > 0, "place", "person")))
    """
    return ('' if _erb.erb_bool3((kind is None or kind == "")) else ('class' if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'class')) else ('place' if _erb.erb_bool3(_erb.erb_cmp(count_as_place, '>', 0)) else 'person')))


def compute_things_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Things.
    
    Every individual and class the page can draw.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_things_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['node_key'] = calc_things_node_key(result.get('thing_id'))
    except Exception as _field_exc:
        result['node_key'] = None
        result.setdefault('_erb_errors', {})['node_key'] = str(_field_exc)
    try:
        result['is_in_graph'] = calc_things_is_in_graph(result.get('count_as_subject'), result.get('count_as_object'))
    except Exception as _field_exc:
        result['is_in_graph'] = None
        result.setdefault('_erb_errors', {})['is_in_graph'] = str(_field_exc)
    try:
        result['node_kind'] = calc_things_node_kind(result.get('kind'), result.get('count_as_place'))
    except Exception as _field_exc:
        result['node_kind'] = None
        result.setdefault('_erb_errors', {})['node_kind'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'node_key', 'node_kind']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PORTRAITS
# The page's Fandom portraits, including those for characters a reader may add.
# =============================================================================

# Level 1

def calc_portraits_name(display_name):
    """
    Order 1. The portrait's name.
    
    Formula: ={{DisplayName}}
    """
    return display_name


def compute_portraits_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Portraits.
    
    The page's Fandom portraits, including those for characters a reader may add.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_portraits_name(result.get('display_name'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PORTRAITALIASES
# The names a portrait answers to. A new thing whose name matches an alias gets that portrait.
# =============================================================================

# Level 1

def calc_portrait_aliases_name(portrait_alias_id):
    """
    Order 1. The alias.
    
    Formula: ={{PortraitAliasId}}
    """
    return portrait_alias_id


def compute_portrait_aliases_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PortraitAliases.
    
    The names a portrait answers to. A new thing whose name matches an alias gets that portrait.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_portrait_aliases_name(result.get('portrait_alias_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PROPERTIES
# The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild.
# =============================================================================

# Level 1

def calc_properties_name(label):
    """
    Order 1. The property's wording.
    
    Formula: ={{Label}}
    """
    return label


def compute_properties_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Properties.
    
    The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_properties_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PROPERTYAXIOMS
# Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows.
# =============================================================================

# Level 1

def calc_property_axioms_name(property_axiom_id):
    """
    Order 1. The axiom's key.
    
    Formula: ={{PropertyAxiomId}}
    """
    return property_axiom_id


def compute_property_axioms_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PropertyAxioms.
    
    Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_property_axioms_name(result.get('property_axiom_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STATEMENTS
# Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold.
# =============================================================================

# Level 1

def calc_statements_is_literal(object_thing):
    """
    Order 1. True when the object is a value rather than a thing.
    
    Formula: ={{ObjectThing}} = "" 
    """
    return (object_thing is None or object_thing == "")

def calc_statements_object_text(object_thing, object_value, object_label):
    """
    Order 2. The object's name or the value.
    
    Formula: =IF({{ObjectThing}} = "", {{ObjectValue}}, {{ObjectLabel}})
    """
    return (object_value if _erb.erb_bool3((object_thing is None or object_thing == "")) else object_label)

def calc_statements_words(subject_label, property_label, object_thing, literal_quote, object_value, literal_type_marker, property_datatype, object_label):
    """
    Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form.
    
    Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", IF({{ObjectThing}} = "", CONCAT({{LiteralQuote}}, {{ObjectValue}}, {{LiteralQuote}}, {{LiteralTypeMarker}}, {{PropertyDatatype}}), {{ObjectLabel}}))
    """
    return (_erb.erb_text(subject_label) + ' ' + _erb.erb_text(property_label) + ' ' + _erb.erb_text(((_erb.erb_text(literal_quote) + _erb.erb_text(object_value) + _erb.erb_text(literal_quote) + _erb.erb_text(literal_type_marker) + _erb.erb_text(property_datatype)) if _erb.erb_bool3((object_thing is None or object_thing == "")) else object_label)))

def calc_statements_source(is_built_in, built_in_source_text, user_source_text):
    """
    Order 2. Where a listed fact came from.
    
    Formula: =IF({{IsBuiltIn}}, {{BuiltInSourceText}}, {{UserSourceText}})
    """
    return (built_in_source_text if (is_built_in is True) else user_source_text)

def calc_statements_subject_property_key(subject, property):
    """
    Order 1. Groups the values one subject has for one property.
    
    Formula: =CONCAT({{Subject}}, "|", {{Property}})
    """
    return (_erb.erb_text(subject) + '|' + _erb.erb_text(property))

def calc_statements_is_in_effect_when_stated(activation_seq, property_has_one_current_value, latest_sibling_activation_seq):
    """
    Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version).
    
    Formula: =AND({{ActivationSeq}} > 0, OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}}))
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_cmp(_erb.erb_nullif(activation_seq), '>', 0)), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(property_has_one_current_value))), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(activation_seq), latest_sibling_activation_seq)))))

def calc_statements_is_in_effect(is_stated, property_is_out_of_ontology, property_has_one_current_value, activation_seq, latest_sibling_activation_seq):
    """
    Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line.
    
    Formula: =AND({{IsStated}}, NOT({{PropertyIsOutOfOntology}}), OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}}))
    """
    return _erb.erb_and((is_stated is True), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(property_is_out_of_ontology))), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(property_has_one_current_value))), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(activation_seq), latest_sibling_activation_seq)))))

def calc_statements_listed_unit(is_listed):
    """
    Order 1. 1 when the fact is in the fact list.
    
    Formula: =IF({{IsListed}}, 1, 0)
    """
    return _erb.erb_integer((1 if (is_listed is True) else 0))

def calc_statements_subject_node_key(subject):
    """
    Order 1. The graph node this fact starts from.
    
    Formula: ={{Subject}}
    """
    return subject

def calc_statements_object_node_key(object_thing, object_value, property_datatype):
    """
    Order 2. The graph node this fact points at: the thing, or one node per value and datatype.
    
    Formula: =IF({{ObjectThing}} = "", CONCAT("literal|", {{ObjectValue}}, "|", {{PropertyDatatype}}), {{ObjectThing}})
    """
    return (('literal|' + _erb.erb_text(object_value) + '|' + _erb.erb_text(property_datatype)) if _erb.erb_bool3((object_thing is None or object_thing == "")) else object_thing)

def calc_statements_object_node_kind(object_thing, object_thing_node_kind):
    """
    Order 20. How the graph draws the object: a value, a class, a place or a person.
    
    Formula: =IF({{ObjectThing}} = "", "value", {{ObjectThingNodeKind}})
    """
    return ('value' if _erb.erb_bool3((object_thing is None or object_thing == "")) else object_thing_node_kind)

def calc_statements_is_in_contradiction(count_of_violations_as_first, count_of_violations_as_second):
    """
    Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour.
    
    Formula: =OR({{CountOfViolationsAsFirst}} > 0, {{CountOfViolationsAsSecond}} > 0)
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_cmp(count_of_violations_as_first, '>', 0)), _erb.erb_bool3(_erb.erb_cmp(count_of_violations_as_second, '>', 0)))

def calc_statements_pending_unit(count_of_pending_firings):
    """
    Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it.
    
    Formula: =IF({{CountOfPendingFirings}} > 0, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_cmp(count_of_pending_firings, '>', 0)) else 0))

# Level 2

def calc_statements_name(subject_label, property_label, object_text):
    """
    Order 3. The fact in words.
    
    Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", {{ObjectText}})
    """
    return (_erb.erb_text(subject_label) + ' ' + _erb.erb_text(property_label) + ' ' + _erb.erb_text(object_text))

def calc_statements_in_effect_unit(is_in_effect):
    """
    Order 4. 1 when the fact is in effect.
    
    Formula: =IF({{IsInEffect}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(is_in_effect) else 0))

def calc_statements_listed_off_unit(is_listed, is_in_effect):
    """
    Order 4. 1 when the fact is listed but not in effect.
    
    Formula: =IF(AND({{IsListed}}, NOT({{IsInEffect}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and((is_listed is True), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(is_in_effect))))) else 0))

def calc_statements_holds_after_round1(is_in_effect, count_of_firings_in_round1):
    """
    Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound1}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(is_in_effect), _erb.erb_bool3(_erb.erb_cmp(count_of_firings_in_round1, '>', 0)))) else None)

def calc_statements_holds_after_round2(is_in_effect, count_of_firings_in_round2):
    """
    Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound2}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(is_in_effect), _erb.erb_bool3(_erb.erb_cmp(count_of_firings_in_round2, '>', 0)))) else None)

def calc_statements_holds(is_in_effect, count_of_firings_in_round3):
    """
    Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound3}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(is_in_effect), _erb.erb_bool3(_erb.erb_cmp(count_of_firings_in_round3, '>', 0)))) else None)

# Level 3

def calc_statements_is_next_to_add(listed_off_unit, sort_order, next_fact_sort_order):
    """
    Order 7. The fact the Add next fact button switches on.
    
    Formula: =AND({{ListedOffUnit}} = 1, {{SortOrder}} = {{NextFactSortOrder}})
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(listed_off_unit, 1)), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(sort_order), next_fact_sort_order)))

def calc_statements_is_conclusion(holds, is_in_effect):
    """
    Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE).
    
    Formula: =IF(AND({{Holds}}, NOT({{IsInEffect}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(is_in_effect))))) else None)

def calc_statements_holds_unit(holds):
    """
    Order 16. 1 when the fact holds.
    
    Formula: =IF({{Holds}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(holds) else 0))

def calc_statements_concluded_round(is_in_effect, holds_after_round1, holds_after_round2, holds):
    """
    Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known.
    
    Formula: =IF({{IsInEffect}}, 0, IF({{HoldsAfterRound1}}, 1, IF({{HoldsAfterRound2}}, 2, IF({{Holds}}, 3, 0))))
    """
    return _erb.erb_integer((0 if _erb.erb_bool3(is_in_effect) else (1 if _erb.erb_bool3(holds_after_round1) else (2 if _erb.erb_bool3(holds_after_round2) else (3 if _erb.erb_bool3(holds) else 0)))))

def calc_statements_ancestor_unit(holds, property):
    """
    Order 16. 1 for a holding ancestor link.
    
    Formula: =IF(AND({{Holds}}, {{Property}} = "isAncestorOf"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property), 'isAncestorOf')))) else 0))

def calc_statements_parent_unit(holds, property):
    """
    Order 16. 1 for a holding parent link.
    
    Formula: =IF(AND({{Holds}}, {{Property}} = "isParentOf"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property), 'isParentOf')))) else 0))

def calc_statements_grandparent_unit(holds, property):
    """
    Order 16. 1 for a holding grandparent link.
    
    Formula: =IF(AND({{Holds}}, {{Property}} = "isGrandparentOf"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property), 'isGrandparentOf')))) else 0))

def calc_statements_place_unit(holds, property):
    """
    Order 16. 1 for a holding attends link.
    
    Formula: =IF(AND({{Holds}}, {{Property}} = "attends"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property), 'attends')))) else 0))

# Level 4

def calc_statements_conclusion_unit(is_conclusion):
    """
    Order 17. 1 when the fact is a conclusion.
    
    Formula: =IF({{IsConclusion}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(is_conclusion) else 0))

def calc_statements_snap_position(is_in_effect, sort_order, first_round_one_order_key, holds, concluded_round):
    """
    Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round.
    
    Formula: =IF({{IsInEffect}}, {{SortOrder}}, IF({{FirstRoundOneOrderKey}} > 0, 100000 + {{FirstRoundOneOrderKey}}, IF({{Holds}}, ({{ConcludedRound}} * 1000000) + {{SortOrder}}, 0)))
    """
    return (sort_order if _erb.erb_bool3(is_in_effect) else (_erb.erb_add(100000, first_round_one_order_key) if _erb.erb_bool3(_erb.erb_cmp(first_round_one_order_key, '>', 0)) else (_erb.erb_add(_erb.erb_mul(concluded_round, 1000000), sort_order) if _erb.erb_bool3(holds) else 0)))


def compute_statements_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Statements.
    
    Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['is_literal'] = calc_statements_is_literal(result.get('object_thing'))
    except Exception as _field_exc:
        result['is_literal'] = None
        result.setdefault('_erb_errors', {})['is_literal'] = str(_field_exc)
    try:
        result['object_text'] = calc_statements_object_text(result.get('object_thing'), result.get('object_value'), result.get('object_label'))
    except Exception as _field_exc:
        result['object_text'] = None
        result.setdefault('_erb_errors', {})['object_text'] = str(_field_exc)
    try:
        result['words'] = calc_statements_words(result.get('subject_label'), result.get('property_label'), result.get('object_thing'), result.get('literal_quote'), result.get('object_value'), result.get('literal_type_marker'), result.get('property_datatype'), result.get('object_label'))
    except Exception as _field_exc:
        result['words'] = None
        result.setdefault('_erb_errors', {})['words'] = str(_field_exc)
    try:
        result['source'] = calc_statements_source(result.get('is_built_in'), result.get('built_in_source_text'), result.get('user_source_text'))
    except Exception as _field_exc:
        result['source'] = None
        result.setdefault('_erb_errors', {})['source'] = str(_field_exc)
    try:
        result['subject_property_key'] = calc_statements_subject_property_key(result.get('subject'), result.get('property'))
    except Exception as _field_exc:
        result['subject_property_key'] = None
        result.setdefault('_erb_errors', {})['subject_property_key'] = str(_field_exc)
    try:
        result['is_in_effect_when_stated'] = calc_statements_is_in_effect_when_stated(result.get('activation_seq'), result.get('property_has_one_current_value'), result.get('latest_sibling_activation_seq'))
    except Exception as _field_exc:
        result['is_in_effect_when_stated'] = None
        result.setdefault('_erb_errors', {})['is_in_effect_when_stated'] = str(_field_exc)
    try:
        result['is_in_effect'] = calc_statements_is_in_effect(result.get('is_stated'), result.get('property_is_out_of_ontology'), result.get('property_has_one_current_value'), result.get('activation_seq'), result.get('latest_sibling_activation_seq'))
    except Exception as _field_exc:
        result['is_in_effect'] = None
        result.setdefault('_erb_errors', {})['is_in_effect'] = str(_field_exc)
    try:
        result['listed_unit'] = calc_statements_listed_unit(result.get('is_listed'))
    except Exception as _field_exc:
        result['listed_unit'] = None
        result.setdefault('_erb_errors', {})['listed_unit'] = str(_field_exc)
    try:
        result['subject_node_key'] = calc_statements_subject_node_key(result.get('subject'))
    except Exception as _field_exc:
        result['subject_node_key'] = None
        result.setdefault('_erb_errors', {})['subject_node_key'] = str(_field_exc)
    try:
        result['object_node_key'] = calc_statements_object_node_key(result.get('object_thing'), result.get('object_value'), result.get('property_datatype'))
    except Exception as _field_exc:
        result['object_node_key'] = None
        result.setdefault('_erb_errors', {})['object_node_key'] = str(_field_exc)
    try:
        result['object_node_kind'] = calc_statements_object_node_kind(result.get('object_thing'), result.get('object_thing_node_kind'))
    except Exception as _field_exc:
        result['object_node_kind'] = None
        result.setdefault('_erb_errors', {})['object_node_kind'] = str(_field_exc)
    try:
        result['is_in_contradiction'] = calc_statements_is_in_contradiction(result.get('count_of_violations_as_first'), result.get('count_of_violations_as_second'))
    except Exception as _field_exc:
        result['is_in_contradiction'] = None
        result.setdefault('_erb_errors', {})['is_in_contradiction'] = str(_field_exc)
    try:
        result['pending_unit'] = calc_statements_pending_unit(result.get('count_of_pending_firings'))
    except Exception as _field_exc:
        result['pending_unit'] = None
        result.setdefault('_erb_errors', {})['pending_unit'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['name'] = calc_statements_name(result.get('subject_label'), result.get('property_label'), result.get('object_text'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['in_effect_unit'] = calc_statements_in_effect_unit(result.get('is_in_effect'))
    except Exception as _field_exc:
        result['in_effect_unit'] = None
        result.setdefault('_erb_errors', {})['in_effect_unit'] = str(_field_exc)
    try:
        result['listed_off_unit'] = calc_statements_listed_off_unit(result.get('is_listed'), result.get('is_in_effect'))
    except Exception as _field_exc:
        result['listed_off_unit'] = None
        result.setdefault('_erb_errors', {})['listed_off_unit'] = str(_field_exc)
    try:
        result['holds_after_round1'] = calc_statements_holds_after_round1(result.get('is_in_effect'), result.get('count_of_firings_in_round1'))
    except Exception as _field_exc:
        result['holds_after_round1'] = None
        result.setdefault('_erb_errors', {})['holds_after_round1'] = str(_field_exc)
    try:
        result['holds_after_round2'] = calc_statements_holds_after_round2(result.get('is_in_effect'), result.get('count_of_firings_in_round2'))
    except Exception as _field_exc:
        result['holds_after_round2'] = None
        result.setdefault('_erb_errors', {})['holds_after_round2'] = str(_field_exc)
    try:
        result['holds'] = calc_statements_holds(result.get('is_in_effect'), result.get('count_of_firings_in_round3'))
    except Exception as _field_exc:
        result['holds'] = None
        result.setdefault('_erb_errors', {})['holds'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_next_to_add'] = calc_statements_is_next_to_add(result.get('listed_off_unit'), result.get('sort_order'), result.get('next_fact_sort_order'))
    except Exception as _field_exc:
        result['is_next_to_add'] = None
        result.setdefault('_erb_errors', {})['is_next_to_add'] = str(_field_exc)
    try:
        result['is_conclusion'] = calc_statements_is_conclusion(result.get('holds'), result.get('is_in_effect'))
    except Exception as _field_exc:
        result['is_conclusion'] = None
        result.setdefault('_erb_errors', {})['is_conclusion'] = str(_field_exc)
    try:
        result['holds_unit'] = calc_statements_holds_unit(result.get('holds'))
    except Exception as _field_exc:
        result['holds_unit'] = None
        result.setdefault('_erb_errors', {})['holds_unit'] = str(_field_exc)
    try:
        result['concluded_round'] = calc_statements_concluded_round(result.get('is_in_effect'), result.get('holds_after_round1'), result.get('holds_after_round2'), result.get('holds'))
    except Exception as _field_exc:
        result['concluded_round'] = None
        result.setdefault('_erb_errors', {})['concluded_round'] = str(_field_exc)
    try:
        result['ancestor_unit'] = calc_statements_ancestor_unit(result.get('holds'), result.get('property'))
    except Exception as _field_exc:
        result['ancestor_unit'] = None
        result.setdefault('_erb_errors', {})['ancestor_unit'] = str(_field_exc)
    try:
        result['parent_unit'] = calc_statements_parent_unit(result.get('holds'), result.get('property'))
    except Exception as _field_exc:
        result['parent_unit'] = None
        result.setdefault('_erb_errors', {})['parent_unit'] = str(_field_exc)
    try:
        result['grandparent_unit'] = calc_statements_grandparent_unit(result.get('holds'), result.get('property'))
    except Exception as _field_exc:
        result['grandparent_unit'] = None
        result.setdefault('_erb_errors', {})['grandparent_unit'] = str(_field_exc)
    try:
        result['place_unit'] = calc_statements_place_unit(result.get('holds'), result.get('property'))
    except Exception as _field_exc:
        result['place_unit'] = None
        result.setdefault('_erb_errors', {})['place_unit'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['conclusion_unit'] = calc_statements_conclusion_unit(result.get('is_conclusion'))
    except Exception as _field_exc:
        result['conclusion_unit'] = None
        result.setdefault('_erb_errors', {})['conclusion_unit'] = str(_field_exc)
    try:
        result['snap_position'] = calc_statements_snap_position(result.get('is_in_effect'), result.get('sort_order'), result.get('first_round_one_order_key'), result.get('holds'), result.get('concluded_round'))
    except Exception as _field_exc:
        result['snap_position'] = None
        result.setdefault('_erb_errors', {})['snap_position'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['object_text', 'name', 'words', 'source', 'subject_property_key', 'subject_node_key', 'object_node_key', 'object_node_kind']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FIRINGS
# Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in.
# =============================================================================

# Level 1

def calc_firings_applies(rule_enabled, target_property_is_out_of_ontology):
    """
    Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off).
    
    Formula: =AND({{RuleEnabled}}, NOT({{TargetPropertyIsOutOfOntology}}))
    """
    return _erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(target_property_is_out_of_ontology))))

def calc_firings_round_one_order_key(first_sort_order, kind_sort_order):
    """
    Order 2. For a one-premise application: its place in the reasoner's first round.
    
    Formula: =({{FirstSortOrder}} * 10) + {{KindSortOrder}}
    """
    return _erb.erb_add(_erb.erb_mul(first_sort_order, 10), kind_sort_order)

def calc_firings_name(firing_id):
    """
    Order 1. The application's key.
    
    Formula: ={{FiringId}}
    """
    return firing_id

# Level 2

def calc_firings_fired_in_round1_unit(applies, first_is_in_effect, second, second_is_in_effect):
    """
    Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round.
    
    Formula: =IF(AND({{Applies}}, {{FirstIsInEffect}}, OR({{Second}} = "", {{SecondIsInEffect}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(applies), _erb.erb_bool3(first_is_in_effect), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3((second is None or second == "")), _erb.erb_bool3(second_is_in_effect))))) else 0))

def calc_firings_fired_in_round2_unit(applies, first_holds_after_round1, second, second_holds_after_round1):
    """
    Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round.
    
    Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound1}}, OR({{Second}} = "", {{SecondHoldsAfterRound1}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(applies), _erb.erb_bool3(first_holds_after_round1), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3((second is None or second == "")), _erb.erb_bool3(second_holds_after_round1))))) else 0))

def calc_firings_fired_in_round3_unit(applies, first_holds_after_round2, second, second_holds_after_round2):
    """
    Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round.
    
    Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound2}}, OR({{Second}} = "", {{SecondHoldsAfterRound2}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(applies), _erb.erb_bool3(first_holds_after_round2), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3((second is None or second == "")), _erb.erb_bool3(second_holds_after_round2))))) else 0))

def calc_firings_pending_unit(applies, first_holds, second, second_holds, target_holds):
    """
    Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it.
    
    Formula: =IF(AND({{Applies}}, {{FirstHolds}}, OR({{Second}} = "", {{SecondHolds}}), NOT({{TargetHolds}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(applies), _erb.erb_bool3(first_holds), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3((second is None or second == "")), _erb.erb_bool3(second_holds))), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(target_holds))))) else 0))

# Level 3

def calc_firings_round_one_single_fired_unit(fired_in_round1_unit, second):
    """
    Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round.
    
    Formula: =IF(AND({{FiredInRound1Unit}} = 1, {{Second}} = ""), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(_erb.erb_eq(fired_in_round1_unit, 1)), _erb.erb_bool3((second is None or second == "")))) else 0))

def calc_firings_fired_unit(fired_in_round3_unit):
    """
    Order 14. 1 when this application fires in one of the three rounds.
    
    Formula: ={{FiredInRound3Unit}}
    """
    return _erb.erb_integer(fired_in_round3_unit)

def calc_firings_round(fired_in_round1_unit, fired_in_round2_unit, fired_in_round3_unit):
    """
    Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire.
    
    Formula: =IF({{FiredInRound1Unit}} = 1, 1, IF({{FiredInRound2Unit}} = 1, 2, IF({{FiredInRound3Unit}} = 1, 3, 0)))
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_eq(fired_in_round1_unit, 1)) else (2 if _erb.erb_bool3(_erb.erb_eq(fired_in_round2_unit, 1)) else (3 if _erb.erb_bool3(_erb.erb_eq(fired_in_round3_unit, 1)) else 0))))

# Level 4

def calc_firings_order_key(round, first_snap_position, kind_sort_order, second, second_snap_position):
    """
    Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise.
    
    Formula: =({{Round}} * 1000000000000000) + ({{FirstSnapPosition}} * 100000000) + ({{KindSortOrder}} * 10000000) + IF({{Second}} = "", 0, {{SecondSnapPosition}})
    """
    return _erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_mul(round, 1000000000000000), _erb.erb_mul(first_snap_position, 100000000)), _erb.erb_mul(kind_sort_order, 10000000)), (0 if _erb.erb_bool3((second is None or second == "")) else second_snap_position))

# Level 5

def calc_firings_is_chosen(fired_unit, target_is_conclusion, order_key, target_first_fired_order_key):
    """
    Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order.
    
    Formula: =AND({{FiredUnit}} = 1, {{TargetIsConclusion}}, {{OrderKey}} = {{TargetFirstFiredOrderKey}})
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(fired_unit, 1)), _erb.erb_bool3(target_is_conclusion), _erb.erb_bool3(_erb.erb_eq(order_key, target_first_fired_order_key)))

# Level 6

def calc_firings_card_text(is_chosen, kind_wording, first_words, kind, second_words, first_property, first_property_domain_class, first_property_range_class, target_property):
    """
    Order 23. The conclusion card's provenance line, in the page's wording.
    
    Formula: =IF({{IsChosen}}, CONCAT("Worked out by the ", {{KindWording}}, " from “", {{FirstWords}}, "”", IF(OR({{Kind}} = "chain", {{Kind}} = "transitive"), CONCAT(" and “", {{SecondWords}}, "”"), IF({{Kind}} = "domain", CONCAT(" and “", {{FirstProperty}}, " has domain ", {{FirstPropertyDomainClass}}, "”"), IF({{Kind}} = "range", CONCAT(" and “", {{FirstProperty}}, " has range ", {{FirstPropertyRangeClass}}, "”"), IF({{Kind}} = "subproperty", CONCAT(" and “", {{FirstProperty}}, " is a subproperty of ", {{TargetProperty}}, "”"), "")))), "."), "")
    """
    return (('Worked out by the ' + _erb.erb_text(kind_wording) + ' from “' + _erb.erb_text(first_words) + '”' + _erb.erb_text(((' and “' + _erb.erb_text(second_words) + '”') if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'chain')), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'transitive')))) else ((' and “' + _erb.erb_text(first_property) + ' has domain ' + _erb.erb_text(first_property_domain_class) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'domain')) else ((' and “' + _erb.erb_text(first_property) + ' has range ' + _erb.erb_text(first_property_range_class) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'range')) else ((' and “' + _erb.erb_text(first_property) + ' is a subproperty of ' + _erb.erb_text(target_property) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'subproperty')) else ''))))) + '.') if _erb.erb_bool3(is_chosen) else '')


def compute_firings_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Firings.
    
    Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['applies'] = calc_firings_applies(result.get('rule_enabled'), result.get('target_property_is_out_of_ontology'))
    except Exception as _field_exc:
        result['applies'] = None
        result.setdefault('_erb_errors', {})['applies'] = str(_field_exc)
    try:
        result['round_one_order_key'] = calc_firings_round_one_order_key(result.get('first_sort_order'), result.get('kind_sort_order'))
    except Exception as _field_exc:
        result['round_one_order_key'] = None
        result.setdefault('_erb_errors', {})['round_one_order_key'] = str(_field_exc)
    try:
        result['name'] = calc_firings_name(result.get('firing_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['fired_in_round1_unit'] = calc_firings_fired_in_round1_unit(result.get('applies'), result.get('first_is_in_effect'), result.get('second'), result.get('second_is_in_effect'))
    except Exception as _field_exc:
        result['fired_in_round1_unit'] = None
        result.setdefault('_erb_errors', {})['fired_in_round1_unit'] = str(_field_exc)
    try:
        result['fired_in_round2_unit'] = calc_firings_fired_in_round2_unit(result.get('applies'), result.get('first_holds_after_round1'), result.get('second'), result.get('second_holds_after_round1'))
    except Exception as _field_exc:
        result['fired_in_round2_unit'] = None
        result.setdefault('_erb_errors', {})['fired_in_round2_unit'] = str(_field_exc)
    try:
        result['fired_in_round3_unit'] = calc_firings_fired_in_round3_unit(result.get('applies'), result.get('first_holds_after_round2'), result.get('second'), result.get('second_holds_after_round2'))
    except Exception as _field_exc:
        result['fired_in_round3_unit'] = None
        result.setdefault('_erb_errors', {})['fired_in_round3_unit'] = str(_field_exc)
    try:
        result['pending_unit'] = calc_firings_pending_unit(result.get('applies'), result.get('first_holds'), result.get('second'), result.get('second_holds'), result.get('target_holds'))
    except Exception as _field_exc:
        result['pending_unit'] = None
        result.setdefault('_erb_errors', {})['pending_unit'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['round_one_single_fired_unit'] = calc_firings_round_one_single_fired_unit(result.get('fired_in_round1_unit'), result.get('second'))
    except Exception as _field_exc:
        result['round_one_single_fired_unit'] = None
        result.setdefault('_erb_errors', {})['round_one_single_fired_unit'] = str(_field_exc)
    try:
        result['fired_unit'] = calc_firings_fired_unit(result.get('fired_in_round3_unit'))
    except Exception as _field_exc:
        result['fired_unit'] = None
        result.setdefault('_erb_errors', {})['fired_unit'] = str(_field_exc)
    try:
        result['round'] = calc_firings_round(result.get('fired_in_round1_unit'), result.get('fired_in_round2_unit'), result.get('fired_in_round3_unit'))
    except Exception as _field_exc:
        result['round'] = None
        result.setdefault('_erb_errors', {})['round'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['order_key'] = calc_firings_order_key(result.get('round'), result.get('first_snap_position'), result.get('kind_sort_order'), result.get('second'), result.get('second_snap_position'))
    except Exception as _field_exc:
        result['order_key'] = None
        result.setdefault('_erb_errors', {})['order_key'] = str(_field_exc)

    # Level 5 calculations
    try:
        result['is_chosen'] = calc_firings_is_chosen(result.get('fired_unit'), result.get('target_is_conclusion'), result.get('order_key'), result.get('target_first_fired_order_key'))
    except Exception as _field_exc:
        result['is_chosen'] = None
        result.setdefault('_erb_errors', {})['is_chosen'] = str(_field_exc)

    # Level 6 calculations
    try:
        result['card_text'] = calc_firings_card_text(result.get('is_chosen'), result.get('kind_wording'), result.get('first_words'), result.get('kind'), result.get('second_words'), result.get('first_property'), result.get('first_property_domain_class'), result.get('first_property_range_class'), result.get('target_property'))
    except Exception as _field_exc:
        result['card_text'] = None
        result.setdefault('_erb_errors', {})['card_text'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['card_text', 'name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# DISJOINTCHECKS
# Every pair the disjointness rule watches: the same two people linked by two disjoint properties.
# =============================================================================

# Level 1

def calc_disjoint_checks_violation_unit(rule_enabled, first_holds, second_holds):
    """
    Order 17. 1 when both links hold.
    
    Formula: =IF(AND({{RuleEnabled}}, {{FirstHolds}}, {{SecondHolds}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(first_holds), _erb.erb_bool3(second_holds))) else 0))

def calc_disjoint_checks_name(disjoint_check_id):
    """
    Order 1. The check's key.
    
    Formula: ={{DisjointCheckId}}
    """
    return disjoint_check_id

# Level 2

def calc_disjoint_checks_alarm_text(violation_unit, subject_label, object_label):
    """
    Order 18. The page's contradiction alert, blank when there is none.
    
    Formula: =IF({{ViolationUnit}} = 1, CONCAT("Contradiction found. ", {{SubjectLabel}}, " is recorded as both parent and spouse of ", {{ObjectLabel}}, ". Check those facts and the selected disjoint rule."), "")
    """
    return (('Contradiction found. ' + _erb.erb_text(subject_label) + ' is recorded as both parent and spouse of ' + _erb.erb_text(object_label) + '. Check those facts and the selected disjoint rule.') if _erb.erb_bool3(_erb.erb_eq(violation_unit, 1)) else '')


def compute_disjoint_checks_fields(record: dict) -> dict:
    """
    Compute all calculated fields for DisjointChecks.
    
    Every pair the disjointness rule watches: the same two people linked by two disjoint properties.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['violation_unit'] = calc_disjoint_checks_violation_unit(result.get('rule_enabled'), result.get('first_holds'), result.get('second_holds'))
    except Exception as _field_exc:
        result['violation_unit'] = None
        result.setdefault('_erb_errors', {})['violation_unit'] = str(_field_exc)
    try:
        result['name'] = calc_disjoint_checks_name(result.get('disjoint_check_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['alarm_text'] = calc_disjoint_checks_alarm_text(result.get('violation_unit'), result.get('subject_label'), result.get('object_label'))
    except Exception as _field_exc:
        result['alarm_text'] = None
        result.setdefault('_erb_errors', {})['alarm_text'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['alarm_text', 'name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# VOCABULARIES
# The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none.
# =============================================================================

# Level 1

def calc_vocabularies_name(label):
    """
    Order 1. The vocabulary's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_vocabularies_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Vocabularies.
    
    The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_vocabularies_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# VOCABULARYLINKS
# How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL.
# =============================================================================

# Level 1

def calc_vocabulary_links_curie(vocabulary, local_name):
    """
    Order 1. The outside term as prefix:name.
    
    Formula: =CONCAT({{Vocabulary}}, ":", {{LocalName}})
    """
    return (_erb.erb_text(vocabulary) + ':' + _erb.erb_text(local_name))

def calc_vocabulary_links_term_label(thing, property_label, thing_label):
    """
    Order 2. The name of the thing or property the link is about.
    
    Formula: =IF({{Thing}} = "", {{PropertyLabel}}, {{ThingLabel}})
    """
    return (property_label if _erb.erb_bool3((thing is None or thing == "")) else thing_label)

# Level 2

def calc_vocabulary_links_name(term_label, relation, curie):
    """
    Order 3. The link in words.
    
    Formula: =CONCAT({{TermLabel}}, " ", {{Relation}}, " ", {{Curie}})
    """
    return (_erb.erb_text(term_label) + ' ' + _erb.erb_text(relation) + ' ' + _erb.erb_text(curie))


def compute_vocabulary_links_fields(record: dict) -> dict:
    """
    Compute all calculated fields for VocabularyLinks.
    
    How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['curie'] = calc_vocabulary_links_curie(result.get('vocabulary'), result.get('local_name'))
    except Exception as _field_exc:
        result['curie'] = None
        result.setdefault('_erb_errors', {})['curie'] = str(_field_exc)
    try:
        result['term_label'] = calc_vocabulary_links_term_label(result.get('thing'), result.get('property_label'), result.get('thing_label'))
    except Exception as _field_exc:
        result['term_label'] = None
        result.setdefault('_erb_errors', {})['term_label'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['name'] = calc_vocabulary_links_name(result.get('term_label'), result.get('relation'), result.get('curie'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['curie', 'term_label', 'name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# COMPETENCYQUESTIONS
# Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world.
# =============================================================================


def compute_competency_questions_fields(record: dict) -> dict:
    """
    Compute all calculated fields for CompetencyQuestions.
    
    Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world.
    """
    result = dict(record)

    return result

# =============================================================================
# SCENARIOS
# The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order.
# =============================================================================

# Level 1

def calc_scenarios_name(label):
    """
    Order 1. The button's text.
    
    Formula: ={{Label}}
    """
    return label

def calc_scenarios_is_available(fact_baseline, graph_has_facts_to_add):
    """
    Order 8. False only for Add next fact once every listed fact is in effect.
    
    Formula: =OR({{FactBaseline}} <> "next", {{GraphHasFactsToAdd}})
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_ne(_erb.erb_nullif(fact_baseline), 'next')), _erb.erb_bool3(graph_has_facts_to_add))


def compute_scenarios_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Scenarios.
    
    The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_scenarios_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_available'] = calc_scenarios_is_available(result.get('fact_baseline'), result.get('graph_has_facts_to_add'))
    except Exception as _field_exc:
        result['is_available'] = None
        result.setdefault('_erb_errors', {})['is_available'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCENARIOFACTCHANGES
# Fact changes a button makes after its baseline. A blank object key matches every listed value of the property.
# =============================================================================

# Level 1

def calc_scenario_fact_changes_name(scenario_fact_change_id):
    """
    Order 1. The change's key.
    
    Formula: ={{ScenarioFactChangeId}}
    """
    return scenario_fact_change_id


def compute_scenario_fact_changes_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ScenarioFactChanges.
    
    Fact changes a button makes after its baseline. A blank object key matches every listed value of the property.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_scenario_fact_changes_name(result.get('scenario_fact_change_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCENARIORULESETTINGS
# Rule switches a button sets.
# =============================================================================

# Level 1

def calc_scenario_rule_settings_name(scenario_rule_setting_id):
    """
    Order 1. The setting's key.
    
    Formula: ={{ScenarioRuleSettingId}}
    """
    return scenario_rule_setting_id


def compute_scenario_rule_settings_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ScenarioRuleSettings.
    
    Rule switches a button sets.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_scenario_rule_settings_name(result.get('scenario_rule_setting_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCENARIOPICKS
# What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here.
# =============================================================================

# Level 1

def calc_scenario_picks_name(scenario_pick_id):
    """
    Order 1. The row's key.
    
    Formula: ={{ScenarioPickId}}
    """
    return scenario_pick_id


def compute_scenario_picks_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ScenarioPicks.
    
    What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_scenario_picks_name(result.get('scenario_pick_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCENARIODEPARTURES
# An individual who leaves the town when a scenario runs.
# =============================================================================

# Level 1

def calc_scenario_departures_name(scenario_departure_id):
    """
    Order 1. The row's key.
    
    Formula: ={{ScenarioDepartureId}}
    """
    return scenario_departure_id


def compute_scenario_departures_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ScenarioDepartures.
    
    An individual who leaves the town when a scenario runs.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_scenario_departures_name(result.get('scenario_departure_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# NODELAYOUTS
# Node positions in the graph's 380 by 480 drawing, one set per layout.
# =============================================================================

# Level 1

def calc_node_layouts_name(node_layout_id):
    """
    Order 1. The position's key.
    
    Formula: ={{NodeLayoutId}}
    """
    return node_layout_id


def compute_node_layouts_fields(record: dict) -> dict:
    """
    Compute all calculated fields for NodeLayouts.
    
    Node positions in the graph's 380 by 480 drawing, one set per layout.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_node_layouts_name(result.get('node_layout_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# LAYOUTSLOTS
# Places for nodes no layout positions, used in turn.
# =============================================================================

# Level 1

def calc_layout_slots_name(layout_slot_id):
    """
    Order 1. The slot's key.
    
    Formula: ={{LayoutSlotId}}
    """
    return layout_slot_id


def compute_layout_slots_fields(record: dict) -> dict:
    """
    Compute all calculated fields for LayoutSlots.
    
    Places for nodes no layout positions, used in turn.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_layout_slots_name(result.get('layout_slot_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PAGETEXTS
# The page's wording, one row per string. {name}-style placeholders are filled by the page.
# =============================================================================

# Level 1

def calc_page_texts_name(page_text_id):
    """
    Order 1. The string's key.
    
    Formula: ={{PageTextId}}
    """
    return page_text_id


def compute_page_texts_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PageTexts.
    
    The page's wording, one row per string. {name}-style placeholders are filled by the page.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_page_texts_name(result.get('page_text_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ENGINES
# The execution engines the page can be computed by. Each is a build output of this rulebook.
# =============================================================================

# Level 1

def calc_engines_name(label):
    """
    Order 1. The engine's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_engines_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Engines.
    
    The execution engines the page can be computed by. Each is a build output of this rulebook.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_engines_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# RULEBOOKTOOLS
# What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools.
# =============================================================================

# Level 1

def calc_rulebook_tools_name(label):
    """
    Order 1. The tool's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_rulebook_tools_fields(record: dict) -> dict:
    """
    Compute all calculated fields for RulebookTools.
    
    What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_rulebook_tools_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STOPS
# The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right.
# =============================================================================

# Level 1

def calc_stops_name(label):
    """
    Order 1. The stop's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_stops_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Stops.
    
    The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_stops_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# RULEBOOKVERSIONS
# The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1.
# =============================================================================

# Level 1

def calc_rulebook_versions_name(number):
    """
    Order 1. The version as the Versions page names it.
    
    Formula: =CONCAT("v", {{Number}})
    """
    return ('v' + _erb.erb_text(number))


def compute_rulebook_versions_fields(record: dict) -> dict:
    """
    Compute all calculated fields for RulebookVersions.
    
    The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_rulebook_versions_name(result.get('number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# RULEBOOKEDITS
# The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out.
# =============================================================================

# Level 1

def calc_rulebook_edits_name(table_name, row_key):
    """
    Order 1. The row as the list of edits names it.
    
    Formula: =CONCAT({{TableName}}, " ", {{RowKey}})
    """
    return (_erb.erb_text(table_name) + ' ' + _erb.erb_text(row_key))


def compute_rulebook_edits_fields(record: dict) -> dict:
    """
    Compute all calculated fields for RulebookEdits.
    
    The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_rulebook_edits_name(result.get('table_name'), result.get('row_key'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBTABLES
# One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names.
# =============================================================================


def compute_erb_tables_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBTables.
    
    One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBFIELDS
# One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows.
# =============================================================================


def compute_erb_fields_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBFields.
    
    One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBROLES
# A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views.
# =============================================================================


def compute_erb_roles_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBRoles.
    
    A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBUSERS
# The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id.
# =============================================================================


def compute_erb_users_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBUsers.
    
    The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBROLETABLEPERMISSIONS
# A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults.
# =============================================================================


def compute_erb_role_table_permissions_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBRoleTablePermissions.
    
    A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBROLEFIELDPERMISSIONS
# A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose.
# =============================================================================


def compute_erb_role_field_permissions_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBRoleFieldPermissions.
    
    A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBCONTEXTVARIABLES
# The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role.
# =============================================================================


def compute_erb_context_variables_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBContextVariables.
    
    The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBPACKAGES
# The commercial packages work is sold in. Every epic and feature routes to one package.
# =============================================================================


def compute_erb_packages_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBPackages.
    
    The commercial packages work is sold in. Every epic and feature routes to one package.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBEPICS
# The large themes user stories are grouped under. Each epic belongs to one package.
# =============================================================================


def compute_erb_epics_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBEpics.
    
    The large themes user stories are grouped under. Each epic belongs to one package.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBFEATURES
# A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package.
# =============================================================================


def compute_erb_features_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBFeatures.
    
    A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBEFFORTCLASSES
# Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3.
# =============================================================================


def compute_erb_effort_classes_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBEffortClasses.
    
    Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBDELIVERYDISCIPLINES
# How every quoted price divides across kinds of work. The client-visible shares must sum to 100.
# =============================================================================


def compute_erb_delivery_disciplines_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBDeliveryDisciplines.
    
    How every quoted price divides across kinds of work. The client-visible shares must sum to 100.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBBUILDPHASES
# The phases work is scheduled and priced in. Exactly one phase is the current bid.
# =============================================================================


def compute_erb_build_phases_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBBuildPhases.
    
    The phases work is scheduled and priced in. Exactly one phase is the current bid.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBUSERSTORIES
# The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class.
# =============================================================================


def compute_erb_user_stories_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBUserStories.
    
    The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBACCEPTANCECRITERIA
# What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger.
# =============================================================================


def compute_erb_acceptance_criteria_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBAcceptanceCriteria.
    
    What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBPROPOSALSECTIONS
# Your own prose for the proposal, keyed by section. A meta table that drives the document only.
# =============================================================================


def compute_erb_proposal_sections_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBProposalSections.
    
    Your own prose for the proposal, keyed by section. A meta table that drives the document only.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBSTATUSSNAPSHOTS
# The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only.
# =============================================================================


def compute_erb_status_snapshots_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBStatusSnapshots.
    
    The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBSTORYDEPENDENCIES
# One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent.
# =============================================================================


def compute_erb_story_dependencies_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBStoryDependencies.
    
    One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBPROPOSALLINES
# Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time.
# =============================================================================


def compute_erb_proposal_lines_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBProposalLines.
    
    Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time.
    """
    result = dict(record)

    return result

# =============================================================================
# ERBDISCOUNTTIERS
# Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted.
# =============================================================================


def compute_erb_discount_tiers_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBDiscountTiers.
    
    Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted.
    """
    result = dict(record)

    return result

# =============================================================================
# APPUSERS
# The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own.
# =============================================================================

# Level 1

def calc_app_users_name(display_name):
    """
    Order 1. Display label for this person.
    
    Formula: ={{DisplayName}}
    """
    return display_name


def compute_app_users_fields(record: dict) -> dict:
    """
    Compute all calculated fields for AppUsers.
    
    The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_app_users_name(result.get('display_name'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# APPROLES
# What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own.
# =============================================================================

# Level 1

def calc_app_roles_name(title):
    """
    Order 1. Display label for this role.
    
    Formula: ={{Title}}
    """
    return title


def compute_app_roles_fields(record: dict) -> dict:
    """
    Compute all calculated fields for AppRoles.
    
    What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_app_roles_name(result.get('title'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBCUSTOMIZATIONS
# SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL.
# =============================================================================


def compute_erb_customizations_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBCustomizations.
    
    SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL.
    """
    result = dict(record)

    return result

# =============================================================================
# TOWNS
# A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none.
# =============================================================================

# Level 1

def calc_towns_name(label):
    """
    Order 1. The town as it is named.
    
    Formula: ={{Label}}
    """
    return label


def compute_towns_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Towns.
    
    A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_towns_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result


# =============================================================================
# DISPATCHER
# =============================================================================

def compute_all_calculated_fields(record: dict, entity_name: str) -> dict:
    """Compute every calculated field of one record of the named entity
    (PascalCase or snake_case). Lookups and aggregations read other rows,
    so they are computed by erb_run over the whole dataset, not here."""
    compute = _ERB_COMPUTE_BY_NAME.get(entity_name)
    if compute is None:
        raise KeyError(
            f"compute_all_calculated_fields called with unknown entity {entity_name!r}. "
            f"Known entities: {sorted(_ERB_COMPUTE_BY_NAME)!r}.")
    return compute(record)


_ERB_COMPUTE_BY_NAME = {
    '__meta__': compute___meta___fields,
    'Graphs': compute_graphs_fields,
    'graphs': compute_graphs_fields,
    'Rules': compute_rules_fields,
    'rules': compute_rules_fields,
    'FiringKinds': compute_firing_kinds_fields,
    'firing_kinds': compute_firing_kinds_fields,
    'Things': compute_things_fields,
    'things': compute_things_fields,
    'Portraits': compute_portraits_fields,
    'portraits': compute_portraits_fields,
    'PortraitAliases': compute_portrait_aliases_fields,
    'portrait_aliases': compute_portrait_aliases_fields,
    'Properties': compute_properties_fields,
    'properties': compute_properties_fields,
    'PropertyAxioms': compute_property_axioms_fields,
    'property_axioms': compute_property_axioms_fields,
    'Statements': compute_statements_fields,
    'statements': compute_statements_fields,
    'Firings': compute_firings_fields,
    'firings': compute_firings_fields,
    'DisjointChecks': compute_disjoint_checks_fields,
    'disjoint_checks': compute_disjoint_checks_fields,
    'Vocabularies': compute_vocabularies_fields,
    'vocabularies': compute_vocabularies_fields,
    'VocabularyLinks': compute_vocabulary_links_fields,
    'vocabulary_links': compute_vocabulary_links_fields,
    'CompetencyQuestions': compute_competency_questions_fields,
    'competency_questions': compute_competency_questions_fields,
    'Scenarios': compute_scenarios_fields,
    'scenarios': compute_scenarios_fields,
    'ScenarioFactChanges': compute_scenario_fact_changes_fields,
    'scenario_fact_changes': compute_scenario_fact_changes_fields,
    'ScenarioRuleSettings': compute_scenario_rule_settings_fields,
    'scenario_rule_settings': compute_scenario_rule_settings_fields,
    'ScenarioPicks': compute_scenario_picks_fields,
    'scenario_picks': compute_scenario_picks_fields,
    'ScenarioDepartures': compute_scenario_departures_fields,
    'scenario_departures': compute_scenario_departures_fields,
    'NodeLayouts': compute_node_layouts_fields,
    'node_layouts': compute_node_layouts_fields,
    'LayoutSlots': compute_layout_slots_fields,
    'layout_slots': compute_layout_slots_fields,
    'PageTexts': compute_page_texts_fields,
    'page_texts': compute_page_texts_fields,
    'Engines': compute_engines_fields,
    'engines': compute_engines_fields,
    'RulebookTools': compute_rulebook_tools_fields,
    'rulebook_tools': compute_rulebook_tools_fields,
    'Stops': compute_stops_fields,
    'stops': compute_stops_fields,
    'RulebookVersions': compute_rulebook_versions_fields,
    'rulebook_versions': compute_rulebook_versions_fields,
    'RulebookEdits': compute_rulebook_edits_fields,
    'rulebook_edits': compute_rulebook_edits_fields,
    'ERBTables': compute_erb_tables_fields,
    'erb_tables': compute_erb_tables_fields,
    'ERBFields': compute_erb_fields_fields,
    'erb_fields': compute_erb_fields_fields,
    'ERBRoles': compute_erb_roles_fields,
    'erb_roles': compute_erb_roles_fields,
    'ERBUsers': compute_erb_users_fields,
    'erb_users': compute_erb_users_fields,
    'ERBRoleTablePermissions': compute_erb_role_table_permissions_fields,
    'erb_role_table_permissions': compute_erb_role_table_permissions_fields,
    'ERBRoleFieldPermissions': compute_erb_role_field_permissions_fields,
    'erb_role_field_permissions': compute_erb_role_field_permissions_fields,
    'ERBContextVariables': compute_erb_context_variables_fields,
    'erb_context_variables': compute_erb_context_variables_fields,
    'ERBPackages': compute_erb_packages_fields,
    'erb_packages': compute_erb_packages_fields,
    'ERBEpics': compute_erb_epics_fields,
    'erb_epics': compute_erb_epics_fields,
    'ERBFeatures': compute_erb_features_fields,
    'erb_features': compute_erb_features_fields,
    'ERBEffortClasses': compute_erb_effort_classes_fields,
    'erb_effort_classes': compute_erb_effort_classes_fields,
    'ERBDeliveryDisciplines': compute_erb_delivery_disciplines_fields,
    'erb_delivery_disciplines': compute_erb_delivery_disciplines_fields,
    'ERBBuildPhases': compute_erb_build_phases_fields,
    'erb_build_phases': compute_erb_build_phases_fields,
    'ERBUserStories': compute_erb_user_stories_fields,
    'erb_user_stories': compute_erb_user_stories_fields,
    'ERBAcceptanceCriteria': compute_erb_acceptance_criteria_fields,
    'erb_acceptance_criteria': compute_erb_acceptance_criteria_fields,
    'ERBProposalSections': compute_erb_proposal_sections_fields,
    'erb_proposal_sections': compute_erb_proposal_sections_fields,
    'ERBStatusSnapshots': compute_erb_status_snapshots_fields,
    'erb_status_snapshots': compute_erb_status_snapshots_fields,
    'ERBStoryDependencies': compute_erb_story_dependencies_fields,
    'erb_story_dependencies': compute_erb_story_dependencies_fields,
    'ERBProposalLines': compute_erb_proposal_lines_fields,
    'erb_proposal_lines': compute_erb_proposal_lines_fields,
    'ERBDiscountTiers': compute_erb_discount_tiers_fields,
    'erb_discount_tiers': compute_erb_discount_tiers_fields,
    'AppUsers': compute_app_users_fields,
    'app_users': compute_app_users_fields,
    'AppRoles': compute_app_roles_fields,
    'app_roles': compute_app_roles_fields,
    'ERBCustomizations': compute_erb_customizations_fields,
    'erb_customizations': compute_erb_customizations_fields,
    'Towns': compute_towns_fields,
    'towns': compute_towns_fields,
}


# =============================================================================
# AGGREGATE SCALARS — formulas wrapped around aggregate calls
# =============================================================================


# calculated_field_count bounds the runner's passes over the dataset.
CALCULATED_FIELD_COUNT = 85

# ERB_TABLES is every table, in rulebook order.
ERB_TABLES = [
    {'name': '__meta__', 'file': '__meta__', 'rulebook_rows': 14, 'key': 'meta_key',
     'compute': compute___meta___fields,
     'fields': ['meta_key', 'name', 'value_type', 'string_value', 'json_value'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Graphs', 'file': 'graphs', 'rulebook_rows': 1, 'key': 'graph_id',
     'compute': compute_graphs_fields,
     'fields': ['graph_id', 'label', 'literal_quote', 'literal_type_marker', 'built_in_source_text', 'user_source_text', 'no_conclusions_text', 'rounds', 'big_school_min_size', 'big_school_is_on', 'big_school_student_is_on', 'empty_building_is_on', 'street_friends_play_is_on', 'street_juggler_is_on', 'street_sibling_fights_is_on', 'street_favorite_color_is_on', 'street_address_is_on', 'street_student_cap_is_on', 'street_go_to_school_is_on', 'street_big_school_is_on', 'street_school_bus_is_on', 'street_empty_school_is_on', 'street_speed', 'street_note_is_closed', 'name', 'count_of_stated_facts', 'count_of_conclusions', 'count_of_violations', 'is_consistent', 'count_of_pending_conclusions', 'is_complete', 'conclusions_message', 'count_of_facts_to_add', 'has_facts_to_add', 'next_fact_sort_order', 'max_activation_seq', 'next_activation_seq', 'max_listed_sort_order', 'next_listed_sort_order', 'max_sort_order', 'next_candidate_sort_order'],
     'datatypes': {'name': 'string', 'count_of_stated_facts': 'integer', 'count_of_conclusions': 'integer', 'count_of_violations': 'integer', 'is_consistent': 'boolean', 'count_of_pending_conclusions': 'integer', 'is_complete': 'boolean', 'conclusions_message': 'string', 'count_of_facts_to_add': 'integer', 'has_facts_to_add': 'boolean', 'next_fact_sort_order': 'integer', 'max_activation_seq': 'integer', 'next_activation_seq': 'integer', 'max_listed_sort_order': 'integer', 'next_listed_sort_order': 'integer', 'max_sort_order': 'integer', 'next_candidate_sort_order': 'integer'},
     'calculated': {'conclusions_message', 'has_facts_to_add', 'is_complete', 'is_consistent', 'name', 'next_activation_seq', 'next_candidate_sort_order', 'next_listed_sort_order'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_stated_facts', 'op': 'SUM', 'table': 'statements', 'target': 'in_effect_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_conclusions', 'op': 'SUM', 'table': 'statements', 'target': 'conclusion_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_violations', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_pending_conclusions', 'op': 'SUM', 'table': 'statements', 'target': 'pending_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_facts_to_add', 'op': 'SUM', 'table': 'statements', 'target': 'listed_off_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'next_fact_sort_order', 'op': 'MIN', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id'), ('listed_off_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'max_activation_seq', 'op': 'MAX', 'table': 'statements', 'target': 'activation_seq', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None, 'empty': 0},
        {'field': 'max_listed_sort_order', 'op': 'MAX', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id'), ('listed_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'max_sort_order', 'op': 'MAX', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None, 'empty': 0},]},
    {'name': 'Rules', 'file': 'rules', 'rulebook_rows': 8, 'key': 'rule_id',
     'compute': compute_rules_fields,
     'fields': ['rule_id', 'label', 'explanation', 'is_enabled', 'sort_order', 'is_addition', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'FiringKinds', 'file': 'firing_kinds', 'rulebook_rows': 9, 'key': 'firing_kind_id',
     'compute': compute_firing_kinds_fields,
     'fields': ['firing_kind_id', 'rule', 'wording', 'sort_order', 'name', 'rule_enabled'],
     'datatypes': {'name': 'string', 'rule_enabled': 'boolean'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},],
     'aggregations': []},
    {'name': 'Things', 'file': 'things', 'rulebook_rows': 9, 'key': 'thing_id',
     'compute': compute_things_fields,
     'fields': ['thing_id', 'label', 'kind', 'sort_order', 'portrait', 'sub_class_of', 'portrait_name', 'portrait_page', 'portrait_image', 'name', 'node_key', 'count_of_children', 'count_of_grandchildren', 'count_of_descendants', 'count_as_place', 'count_as_subject', 'count_as_object', 'is_in_graph', 'node_kind'],
     'datatypes': {'portrait_name': 'string', 'portrait_page': 'string', 'portrait_image': 'string', 'name': 'string', 'node_key': 'string', 'count_of_children': 'integer', 'count_of_grandchildren': 'integer', 'count_of_descendants': 'integer', 'count_as_place': 'integer', 'count_as_subject': 'integer', 'count_as_object': 'integer', 'is_in_graph': 'boolean', 'node_kind': 'string'},
     'calculated': {'is_in_graph', 'name', 'node_key', 'node_kind'},
     'lookups': [
        {'field': 'portrait_name', 'target': 'portraits', 'return': 'display_name', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_page', 'target': 'portraits', 'return': 'page', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_image', 'target': 'portraits', 'return': 'image', 'key': 'portrait', 'match': 'portrait_id'},],
     'aggregations': [
        {'field': 'count_of_children', 'op': 'SUM', 'table': 'statements', 'target': 'parent_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_of_grandchildren', 'op': 'SUM', 'table': 'statements', 'target': 'grandparent_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_of_descendants', 'op': 'SUM', 'table': 'statements', 'target': 'ancestor_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_place', 'op': 'SUM', 'table': 'statements', 'target': 'place_unit', 'criteria': [('object_thing', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_subject', 'op': 'SUM', 'table': 'statements', 'target': 'holds_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_object', 'op': 'SUM', 'table': 'statements', 'target': 'holds_unit', 'criteria': [('object_thing', 'raw_field', 'thing_id')], 'suffix': None},]},
    {'name': 'Portraits', 'file': 'portraits', 'rulebook_rows': 14, 'key': 'portrait_id',
     'compute': compute_portraits_fields,
     'fields': ['portrait_id', 'display_name', 'page', 'image', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PortraitAliases', 'file': 'portrait_aliases', 'rulebook_rows': 32, 'key': 'portrait_alias_id',
     'compute': compute_portrait_aliases_fields,
     'fields': ['portrait_alias_id', 'portrait', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Properties', 'file': 'properties', 'rulebook_rows': 15, 'key': 'property_id',
     'compute': compute_properties_fields,
     'fields': ['property_id', 'label', 'property_kind', 'datatype', 'is_user_addable', 'has_one_current_value', 'is_symmetric', 'is_transitive', 'is_out_of_ontology', 'pick_group', 'domain_class', 'range_class', 'sort_order', 'value_node_label', 'current_value_wording', 'input_name', 'record_kind', 'record_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PropertyAxioms', 'file': 'property_axioms', 'rulebook_rows': 5, 'key': 'property_axiom_id',
     'compute': compute_property_axioms_fields,
     'fields': ['property_axiom_id', 'kind', 'property', 'first', 'second', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Statements', 'file': 'statements', 'rulebook_rows': 271, 'key': 'statement_id',
     'compute': compute_statements_fields,
     'fields': ['statement_id', 'graph', 'subject', 'property', 'object_thing', 'object_value', 'is_listed', 'is_built_in', 'is_detail', 'is_stated', 'activation_seq', 'sort_order', 'subject_label', 'property_label', 'object_label', 'property_datatype', 'property_has_one_current_value', 'property_is_out_of_ontology', 'property_domain_class', 'property_range_class', 'literal_quote', 'literal_type_marker', 'built_in_source_text', 'user_source_text', 'next_fact_sort_order', 'is_literal', 'object_text', 'name', 'words', 'source', 'subject_property_key', 'latest_sibling_activation_seq', 'is_in_effect_when_stated', 'is_in_effect', 'listed_unit', 'in_effect_unit', 'listed_off_unit', 'is_next_to_add', 'count_of_firings_in_round1', 'holds_after_round1', 'count_of_firings_in_round2', 'holds_after_round2', 'count_of_firings_in_round3', 'holds', 'is_conclusion', 'holds_unit', 'conclusion_unit', 'concluded_round', 'ancestor_unit', 'parent_unit', 'grandparent_unit', 'place_unit', 'first_round_one_order_key', 'snap_position', 'first_fired_order_key', 'subject_node_key', 'object_node_key', 'object_thing_node_kind', 'object_node_kind', 'object_value_node_label', 'count_of_violations_as_first', 'count_of_violations_as_second', 'is_in_contradiction', 'count_of_pending_firings', 'pending_unit'],
     'datatypes': {'subject_label': 'string', 'property_label': 'string', 'object_label': 'string', 'property_datatype': 'string', 'property_has_one_current_value': 'boolean', 'property_is_out_of_ontology': 'boolean', 'property_domain_class': 'string', 'property_range_class': 'string', 'literal_quote': 'string', 'literal_type_marker': 'string', 'built_in_source_text': 'string', 'user_source_text': 'string', 'next_fact_sort_order': 'integer', 'is_literal': 'boolean', 'object_text': 'string', 'name': 'string', 'words': 'string', 'source': 'string', 'subject_property_key': 'string', 'latest_sibling_activation_seq': 'integer', 'is_in_effect_when_stated': 'boolean', 'is_in_effect': 'boolean', 'listed_unit': 'integer', 'in_effect_unit': 'integer', 'listed_off_unit': 'integer', 'is_next_to_add': 'boolean', 'count_of_firings_in_round1': 'integer', 'holds_after_round1': 'boolean', 'count_of_firings_in_round2': 'integer', 'holds_after_round2': 'boolean', 'count_of_firings_in_round3': 'integer', 'holds': 'boolean', 'is_conclusion': 'boolean', 'holds_unit': 'integer', 'conclusion_unit': 'integer', 'concluded_round': 'integer', 'ancestor_unit': 'integer', 'parent_unit': 'integer', 'grandparent_unit': 'integer', 'place_unit': 'integer', 'first_round_one_order_key': 'number', 'snap_position': 'number', 'first_fired_order_key': 'number', 'subject_node_key': 'string', 'object_node_key': 'string', 'object_thing_node_kind': 'string', 'object_node_kind': 'string', 'object_value_node_label': 'string', 'count_of_violations_as_first': 'integer', 'count_of_violations_as_second': 'integer', 'is_in_contradiction': 'boolean', 'count_of_pending_firings': 'integer', 'pending_unit': 'integer'},
     'calculated': {'ancestor_unit', 'concluded_round', 'conclusion_unit', 'grandparent_unit', 'holds', 'holds_after_round1', 'holds_after_round2', 'holds_unit', 'in_effect_unit', 'is_conclusion', 'is_in_contradiction', 'is_in_effect', 'is_in_effect_when_stated', 'is_literal', 'is_next_to_add', 'listed_off_unit', 'listed_unit', 'name', 'object_node_key', 'object_node_kind', 'object_text', 'parent_unit', 'pending_unit', 'place_unit', 'snap_position', 'source', 'subject_node_key', 'subject_property_key', 'words'},
     'lookups': [
        {'field': 'subject_label', 'target': 'things', 'return': 'label', 'key': 'subject', 'match': 'thing_id'},
        {'field': 'property_label', 'target': 'properties', 'return': 'label', 'key': 'property', 'match': 'property_id'},
        {'field': 'object_label', 'target': 'things', 'return': 'label', 'key': 'object_thing', 'match': 'thing_id'},
        {'field': 'property_datatype', 'target': 'properties', 'return': 'datatype', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_has_one_current_value', 'target': 'properties', 'return': 'has_one_current_value', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_is_out_of_ontology', 'target': 'properties', 'return': 'is_out_of_ontology', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_domain_class', 'target': 'properties', 'return': 'domain_class', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_range_class', 'target': 'properties', 'return': 'range_class', 'key': 'property', 'match': 'property_id'},
        {'field': 'literal_quote', 'target': 'graphs', 'return': 'literal_quote', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'literal_type_marker', 'target': 'graphs', 'return': 'literal_type_marker', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'built_in_source_text', 'target': 'graphs', 'return': 'built_in_source_text', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'user_source_text', 'target': 'graphs', 'return': 'user_source_text', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'next_fact_sort_order', 'target': 'graphs', 'return': 'next_fact_sort_order', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'object_thing_node_kind', 'target': 'things', 'return': 'node_kind', 'key': 'object_thing', 'match': 'thing_id'},
        {'field': 'object_value_node_label', 'target': 'properties', 'return': 'value_node_label', 'key': 'property', 'match': 'property_id'},],
     'aggregations': [
        {'field': 'latest_sibling_activation_seq', 'op': 'MAX', 'table': 'statements', 'target': 'activation_seq', 'criteria': [('subject_property_key', 'field', 'subject_property_key')], 'suffix': None, 'empty': 0},
        {'field': 'count_of_firings_in_round1', 'op': 'SUM', 'table': 'firings', 'target': 'fired_in_round1_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_firings_in_round2', 'op': 'SUM', 'table': 'firings', 'target': 'fired_in_round2_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_firings_in_round3', 'op': 'SUM', 'table': 'firings', 'target': 'fired_in_round3_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'first_round_one_order_key', 'op': 'MIN', 'table': 'firings', 'target': 'round_one_order_key', 'criteria': [('target', 'raw_field', 'statement_id'), ('round_one_single_fired_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'first_fired_order_key', 'op': 'MIN', 'table': 'firings', 'target': 'order_key', 'criteria': [('target', 'raw_field', 'statement_id'), ('fired_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'count_of_violations_as_first', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('first', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_violations_as_second', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('second', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_pending_firings', 'op': 'SUM', 'table': 'firings', 'target': 'pending_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},]},
    {'name': 'Firings', 'file': 'firings', 'rulebook_rows': 528, 'key': 'firing_id',
     'compute': compute_firings_fields,
     'fields': ['firing_id', 'kind', 'rule', 'target', 'first', 'second', 'rule_enabled', 'kind_wording', 'kind_sort_order', 'target_subject_label', 'target_property_label', 'target_object_text', 'target_is_conclusion', 'target_subject_node_key', 'target_object_node_key', 'target_first_fired_order_key', 'first_words', 'second_words', 'first_is_in_effect', 'first_property', 'first_property_domain_class', 'first_property_range_class', 'first_sort_order', 'second_is_in_effect', 'first_holds_after_round1', 'second_holds_after_round1', 'first_holds_after_round2', 'second_holds_after_round2', 'first_holds', 'second_holds', 'target_holds', 'target_property', 'target_property_is_out_of_ontology', 'applies', 'first_snap_position', 'second_snap_position', 'fired_in_round1_unit', 'fired_in_round2_unit', 'fired_in_round3_unit', 'round_one_single_fired_unit', 'round_one_order_key', 'pending_unit', 'fired_unit', 'round', 'order_key', 'is_chosen', 'card_text', 'name'],
     'datatypes': {'rule_enabled': 'boolean', 'kind_wording': 'string', 'kind_sort_order': 'integer', 'target_subject_label': 'string', 'target_property_label': 'string', 'target_object_text': 'string', 'target_is_conclusion': 'boolean', 'target_subject_node_key': 'string', 'target_object_node_key': 'string', 'target_first_fired_order_key': 'number', 'first_words': 'string', 'second_words': 'string', 'first_is_in_effect': 'boolean', 'first_property': 'string', 'first_property_domain_class': 'string', 'first_property_range_class': 'string', 'first_sort_order': 'integer', 'second_is_in_effect': 'boolean', 'first_holds_after_round1': 'boolean', 'second_holds_after_round1': 'boolean', 'first_holds_after_round2': 'boolean', 'second_holds_after_round2': 'boolean', 'first_holds': 'boolean', 'second_holds': 'boolean', 'target_holds': 'boolean', 'target_property': 'string', 'target_property_is_out_of_ontology': 'boolean', 'applies': 'boolean', 'first_snap_position': 'number', 'second_snap_position': 'number', 'fired_in_round1_unit': 'integer', 'fired_in_round2_unit': 'integer', 'fired_in_round3_unit': 'integer', 'round_one_single_fired_unit': 'integer', 'round_one_order_key': 'number', 'pending_unit': 'integer', 'fired_unit': 'integer', 'round': 'integer', 'order_key': 'number', 'is_chosen': 'boolean', 'card_text': 'string', 'name': 'string'},
     'calculated': {'applies', 'card_text', 'fired_in_round1_unit', 'fired_in_round2_unit', 'fired_in_round3_unit', 'fired_unit', 'is_chosen', 'name', 'order_key', 'pending_unit', 'round', 'round_one_order_key', 'round_one_single_fired_unit'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},
        {'field': 'kind_wording', 'target': 'firing_kinds', 'return': 'wording', 'key': 'kind', 'match': 'firing_kind_id'},
        {'field': 'kind_sort_order', 'target': 'firing_kinds', 'return': 'sort_order', 'key': 'kind', 'match': 'firing_kind_id'},
        {'field': 'target_subject_label', 'target': 'statements', 'return': 'subject_label', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_property_label', 'target': 'statements', 'return': 'property_label', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_object_text', 'target': 'statements', 'return': 'object_text', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_is_conclusion', 'target': 'statements', 'return': 'is_conclusion', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_subject_node_key', 'target': 'statements', 'return': 'subject_node_key', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_object_node_key', 'target': 'statements', 'return': 'object_node_key', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_first_fired_order_key', 'target': 'statements', 'return': 'first_fired_order_key', 'key': 'target', 'match': 'statement_id'},
        {'field': 'first_words', 'target': 'statements', 'return': 'words', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_words', 'target': 'statements', 'return': 'words', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_is_in_effect', 'target': 'statements', 'return': 'is_in_effect', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property', 'target': 'statements', 'return': 'property', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property_domain_class', 'target': 'statements', 'return': 'property_domain_class', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property_range_class', 'target': 'statements', 'return': 'property_range_class', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_sort_order', 'target': 'statements', 'return': 'sort_order', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_is_in_effect', 'target': 'statements', 'return': 'is_in_effect', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_holds_after_round1', 'target': 'statements', 'return': 'holds_after_round1', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds_after_round1', 'target': 'statements', 'return': 'holds_after_round1', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_holds_after_round2', 'target': 'statements', 'return': 'holds_after_round2', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds_after_round2', 'target': 'statements', 'return': 'holds_after_round2', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_holds', 'target': 'statements', 'return': 'holds', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds', 'target': 'statements', 'return': 'holds', 'key': 'second', 'match': 'statement_id'},
        {'field': 'target_holds', 'target': 'statements', 'return': 'holds', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_property', 'target': 'statements', 'return': 'property', 'key': 'target', 'match': 'statement_id'},
        {'field': 'target_property_is_out_of_ontology', 'target': 'statements', 'return': 'property_is_out_of_ontology', 'key': 'target', 'match': 'statement_id'},
        {'field': 'first_snap_position', 'target': 'statements', 'return': 'snap_position', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_snap_position', 'target': 'statements', 'return': 'snap_position', 'key': 'second', 'match': 'statement_id'},],
     'aggregations': []},
    {'name': 'DisjointChecks', 'file': 'disjoint_checks', 'rulebook_rows': 30, 'key': 'disjoint_check_id',
     'compute': compute_disjoint_checks_fields,
     'fields': ['disjoint_check_id', 'graph', 'rule', 'first', 'second', 'rule_enabled', 'first_holds', 'second_holds', 'subject_label', 'object_label', 'violation_unit', 'alarm_text', 'name'],
     'datatypes': {'rule_enabled': 'boolean', 'first_holds': 'boolean', 'second_holds': 'boolean', 'subject_label': 'string', 'object_label': 'string', 'violation_unit': 'integer', 'alarm_text': 'string', 'name': 'string'},
     'calculated': {'alarm_text', 'name', 'violation_unit'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},
        {'field': 'first_holds', 'target': 'statements', 'return': 'holds', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds', 'target': 'statements', 'return': 'holds', 'key': 'second', 'match': 'statement_id'},
        {'field': 'subject_label', 'target': 'statements', 'return': 'subject_label', 'key': 'first', 'match': 'statement_id'},
        {'field': 'object_label', 'target': 'statements', 'return': 'object_label', 'key': 'first', 'match': 'statement_id'},],
     'aggregations': []},
    {'name': 'Vocabularies', 'file': 'vocabularies', 'rulebook_rows': 4, 'key': 'vocabulary_id',
     'compute': compute_vocabularies_fields,
     'fields': ['vocabulary_id', 'label', 'namespace', 'homepage', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'VocabularyLinks', 'file': 'vocabulary_links', 'rulebook_rows': 17, 'key': 'vocabulary_link_id',
     'compute': compute_vocabulary_links_fields,
     'fields': ['vocabulary_link_id', 'thing', 'property', 'relation', 'vocabulary', 'local_name', 'sort_order', 'namespace', 'thing_label', 'property_label', 'curie', 'term_label', 'name'],
     'datatypes': {'namespace': 'string', 'thing_label': 'string', 'property_label': 'string', 'curie': 'string', 'term_label': 'string', 'name': 'string'},
     'calculated': {'curie', 'name', 'term_label'},
     'lookups': [
        {'field': 'namespace', 'target': 'vocabularies', 'return': 'namespace', 'key': 'vocabulary', 'match': 'vocabulary_id'},
        {'field': 'thing_label', 'target': 'things', 'return': 'label', 'key': 'thing', 'match': 'thing_id'},
        {'field': 'property_label', 'target': 'properties', 'return': 'label', 'key': 'property', 'match': 'property_id'},],
     'aggregations': []},
    {'name': 'CompetencyQuestions', 'file': 'competency_questions', 'rulebook_rows': 6, 'key': 'competency_question_id',
     'compute': compute_competency_questions_fields,
     'fields': ['competency_question_id', 'question', 'subject', 'property', 'object', 'expected', 'rules_on', 'source', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'Scenarios', 'file': 'scenarios', 'rulebook_rows': 11, 'key': 'scenario_id',
     'compute': compute_scenarios_fields,
     'fields': ['scenario_id', 'graph', 'label', 'note', 'sort_order', 'button_group', 'is_primary', 'fact_baseline', 'layout', 'clears_selection', 'clears_form_message', 'everyone_leaves', 'picks_default', 'name', 'graph_has_facts_to_add', 'is_available'],
     'datatypes': {'name': 'string', 'graph_has_facts_to_add': 'boolean', 'is_available': 'boolean'},
     'calculated': {'is_available', 'name'},
     'lookups': [
        {'field': 'graph_has_facts_to_add', 'target': 'graphs', 'return': 'has_facts_to_add', 'key': 'graph', 'match': 'graph_id'},],
     'aggregations': []},
    {'name': 'ScenarioFactChanges', 'file': 'scenario_fact_changes', 'rulebook_rows': 6, 'key': 'scenario_fact_change_id',
     'compute': compute_scenario_fact_changes_fields,
     'fields': ['scenario_fact_change_id', 'scenario', 'subject', 'property', 'object_key', 'action', 'adds_to_list', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScenarioRuleSettings', 'file': 'scenario_rule_settings', 'rulebook_rows': 24, 'key': 'scenario_rule_setting_id',
     'compute': compute_scenario_rule_settings_fields,
     'fields': ['scenario_rule_setting_id', 'scenario', 'rule', 'is_enabled', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScenarioPicks', 'file': 'scenario_picks', 'rulebook_rows': 14, 'key': 'scenario_pick_id',
     'compute': compute_scenario_picks_fields,
     'fields': ['scenario_pick_id', 'scenario', 'pick_kind', 'pick', 'is_on', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScenarioDepartures', 'file': 'scenario_departures', 'rulebook_rows': 1, 'key': 'scenario_departure_id',
     'compute': compute_scenario_departures_fields,
     'fields': ['scenario_departure_id', 'scenario', 'thing', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'NodeLayouts', 'file': 'node_layouts', 'rulebook_rows': 28, 'key': 'node_layout_id',
     'compute': compute_node_layouts_fields,
     'fields': ['node_layout_id', 'layout', 'node_key', 'x', 'y', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'LayoutSlots', 'file': 'layout_slots', 'rulebook_rows': 8, 'key': 'layout_slot_id',
     'compute': compute_layout_slots_fields,
     'fields': ['layout_slot_id', 'sort_order', 'x', 'y', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PageTexts', 'file': 'page_texts', 'rulebook_rows': 606, 'key': 'page_text_id',
     'compute': compute_page_texts_fields,
     'fields': ['page_text_id', 'text', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Engines', 'file': 'engines', 'rulebook_rows': 3, 'key': 'engine_id',
     'compute': compute_engines_fields,
     'fields': ['engine_id', 'label', 'substrate', 'is_default', 'description', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'RulebookTools', 'file': 'rulebook_tools', 'rulebook_rows': 28, 'key': 'rulebook_tool_id',
     'compute': compute_rulebook_tools_fields,
     'fields': ['rulebook_tool_id', 'label', 'adds', 'href', 'link_text', 'sort_order', 'form', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Stops', 'file': 'stops', 'rulebook_rows': 10, 'key': 'stop_id',
     'compute': compute_stops_fields,
     'fields': ['stop_id', 'number', 'label', 'chip_label', 'shows', 'adds', 'editor_path', 'form', 'file_kind', 'opens_alone', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'RulebookVersions', 'file': 'rulebook_versions', 'rulebook_rows': 0, 'key': 'rulebook_version_id',
     'compute': compute_rulebook_versions_fields,
     'fields': ['rulebook_version_id', 'number', 'version_name', 'hash', 'saved_at', 'base_number', 'engine', 'town', 'is_template', 'set_aside_at', 'rows_json', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'RulebookEdits', 'file': 'rulebook_edits', 'rulebook_rows': 0, 'key': 'rulebook_edit_id',
     'compute': compute_rulebook_edits_fields,
     'fields': ['rulebook_edit_id', 'baseline', 'change_number', 'step_in_change', 'table_name', 'row_key', 'before_json', 'after_json', 'row_index', 'is_undone', 'edited_at', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBTables', 'file': 'erb_tables', 'rulebook_rows': 0, 'key': 'erb_table_id',
     'compute': compute_erb_tables_fields,
     'fields': ['erb_table_id', 'table_name', 'description', 'is_meta_table', 'is_tenant_scoped', 'tenant_parent_table', 'tenant_parent_field', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFields', 'file': 'erb_fields', 'rulebook_rows': 0, 'key': 'erb_field_id',
     'compute': compute_erb_fields_fields,
     'fields': ['erb_field_id', 'erb_table', 'field_name', 'field_type', 'datatype', 'is_primary_key', 'description'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoles', 'file': 'erb_roles', 'rulebook_rows': 4, 'key': 'erb_role_id',
     'compute': compute_erb_roles_fields,
     'fields': ['erb_role_id', 'title', 'description', 'default_crud', 'default_row_filter', 'is_admin_equivalent', 'is_tenant_exempt', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBUsers', 'file': 'erb_users', 'rulebook_rows': 1, 'key': 'erb_user_id',
     'compute': compute_erb_users_fields,
     'fields': ['erb_user_id', 'email_address', 'display_name', 'erb_role', 'external_user_id', 'is_active'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoleTablePermissions', 'file': 'erb_role_table_permissions', 'rulebook_rows': 0, 'key': 'erb_role_table_permission_id',
     'compute': compute_erb_role_table_permissions_fields,
     'fields': ['erb_role_table_permission_id', 'erb_role', 'erb_table', 'crud', 'row_filter'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoleFieldPermissions', 'file': 'erb_role_field_permissions', 'rulebook_rows': 0, 'key': 'erb_role_field_permission_id',
     'compute': compute_erb_role_field_permissions_fields,
     'fields': ['erb_role_field_permission_id', 'erb_role', 'erb_field', 'crud'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBContextVariables', 'file': 'erb_context_variables', 'rulebook_rows': 3, 'key': 'erb_context_variable_id',
     'compute': compute_erb_context_variables_fields,
     'fields': ['erb_context_variable_id', 'datatype', 'source', 'claim_path', 'resolver_sql', 'description'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBPackages', 'file': 'erb_packages', 'rulebook_rows': 0, 'key': 'erb_package_id',
     'compute': compute_erb_packages_fields,
     'fields': ['erb_package_id', 'title', 'description', 'primary_phase', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBEpics', 'file': 'erb_epics', 'rulebook_rows': 7, 'key': 'erb_epic_id',
     'compute': compute_erb_epics_fields,
     'fields': ['erb_epic_id', 'title', 'description', 'price_adjustment', 'single_package', 'image_url', 'erb_package', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFeatures', 'file': 'erb_features', 'rulebook_rows': 0, 'key': 'erb_feature_id',
     'compute': compute_erb_features_fields,
     'fields': ['erb_feature_id', 'title', 'erb_epic', 'erb_package', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBEffortClasses', 'file': 'erb_effort_classes', 'rulebook_rows': 3, 'key': 'erb_effort_class_id',
     'compute': compute_erb_effort_classes_fields,
     'fields': ['erb_effort_class_id', 'title', 'complexity_weight', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBDeliveryDisciplines', 'file': 'erb_delivery_disciplines', 'rulebook_rows': 2, 'key': 'erb_delivery_discipline_id',
     'compute': compute_erb_delivery_disciplines_fields,
     'fields': ['erb_delivery_discipline_id', 'title', 'share_percent', 'description', 'client_visible', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBBuildPhases', 'file': 'erb_build_phases', 'rulebook_rows': 1, 'key': 'erb_build_phase_id',
     'compute': compute_erb_build_phases_fields,
     'fields': ['erb_build_phase_id', 'phase_number', 'title', 'description', 'price_adjustment', 'single_package', 'image_url', 'quoted_price', 'duration_months', 'phase_kind', 'is_current_bid'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBUserStories', 'file': 'erb_user_stories', 'rulebook_rows': 32, 'key': 'erb_user_story_id',
     'compute': compute_erb_user_stories_fields,
     'fields': ['erb_user_story_id', 'req_id', 'story_text', 'short_title', 'description', 'image_url', 'erb_build_phase', 'erb_epic', 'erb_feature', 'erb_effort_class', 'depends_on_story', 'needs_new_rulebook_modelling', 'spike_coverage_percent', 'rulebook_gap_note', 'roadblock', 'is_in_scope', 'erb_role', 'price', 'priority', 'is_offered', 'is_included_by_default', 'is_required'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBAcceptanceCriteria', 'file': 'erb_acceptance_criteria', 'rulebook_rows': 83, 'key': 'erb_acceptance_criterion_id',
     'compute': compute_erb_acceptance_criteria_fields,
     'fields': ['erb_acceptance_criterion_id', 'erb_user_story', 'criterion', 'sort_order', 'depends_on_criterion', 'is_accepted', 'accepted_at', 'accepted_by'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBProposalSections', 'file': 'erb_proposal_sections', 'rulebook_rows': 2, 'key': 'erb_proposal_section_id',
     'compute': compute_erb_proposal_sections_fields,
     'fields': ['erb_proposal_section_id', 'section_key', 'title', 'body', 'mode', 'sort_order', 'client_visible'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBStatusSnapshots', 'file': 'erb_status_snapshots', 'rulebook_rows': 0, 'key': 'erb_status_snapshot_id',
     'compute': compute_erb_status_snapshots_fields,
     'fields': ['erb_status_snapshot_id', 'taken_at', 'erb_build_phase', 'stories_in_scope', 'criteria_total', 'criteria_accepted', 'units_total', 'units_accepted', 'accepted_percent', 'note'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBStoryDependencies', 'file': 'erb_story_dependencies', 'rulebook_rows': 3, 'key': 'erb_story_dependency_id',
     'compute': compute_erb_story_dependencies_fields,
     'fields': ['erb_story_dependency_id', 'erb_user_story', 'depends_on_story', 'note'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBProposalLines', 'file': 'erb_proposal_lines', 'rulebook_rows': 0, 'key': 'erb_proposal_line_id',
     'compute': compute_erb_proposal_lines_fields,
     'fields': ['erb_proposal_line_id', 'title', 'description', 'kind', 'basis', 'amount', 'percent', 'hours', 'hourly_rate', 'recurrence', 'yearly_amount', 'is_optional', 'is_included_by_default', 'is_estimate', 'line_group', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBDiscountTiers', 'file': 'erb_discount_tiers', 'rulebook_rows': 0, 'key': 'erb_discount_tier_id',
     'compute': compute_erb_discount_tiers_fields,
     'fields': ['erb_discount_tier_id', 'title', 'minimum_amount', 'percent', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'AppUsers', 'file': 'app_users', 'rulebook_rows': 3, 'key': 'app_user_id',
     'compute': compute_app_users_fields,
     'fields': ['app_user_id', 'email_address', 'display_name', 'app_role', 'is_active', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'AppRoles', 'file': 'app_roles', 'rulebook_rows': 2, 'key': 'app_role_id',
     'compute': compute_app_roles_fields,
     'fields': ['app_role_id', 'title', 'description', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBCustomizations', 'file': 'erb_customizations', 'rulebook_rows': 2, 'key': 'erb_customization_id',
     'compute': compute_erb_customizations_fields,
     'fields': ['erb_customization_id', 'name', 'customization_type', 'sql_code', 'sql_target'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'Towns', 'file': 'towns', 'rulebook_rows': 0, 'key': 'town_id',
     'compute': compute_towns_fields,
     'fields': ['town_id', 'name', 'label', 'app_user', 'created_at', 'started_from'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
]

# ERB_CLOSURES materializes each vw_<entity>_closure view aggregations read.
ERB_CLOSURES = [
]
