"""
ERB SDK (GENERATED - DO NOT EDIT)
=================================
Generated from: effortless-rulebook/south-park-ontology-in-sdlaf-rulebook.json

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
# REASONING
# The one world the rules reason over, and the switch of each of her five rules. Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row.
# =============================================================================

# Level 1

def calc_reasoning_name(label):
    """
    The world's name.
    
    Formula: ={{Label}}
    """
    return label

def calc_reasoning_count_of_stated_facts(count_of_stated_parent_of, count_of_stated_child_of, count_of_stated_marriages, count_of_stated_friendships, count_of_stated_enrollments, count_of_stated_individual_facts, count_of_current_grade_levels, count_of_current_roles, count_of_other_facts):
    """
    Every stated fact in effect: what her page counts as stated.
    
    Formula: ={{CountOfStatedParentOf}} + {{CountOfStatedChildOf}} + {{CountOfStatedMarriages}} + {{CountOfStatedFriendships}} + {{CountOfStatedEnrollments}} + {{CountOfStatedIndividualFacts}} + {{CountOfCurrentGradeLevels}} + {{CountOfCurrentRoles}} + {{CountOfOtherFacts}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(count_of_stated_parent_of, count_of_stated_child_of), count_of_stated_marriages), count_of_stated_friendships), count_of_stated_enrollments), count_of_stated_individual_facts), count_of_current_grade_levels), count_of_current_roles), count_of_other_facts))

def calc_reasoning_count_of_conclusions(count_of_child_of_conclusions, count_of_parent_of_conclusions, count_of_mirrored_marriages, count_of_mirrored_friendships, count_of_grandparent_conclusions, count_of_person_conclusions, count_of_school_conclusions):
    """
    Every fact the rules conclude that nobody stated.
    
    Formula: ={{CountOfChildOfConclusions}} + {{CountOfParentOfConclusions}} + {{CountOfMirroredMarriages}} + {{CountOfMirroredFriendships}} + {{CountOfGrandparentConclusions}} + {{CountOfPersonConclusions}} + {{CountOfSchoolConclusions}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(count_of_child_of_conclusions, count_of_parent_of_conclusions), count_of_mirrored_marriages), count_of_mirrored_friendships), count_of_grandparent_conclusions), count_of_person_conclusions), count_of_school_conclusions))

def calc_reasoning_is_consistent(count_of_contradictions):
    """
    No contradiction is found.
    
    Formula: ={{CountOfContradictions}} = 0
    """
    return _erb.erb_eq(count_of_contradictions, 0)

# Level 2

def calc_reasoning_summary(count_of_stated_facts, count_of_conclusions, count_of_contradictions):
    """
    The whole world in one line.
    
    Formula: =CONCAT({{CountOfStatedFacts}}, " stated facts, ", {{CountOfConclusions}}, " conclusions, ", {{CountOfContradictions}}, " contradictions")
    """
    return (_erb.erb_text(count_of_stated_facts) + ' stated facts, ' + _erb.erb_text(count_of_conclusions) + ' conclusions, ' + _erb.erb_text(count_of_contradictions) + ' contradictions')


def compute_reasoning_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Reasoning.
    
    The one world the rules reason over, and the switch of each of her five rules. Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_reasoning_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['count_of_stated_facts'] = calc_reasoning_count_of_stated_facts(result.get('count_of_stated_parent_of'), result.get('count_of_stated_child_of'), result.get('count_of_stated_marriages'), result.get('count_of_stated_friendships'), result.get('count_of_stated_enrollments'), result.get('count_of_stated_individual_facts'), result.get('count_of_current_grade_levels'), result.get('count_of_current_roles'), result.get('count_of_other_facts'))
    except Exception as _field_exc:
        result['count_of_stated_facts'] = None
        result.setdefault('_erb_errors', {})['count_of_stated_facts'] = str(_field_exc)
    try:
        result['count_of_conclusions'] = calc_reasoning_count_of_conclusions(result.get('count_of_child_of_conclusions'), result.get('count_of_parent_of_conclusions'), result.get('count_of_mirrored_marriages'), result.get('count_of_mirrored_friendships'), result.get('count_of_grandparent_conclusions'), result.get('count_of_person_conclusions'), result.get('count_of_school_conclusions'))
    except Exception as _field_exc:
        result['count_of_conclusions'] = None
        result.setdefault('_erb_errors', {})['count_of_conclusions'] = str(_field_exc)
    try:
        result['is_consistent'] = calc_reasoning_is_consistent(result.get('count_of_contradictions'))
    except Exception as _field_exc:
        result['is_consistent'] = None
        result.setdefault('_erb_errors', {})['is_consistent'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['summary'] = calc_reasoning_summary(result.get('count_of_stated_facts'), result.get('count_of_conclusions'), result.get('count_of_contradictions'))
    except Exception as _field_exc:
        result['summary'] = None
        result.setdefault('_erb_errors', {})['summary'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'summary']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PORTRAITS
# The picture of each individual, linked from its Fandom page (never downloaded).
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
    
    The picture of each individual, linked from its Fandom page (never downloaded).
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
# INDIVIDUALS
# Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, spouses, friends, schools, students) rolls up here.
# =============================================================================

# Level 1

def calc_individuals_name(label):
    """
    The individual's name.
    
    Formula: ={{Label}}
    """
    return label

def calc_individuals_has_age(age):
    """
    An age is stated.
    
    Formula: ={{Age}} <> "" 
    """
    return (not (age is None or age == ""))

def calc_individuals_latest_grade_level_record(count_of_grade_level_records, individual_id, latest_grade_level_seq):
    """
    Key of the latest hasGradeLevel record.
    
    Formula: =IF({{CountOfGradeLevelRecords}} > 0, CONCAT({{IndividualId}}, "|hasGradeLevel|", {{LatestGradeLevelSeq}}), "")
    """
    return ((_erb.erb_text(individual_id) + '|hasGradeLevel|' + _erb.erb_text(latest_grade_level_seq)) if _erb.erb_bool3(_erb.erb_cmp(count_of_grade_level_records, '>', 0)) else '')

def calc_individuals_latest_role_record(count_of_role_records, individual_id, latest_role_seq):
    """
    Key of the latest hasRole record.
    
    Formula: =IF({{CountOfRoleRecords}} > 0, CONCAT({{IndividualId}}, "|hasRole|", {{LatestRoleSeq}}), "")
    """
    return ((_erb.erb_text(individual_id) + '|hasRole|' + _erb.erb_text(latest_role_seq)) if _erb.erb_bool3(_erb.erb_cmp(count_of_role_records, '>', 0)) else '')

def calc_individuals_has_person_evidence(school_count, has_grade_level, has_role):
    """
    Something is stated that only a Person has: it attends a place, or has a grade level or a role.
    
    Formula: =OR({{SchoolCount}} > 0, {{HasGradeLevel}}, {{HasRole}})
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_cmp(school_count, '>', 0)), _erb.erb_bool3(has_grade_level), _erb.erb_bool3(has_role))

def calc_individuals_is_school_by_range(domain_range_is_on, student_count):
    """
    The Domain and range rule makes this individual a School: somebody attends it.
    
    Formula: =AND({{DomainRangeIsOn}}, {{StudentCount}} > 0)
    """
    return _erb.erb_and(_erb.erb_bool3(domain_range_is_on), _erb.erb_bool3(_erb.erb_cmp(student_count, '>', 0)))

def calc_individuals_is_spouse_of_fact_count(stated_spouse_count, mirrored_spouse_count):
    """
    Her isSpouseOf facts about this individual that hold.
    
    Formula: ={{StatedSpouseCount}} + {{MirroredSpouseCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_spouse_count, mirrored_spouse_count))

def calc_individuals_spouse_count(stated_spouse_count, spouse_stated_only_by_other_count):
    """
    Spouses, whichever partner stated the marriage.
    
    Formula: ={{StatedSpouseCount}} + {{SpouseStatedOnlyByOtherCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_spouse_count, spouse_stated_only_by_other_count))

def calc_individuals_is_friend_of_fact_count(stated_friend_count, mirrored_friend_count):
    """
    Her isFriendOf facts about this individual that hold.
    
    Formula: ={{StatedFriendCount}} + {{MirroredFriendCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_friend_count, mirrored_friend_count))

def calc_individuals_friend_count(stated_friend_count, friend_stated_only_by_other_count):
    """
    Friends, whichever of the two stated the friendship.
    
    Formula: ={{StatedFriendCount}} + {{FriendStatedOnlyByOtherCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_friend_count, friend_stated_only_by_other_count))

# Level 2

def calc_individuals_stated_fact_count(is_asserted_person, is_asserted_school, has_age):
    """
    Facts stated on this row itself.
    
    Formula: =IF({{IsAssertedPerson}}, 1, 0) + IF({{IsAssertedSchool}}, 1, 0) + IF({{HasAge}}, 1, 0)
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add((1 if (is_asserted_person is True) else 0), (1 if (is_asserted_school is True) else 0)), (1 if _erb.erb_bool3(has_age) else 0)))

def calc_individuals_current_grade_level_record(has_grade_level, latest_grade_level_record):
    """
    Key of the hasGradeLevel record in effect, when there is one.
    
    Formula: =IF({{HasGradeLevel}}, {{LatestGradeLevelRecord}}, "")
    """
    return (latest_grade_level_record if _erb.erb_bool3(has_grade_level) else '')

def calc_individuals_current_role_record(has_role, latest_role_record):
    """
    Key of the hasRole record in effect, when there is one.
    
    Formula: =IF({{HasRole}}, {{LatestRoleRecord}}, "")
    """
    return (latest_role_record if _erb.erb_bool3(has_role) else '')

def calc_individuals_is_person_by_domain(domain_range_is_on, has_person_evidence):
    """
    The Domain and range rule makes this individual a Person.
    
    Formula: =AND({{DomainRangeIsOn}}, {{HasPersonEvidence}})
    """
    return _erb.erb_and(_erb.erb_bool3(domain_range_is_on), _erb.erb_bool3(has_person_evidence))

def calc_individuals_is_school(is_asserted_school, is_school_by_range):
    """
    Known to be a School: asserted or concluded. Not known otherwise.
    
    Formula: =IF(OR({{IsAssertedSchool}}, {{IsSchoolByRange}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_asserted_school is True), _erb.erb_bool3(is_school_by_range))) else None)

def calc_individuals_is_school_concluded(is_school_by_range, is_asserted_school):
    """
    Concluded to be a School, with nobody having stated it.
    
    Formula: =IF(AND({{IsSchoolByRange}}, NOT({{IsAssertedSchool}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_school_by_range), _erb.erb_bool3(_erb.erb_not((is_asserted_school is True))))) else None)

# Level 3

def calc_individuals_is_person(is_asserted_person, is_person_by_domain):
    """
    Known to be a Person: asserted or concluded. Not known otherwise (never false).
    
    Formula: =IF(OR({{IsAssertedPerson}}, {{IsPersonByDomain}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_asserted_person is True), _erb.erb_bool3(is_person_by_domain))) else None)

def calc_individuals_is_person_concluded(is_person_by_domain, is_asserted_person):
    """
    Concluded to be a Person, with nobody having stated it.
    
    Formula: =IF(AND({{IsPersonByDomain}}, NOT({{IsAssertedPerson}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_person_by_domain), _erb.erb_bool3(_erb.erb_not((is_asserted_person is True))))) else None)

# Level 4

def calc_individuals_classes(is_person, is_school):
    """
    What this individual is known to be.
    
    Formula: =IF(AND({{IsPerson}}, {{IsSchool}}), "Person, School", IF({{IsPerson}}, "Person", IF({{IsSchool}}, "School", "")))
    """
    return ('Person, School' if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_person), _erb.erb_bool3(is_school))) else ('Person' if _erb.erb_bool3(is_person) else ('School' if _erb.erb_bool3(is_school) else '')))


def compute_individuals_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Individuals.
    
    Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, spouses, friends, schools, students) rolls up here.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_individuals_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['has_age'] = calc_individuals_has_age(result.get('age'))
    except Exception as _field_exc:
        result['has_age'] = None
        result.setdefault('_erb_errors', {})['has_age'] = str(_field_exc)
    try:
        result['latest_grade_level_record'] = calc_individuals_latest_grade_level_record(result.get('count_of_grade_level_records'), result.get('individual_id'), result.get('latest_grade_level_seq'))
    except Exception as _field_exc:
        result['latest_grade_level_record'] = None
        result.setdefault('_erb_errors', {})['latest_grade_level_record'] = str(_field_exc)
    try:
        result['latest_role_record'] = calc_individuals_latest_role_record(result.get('count_of_role_records'), result.get('individual_id'), result.get('latest_role_seq'))
    except Exception as _field_exc:
        result['latest_role_record'] = None
        result.setdefault('_erb_errors', {})['latest_role_record'] = str(_field_exc)
    try:
        result['has_person_evidence'] = calc_individuals_has_person_evidence(result.get('school_count'), result.get('has_grade_level'), result.get('has_role'))
    except Exception as _field_exc:
        result['has_person_evidence'] = None
        result.setdefault('_erb_errors', {})['has_person_evidence'] = str(_field_exc)
    try:
        result['is_school_by_range'] = calc_individuals_is_school_by_range(result.get('domain_range_is_on'), result.get('student_count'))
    except Exception as _field_exc:
        result['is_school_by_range'] = None
        result.setdefault('_erb_errors', {})['is_school_by_range'] = str(_field_exc)
    try:
        result['is_spouse_of_fact_count'] = calc_individuals_is_spouse_of_fact_count(result.get('stated_spouse_count'), result.get('mirrored_spouse_count'))
    except Exception as _field_exc:
        result['is_spouse_of_fact_count'] = None
        result.setdefault('_erb_errors', {})['is_spouse_of_fact_count'] = str(_field_exc)
    try:
        result['spouse_count'] = calc_individuals_spouse_count(result.get('stated_spouse_count'), result.get('spouse_stated_only_by_other_count'))
    except Exception as _field_exc:
        result['spouse_count'] = None
        result.setdefault('_erb_errors', {})['spouse_count'] = str(_field_exc)
    try:
        result['is_friend_of_fact_count'] = calc_individuals_is_friend_of_fact_count(result.get('stated_friend_count'), result.get('mirrored_friend_count'))
    except Exception as _field_exc:
        result['is_friend_of_fact_count'] = None
        result.setdefault('_erb_errors', {})['is_friend_of_fact_count'] = str(_field_exc)
    try:
        result['friend_count'] = calc_individuals_friend_count(result.get('stated_friend_count'), result.get('friend_stated_only_by_other_count'))
    except Exception as _field_exc:
        result['friend_count'] = None
        result.setdefault('_erb_errors', {})['friend_count'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['stated_fact_count'] = calc_individuals_stated_fact_count(result.get('is_asserted_person'), result.get('is_asserted_school'), result.get('has_age'))
    except Exception as _field_exc:
        result['stated_fact_count'] = None
        result.setdefault('_erb_errors', {})['stated_fact_count'] = str(_field_exc)
    try:
        result['current_grade_level_record'] = calc_individuals_current_grade_level_record(result.get('has_grade_level'), result.get('latest_grade_level_record'))
    except Exception as _field_exc:
        result['current_grade_level_record'] = None
        result.setdefault('_erb_errors', {})['current_grade_level_record'] = str(_field_exc)
    try:
        result['current_role_record'] = calc_individuals_current_role_record(result.get('has_role'), result.get('latest_role_record'))
    except Exception as _field_exc:
        result['current_role_record'] = None
        result.setdefault('_erb_errors', {})['current_role_record'] = str(_field_exc)
    try:
        result['is_person_by_domain'] = calc_individuals_is_person_by_domain(result.get('domain_range_is_on'), result.get('has_person_evidence'))
    except Exception as _field_exc:
        result['is_person_by_domain'] = None
        result.setdefault('_erb_errors', {})['is_person_by_domain'] = str(_field_exc)
    try:
        result['is_school'] = calc_individuals_is_school(result.get('is_asserted_school'), result.get('is_school_by_range'))
    except Exception as _field_exc:
        result['is_school'] = None
        result.setdefault('_erb_errors', {})['is_school'] = str(_field_exc)
    try:
        result['is_school_concluded'] = calc_individuals_is_school_concluded(result.get('is_school_by_range'), result.get('is_asserted_school'))
    except Exception as _field_exc:
        result['is_school_concluded'] = None
        result.setdefault('_erb_errors', {})['is_school_concluded'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_person'] = calc_individuals_is_person(result.get('is_asserted_person'), result.get('is_person_by_domain'))
    except Exception as _field_exc:
        result['is_person'] = None
        result.setdefault('_erb_errors', {})['is_person'] = str(_field_exc)
    try:
        result['is_person_concluded'] = calc_individuals_is_person_concluded(result.get('is_person_by_domain'), result.get('is_asserted_person'))
    except Exception as _field_exc:
        result['is_person_concluded'] = None
        result.setdefault('_erb_errors', {})['is_person_concluded'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['classes'] = calc_individuals_classes(result.get('is_person'), result.get('is_school'))
    except Exception as _field_exc:
        result['classes'] = None
        result.setdefault('_erb_errors', {})['classes'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'latest_grade_level_record', 'current_grade_level_record', 'latest_role_record', 'current_role_record', 'classes']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PARENTHOODS
# One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own.
# =============================================================================

# Level 1

def calc_parenthoods_name(parent_label, child_label):
    """
    The parenthood in words, from the parent's end.
    
    Formula: =CONCAT({{ParentLabel}}, " is parent of ", {{ChildLabel}})
    """
    return (_erb.erb_text(parent_label) + ' is parent of ' + _erb.erb_text(child_label))

def calc_parenthoods_parent_of_holds(is_stated_as_parent_of, inverse_is_on, is_stated_as_child_of):
    """
    Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement.
    
    Formula: =IF(OR({{IsStatedAsParentOf}}, AND({{InverseIsOn}}, {{IsStatedAsChildOf}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_stated_as_parent_of is True), _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(inverse_is_on), (is_stated_as_child_of is True))))) else None)

def calc_parenthoods_child_of_holds(is_stated_as_child_of, inverse_is_on, is_stated_as_parent_of):
    """
    Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement.
    
    Formula: =IF(OR({{IsStatedAsChildOf}}, AND({{InverseIsOn}}, {{IsStatedAsParentOf}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_stated_as_child_of is True), _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(inverse_is_on), (is_stated_as_parent_of is True))))) else None)

def calc_parenthoods_child_of_sentence(child_label, parent_label):
    """
    The parenthood in words, from the child's end.
    
    Formula: =CONCAT({{ChildLabel}}, " is child of ", {{ParentLabel}})
    """
    return (_erb.erb_text(child_label) + ' is child of ' + _erb.erb_text(parent_label))

def calc_parenthoods_parent_child_key(parent, child):
    """
    The pair, parent first.
    
    Formula: =CONCAT({{Parent}}, "|", {{Child}})
    """
    return (_erb.erb_text(parent) + '|' + _erb.erb_text(child))

def calc_parenthoods_child_parent_key(child, parent):
    """
    The pair, child first.
    
    Formula: =CONCAT({{Child}}, "|", {{Parent}})
    """
    return (_erb.erb_text(child) + '|' + _erb.erb_text(parent))

def calc_parenthoods_parent_is_spouse_of_child(spouse_as_stated_count, symmetric_is_on, spouse_as_mirrored_count):
    """
    The parent is also the child's spouse: stated, or mirrored by the Symmetric rule.
    
    Formula: =OR({{SpouseAsStatedCount}} > 0, AND({{SymmetricIsOn}}, {{SpouseAsMirroredCount}} > 0))
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_cmp(spouse_as_stated_count, '>', 0)), _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(_erb.erb_cmp(spouse_as_mirrored_count, '>', 0)))))

# Level 2

def calc_parenthoods_parent_of_is_concluded(parent_of_holds, is_stated_as_parent_of):
    """
    isParentOf is a conclusion here: it holds and nobody stated it.
    
    Formula: =IF(AND({{ParentOfHolds}}, NOT({{IsStatedAsParentOf}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(parent_of_holds), _erb.erb_bool3(_erb.erb_not((is_stated_as_parent_of is True))))) else None)

def calc_parenthoods_child_of_is_concluded(child_of_holds, is_stated_as_child_of):
    """
    isChildOf is a conclusion here: it holds and nobody stated it.
    
    Formula: =IF(AND({{ChildOfHolds}}, NOT({{IsStatedAsChildOf}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(child_of_holds), _erb.erb_bool3(_erb.erb_not((is_stated_as_child_of is True))))) else None)

def calc_parenthoods_is_contradiction(disjoint_is_on, parent_of_holds, parent_is_spouse_of_child):
    """
    The Disjoint rule objects: the parent is also the spouse of the same person.
    
    Formula: =IF(AND({{DisjointIsOn}}, {{ParentOfHolds}}, {{ParentIsSpouseOfChild}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(disjoint_is_on), _erb.erb_bool3(parent_of_holds), _erb.erb_bool3(parent_is_spouse_of_child))) else None)


def compute_parenthoods_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Parenthoods.
    
    One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_parenthoods_name(result.get('parent_label'), result.get('child_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['parent_of_holds'] = calc_parenthoods_parent_of_holds(result.get('is_stated_as_parent_of'), result.get('inverse_is_on'), result.get('is_stated_as_child_of'))
    except Exception as _field_exc:
        result['parent_of_holds'] = None
        result.setdefault('_erb_errors', {})['parent_of_holds'] = str(_field_exc)
    try:
        result['child_of_holds'] = calc_parenthoods_child_of_holds(result.get('is_stated_as_child_of'), result.get('inverse_is_on'), result.get('is_stated_as_parent_of'))
    except Exception as _field_exc:
        result['child_of_holds'] = None
        result.setdefault('_erb_errors', {})['child_of_holds'] = str(_field_exc)
    try:
        result['child_of_sentence'] = calc_parenthoods_child_of_sentence(result.get('child_label'), result.get('parent_label'))
    except Exception as _field_exc:
        result['child_of_sentence'] = None
        result.setdefault('_erb_errors', {})['child_of_sentence'] = str(_field_exc)
    try:
        result['parent_child_key'] = calc_parenthoods_parent_child_key(result.get('parent'), result.get('child'))
    except Exception as _field_exc:
        result['parent_child_key'] = None
        result.setdefault('_erb_errors', {})['parent_child_key'] = str(_field_exc)
    try:
        result['child_parent_key'] = calc_parenthoods_child_parent_key(result.get('child'), result.get('parent'))
    except Exception as _field_exc:
        result['child_parent_key'] = None
        result.setdefault('_erb_errors', {})['child_parent_key'] = str(_field_exc)
    try:
        result['parent_is_spouse_of_child'] = calc_parenthoods_parent_is_spouse_of_child(result.get('spouse_as_stated_count'), result.get('symmetric_is_on'), result.get('spouse_as_mirrored_count'))
    except Exception as _field_exc:
        result['parent_is_spouse_of_child'] = None
        result.setdefault('_erb_errors', {})['parent_is_spouse_of_child'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['parent_of_is_concluded'] = calc_parenthoods_parent_of_is_concluded(result.get('parent_of_holds'), result.get('is_stated_as_parent_of'))
    except Exception as _field_exc:
        result['parent_of_is_concluded'] = None
        result.setdefault('_erb_errors', {})['parent_of_is_concluded'] = str(_field_exc)
    try:
        result['child_of_is_concluded'] = calc_parenthoods_child_of_is_concluded(result.get('child_of_holds'), result.get('is_stated_as_child_of'))
    except Exception as _field_exc:
        result['child_of_is_concluded'] = None
        result.setdefault('_erb_errors', {})['child_of_is_concluded'] = str(_field_exc)
    try:
        result['is_contradiction'] = calc_parenthoods_is_contradiction(result.get('disjoint_is_on'), result.get('parent_of_holds'), result.get('parent_is_spouse_of_child'))
    except Exception as _field_exc:
        result['is_contradiction'] = None
        result.setdefault('_erb_errors', {})['is_contradiction'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'child_of_sentence', 'parent_child_key', 'child_parent_key']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# MARRIAGES
# One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too.
# =============================================================================

# Level 1

def calc_marriages_name(partner_a_label, partner_b_label):
    """
    The stated fact in words.
    
    Formula: =CONCAT({{PartnerALabel}}, " is spouse of ", {{PartnerBLabel}})
    """
    return (_erb.erb_text(partner_a_label) + ' is spouse of ' + _erb.erb_text(partner_b_label))

def calc_marriages_pair_key(partner_a, partner_b):
    """
    The pair as stated.
    
    Formula: =CONCAT({{PartnerA}}, "|", {{PartnerB}})
    """
    return (_erb.erb_text(partner_a) + '|' + _erb.erb_text(partner_b))

def calc_marriages_reverse_key(partner_b, partner_a):
    """
    The same pair from the other end.
    
    Formula: =CONCAT({{PartnerB}}, "|", {{PartnerA}})
    """
    return (_erb.erb_text(partner_b) + '|' + _erb.erb_text(partner_a))

def calc_marriages_reverse_is_stated(reverse_stated_count):
    """
    The other one stated it too.
    
    Formula: ={{ReverseStatedCount}} > 0
    """
    return _erb.erb_cmp(reverse_stated_count, '>', 0)

def calc_marriages_mirror_sentence(partner_b_label, partner_a_label):
    """
    The mirrored fact in words.
    
    Formula: =CONCAT({{PartnerBLabel}}, " is spouse of ", {{PartnerALabel}})
    """
    return (_erb.erb_text(partner_b_label) + ' is spouse of ' + _erb.erb_text(partner_a_label))

# Level 2

def calc_marriages_is_only_statement(reverse_is_stated):
    """
    This is the only row for this pair.
    
    Formula: =NOT({{ReverseIsStated}})
    """
    return _erb.erb_not(_erb.erb_bool3(reverse_is_stated))

def calc_marriages_mirror_holds(symmetric_is_on, reverse_is_stated):
    """
    Her isSpouseOf fact holds from the other end too: stated there, or the Symmetric rule mirrors this row.
    
    Formula: =IF(OR({{SymmetricIsOn}}, {{ReverseIsStated}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(reverse_is_stated))) else None)

def calc_marriages_mirror_is_concluded(symmetric_is_on, reverse_is_stated):
    """
    The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it.
    
    Formula: =IF(AND({{SymmetricIsOn}}, NOT({{ReverseIsStated}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(reverse_is_stated))))) else None)


def compute_marriages_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Marriages.
    
    One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_marriages_name(result.get('partner_a_label'), result.get('partner_b_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['pair_key'] = calc_marriages_pair_key(result.get('partner_a'), result.get('partner_b'))
    except Exception as _field_exc:
        result['pair_key'] = None
        result.setdefault('_erb_errors', {})['pair_key'] = str(_field_exc)
    try:
        result['reverse_key'] = calc_marriages_reverse_key(result.get('partner_b'), result.get('partner_a'))
    except Exception as _field_exc:
        result['reverse_key'] = None
        result.setdefault('_erb_errors', {})['reverse_key'] = str(_field_exc)
    try:
        result['reverse_is_stated'] = calc_marriages_reverse_is_stated(result.get('reverse_stated_count'))
    except Exception as _field_exc:
        result['reverse_is_stated'] = None
        result.setdefault('_erb_errors', {})['reverse_is_stated'] = str(_field_exc)
    try:
        result['mirror_sentence'] = calc_marriages_mirror_sentence(result.get('partner_b_label'), result.get('partner_a_label'))
    except Exception as _field_exc:
        result['mirror_sentence'] = None
        result.setdefault('_erb_errors', {})['mirror_sentence'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['is_only_statement'] = calc_marriages_is_only_statement(result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['is_only_statement'] = None
        result.setdefault('_erb_errors', {})['is_only_statement'] = str(_field_exc)
    try:
        result['mirror_holds'] = calc_marriages_mirror_holds(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_holds'] = None
        result.setdefault('_erb_errors', {})['mirror_holds'] = str(_field_exc)
    try:
        result['mirror_is_concluded'] = calc_marriages_mirror_is_concluded(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_is_concluded'] = None
        result.setdefault('_erb_errors', {})['mirror_is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key', 'reverse_key', 'mirror_sentence']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FRIENDSHIPS
# One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage.
# =============================================================================

# Level 1

def calc_friendships_name(friend_a_label, friend_b_label):
    """
    The stated fact in words.
    
    Formula: =CONCAT({{FriendALabel}}, " is friend of ", {{FriendBLabel}})
    """
    return (_erb.erb_text(friend_a_label) + ' is friend of ' + _erb.erb_text(friend_b_label))

def calc_friendships_pair_key(friend_a, friend_b):
    """
    The pair as stated.
    
    Formula: =CONCAT({{FriendA}}, "|", {{FriendB}})
    """
    return (_erb.erb_text(friend_a) + '|' + _erb.erb_text(friend_b))

def calc_friendships_reverse_key(friend_b, friend_a):
    """
    The same pair from the other end.
    
    Formula: =CONCAT({{FriendB}}, "|", {{FriendA}})
    """
    return (_erb.erb_text(friend_b) + '|' + _erb.erb_text(friend_a))

def calc_friendships_reverse_is_stated(reverse_stated_count):
    """
    The other one stated it too.
    
    Formula: ={{ReverseStatedCount}} > 0
    """
    return _erb.erb_cmp(reverse_stated_count, '>', 0)

def calc_friendships_mirror_sentence(friend_b_label, friend_a_label):
    """
    The mirrored fact in words.
    
    Formula: =CONCAT({{FriendBLabel}}, " is friend of ", {{FriendALabel}})
    """
    return (_erb.erb_text(friend_b_label) + ' is friend of ' + _erb.erb_text(friend_a_label))

# Level 2

def calc_friendships_is_only_statement(reverse_is_stated):
    """
    This is the only row for this pair.
    
    Formula: =NOT({{ReverseIsStated}})
    """
    return _erb.erb_not(_erb.erb_bool3(reverse_is_stated))

def calc_friendships_mirror_holds(symmetric_is_on, reverse_is_stated):
    """
    Her isFriendOf fact holds from the other end too: stated there, or the Symmetric rule mirrors this row.
    
    Formula: =IF(OR({{SymmetricIsOn}}, {{ReverseIsStated}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(reverse_is_stated))) else None)

def calc_friendships_mirror_is_concluded(symmetric_is_on, reverse_is_stated):
    """
    The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it.
    
    Formula: =IF(AND({{SymmetricIsOn}}, NOT({{ReverseIsStated}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(reverse_is_stated))))) else None)


def compute_friendships_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Friendships.
    
    One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_friendships_name(result.get('friend_a_label'), result.get('friend_b_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['pair_key'] = calc_friendships_pair_key(result.get('friend_a'), result.get('friend_b'))
    except Exception as _field_exc:
        result['pair_key'] = None
        result.setdefault('_erb_errors', {})['pair_key'] = str(_field_exc)
    try:
        result['reverse_key'] = calc_friendships_reverse_key(result.get('friend_b'), result.get('friend_a'))
    except Exception as _field_exc:
        result['reverse_key'] = None
        result.setdefault('_erb_errors', {})['reverse_key'] = str(_field_exc)
    try:
        result['reverse_is_stated'] = calc_friendships_reverse_is_stated(result.get('reverse_stated_count'))
    except Exception as _field_exc:
        result['reverse_is_stated'] = None
        result.setdefault('_erb_errors', {})['reverse_is_stated'] = str(_field_exc)
    try:
        result['mirror_sentence'] = calc_friendships_mirror_sentence(result.get('friend_b_label'), result.get('friend_a_label'))
    except Exception as _field_exc:
        result['mirror_sentence'] = None
        result.setdefault('_erb_errors', {})['mirror_sentence'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['is_only_statement'] = calc_friendships_is_only_statement(result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['is_only_statement'] = None
        result.setdefault('_erb_errors', {})['is_only_statement'] = str(_field_exc)
    try:
        result['mirror_holds'] = calc_friendships_mirror_holds(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_holds'] = None
        result.setdefault('_erb_errors', {})['mirror_holds'] = str(_field_exc)
    try:
        result['mirror_is_concluded'] = calc_friendships_mirror_is_concluded(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_is_concluded'] = None
        result.setdefault('_erb_errors', {})['mirror_is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key', 'reverse_key', 'mirror_sentence']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ENROLLMENTS
# One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School.
# =============================================================================

# Level 1

def calc_enrollments_name(student_label, school_label):
    """
    The stated fact in words.
    
    Formula: =CONCAT({{StudentLabel}}, " attends ", {{SchoolLabel}})
    """
    return (_erb.erb_text(student_label) + ' attends ' + _erb.erb_text(school_label))


def compute_enrollments_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Enrollments.
    
    One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_enrollments_name(result.get('student_label'), result.get('school_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# GRANDPARENTHOODS
# Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion.
# =============================================================================

# Level 1

def calc_grandparenthoods_links(upper_child, lower_parent, grandparent, grandchild):
    """
    The two parenthoods meet in one person, and lead from one person to another.
    
    Formula: =AND({{UpperChild}} = {{LowerParent}}, {{Grandparent}} <> {{Grandchild}})
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(upper_child, lower_parent)), _erb.erb_bool3(_erb.erb_ne(grandparent, grandchild)))

# Level 2

def calc_grandparenthoods_name(links, grandparent_label, grandchild_label, upper_link, lower_link):
    """
    The grandparenthood in words, or why this pair is none.
    
    Formula: =IF({{Links}}, CONCAT({{GrandparentLabel}}, " is grandparent of ", {{GrandchildLabel}}), CONCAT("(", {{UpperLink}}, " does not lead to ", {{LowerLink}}, ")"))
    """
    return ((_erb.erb_text(grandparent_label) + ' is grandparent of ' + _erb.erb_text(grandchild_label)) if _erb.erb_bool3(links) else ('(' + _erb.erb_text(upper_link) + ' does not lead to ' + _erb.erb_text(lower_link) + ')'))

def calc_grandparenthoods_holds(links, chain_is_on, upper_holds, lower_holds):
    """
    This path makes a grandparent: the rule is on, both parenthoods hold and they meet.
    
    Formula: =IF(AND({{Links}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(links), _erb.erb_bool3(chain_is_on), _erb.erb_bool3(upper_holds), _erb.erb_bool3(lower_holds))) else None)

def calc_grandparenthoods_pair_key(links, grandparent, grandchild):
    """
    Her isGrandparentOf fact this path would conclude.
    
    Formula: =IF({{Links}}, CONCAT({{Grandparent}}, "|isGrandparentOf|", {{Grandchild}}), "")
    """
    return ((_erb.erb_text(grandparent) + '|isGrandparentOf|' + _erb.erb_text(grandchild)) if _erb.erb_bool3(links) else '')

# Level 3

def calc_grandparenthoods_holds_unit(holds):
    """
    1 when the path holds.
    
    Formula: =IF({{Holds}}, 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(holds) else 0))

def calc_grandparenthoods_is_concluded(holds, path_number, first_holding_path):
    """
    The grandparenthood as one conclusion: this path holds and is the first that does.
    
    Formula: =IF(AND({{Holds}}, {{PathNumber}} = {{FirstHoldingPath}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(path_number), first_holding_path)))) else None)


def compute_grandparenthoods_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Grandparenthoods.
    
    Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['links'] = calc_grandparenthoods_links(result.get('upper_child'), result.get('lower_parent'), result.get('grandparent'), result.get('grandchild'))
    except Exception as _field_exc:
        result['links'] = None
        result.setdefault('_erb_errors', {})['links'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['name'] = calc_grandparenthoods_name(result.get('links'), result.get('grandparent_label'), result.get('grandchild_label'), result.get('upper_link'), result.get('lower_link'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['holds'] = calc_grandparenthoods_holds(result.get('links'), result.get('chain_is_on'), result.get('upper_holds'), result.get('lower_holds'))
    except Exception as _field_exc:
        result['holds'] = None
        result.setdefault('_erb_errors', {})['holds'] = str(_field_exc)
    try:
        result['pair_key'] = calc_grandparenthoods_pair_key(result.get('links'), result.get('grandparent'), result.get('grandchild'))
    except Exception as _field_exc:
        result['pair_key'] = None
        result.setdefault('_erb_errors', {})['pair_key'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['holds_unit'] = calc_grandparenthoods_holds_unit(result.get('holds'))
    except Exception as _field_exc:
        result['holds_unit'] = None
        result.setdefault('_erb_errors', {})['holds_unit'] = str(_field_exc)
    try:
        result['is_concluded'] = calc_grandparenthoods_is_concluded(result.get('holds'), result.get('path_number'), result.get('first_holding_path'))
    except Exception as _field_exc:
        result['is_concluded'] = None
        result.setdefault('_erb_errors', {})['is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# GRADELEVELRECORDS
# Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off.
# =============================================================================

# Level 1

def calc_grade_level_records_name(individual_label, grade_level):
    """
    The stated fact in words.
    
    Formula: =CONCAT({{IndividualLabel}}, " has grade level ", {{GradeLevel}})
    """
    return (_erb.erb_text(individual_label) + ' has grade level ' + _erb.erb_text(grade_level))

def calc_grade_level_records_is_current(is_on, stated_seq, individual_latest_seq):
    """
    This is the record in effect: the latest one stated, and switched on.
    
    Formula: =AND({{IsOn}}, {{StatedSeq}} = {{IndividualLatestSeq}})
    """
    return _erb.erb_and((is_on is True), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(stated_seq), individual_latest_seq)))

def calc_grade_level_records_key_is_canonical(grade_level_record_id, individual, stated_seq):
    """
    The key is individual|property|sequence, which the current-record lookup relies on.
    
    Formula: ={{GradeLevelRecordId}} = CONCAT({{Individual}}, "|hasGradeLevel|", {{StatedSeq}})
    """
    return _erb.erb_eq(_erb.erb_nullif(grade_level_record_id), (_erb.erb_text(individual) + '|hasGradeLevel|' + _erb.erb_text(stated_seq)))


def compute_grade_level_records_fields(record: dict) -> dict:
    """
    Compute all calculated fields for GradeLevelRecords.
    
    Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_grade_level_records_name(result.get('individual_label'), result.get('grade_level'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_current'] = calc_grade_level_records_is_current(result.get('is_on'), result.get('stated_seq'), result.get('individual_latest_seq'))
    except Exception as _field_exc:
        result['is_current'] = None
        result.setdefault('_erb_errors', {})['is_current'] = str(_field_exc)
    try:
        result['key_is_canonical'] = calc_grade_level_records_key_is_canonical(result.get('grade_level_record_id'), result.get('individual'), result.get('stated_seq'))
    except Exception as _field_exc:
        result['key_is_canonical'] = None
        result.setdefault('_erb_errors', {})['key_is_canonical'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ROLERECORDS
# Every role stated for an individual; the latest one stated is in effect, like a grade level.
# =============================================================================

# Level 1

def calc_role_records_name(individual_label, role):
    """
    The stated fact in words.
    
    Formula: =CONCAT({{IndividualLabel}}, " has role ", {{Role}})
    """
    return (_erb.erb_text(individual_label) + ' has role ' + _erb.erb_text(role))

def calc_role_records_is_current(is_on, stated_seq, individual_latest_seq):
    """
    This is the record in effect: the latest one stated, and switched on.
    
    Formula: =AND({{IsOn}}, {{StatedSeq}} = {{IndividualLatestSeq}})
    """
    return _erb.erb_and((is_on is True), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(stated_seq), individual_latest_seq)))

def calc_role_records_key_is_canonical(role_record_id, individual, stated_seq):
    """
    The key is individual|property|sequence, which the current-record lookup relies on.
    
    Formula: ={{RoleRecordId}} = CONCAT({{Individual}}, "|hasRole|", {{StatedSeq}})
    """
    return _erb.erb_eq(_erb.erb_nullif(role_record_id), (_erb.erb_text(individual) + '|hasRole|' + _erb.erb_text(stated_seq)))


def compute_role_records_fields(record: dict) -> dict:
    """
    Compute all calculated fields for RoleRecords.
    
    Every role stated for an individual; the latest one stated is in effect, like a grade level.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_role_records_name(result.get('individual_label'), result.get('role'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_current'] = calc_role_records_is_current(result.get('is_on'), result.get('stated_seq'), result.get('individual_latest_seq'))
    except Exception as _field_exc:
        result['is_current'] = None
        result.setdefault('_erb_errors', {})['is_current'] = str(_field_exc)
    try:
        result['key_is_canonical'] = calc_role_records_key_is_canonical(result.get('role_record_id'), result.get('individual'), result.get('stated_seq'))
    except Exception as _field_exc:
        result['key_is_canonical'] = None
        result.setdefault('_erb_errors', {})['key_is_canonical'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# OTHERFACTS
# Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there.
# =============================================================================

# Level 1

def calc_other_facts_name(subject, property, object_text):
    """
    The stated fact, in her ontology's own terms.
    
    Formula: =CONCAT({{Subject}}, " ", {{Property}}, " ", {{ObjectText}})
    """
    return (_erb.erb_text(subject) + ' ' + _erb.erb_text(property) + ' ' + _erb.erb_text(object_text))


def compute_other_facts_fields(record: dict) -> dict:
    """
    Compute all calculated fields for OtherFacts.
    
    Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_other_facts_name(result.get('subject'), result.get('property'), result.get('object_text'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# OTHERPROPERTIES
# Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table.
# =============================================================================

# Level 1

def calc_other_properties_name(label):
    """
    The property, as the page words it.
    
    Formula: ={{Label}}
    """
    return label

def calc_other_properties_value_is_individual(property_kind):
    """
    Its values are individuals of the town (an object property), not values such as a colour.
    
    Formula: =IF({{PropertyKind}} = "object", TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property_kind), 'object')) else None)


def compute_other_properties_fields(record: dict) -> dict:
    """
    Compute all calculated fields for OtherProperties.
    
    Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_other_properties_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['value_is_individual'] = calc_other_properties_value_is_individual(result.get('property_kind'))
    except Exception as _field_exc:
        result['value_is_individual'] = None
        result.setdefault('_erb_errors', {})['value_is_individual'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FACTPATTERNS
# Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows), conclusion and contradiction (the computed flag that says so), switch (a rule's switch), total (a count of the whole town). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up.
# =============================================================================

# Level 1

def calc_fact_patterns_name(fact_pattern_id):
    """
    The pattern's key.
    
    Formula: ={{FactPatternId}}
    """
    return fact_pattern_id


def compute_fact_patterns_fields(record: dict) -> dict:
    """
    Compute all calculated fields for FactPatterns.
    
    Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows), conclusion and contradiction (the computed flag that says so), switch (a rule's switch), total (a count of the whole town). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_fact_patterns_name(result.get('fact_pattern_id'))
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
# The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook.
# =============================================================================

# Level 1

def calc_page_texts_name(page_text_id):
    """
    The text's key.
    
    Formula: ={{PageTextId}}
    """
    return page_text_id


def compute_page_texts_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PageTexts.
    
    The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook.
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
    'Reasoning': compute_reasoning_fields,
    'reasoning': compute_reasoning_fields,
    'Portraits': compute_portraits_fields,
    'portraits': compute_portraits_fields,
    'Individuals': compute_individuals_fields,
    'individuals': compute_individuals_fields,
    'Parenthoods': compute_parenthoods_fields,
    'parenthoods': compute_parenthoods_fields,
    'Marriages': compute_marriages_fields,
    'marriages': compute_marriages_fields,
    'Friendships': compute_friendships_fields,
    'friendships': compute_friendships_fields,
    'Enrollments': compute_enrollments_fields,
    'enrollments': compute_enrollments_fields,
    'Grandparenthoods': compute_grandparenthoods_fields,
    'grandparenthoods': compute_grandparenthoods_fields,
    'GradeLevelRecords': compute_grade_level_records_fields,
    'grade_level_records': compute_grade_level_records_fields,
    'RoleRecords': compute_role_records_fields,
    'role_records': compute_role_records_fields,
    'OtherFacts': compute_other_facts_fields,
    'other_facts': compute_other_facts_fields,
    'OtherProperties': compute_other_properties_fields,
    'other_properties': compute_other_properties_fields,
    'FactPatterns': compute_fact_patterns_fields,
    'fact_patterns': compute_fact_patterns_fields,
    'PageTexts': compute_page_texts_fields,
    'page_texts': compute_page_texts_fields,
}


# =============================================================================
# AGGREGATE SCALARS — formulas wrapped around aggregate calls
# =============================================================================


# calculated_field_count bounds the runner's passes over the dataset.
CALCULATED_FIELD_COUNT = 70

# ERB_TABLES is every table, in rulebook order.
ERB_TABLES = [
    {'name': '__meta__', 'file': '__meta__', 'rulebook_rows': 8,
     'compute': compute___meta___fields,
     'fields': ['meta_key', 'name', 'value_type', 'string_value', 'json_value'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Reasoning', 'file': 'reasoning', 'rulebook_rows': 1,
     'compute': compute_reasoning_fields,
     'fields': ['reasoning_id', 'name', 'label', 'inverse_is_on', 'symmetric_is_on', 'chain_is_on', 'domain_range_is_on', 'disjoint_is_on', 'count_of_individuals', 'count_of_people', 'count_of_schools', 'count_of_stated_parent_of', 'count_of_stated_child_of', 'count_of_stated_marriages', 'count_of_stated_friendships', 'count_of_stated_enrollments', 'count_of_stated_individual_facts', 'count_of_current_grade_levels', 'count_of_current_roles', 'count_of_other_facts', 'count_of_stated_facts', 'count_of_child_of_conclusions', 'count_of_parent_of_conclusions', 'count_of_mirrored_marriages', 'count_of_mirrored_friendships', 'count_of_grandparent_conclusions', 'count_of_person_conclusions', 'count_of_school_conclusions', 'count_of_conclusions', 'count_of_contradictions', 'is_consistent', 'summary'],
     'datatypes': {'name': 'string', 'count_of_individuals': 'integer', 'count_of_people': 'integer', 'count_of_schools': 'integer', 'count_of_stated_parent_of': 'integer', 'count_of_stated_child_of': 'integer', 'count_of_stated_marriages': 'integer', 'count_of_stated_friendships': 'integer', 'count_of_stated_enrollments': 'integer', 'count_of_stated_individual_facts': 'integer', 'count_of_current_grade_levels': 'integer', 'count_of_current_roles': 'integer', 'count_of_other_facts': 'integer', 'count_of_stated_facts': 'integer', 'count_of_child_of_conclusions': 'integer', 'count_of_parent_of_conclusions': 'integer', 'count_of_mirrored_marriages': 'integer', 'count_of_mirrored_friendships': 'integer', 'count_of_grandparent_conclusions': 'integer', 'count_of_person_conclusions': 'integer', 'count_of_school_conclusions': 'integer', 'count_of_conclusions': 'integer', 'count_of_contradictions': 'integer', 'is_consistent': 'boolean', 'summary': 'string'},
     'calculated': {'is_consistent', 'summary', 'count_of_conclusions', 'name', 'count_of_stated_facts'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_individuals', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')]},
        {'field': 'count_of_people', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_person', 'literal', True)]},
        {'field': 'count_of_schools', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_school', 'literal', True)]},
        {'field': 'count_of_stated_parent_of', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_stated_as_parent_of', 'literal', True)]},
        {'field': 'count_of_stated_child_of', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_stated_as_child_of', 'literal', True)]},
        {'field': 'count_of_stated_marriages', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')]},
        {'field': 'count_of_stated_friendships', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')]},
        {'field': 'count_of_stated_enrollments', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')]},
        {'field': 'count_of_stated_individual_facts', 'op': 'SUM', 'table': 'individuals', 'target': 'stated_fact_count', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')], 'suffix': None},
        {'field': 'count_of_current_grade_levels', 'op': 'COUNTIFS', 'table': 'grade_level_records', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_current', 'literal', True)]},
        {'field': 'count_of_current_roles', 'op': 'COUNTIFS', 'table': 'role_records', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_current', 'literal', True)]},
        {'field': 'count_of_other_facts', 'op': 'COUNTIFS', 'table': 'other_facts', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')]},
        {'field': 'count_of_child_of_conclusions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('child_of_is_concluded', 'literal', True)]},
        {'field': 'count_of_parent_of_conclusions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('parent_of_is_concluded', 'literal', True)]},
        {'field': 'count_of_mirrored_marriages', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'count_of_mirrored_friendships', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'count_of_grandparent_conclusions', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_concluded', 'literal', True)]},
        {'field': 'count_of_person_conclusions', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_person_concluded', 'literal', True)]},
        {'field': 'count_of_school_conclusions', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_school_concluded', 'literal', True)]},
        {'field': 'count_of_contradictions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_contradiction', 'literal', True)]},]},
    {'name': 'Portraits', 'file': 'portraits', 'rulebook_rows': 13,
     'compute': compute_portraits_fields,
     'fields': ['portrait_id', 'display_name', 'page', 'image', 'crop', 'width', 'height', 'sort_order', 'name'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Individuals', 'file': 'individuals', 'rulebook_rows': 7,
     'compute': compute_individuals_fields,
     'fields': ['individual_id', 'name', 'label', 'sort_order', 'reasoning', 'portrait', 'portrait_image', 'portrait_name', 'portrait_page', 'portrait_crop', 'portrait_width', 'portrait_height', 'symmetric_is_on', 'domain_range_is_on', 'is_asserted_person', 'is_asserted_school', 'age', 'has_age', 'stated_fact_count', 'count_of_grade_level_records', 'latest_grade_level_seq', 'latest_grade_level_record', 'has_grade_level', 'current_grade_level_record', 'grade_level', 'count_of_role_records', 'latest_role_seq', 'latest_role_record', 'has_role', 'current_role_record', 'role', 'school_count', 'student_count', 'has_person_evidence', 'is_person_by_domain', 'is_person', 'is_person_concluded', 'is_school_by_range', 'is_school', 'is_school_concluded', 'classes', 'child_count', 'parent_count', 'is_parent_of_fact_count', 'is_child_of_fact_count', 'grandchild_count', 'grandparent_count', 'descendant_count', 'ancestor_count', 'stated_spouse_count', 'mirrored_spouse_count', 'is_spouse_of_fact_count', 'spouse_stated_only_by_other_count', 'spouse_count', 'stated_friend_count', 'mirrored_friend_count', 'is_friend_of_fact_count', 'friend_stated_only_by_other_count', 'friend_count'],
     'datatypes': {'name': 'string', 'portrait_image': 'string', 'portrait_name': 'string', 'portrait_page': 'string', 'portrait_crop': 'string', 'portrait_width': 'integer', 'portrait_height': 'integer', 'symmetric_is_on': 'boolean', 'domain_range_is_on': 'boolean', 'has_age': 'boolean', 'stated_fact_count': 'integer', 'count_of_grade_level_records': 'integer', 'latest_grade_level_seq': 'integer', 'latest_grade_level_record': 'string', 'has_grade_level': 'boolean', 'current_grade_level_record': 'string', 'grade_level': 'integer', 'count_of_role_records': 'integer', 'latest_role_seq': 'integer', 'latest_role_record': 'string', 'has_role': 'boolean', 'current_role_record': 'string', 'role': 'string', 'school_count': 'integer', 'student_count': 'integer', 'has_person_evidence': 'boolean', 'is_person_by_domain': 'boolean', 'is_person': 'boolean', 'is_person_concluded': 'boolean', 'is_school_by_range': 'boolean', 'is_school': 'boolean', 'is_school_concluded': 'boolean', 'classes': 'string', 'child_count': 'integer', 'parent_count': 'integer', 'is_parent_of_fact_count': 'integer', 'is_child_of_fact_count': 'integer', 'grandchild_count': 'integer', 'grandparent_count': 'integer', 'descendant_count': 'integer', 'ancestor_count': 'integer', 'stated_spouse_count': 'integer', 'mirrored_spouse_count': 'integer', 'is_spouse_of_fact_count': 'integer', 'spouse_stated_only_by_other_count': 'integer', 'spouse_count': 'integer', 'stated_friend_count': 'integer', 'mirrored_friend_count': 'integer', 'is_friend_of_fact_count': 'integer', 'friend_stated_only_by_other_count': 'integer', 'friend_count': 'integer'},
     'calculated': {'is_school_concluded', 'is_person', 'is_friend_of_fact_count', 'latest_grade_level_record', 'classes', 'is_person_concluded', 'is_spouse_of_fact_count', 'stated_fact_count', 'current_role_record', 'has_person_evidence', 'current_grade_level_record', 'has_age', 'is_person_by_domain', 'latest_role_record', 'spouse_count', 'is_school', 'name', 'is_school_by_range', 'friend_count'},
     'lookups': [
        {'field': 'portrait_image', 'target': 'portraits', 'return': 'image', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_name', 'target': 'portraits', 'return': 'display_name', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_page', 'target': 'portraits', 'return': 'page', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_crop', 'target': 'portraits', 'return': 'crop', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_width', 'target': 'portraits', 'return': 'width', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_height', 'target': 'portraits', 'return': 'height', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'domain_range_is_on', 'target': 'reasoning', 'return': 'domain_range_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'has_grade_level', 'target': 'grade_level_records', 'return': 'is_on', 'key': 'latest_grade_level_record', 'match': 'grade_level_record_id'},
        {'field': 'grade_level', 'target': 'grade_level_records', 'return': 'grade_level', 'key': 'current_grade_level_record', 'match': 'grade_level_record_id'},
        {'field': 'has_role', 'target': 'role_records', 'return': 'is_on', 'key': 'latest_role_record', 'match': 'role_record_id'},
        {'field': 'role', 'target': 'role_records', 'return': 'role', 'key': 'current_role_record', 'match': 'role_record_id'},],
     'aggregations': [
        {'field': 'count_of_grade_level_records', 'op': 'COUNTIFS', 'table': 'grade_level_records', 'criteria': [('individual', 'raw_field', 'individual_id')]},
        {'field': 'latest_grade_level_seq', 'op': 'MAX', 'table': 'grade_level_records', 'target': 'stated_seq', 'criteria': [('individual', 'raw_field', 'individual_id')], 'suffix': None, 'empty': 0},
        {'field': 'count_of_role_records', 'op': 'COUNTIFS', 'table': 'role_records', 'criteria': [('individual', 'raw_field', 'individual_id')]},
        {'field': 'latest_role_seq', 'op': 'MAX', 'table': 'role_records', 'target': 'stated_seq', 'criteria': [('individual', 'raw_field', 'individual_id')], 'suffix': None, 'empty': 0},
        {'field': 'school_count', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('student', 'raw_field', 'individual_id')]},
        {'field': 'student_count', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('school', 'raw_field', 'individual_id')]},
        {'field': 'child_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('parent', 'raw_field', 'individual_id')]},
        {'field': 'parent_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('child', 'raw_field', 'individual_id')]},
        {'field': 'is_parent_of_fact_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('parent', 'raw_field', 'individual_id'), ('parent_of_holds', 'literal', True)]},
        {'field': 'is_child_of_fact_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('child', 'raw_field', 'individual_id'), ('child_of_holds', 'literal', True)]},
        {'field': 'grandchild_count', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('grandparent', 'raw_field', 'individual_id'), ('is_concluded', 'literal', True)]},
        {'field': 'grandparent_count', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('grandchild', 'raw_field', 'individual_id'), ('is_concluded', 'literal', True)]},
        {'field': 'descendant_count', 'op': 'COUNTIFS', 'table': 'vw_parenthoods_closure', 'criteria': [('from_id', 'raw_field', 'individual_id')]},
        {'field': 'ancestor_count', 'op': 'COUNTIFS', 'table': 'vw_parenthoods_closure', 'criteria': [('to_id', 'raw_field', 'individual_id')]},
        {'field': 'stated_spouse_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('partner_a', 'raw_field', 'individual_id')]},
        {'field': 'mirrored_spouse_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('partner_b', 'raw_field', 'individual_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'spouse_stated_only_by_other_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('partner_b', 'raw_field', 'individual_id'), ('is_only_statement', 'literal', True)]},
        {'field': 'stated_friend_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('friend_a', 'raw_field', 'individual_id')]},
        {'field': 'mirrored_friend_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('friend_b', 'raw_field', 'individual_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'friend_stated_only_by_other_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('friend_b', 'raw_field', 'individual_id'), ('is_only_statement', 'literal', True)]},]},
    {'name': 'Parenthoods', 'file': 'parenthoods', 'rulebook_rows': 3,
     'compute': compute_parenthoods_fields,
     'fields': ['parenthood_id', 'name', 'reasoning', 'parent', 'child', 'is_stated_as_parent_of', 'is_stated_as_child_of', 'parent_label', 'child_label', 'inverse_is_on', 'symmetric_is_on', 'disjoint_is_on', 'parent_of_holds', 'child_of_holds', 'parent_of_is_concluded', 'child_of_is_concluded', 'child_of_sentence', 'parent_child_key', 'child_parent_key', 'spouse_as_stated_count', 'spouse_as_mirrored_count', 'parent_is_spouse_of_child', 'is_contradiction', 'ancestry_closure'],
     'datatypes': {'name': 'string', 'parent_label': 'string', 'child_label': 'string', 'inverse_is_on': 'boolean', 'symmetric_is_on': 'boolean', 'disjoint_is_on': 'boolean', 'parent_of_holds': 'boolean', 'child_of_holds': 'boolean', 'parent_of_is_concluded': 'boolean', 'child_of_is_concluded': 'boolean', 'child_of_sentence': 'string', 'parent_child_key': 'string', 'child_parent_key': 'string', 'spouse_as_stated_count': 'integer', 'spouse_as_mirrored_count': 'integer', 'parent_is_spouse_of_child': 'boolean', 'is_contradiction': 'boolean'},
     'calculated': {'parent_child_key', 'child_of_is_concluded', 'parent_of_is_concluded', 'child_of_sentence', 'child_of_holds', 'name', 'parent_is_spouse_of_child', 'child_parent_key', 'parent_of_holds', 'is_contradiction'},
     'lookups': [
        {'field': 'parent_label', 'target': 'individuals', 'return': 'label', 'key': 'parent', 'match': 'individual_id'},
        {'field': 'child_label', 'target': 'individuals', 'return': 'label', 'key': 'child', 'match': 'individual_id'},
        {'field': 'inverse_is_on', 'target': 'reasoning', 'return': 'inverse_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'disjoint_is_on', 'target': 'reasoning', 'return': 'disjoint_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'spouse_as_stated_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'parent_child_key')]},
        {'field': 'spouse_as_mirrored_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'child_parent_key')]},]},
    {'name': 'Marriages', 'file': 'marriages', 'rulebook_rows': 1,
     'compute': compute_marriages_fields,
     'fields': ['marriage_id', 'name', 'reasoning', 'partner_a', 'partner_b', 'partner_a_label', 'partner_b_label', 'symmetric_is_on', 'pair_key', 'reverse_key', 'reverse_stated_count', 'reverse_is_stated', 'is_only_statement', 'mirror_holds', 'mirror_is_concluded', 'mirror_sentence'],
     'datatypes': {'name': 'string', 'partner_a_label': 'string', 'partner_b_label': 'string', 'symmetric_is_on': 'boolean', 'pair_key': 'string', 'reverse_key': 'string', 'reverse_stated_count': 'integer', 'reverse_is_stated': 'boolean', 'is_only_statement': 'boolean', 'mirror_holds': 'boolean', 'mirror_is_concluded': 'boolean', 'mirror_sentence': 'string'},
     'calculated': {'pair_key', 'mirror_holds', 'name', 'mirror_sentence', 'mirror_is_concluded', 'reverse_is_stated', 'reverse_key', 'is_only_statement'},
     'lookups': [
        {'field': 'partner_a_label', 'target': 'individuals', 'return': 'label', 'key': 'partner_a', 'match': 'individual_id'},
        {'field': 'partner_b_label', 'target': 'individuals', 'return': 'label', 'key': 'partner_b', 'match': 'individual_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'reverse_stated_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'reverse_key')]},]},
    {'name': 'Friendships', 'file': 'friendships', 'rulebook_rows': 1,
     'compute': compute_friendships_fields,
     'fields': ['friendship_id', 'name', 'reasoning', 'friend_a', 'friend_b', 'friend_a_label', 'friend_b_label', 'symmetric_is_on', 'pair_key', 'reverse_key', 'reverse_stated_count', 'reverse_is_stated', 'is_only_statement', 'mirror_holds', 'mirror_is_concluded', 'mirror_sentence'],
     'datatypes': {'name': 'string', 'friend_a_label': 'string', 'friend_b_label': 'string', 'symmetric_is_on': 'boolean', 'pair_key': 'string', 'reverse_key': 'string', 'reverse_stated_count': 'integer', 'reverse_is_stated': 'boolean', 'is_only_statement': 'boolean', 'mirror_holds': 'boolean', 'mirror_is_concluded': 'boolean', 'mirror_sentence': 'string'},
     'calculated': {'pair_key', 'mirror_holds', 'name', 'mirror_sentence', 'mirror_is_concluded', 'reverse_is_stated', 'reverse_key', 'is_only_statement'},
     'lookups': [
        {'field': 'friend_a_label', 'target': 'individuals', 'return': 'label', 'key': 'friend_a', 'match': 'individual_id'},
        {'field': 'friend_b_label', 'target': 'individuals', 'return': 'label', 'key': 'friend_b', 'match': 'individual_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'reverse_stated_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('pair_key', 'field', 'reverse_key')]},]},
    {'name': 'Enrollments', 'file': 'enrollments', 'rulebook_rows': 1,
     'compute': compute_enrollments_fields,
     'fields': ['enrollment_id', 'name', 'reasoning', 'student', 'school', 'student_label', 'school_label'],
     'datatypes': {'name': 'string', 'student_label': 'string', 'school_label': 'string'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'student_label', 'target': 'individuals', 'return': 'label', 'key': 'student', 'match': 'individual_id'},
        {'field': 'school_label', 'target': 'individuals', 'return': 'label', 'key': 'school', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'Grandparenthoods', 'file': 'grandparenthoods', 'rulebook_rows': 6,
     'compute': compute_grandparenthoods_fields,
     'fields': ['grandparenthood_id', 'name', 'reasoning', 'upper_link', 'lower_link', 'path_number', 'grandparent', 'upper_child', 'lower_parent', 'grandchild', 'grandparent_label', 'grandchild_label', 'upper_holds', 'lower_holds', 'links', 'chain_is_on', 'holds', 'holds_unit', 'pair_key', 'first_holding_path', 'is_concluded'],
     'datatypes': {'name': 'string', 'grandparent': 'string', 'upper_child': 'string', 'lower_parent': 'string', 'grandchild': 'string', 'grandparent_label': 'string', 'grandchild_label': 'string', 'upper_holds': 'boolean', 'lower_holds': 'boolean', 'links': 'boolean', 'chain_is_on': 'boolean', 'holds': 'boolean', 'holds_unit': 'integer', 'pair_key': 'string', 'first_holding_path': 'integer', 'is_concluded': 'boolean'},
     'calculated': {'pair_key', 'holds_unit', 'links', 'name', 'is_concluded', 'holds'},
     'lookups': [
        {'field': 'grandparent', 'target': 'parenthoods', 'return': 'parent', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'upper_child', 'target': 'parenthoods', 'return': 'child', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'lower_parent', 'target': 'parenthoods', 'return': 'parent', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'grandchild', 'target': 'parenthoods', 'return': 'child', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'grandparent_label', 'target': 'parenthoods', 'return': 'parent_label', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'grandchild_label', 'target': 'parenthoods', 'return': 'child_label', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'upper_holds', 'target': 'parenthoods', 'return': 'parent_of_holds', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'lower_holds', 'target': 'parenthoods', 'return': 'parent_of_holds', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'chain_is_on', 'target': 'reasoning', 'return': 'chain_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'first_holding_path', 'op': 'MIN', 'table': 'grandparenthoods', 'target': 'path_number', 'criteria': [('pair_key', 'field', 'pair_key'), ('holds_unit', 'literal', 1)], 'suffix': None, 'empty': 0},]},
    {'name': 'GradeLevelRecords', 'file': 'grade_level_records', 'rulebook_rows': 1,
     'compute': compute_grade_level_records_fields,
     'fields': ['grade_level_record_id', 'name', 'reasoning', 'individual', 'individual_label', 'grade_level', 'stated_seq', 'is_on', 'individual_latest_seq', 'is_current', 'key_is_canonical'],
     'datatypes': {'name': 'string', 'individual_label': 'string', 'individual_latest_seq': 'integer', 'is_current': 'boolean', 'key_is_canonical': 'boolean'},
     'calculated': {'key_is_canonical', 'is_current', 'name'},
     'lookups': [
        {'field': 'individual_label', 'target': 'individuals', 'return': 'label', 'key': 'individual', 'match': 'individual_id'},
        {'field': 'individual_latest_seq', 'target': 'individuals', 'return': 'latest_grade_level_seq', 'key': 'individual', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'RoleRecords', 'file': 'role_records', 'rulebook_rows': 1,
     'compute': compute_role_records_fields,
     'fields': ['role_record_id', 'name', 'reasoning', 'individual', 'individual_label', 'role', 'stated_seq', 'is_on', 'individual_latest_seq', 'is_current', 'key_is_canonical'],
     'datatypes': {'name': 'string', 'individual_label': 'string', 'individual_latest_seq': 'integer', 'is_current': 'boolean', 'key_is_canonical': 'boolean'},
     'calculated': {'key_is_canonical', 'is_current', 'name'},
     'lookups': [
        {'field': 'individual_label', 'target': 'individuals', 'return': 'label', 'key': 'individual', 'match': 'individual_id'},
        {'field': 'individual_latest_seq', 'target': 'individuals', 'return': 'latest_role_seq', 'key': 'individual', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'OtherFacts', 'file': 'other_facts', 'rulebook_rows': 0,
     'compute': compute_other_facts_fields,
     'fields': ['other_fact_id', 'name', 'reasoning', 'subject', 'property', 'object_text', 'stated_seq'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'OtherProperties', 'file': 'other_properties', 'rulebook_rows': 0,
     'compute': compute_other_properties_fields,
     'fields': ['other_property_id', 'name', 'reasoning', 'label', 'property_kind', 'datatype', 'domain_class', 'range_class', 'has_one_current_value', 'sort_order', 'value_is_individual', 'count_of_stated_facts'],
     'datatypes': {'name': 'string', 'value_is_individual': 'boolean', 'count_of_stated_facts': 'integer'},
     'calculated': {'name', 'value_is_individual'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_stated_facts', 'op': 'COUNTIFS', 'table': 'other_facts', 'criteria': [('property', 'raw_field', 'other_property_id')]},]},
    {'name': 'FactPatterns', 'file': 'fact_patterns', 'rulebook_rows': 31,
     'compute': compute_fact_patterns_fields,
     'fields': ['fact_pattern_id', 'name', 'kind', 'property', 'object_class', 'wording', 'table_name', 'subject_field', 'object_field', 'flag_field', 'in_effect_field', 'seq_field', 'property_field', 'source_table', 'rule', 'count_field', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PageTexts', 'file': 'page_texts', 'rulebook_rows': 122,
     'compute': compute_page_texts_fields,
     'fields': ['page_text_id', 'name', 'text'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
]

# ERB_CLOSURES materializes each vw_<entity>_closure view aggregations read.
ERB_CLOSURES = [
    {'view': 'vw_parenthoods_closure', 'source': 'parenthoods', 'from': 'parent', 'to': 'child', 'filter': None},
]
