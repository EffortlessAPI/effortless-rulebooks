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
# The five rule switches on the page.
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
    
    The five rule switches on the page.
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
# The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to.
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
    
    The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to.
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
# The ten properties, with what the symmetric, domain and range rules read. Axioms that relate one property to another (inverse, chain, disjoint) are rows of PropertyAxioms.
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
    
    The ten properties, with what the symmetric, domain and range rules read. Axioms that relate one property to another (inverse, chain, disjoint) are rows of PropertyAxioms.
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
# Axioms that relate one property to others, as OWL states them: an inverse, a two-link chain, or a disjoint pair. The candidate generator reads these rows.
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
    
    Axioms that relate one property to others, as OWL states them: an inverse, a two-link chain, or a disjoint pair. The candidate generator reads these rows.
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

def calc_statements_is_in_effect(is_stated, property_has_one_current_value, activation_seq, latest_sibling_activation_seq):
    """
    Order 3. Switched on and, for a one-value property, the most recently switched-on value. Drawn as a solid line.
    
    Formula: =AND({{IsStated}}, OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}}))
    """
    return _erb.erb_and((is_stated is True), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(property_has_one_current_value))), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(activation_seq), latest_sibling_activation_seq)))))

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

def calc_statements_holds_before_chain(is_in_effect, count_of_inverse_firings, count_of_symmetric_firings):
    """
    Order 7. TRUE when the fact is in effect or the inverse or symmetric rule concludes it. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{IsInEffect}}, {{CountOfInverseFirings}} > 0, {{CountOfSymmetricFirings}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(is_in_effect), _erb.erb_bool3(_erb.erb_cmp(count_of_inverse_firings, '>', 0)), _erb.erb_bool3(_erb.erb_cmp(count_of_symmetric_firings, '>', 0)))) else None)

# Level 3

def calc_statements_is_next_to_add(listed_off_unit, sort_order, next_fact_sort_order):
    """
    Order 7. The fact the Add next fact button switches on.
    
    Formula: =AND({{ListedOffUnit}} = 1, {{SortOrder}} = {{NextFactSortOrder}})
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(listed_off_unit, 1)), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(sort_order), next_fact_sort_order)))

def calc_statements_holds_before_typing(holds_before_chain, count_of_chain_firings):
    """
    Order 11. TRUE when the fact holds before the domain and range rules apply. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{HoldsBeforeChain}}, {{CountOfChainFirings}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(holds_before_chain), _erb.erb_bool3(_erb.erb_cmp(count_of_chain_firings, '>', 0)))) else None)

def calc_statements_snap_position(is_in_effect, sort_order, holds_before_chain, first_pre_chain_order_key):
    """
    Order 8. Where the page's reasoner meets this fact as a premise: a stated fact at its list position, a fact concluded by the inverse or symmetric rule after every stated fact, in the order it was concluded; 0 for a fact that does not hold yet, so a link to no fact reads the same on every engine.
    
    Formula: =IF({{IsInEffect}}, {{SortOrder}}, IF({{HoldsBeforeChain}}, 100000 + {{FirstPreChainOrderKey}}, 0))
    """
    return (sort_order if _erb.erb_bool3(is_in_effect) else (_erb.erb_add(100000, first_pre_chain_order_key) if _erb.erb_bool3(holds_before_chain) else 0))

# Level 4

def calc_statements_holds(holds_before_typing, count_of_type_firings):
    """
    Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
    
    Formula: =IF(OR({{HoldsBeforeTyping}}, {{CountOfTypeFirings}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(holds_before_typing), _erb.erb_bool3(_erb.erb_cmp(count_of_type_firings, '>', 0)))) else None)

# Level 5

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

# Level 6

def calc_statements_conclusion_unit(is_conclusion):
    """
    Order 17. 1 when the fact is a conclusion.
    
    Formula: =IF({{IsConclusion}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(is_conclusion) else 0))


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
        result['is_in_effect'] = calc_statements_is_in_effect(result.get('is_stated'), result.get('property_has_one_current_value'), result.get('activation_seq'), result.get('latest_sibling_activation_seq'))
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
        result['holds_before_chain'] = calc_statements_holds_before_chain(result.get('is_in_effect'), result.get('count_of_inverse_firings'), result.get('count_of_symmetric_firings'))
    except Exception as _field_exc:
        result['holds_before_chain'] = None
        result.setdefault('_erb_errors', {})['holds_before_chain'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_next_to_add'] = calc_statements_is_next_to_add(result.get('listed_off_unit'), result.get('sort_order'), result.get('next_fact_sort_order'))
    except Exception as _field_exc:
        result['is_next_to_add'] = None
        result.setdefault('_erb_errors', {})['is_next_to_add'] = str(_field_exc)
    try:
        result['holds_before_typing'] = calc_statements_holds_before_typing(result.get('holds_before_chain'), result.get('count_of_chain_firings'))
    except Exception as _field_exc:
        result['holds_before_typing'] = None
        result.setdefault('_erb_errors', {})['holds_before_typing'] = str(_field_exc)
    try:
        result['snap_position'] = calc_statements_snap_position(result.get('is_in_effect'), result.get('sort_order'), result.get('holds_before_chain'), result.get('first_pre_chain_order_key'))
    except Exception as _field_exc:
        result['snap_position'] = None
        result.setdefault('_erb_errors', {})['snap_position'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['holds'] = calc_statements_holds(result.get('holds_before_typing'), result.get('count_of_type_firings'))
    except Exception as _field_exc:
        result['holds'] = None
        result.setdefault('_erb_errors', {})['holds'] = str(_field_exc)

    # Level 5 calculations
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

    # Level 6 calculations
    try:
        result['conclusion_unit'] = calc_statements_conclusion_unit(result.get('is_conclusion'))
    except Exception as _field_exc:
        result['conclusion_unit'] = None
        result.setdefault('_erb_errors', {})['conclusion_unit'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['object_text', 'name', 'words', 'source', 'subject_property_key', 'subject_node_key', 'object_node_key', 'object_node_kind']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FIRINGS
# Every way an enabled rule could conclude a candidate fact from the facts that hold.
# =============================================================================

# Level 1

def calc_firings_inverse_fired_unit(rule_enabled, kind, first_is_in_effect):
    """
    Order 5. 1 when the inverse rule fires here.
    
    Formula: =IF(AND({{RuleEnabled}}, {{Kind}} = "inverse", {{FirstIsInEffect}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'inverse')), _erb.erb_bool3(first_is_in_effect))) else 0))

def calc_firings_symmetric_fired_unit(rule_enabled, kind, first_is_in_effect):
    """
    Order 5. 1 when the symmetric rule fires here.
    
    Formula: =IF(AND({{RuleEnabled}}, {{Kind}} = "symmetric", {{FirstIsInEffect}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'symmetric')), _erb.erb_bool3(first_is_in_effect))) else 0))

def calc_firings_chain_fired_unit(rule_enabled, kind, first_holds_before_chain, second_holds_before_chain):
    """
    Order 9. 1 when the property chain fires here.
    
    Formula: =IF(AND({{RuleEnabled}}, {{Kind}} = "chain", {{FirstHoldsBeforeChain}}, {{SecondHoldsBeforeChain}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'chain')), _erb.erb_bool3(first_holds_before_chain), _erb.erb_bool3(second_holds_before_chain))) else 0))

def calc_firings_type_fired_unit(rule_enabled, kind, first_holds_before_typing):
    """
    Order 13. 1 when the domain or range rule fires here.
    
    Formula: =IF(AND({{RuleEnabled}}, OR({{Kind}} = "domain", {{Kind}} = "range"), {{FirstHoldsBeforeTyping}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(rule_enabled), _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'domain')), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'range')))), _erb.erb_bool3(first_holds_before_typing))) else 0))

def calc_firings_pre_chain_order_key(first_sort_order, kind_sort_order):
    """
    Order 2. For an inverse or symmetric application: its place in the reasoner's first round.
    
    Formula: =({{FirstSortOrder}} * 10) + {{KindSortOrder}}
    """
    return _erb.erb_add(_erb.erb_mul(first_sort_order, 10), kind_sort_order)

def calc_firings_round(kind, first_is_in_effect, second_is_in_effect):
    """
    Order 5. The reasoner's round: 1 when every premise is a stated fact, 2 when the property chain reads a concluded fact.
    
    Formula: =IF(AND({{Kind}} = "chain", NOT(AND({{FirstIsInEffect}}, {{SecondIsInEffect}}))), 2, 1)
    """
    return _erb.erb_integer((2 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'chain')), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(first_is_in_effect), _erb.erb_bool3(second_is_in_effect))))))) else 1))

def calc_firings_name(firing_id):
    """
    Order 1. The application's key.
    
    Formula: ={{FiringId}}
    """
    return firing_id

# Level 2

def calc_firings_fired_unit(inverse_fired_unit, symmetric_fired_unit, chain_fired_unit, type_fired_unit):
    """
    Order 14. 1 when this application fires.
    
    Formula: ={{InverseFiredUnit}} + {{SymmetricFiredUnit}} + {{ChainFiredUnit}} + {{TypeFiredUnit}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(inverse_fired_unit, symmetric_fired_unit), chain_fired_unit), type_fired_unit))

def calc_firings_pre_chain_fired_unit(inverse_fired_unit, symmetric_fired_unit):
    """
    Order 6. 1 when this is an inverse or symmetric application that fires.
    
    Formula: ={{InverseFiredUnit}} + {{SymmetricFiredUnit}}
    """
    return _erb.erb_integer(_erb.erb_add(inverse_fired_unit, symmetric_fired_unit))

def calc_firings_order_key(round, first_snap_position, kind_sort_order, second, second_snap_position):
    """
    Order 10. The page reasoner's order: by round, then premise, then rule kind, then second premise.
    
    Formula: =({{Round}} * 1000000000000000) + ({{FirstSnapPosition}} * 100000000) + ({{KindSortOrder}} * 10000000) + IF({{Second}} = "", 0, {{SecondSnapPosition}})
    """
    return _erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_mul(round, 1000000000000000), _erb.erb_mul(first_snap_position, 100000000)), _erb.erb_mul(kind_sort_order, 10000000)), (0 if _erb.erb_bool3((second is None or second == "")) else second_snap_position))

# Level 3

def calc_firings_is_chosen(fired_unit, target_is_conclusion, order_key, target_first_fired_order_key):
    """
    Order 18. The application the conclusions panel shows for its fact: the first one in the reasoner's order.
    
    Formula: =AND({{FiredUnit}} = 1, {{TargetIsConclusion}}, {{OrderKey}} = {{TargetFirstFiredOrderKey}})
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(fired_unit, 1)), _erb.erb_bool3(target_is_conclusion), _erb.erb_bool3(_erb.erb_eq(order_key, target_first_fired_order_key)))

# Level 4

def calc_firings_chosen_unit(is_chosen):
    """
    Order 19. 1 when this application is shown.
    
    Formula: =IF({{IsChosen}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(is_chosen) else 0))

def calc_firings_card_text(is_chosen, kind_wording, first_words, kind, second_words, first_property, first_property_domain_class, first_property_range_class):
    """
    Order 19. The conclusion card's provenance line, in the page's wording.
    
    Formula: =IF({{IsChosen}}, CONCAT("Worked out by the ", {{KindWording}}, " from “", {{FirstWords}}, "”", IF({{Kind}} = "chain", CONCAT(" and “", {{SecondWords}}, "”"), IF({{Kind}} = "domain", CONCAT(" and “", {{FirstProperty}}, " has domain ", {{FirstPropertyDomainClass}}, "”"), IF({{Kind}} = "range", CONCAT(" and “", {{FirstProperty}}, " has range ", {{FirstPropertyRangeClass}}, "”"), ""))), "."), "")
    """
    return (('Worked out by the ' + _erb.erb_text(kind_wording) + ' from “' + _erb.erb_text(first_words) + '”' + _erb.erb_text(((' and “' + _erb.erb_text(second_words) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'chain')) else ((' and “' + _erb.erb_text(first_property) + ' has domain ' + _erb.erb_text(first_property_domain_class) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'domain')) else ((' and “' + _erb.erb_text(first_property) + ' has range ' + _erb.erb_text(first_property_range_class) + '”') if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(kind), 'range')) else '')))) + '.') if _erb.erb_bool3(is_chosen) else '')


def compute_firings_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Firings.
    
    Every way an enabled rule could conclude a candidate fact from the facts that hold.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['inverse_fired_unit'] = calc_firings_inverse_fired_unit(result.get('rule_enabled'), result.get('kind'), result.get('first_is_in_effect'))
    except Exception as _field_exc:
        result['inverse_fired_unit'] = None
        result.setdefault('_erb_errors', {})['inverse_fired_unit'] = str(_field_exc)
    try:
        result['symmetric_fired_unit'] = calc_firings_symmetric_fired_unit(result.get('rule_enabled'), result.get('kind'), result.get('first_is_in_effect'))
    except Exception as _field_exc:
        result['symmetric_fired_unit'] = None
        result.setdefault('_erb_errors', {})['symmetric_fired_unit'] = str(_field_exc)
    try:
        result['chain_fired_unit'] = calc_firings_chain_fired_unit(result.get('rule_enabled'), result.get('kind'), result.get('first_holds_before_chain'), result.get('second_holds_before_chain'))
    except Exception as _field_exc:
        result['chain_fired_unit'] = None
        result.setdefault('_erb_errors', {})['chain_fired_unit'] = str(_field_exc)
    try:
        result['type_fired_unit'] = calc_firings_type_fired_unit(result.get('rule_enabled'), result.get('kind'), result.get('first_holds_before_typing'))
    except Exception as _field_exc:
        result['type_fired_unit'] = None
        result.setdefault('_erb_errors', {})['type_fired_unit'] = str(_field_exc)
    try:
        result['pre_chain_order_key'] = calc_firings_pre_chain_order_key(result.get('first_sort_order'), result.get('kind_sort_order'))
    except Exception as _field_exc:
        result['pre_chain_order_key'] = None
        result.setdefault('_erb_errors', {})['pre_chain_order_key'] = str(_field_exc)
    try:
        result['round'] = calc_firings_round(result.get('kind'), result.get('first_is_in_effect'), result.get('second_is_in_effect'))
    except Exception as _field_exc:
        result['round'] = None
        result.setdefault('_erb_errors', {})['round'] = str(_field_exc)
    try:
        result['name'] = calc_firings_name(result.get('firing_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['fired_unit'] = calc_firings_fired_unit(result.get('inverse_fired_unit'), result.get('symmetric_fired_unit'), result.get('chain_fired_unit'), result.get('type_fired_unit'))
    except Exception as _field_exc:
        result['fired_unit'] = None
        result.setdefault('_erb_errors', {})['fired_unit'] = str(_field_exc)
    try:
        result['pre_chain_fired_unit'] = calc_firings_pre_chain_fired_unit(result.get('inverse_fired_unit'), result.get('symmetric_fired_unit'))
    except Exception as _field_exc:
        result['pre_chain_fired_unit'] = None
        result.setdefault('_erb_errors', {})['pre_chain_fired_unit'] = str(_field_exc)
    try:
        result['order_key'] = calc_firings_order_key(result.get('round'), result.get('first_snap_position'), result.get('kind_sort_order'), result.get('second'), result.get('second_snap_position'))
    except Exception as _field_exc:
        result['order_key'] = None
        result.setdefault('_erb_errors', {})['order_key'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_chosen'] = calc_firings_is_chosen(result.get('fired_unit'), result.get('target_is_conclusion'), result.get('order_key'), result.get('target_first_fired_order_key'))
    except Exception as _field_exc:
        result['is_chosen'] = None
        result.setdefault('_erb_errors', {})['is_chosen'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['chosen_unit'] = calc_firings_chosen_unit(result.get('is_chosen'))
    except Exception as _field_exc:
        result['chosen_unit'] = None
        result.setdefault('_erb_errors', {})['chosen_unit'] = str(_field_exc)
    try:
        result['card_text'] = calc_firings_card_text(result.get('is_chosen'), result.get('kind_wording'), result.get('first_words'), result.get('kind'), result.get('second_words'), result.get('first_property'), result.get('first_property_domain_class'), result.get('first_property_range_class'))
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
    'Scenarios': compute_scenarios_fields,
    'scenarios': compute_scenarios_fields,
    'ScenarioFactChanges': compute_scenario_fact_changes_fields,
    'scenario_fact_changes': compute_scenario_fact_changes_fields,
    'ScenarioRuleSettings': compute_scenario_rule_settings_fields,
    'scenario_rule_settings': compute_scenario_rule_settings_fields,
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
}


# =============================================================================
# AGGREGATE SCALARS — formulas wrapped around aggregate calls
# =============================================================================


# calculated_field_count bounds the runner's passes over the dataset.
CALCULATED_FIELD_COUNT = 69

# ERB_TABLES is every table, in rulebook order.
ERB_TABLES = [
    {'name': '__meta__', 'file': '__meta__', 'rulebook_rows': 8,
     'compute': compute___meta___fields,
     'fields': ['meta_key', 'name', 'value_type', 'string_value', 'json_value'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Graphs', 'file': 'graphs', 'rulebook_rows': 1,
     'compute': compute_graphs_fields,
     'fields': ['graph_id', 'label', 'literal_quote', 'literal_type_marker', 'built_in_source_text', 'user_source_text', 'no_conclusions_text', 'name', 'count_of_stated_facts', 'count_of_conclusions', 'count_of_violations', 'is_consistent', 'conclusions_message', 'count_of_facts_to_add', 'has_facts_to_add', 'next_fact_sort_order', 'max_activation_seq', 'next_activation_seq', 'max_listed_sort_order', 'next_listed_sort_order', 'max_sort_order', 'next_candidate_sort_order'],
     'datatypes': {'name': 'string', 'count_of_stated_facts': 'integer', 'count_of_conclusions': 'integer', 'count_of_violations': 'integer', 'is_consistent': 'boolean', 'conclusions_message': 'string', 'count_of_facts_to_add': 'integer', 'has_facts_to_add': 'boolean', 'next_fact_sort_order': 'integer', 'max_activation_seq': 'integer', 'next_activation_seq': 'integer', 'max_listed_sort_order': 'integer', 'next_listed_sort_order': 'integer', 'max_sort_order': 'integer', 'next_candidate_sort_order': 'integer'},
     'calculated': {'next_candidate_sort_order', 'is_consistent', 'name', 'has_facts_to_add', 'next_listed_sort_order', 'next_activation_seq', 'conclusions_message'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_stated_facts', 'op': 'SUM', 'table': 'statements', 'target': 'in_effect_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_conclusions', 'op': 'SUM', 'table': 'statements', 'target': 'conclusion_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_violations', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'count_of_facts_to_add', 'op': 'SUM', 'table': 'statements', 'target': 'listed_off_unit', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None},
        {'field': 'next_fact_sort_order', 'op': 'MIN', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id'), ('listed_off_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'max_activation_seq', 'op': 'MAX', 'table': 'statements', 'target': 'activation_seq', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None, 'empty': 0},
        {'field': 'max_listed_sort_order', 'op': 'MAX', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id'), ('listed_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'max_sort_order', 'op': 'MAX', 'table': 'statements', 'target': 'sort_order', 'criteria': [('graph', 'raw_field', 'graph_id')], 'suffix': None, 'empty': 0},]},
    {'name': 'Rules', 'file': 'rules', 'rulebook_rows': 5,
     'compute': compute_rules_fields,
     'fields': ['rule_id', 'label', 'explanation', 'is_enabled', 'sort_order', 'name', 'count_of_firings'],
     'datatypes': {'name': 'string', 'count_of_firings': 'integer'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_firings', 'op': 'SUM', 'table': 'firings', 'target': 'fired_unit', 'criteria': [('rule', 'raw_field', 'rule_id')], 'suffix': None},]},
    {'name': 'FiringKinds', 'file': 'firing_kinds', 'rulebook_rows': 6,
     'compute': compute_firing_kinds_fields,
     'fields': ['firing_kind_id', 'rule', 'wording', 'sort_order', 'name', 'rule_enabled'],
     'datatypes': {'name': 'string', 'rule_enabled': 'boolean'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},],
     'aggregations': []},
    {'name': 'Things', 'file': 'things', 'rulebook_rows': 9,
     'compute': compute_things_fields,
     'fields': ['thing_id', 'label', 'kind', 'sort_order', 'portrait', 'portrait_name', 'portrait_page', 'portrait_image', 'portrait_crop', 'portrait_width', 'portrait_height', 'name', 'node_key', 'count_of_children', 'count_of_grandchildren', 'count_as_place', 'count_as_subject', 'count_as_object', 'is_in_graph', 'node_kind'],
     'datatypes': {'portrait_name': 'string', 'portrait_page': 'string', 'portrait_image': 'string', 'portrait_crop': 'string', 'portrait_width': 'integer', 'portrait_height': 'integer', 'name': 'string', 'node_key': 'string', 'count_of_children': 'integer', 'count_of_grandchildren': 'integer', 'count_as_place': 'integer', 'count_as_subject': 'integer', 'count_as_object': 'integer', 'is_in_graph': 'boolean', 'node_kind': 'string'},
     'calculated': {'node_kind', 'is_in_graph', 'name', 'node_key'},
     'lookups': [
        {'field': 'portrait_name', 'target': 'portraits', 'return': 'display_name', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_page', 'target': 'portraits', 'return': 'page', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_image', 'target': 'portraits', 'return': 'image', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_crop', 'target': 'portraits', 'return': 'crop', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_width', 'target': 'portraits', 'return': 'width', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_height', 'target': 'portraits', 'return': 'height', 'key': 'portrait', 'match': 'portrait_id'},],
     'aggregations': [
        {'field': 'count_of_children', 'op': 'SUM', 'table': 'statements', 'target': 'parent_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_of_grandchildren', 'op': 'SUM', 'table': 'statements', 'target': 'grandparent_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_place', 'op': 'SUM', 'table': 'statements', 'target': 'place_unit', 'criteria': [('object_thing', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_subject', 'op': 'SUM', 'table': 'statements', 'target': 'holds_unit', 'criteria': [('subject', 'raw_field', 'thing_id')], 'suffix': None},
        {'field': 'count_as_object', 'op': 'SUM', 'table': 'statements', 'target': 'holds_unit', 'criteria': [('object_thing', 'raw_field', 'thing_id')], 'suffix': None},]},
    {'name': 'Portraits', 'file': 'portraits', 'rulebook_rows': 13,
     'compute': compute_portraits_fields,
     'fields': ['portrait_id', 'display_name', 'page', 'image', 'crop', 'width', 'height', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PortraitAliases', 'file': 'portrait_aliases', 'rulebook_rows': 32,
     'compute': compute_portrait_aliases_fields,
     'fields': ['portrait_alias_id', 'portrait', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Properties', 'file': 'properties', 'rulebook_rows': 10,
     'compute': compute_properties_fields,
     'fields': ['property_id', 'label', 'property_kind', 'datatype', 'is_user_addable', 'has_one_current_value', 'is_symmetric', 'domain_class', 'range_class', 'sort_order', 'value_node_label', 'current_value_wording', 'input_name', 'record_kind', 'record_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PropertyAxioms', 'file': 'property_axioms', 'rulebook_rows': 4,
     'compute': compute_property_axioms_fields,
     'fields': ['property_axiom_id', 'kind', 'property', 'first', 'second', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Statements', 'file': 'statements', 'rulebook_rows': 270,
     'compute': compute_statements_fields,
     'fields': ['statement_id', 'graph', 'subject', 'property', 'object_thing', 'object_value', 'is_listed', 'is_built_in', 'is_detail', 'is_stated', 'activation_seq', 'sort_order', 'subject_label', 'property_label', 'object_label', 'property_datatype', 'property_has_one_current_value', 'property_domain_class', 'property_range_class', 'literal_quote', 'literal_type_marker', 'built_in_source_text', 'user_source_text', 'next_fact_sort_order', 'is_literal', 'object_text', 'name', 'words', 'source', 'subject_property_key', 'latest_sibling_activation_seq', 'is_in_effect_when_stated', 'is_in_effect', 'listed_unit', 'in_effect_unit', 'listed_off_unit', 'is_next_to_add', 'count_of_inverse_firings', 'count_of_symmetric_firings', 'holds_before_chain', 'count_of_chain_firings', 'holds_before_typing', 'count_of_type_firings', 'holds', 'is_conclusion', 'holds_unit', 'conclusion_unit', 'parent_unit', 'grandparent_unit', 'place_unit', 'first_pre_chain_order_key', 'snap_position', 'first_fired_order_key', 'count_of_chosen_firings', 'subject_node_key', 'object_node_key', 'subject_node_kind', 'object_thing_node_kind', 'object_node_kind', 'object_value_node_label', 'count_of_violations_as_first', 'count_of_violations_as_second', 'is_in_contradiction'],
     'datatypes': {'subject_label': 'string', 'property_label': 'string', 'object_label': 'string', 'property_datatype': 'string', 'property_has_one_current_value': 'boolean', 'property_domain_class': 'string', 'property_range_class': 'string', 'literal_quote': 'string', 'literal_type_marker': 'string', 'built_in_source_text': 'string', 'user_source_text': 'string', 'next_fact_sort_order': 'integer', 'is_literal': 'boolean', 'object_text': 'string', 'name': 'string', 'words': 'string', 'source': 'string', 'subject_property_key': 'string', 'latest_sibling_activation_seq': 'integer', 'is_in_effect_when_stated': 'boolean', 'is_in_effect': 'boolean', 'listed_unit': 'integer', 'in_effect_unit': 'integer', 'listed_off_unit': 'integer', 'is_next_to_add': 'boolean', 'count_of_inverse_firings': 'integer', 'count_of_symmetric_firings': 'integer', 'holds_before_chain': 'boolean', 'count_of_chain_firings': 'integer', 'holds_before_typing': 'boolean', 'count_of_type_firings': 'integer', 'holds': 'boolean', 'is_conclusion': 'boolean', 'holds_unit': 'integer', 'conclusion_unit': 'integer', 'parent_unit': 'integer', 'grandparent_unit': 'integer', 'place_unit': 'integer', 'first_pre_chain_order_key': 'number', 'snap_position': 'number', 'first_fired_order_key': 'number', 'count_of_chosen_firings': 'integer', 'subject_node_key': 'string', 'object_node_key': 'string', 'subject_node_kind': 'string', 'object_thing_node_kind': 'string', 'object_node_kind': 'string', 'object_value_node_label': 'string', 'count_of_violations_as_first': 'integer', 'count_of_violations_as_second': 'integer', 'is_in_contradiction': 'boolean'},
     'calculated': {'words', 'conclusion_unit', 'parent_unit', 'is_in_contradiction', 'listed_off_unit', 'source', 'subject_property_key', 'grandparent_unit', 'listed_unit', 'object_node_key', 'is_conclusion', 'is_next_to_add', 'in_effect_unit', 'is_in_effect_when_stated', 'holds_before_typing', 'is_in_effect', 'holds_before_chain', 'subject_node_key', 'holds_unit', 'place_unit', 'is_literal', 'object_node_kind', 'object_text', 'snap_position', 'name', 'holds'},
     'lookups': [
        {'field': 'subject_label', 'target': 'things', 'return': 'label', 'key': 'subject', 'match': 'thing_id'},
        {'field': 'property_label', 'target': 'properties', 'return': 'label', 'key': 'property', 'match': 'property_id'},
        {'field': 'object_label', 'target': 'things', 'return': 'label', 'key': 'object_thing', 'match': 'thing_id'},
        {'field': 'property_datatype', 'target': 'properties', 'return': 'datatype', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_has_one_current_value', 'target': 'properties', 'return': 'has_one_current_value', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_domain_class', 'target': 'properties', 'return': 'domain_class', 'key': 'property', 'match': 'property_id'},
        {'field': 'property_range_class', 'target': 'properties', 'return': 'range_class', 'key': 'property', 'match': 'property_id'},
        {'field': 'literal_quote', 'target': 'graphs', 'return': 'literal_quote', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'literal_type_marker', 'target': 'graphs', 'return': 'literal_type_marker', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'built_in_source_text', 'target': 'graphs', 'return': 'built_in_source_text', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'user_source_text', 'target': 'graphs', 'return': 'user_source_text', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'next_fact_sort_order', 'target': 'graphs', 'return': 'next_fact_sort_order', 'key': 'graph', 'match': 'graph_id'},
        {'field': 'subject_node_kind', 'target': 'things', 'return': 'node_kind', 'key': 'subject', 'match': 'thing_id'},
        {'field': 'object_thing_node_kind', 'target': 'things', 'return': 'node_kind', 'key': 'object_thing', 'match': 'thing_id'},
        {'field': 'object_value_node_label', 'target': 'properties', 'return': 'value_node_label', 'key': 'property', 'match': 'property_id'},],
     'aggregations': [
        {'field': 'latest_sibling_activation_seq', 'op': 'MAX', 'table': 'statements', 'target': 'activation_seq', 'criteria': [('subject_property_key', 'field', 'subject_property_key')], 'suffix': None, 'empty': 0},
        {'field': 'count_of_inverse_firings', 'op': 'SUM', 'table': 'firings', 'target': 'inverse_fired_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_symmetric_firings', 'op': 'SUM', 'table': 'firings', 'target': 'symmetric_fired_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_chain_firings', 'op': 'SUM', 'table': 'firings', 'target': 'chain_fired_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_type_firings', 'op': 'SUM', 'table': 'firings', 'target': 'type_fired_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'first_pre_chain_order_key', 'op': 'MIN', 'table': 'firings', 'target': 'pre_chain_order_key', 'criteria': [('target', 'raw_field', 'statement_id'), ('pre_chain_fired_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'first_fired_order_key', 'op': 'MIN', 'table': 'firings', 'target': 'order_key', 'criteria': [('target', 'raw_field', 'statement_id'), ('fired_unit', 'literal', 1)], 'suffix': None, 'empty': 0},
        {'field': 'count_of_chosen_firings', 'op': 'SUM', 'table': 'firings', 'target': 'chosen_unit', 'criteria': [('target', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_violations_as_first', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('first', 'raw_field', 'statement_id')], 'suffix': None},
        {'field': 'count_of_violations_as_second', 'op': 'SUM', 'table': 'disjoint_checks', 'target': 'violation_unit', 'criteria': [('second', 'raw_field', 'statement_id')], 'suffix': None},]},
    {'name': 'Firings', 'file': 'firings', 'rulebook_rows': 465,
     'compute': compute_firings_fields,
     'fields': ['firing_id', 'kind', 'rule', 'target', 'first', 'second', 'rule_enabled', 'kind_wording', 'kind_sort_order', 'target_name', 'target_subject_label', 'target_property_label', 'target_object_text', 'target_is_conclusion', 'target_subject_node_key', 'target_object_node_key', 'target_first_fired_order_key', 'first_words', 'second_words', 'first_is_in_effect', 'first_holds_before_chain', 'second_holds_before_chain', 'first_holds_before_typing', 'first_property', 'first_property_domain_class', 'first_property_range_class', 'first_sort_order', 'second_is_in_effect', 'first_snap_position', 'second_snap_position', 'inverse_fired_unit', 'symmetric_fired_unit', 'chain_fired_unit', 'type_fired_unit', 'fired_unit', 'pre_chain_fired_unit', 'pre_chain_order_key', 'round', 'order_key', 'is_chosen', 'chosen_unit', 'card_text', 'name'],
     'datatypes': {'rule_enabled': 'boolean', 'kind_wording': 'string', 'kind_sort_order': 'integer', 'target_name': 'string', 'target_subject_label': 'string', 'target_property_label': 'string', 'target_object_text': 'string', 'target_is_conclusion': 'boolean', 'target_subject_node_key': 'string', 'target_object_node_key': 'string', 'target_first_fired_order_key': 'number', 'first_words': 'string', 'second_words': 'string', 'first_is_in_effect': 'boolean', 'first_holds_before_chain': 'boolean', 'second_holds_before_chain': 'boolean', 'first_holds_before_typing': 'boolean', 'first_property': 'string', 'first_property_domain_class': 'string', 'first_property_range_class': 'string', 'first_sort_order': 'integer', 'second_is_in_effect': 'boolean', 'first_snap_position': 'number', 'second_snap_position': 'number', 'inverse_fired_unit': 'integer', 'symmetric_fired_unit': 'integer', 'chain_fired_unit': 'integer', 'type_fired_unit': 'integer', 'fired_unit': 'integer', 'pre_chain_fired_unit': 'integer', 'pre_chain_order_key': 'number', 'round': 'integer', 'order_key': 'number', 'is_chosen': 'boolean', 'chosen_unit': 'integer', 'card_text': 'string', 'name': 'string'},
     'calculated': {'pre_chain_fired_unit', 'round', 'fired_unit', 'chain_fired_unit', 'card_text', 'order_key', 'name', 'symmetric_fired_unit', 'inverse_fired_unit', 'pre_chain_order_key', 'chosen_unit', 'type_fired_unit', 'is_chosen'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},
        {'field': 'kind_wording', 'target': 'firing_kinds', 'return': 'wording', 'key': 'kind', 'match': 'firing_kind_id'},
        {'field': 'kind_sort_order', 'target': 'firing_kinds', 'return': 'sort_order', 'key': 'kind', 'match': 'firing_kind_id'},
        {'field': 'target_name', 'target': 'statements', 'return': 'name', 'key': 'target', 'match': 'statement_id'},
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
        {'field': 'first_holds_before_chain', 'target': 'statements', 'return': 'holds_before_chain', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds_before_chain', 'target': 'statements', 'return': 'holds_before_chain', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_holds_before_typing', 'target': 'statements', 'return': 'holds_before_typing', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property', 'target': 'statements', 'return': 'property', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property_domain_class', 'target': 'statements', 'return': 'property_domain_class', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_property_range_class', 'target': 'statements', 'return': 'property_range_class', 'key': 'first', 'match': 'statement_id'},
        {'field': 'first_sort_order', 'target': 'statements', 'return': 'sort_order', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_is_in_effect', 'target': 'statements', 'return': 'is_in_effect', 'key': 'second', 'match': 'statement_id'},
        {'field': 'first_snap_position', 'target': 'statements', 'return': 'snap_position', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_snap_position', 'target': 'statements', 'return': 'snap_position', 'key': 'second', 'match': 'statement_id'},],
     'aggregations': []},
    {'name': 'DisjointChecks', 'file': 'disjoint_checks', 'rulebook_rows': 42,
     'compute': compute_disjoint_checks_fields,
     'fields': ['disjoint_check_id', 'graph', 'rule', 'first', 'second', 'rule_enabled', 'first_holds', 'second_holds', 'subject_label', 'object_label', 'violation_unit', 'alarm_text', 'name'],
     'datatypes': {'rule_enabled': 'boolean', 'first_holds': 'boolean', 'second_holds': 'boolean', 'subject_label': 'string', 'object_label': 'string', 'violation_unit': 'integer', 'alarm_text': 'string', 'name': 'string'},
     'calculated': {'violation_unit', 'alarm_text', 'name'},
     'lookups': [
        {'field': 'rule_enabled', 'target': 'rules', 'return': 'is_enabled', 'key': 'rule', 'match': 'rule_id'},
        {'field': 'first_holds', 'target': 'statements', 'return': 'holds', 'key': 'first', 'match': 'statement_id'},
        {'field': 'second_holds', 'target': 'statements', 'return': 'holds', 'key': 'second', 'match': 'statement_id'},
        {'field': 'subject_label', 'target': 'statements', 'return': 'subject_label', 'key': 'first', 'match': 'statement_id'},
        {'field': 'object_label', 'target': 'statements', 'return': 'object_label', 'key': 'first', 'match': 'statement_id'},],
     'aggregations': []},
    {'name': 'Scenarios', 'file': 'scenarios', 'rulebook_rows': 7,
     'compute': compute_scenarios_fields,
     'fields': ['scenario_id', 'graph', 'label', 'note', 'sort_order', 'button_group', 'is_primary', 'fact_baseline', 'layout', 'clears_selection', 'clears_form_message', 'name', 'graph_has_facts_to_add', 'is_available'],
     'datatypes': {'name': 'string', 'graph_has_facts_to_add': 'boolean', 'is_available': 'boolean'},
     'calculated': {'is_available', 'name'},
     'lookups': [
        {'field': 'graph_has_facts_to_add', 'target': 'graphs', 'return': 'has_facts_to_add', 'key': 'graph', 'match': 'graph_id'},],
     'aggregations': []},
    {'name': 'ScenarioFactChanges', 'file': 'scenario_fact_changes', 'rulebook_rows': 6,
     'compute': compute_scenario_fact_changes_fields,
     'fields': ['scenario_fact_change_id', 'scenario', 'subject', 'property', 'object_key', 'action', 'adds_to_list', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScenarioRuleSettings', 'file': 'scenario_rule_settings', 'rulebook_rows': 10,
     'compute': compute_scenario_rule_settings_fields,
     'fields': ['scenario_rule_setting_id', 'scenario', 'rule', 'is_enabled', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'NodeLayouts', 'file': 'node_layouts', 'rulebook_rows': 26,
     'compute': compute_node_layouts_fields,
     'fields': ['node_layout_id', 'layout', 'node_key', 'x', 'y', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'LayoutSlots', 'file': 'layout_slots', 'rulebook_rows': 8,
     'compute': compute_layout_slots_fields,
     'fields': ['layout_slot_id', 'sort_order', 'x', 'y', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PageTexts', 'file': 'page_texts', 'rulebook_rows': 264,
     'compute': compute_page_texts_fields,
     'fields': ['page_text_id', 'text', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Engines', 'file': 'engines', 'rulebook_rows': 3,
     'compute': compute_engines_fields,
     'fields': ['engine_id', 'label', 'substrate', 'is_default', 'description', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'RulebookTools', 'file': 'rulebook_tools', 'rulebook_rows': 18,
     'compute': compute_rulebook_tools_fields,
     'fields': ['rulebook_tool_id', 'label', 'adds', 'href', 'link_text', 'sort_order', 'form', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBTables', 'file': 'erb_tables', 'rulebook_rows': 0,
     'compute': compute_erb_tables_fields,
     'fields': ['erb_table_id', 'table_name', 'description', 'is_meta_table', 'is_tenant_scoped', 'tenant_parent_table', 'tenant_parent_field', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFields', 'file': 'erb_fields', 'rulebook_rows': 0,
     'compute': compute_erb_fields_fields,
     'fields': ['erb_field_id', 'erb_table', 'field_name', 'field_type', 'datatype', 'is_primary_key', 'description'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoles', 'file': 'erb_roles', 'rulebook_rows': 3,
     'compute': compute_erb_roles_fields,
     'fields': ['erb_role_id', 'title', 'description', 'default_crud', 'default_row_filter', 'is_admin_equivalent', 'is_tenant_exempt', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBUsers', 'file': 'erb_users', 'rulebook_rows': 1,
     'compute': compute_erb_users_fields,
     'fields': ['erb_user_id', 'email_address', 'display_name', 'erb_role', 'external_user_id', 'is_active'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoleTablePermissions', 'file': 'erb_role_table_permissions', 'rulebook_rows': 0,
     'compute': compute_erb_role_table_permissions_fields,
     'fields': ['erb_role_table_permission_id', 'erb_role', 'erb_table', 'crud', 'row_filter'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBRoleFieldPermissions', 'file': 'erb_role_field_permissions', 'rulebook_rows': 0,
     'compute': compute_erb_role_field_permissions_fields,
     'fields': ['erb_role_field_permission_id', 'erb_role', 'erb_field', 'crud'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBContextVariables', 'file': 'erb_context_variables', 'rulebook_rows': 3,
     'compute': compute_erb_context_variables_fields,
     'fields': ['erb_context_variable_id', 'datatype', 'source', 'claim_path', 'resolver_sql', 'description'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBPackages', 'file': 'erb_packages', 'rulebook_rows': 0,
     'compute': compute_erb_packages_fields,
     'fields': ['erb_package_id', 'title', 'description', 'primary_phase', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBEpics', 'file': 'erb_epics', 'rulebook_rows': 2,
     'compute': compute_erb_epics_fields,
     'fields': ['erb_epic_id', 'title', 'description', 'price_adjustment', 'single_package', 'image_url', 'erb_package', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFeatures', 'file': 'erb_features', 'rulebook_rows': 0,
     'compute': compute_erb_features_fields,
     'fields': ['erb_feature_id', 'title', 'erb_epic', 'erb_package', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBEffortClasses', 'file': 'erb_effort_classes', 'rulebook_rows': 3,
     'compute': compute_erb_effort_classes_fields,
     'fields': ['erb_effort_class_id', 'title', 'complexity_weight', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBDeliveryDisciplines', 'file': 'erb_delivery_disciplines', 'rulebook_rows': 2,
     'compute': compute_erb_delivery_disciplines_fields,
     'fields': ['erb_delivery_discipline_id', 'title', 'share_percent', 'description', 'client_visible', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBBuildPhases', 'file': 'erb_build_phases', 'rulebook_rows': 1,
     'compute': compute_erb_build_phases_fields,
     'fields': ['erb_build_phase_id', 'phase_number', 'title', 'description', 'price_adjustment', 'single_package', 'image_url', 'quoted_price', 'duration_months', 'phase_kind', 'is_current_bid'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBUserStories', 'file': 'erb_user_stories', 'rulebook_rows': 12,
     'compute': compute_erb_user_stories_fields,
     'fields': ['erb_user_story_id', 'req_id', 'story_text', 'short_title', 'description', 'image_url', 'erb_build_phase', 'erb_epic', 'erb_feature', 'erb_effort_class', 'depends_on_story', 'needs_new_rulebook_modelling', 'spike_coverage_percent', 'rulebook_gap_note', 'roadblock', 'is_in_scope', 'erb_role', 'price', 'priority', 'is_offered', 'is_included_by_default', 'is_required'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBAcceptanceCriteria', 'file': 'erb_acceptance_criteria', 'rulebook_rows': 32,
     'compute': compute_erb_acceptance_criteria_fields,
     'fields': ['erb_acceptance_criterion_id', 'erb_user_story', 'criterion', 'sort_order', 'depends_on_criterion', 'is_accepted', 'accepted_at', 'accepted_by'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBProposalSections', 'file': 'erb_proposal_sections', 'rulebook_rows': 2,
     'compute': compute_erb_proposal_sections_fields,
     'fields': ['erb_proposal_section_id', 'section_key', 'title', 'body', 'mode', 'sort_order', 'client_visible'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBStatusSnapshots', 'file': 'erb_status_snapshots', 'rulebook_rows': 0,
     'compute': compute_erb_status_snapshots_fields,
     'fields': ['erb_status_snapshot_id', 'taken_at', 'erb_build_phase', 'stories_in_scope', 'criteria_total', 'criteria_accepted', 'units_total', 'units_accepted', 'accepted_percent', 'note'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBStoryDependencies', 'file': 'erb_story_dependencies', 'rulebook_rows': 0,
     'compute': compute_erb_story_dependencies_fields,
     'fields': ['erb_story_dependency_id', 'erb_user_story', 'depends_on_story', 'note'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBProposalLines', 'file': 'erb_proposal_lines', 'rulebook_rows': 0,
     'compute': compute_erb_proposal_lines_fields,
     'fields': ['erb_proposal_line_id', 'title', 'description', 'kind', 'basis', 'amount', 'percent', 'hours', 'hourly_rate', 'recurrence', 'yearly_amount', 'is_optional', 'is_included_by_default', 'is_estimate', 'line_group', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBDiscountTiers', 'file': 'erb_discount_tiers', 'rulebook_rows': 0,
     'compute': compute_erb_discount_tiers_fields,
     'fields': ['erb_discount_tier_id', 'title', 'minimum_amount', 'percent', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
]

# ERB_CLOSURES materializes each vw_<entity>_closure view aggregations read.
ERB_CLOSURES = [
]
