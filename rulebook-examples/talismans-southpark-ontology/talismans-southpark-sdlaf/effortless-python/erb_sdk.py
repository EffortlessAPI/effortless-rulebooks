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
# The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row.
# =============================================================================

# Level 1

def calc_reasoning_name(label):
    """
    The world's name.
    
    Formula: ={{Label}}
    """
    return label

def calc_reasoning_count_of_stated_facts(count_of_stated_parent_of, count_of_stated_child_of, count_of_stated_marriages, count_of_stated_friendships, count_of_stated_enrollments, count_of_stated_ancestries, count_of_stated_individual_facts, count_of_current_grade_levels, count_of_current_roles, count_of_other_facts):
    """
    Every stated fact in effect: what her page counts as stated.
    
    Formula: ={{CountOfStatedParentOf}} + {{CountOfStatedChildOf}} + {{CountOfStatedMarriages}} + {{CountOfStatedFriendships}} + {{CountOfStatedEnrollments}} + {{CountOfStatedAncestries}} + {{CountOfStatedIndividualFacts}} + {{CountOfCurrentGradeLevels}} + {{CountOfCurrentRoles}} + {{CountOfOtherFacts}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(count_of_stated_parent_of, count_of_stated_child_of), count_of_stated_marriages), count_of_stated_friendships), count_of_stated_enrollments), count_of_stated_ancestries), count_of_stated_individual_facts), count_of_current_grade_levels), count_of_current_roles), count_of_other_facts))

def calc_reasoning_count_of_conclusions(count_of_child_of_conclusions, count_of_parent_of_conclusions, count_of_mirrored_marriages, count_of_mirrored_friendships, count_of_grandparent_conclusions, count_of_ancestors_from_parenthoods, count_of_ancestors_through_others, count_of_person_conclusions, count_of_student_conclusions, count_of_school_conclusions, count_of_mirrored_other_facts):
    """
    Every fact the rules conclude that nobody stated.
    
    Formula: ={{CountOfChildOfConclusions}} + {{CountOfParentOfConclusions}} + {{CountOfMirroredMarriages}} + {{CountOfMirroredFriendships}} + {{CountOfGrandparentConclusions}} + {{CountOfAncestorsFromParenthoods}} + {{CountOfAncestorsThroughOthers}} + {{CountOfPersonConclusions}} + {{CountOfStudentConclusions}} + {{CountOfSchoolConclusions}} + {{CountOfMirroredOtherFacts}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(count_of_child_of_conclusions, count_of_parent_of_conclusions), count_of_mirrored_marriages), count_of_mirrored_friendships), count_of_grandparent_conclusions), count_of_ancestors_from_parenthoods), count_of_ancestors_through_others), count_of_person_conclusions), count_of_student_conclusions), count_of_school_conclusions), count_of_mirrored_other_facts))

def calc_reasoning_count_of_axiom_violations(count_of_self_parenthoods, count_of_reversed_parenthoods, count_of_self_marriages, count_of_self_friendships, count_of_person_schools):
    """
    What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted.
    
    Formula: ={{CountOfSelfParenthoods}} + {{CountOfReversedParenthoods}} + {{CountOfSelfMarriages}} + {{CountOfSelfFriendships}} + {{CountOfPersonSchools}}
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add(_erb.erb_add(count_of_self_parenthoods, count_of_reversed_parenthoods), count_of_self_marriages), count_of_self_friendships), count_of_person_schools))

def calc_reasoning_grandparent_is_defined(count_of_defined_grandparent):
    """
    isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent.
    
    Formula: ={{CountOfDefinedGrandparent}} > 0
    """
    return _erb.erb_cmp(count_of_defined_grandparent, '>', 0)

def calc_reasoning_ancestor_is_defined(count_of_defined_ancestor):
    """
    isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either).
    
    Formula: ={{CountOfDefinedAncestor}} > 0
    """
    return _erb.erb_cmp(count_of_defined_ancestor, '>', 0)

def calc_reasoning_is_complete(count_of_pending_ancestries):
    """
    True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too.
    
    Formula: ={{CountOfPendingAncestries}} = 0
    """
    return _erb.erb_eq(count_of_pending_ancestries, 0)

# Level 2

def calc_reasoning_is_consistent(count_of_contradictions, count_of_axiom_violations):
    """
    No contradiction of her disjoint rule, and nothing the ontology's axioms forbid.
    
    Formula: =AND({{CountOfContradictions}} = 0, {{CountOfAxiomViolations}} = 0)
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_eq(count_of_contradictions, 0)), _erb.erb_bool3(_erb.erb_eq(count_of_axiom_violations, 0)))

def calc_reasoning_summary(count_of_stated_facts, count_of_conclusions, count_of_contradictions):
    """
    The whole world in one line.
    
    Formula: =CONCAT({{CountOfStatedFacts}}, " stated facts, ", {{CountOfConclusions}}, " conclusions, ", {{CountOfContradictions}}, " contradictions")
    """
    return (_erb.erb_text(count_of_stated_facts) + ' stated facts, ' + _erb.erb_text(count_of_conclusions) + ' conclusions, ' + _erb.erb_text(count_of_contradictions) + ' contradictions')


def compute_reasoning_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Reasoning.
    
    The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_reasoning_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['count_of_stated_facts'] = calc_reasoning_count_of_stated_facts(result.get('count_of_stated_parent_of'), result.get('count_of_stated_child_of'), result.get('count_of_stated_marriages'), result.get('count_of_stated_friendships'), result.get('count_of_stated_enrollments'), result.get('count_of_stated_ancestries'), result.get('count_of_stated_individual_facts'), result.get('count_of_current_grade_levels'), result.get('count_of_current_roles'), result.get('count_of_other_facts'))
    except Exception as _field_exc:
        result['count_of_stated_facts'] = None
        result.setdefault('_erb_errors', {})['count_of_stated_facts'] = str(_field_exc)
    try:
        result['count_of_conclusions'] = calc_reasoning_count_of_conclusions(result.get('count_of_child_of_conclusions'), result.get('count_of_parent_of_conclusions'), result.get('count_of_mirrored_marriages'), result.get('count_of_mirrored_friendships'), result.get('count_of_grandparent_conclusions'), result.get('count_of_ancestors_from_parenthoods'), result.get('count_of_ancestors_through_others'), result.get('count_of_person_conclusions'), result.get('count_of_student_conclusions'), result.get('count_of_school_conclusions'), result.get('count_of_mirrored_other_facts'))
    except Exception as _field_exc:
        result['count_of_conclusions'] = None
        result.setdefault('_erb_errors', {})['count_of_conclusions'] = str(_field_exc)
    try:
        result['count_of_axiom_violations'] = calc_reasoning_count_of_axiom_violations(result.get('count_of_self_parenthoods'), result.get('count_of_reversed_parenthoods'), result.get('count_of_self_marriages'), result.get('count_of_self_friendships'), result.get('count_of_person_schools'))
    except Exception as _field_exc:
        result['count_of_axiom_violations'] = None
        result.setdefault('_erb_errors', {})['count_of_axiom_violations'] = str(_field_exc)
    try:
        result['grandparent_is_defined'] = calc_reasoning_grandparent_is_defined(result.get('count_of_defined_grandparent'))
    except Exception as _field_exc:
        result['grandparent_is_defined'] = None
        result.setdefault('_erb_errors', {})['grandparent_is_defined'] = str(_field_exc)
    try:
        result['ancestor_is_defined'] = calc_reasoning_ancestor_is_defined(result.get('count_of_defined_ancestor'))
    except Exception as _field_exc:
        result['ancestor_is_defined'] = None
        result.setdefault('_erb_errors', {})['ancestor_is_defined'] = str(_field_exc)
    try:
        result['is_complete'] = calc_reasoning_is_complete(result.get('count_of_pending_ancestries'))
    except Exception as _field_exc:
        result['is_complete'] = None
        result.setdefault('_erb_errors', {})['is_complete'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['is_consistent'] = calc_reasoning_is_consistent(result.get('count_of_contradictions'), result.get('count_of_axiom_violations'))
    except Exception as _field_exc:
        result['is_consistent'] = None
        result.setdefault('_erb_errors', {})['is_consistent'] = str(_field_exc)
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
# Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here.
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

def calc_individuals_has_student_evidence(school_count, has_grade_level, has_role):
    """
    Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole).
    
    Formula: =OR({{SchoolCount}} > 0, {{HasGradeLevel}}, {{HasRole}})
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_cmp(school_count, '>', 0)), _erb.erb_bool3(has_grade_level), _erb.erb_bool3(has_role))

def calc_individuals_is_school_by_range(domain_range_is_on, student_count):
    """
    The Domain and range rule makes this individual a School: somebody attends it.
    
    Formula: =AND({{DomainRangeIsOn}}, {{StudentCount}} > 0)
    """
    return _erb.erb_and(_erb.erb_bool3(domain_range_is_on), _erb.erb_bool3(_erb.erb_cmp(student_count, '>', 0)))

def calc_individuals_spouse_count(stated_spouse_count, mirrored_spouse_count):
    """
    The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it.
    
    Formula: ={{StatedSpouseCount}} + {{MirroredSpouseCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_spouse_count, mirrored_spouse_count))

def calc_individuals_friend_count(stated_friend_count, mirrored_friend_count):
    """
    The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it.
    
    Formula: ={{StatedFriendCount}} + {{MirroredFriendCount}}
    """
    return _erb.erb_integer(_erb.erb_add(stated_friend_count, mirrored_friend_count))

def calc_individuals_attends_big_school(big_school_enrollment_count):
    """
    Attends at least one big school.
    
    Formula: =IF({{BigSchoolEnrollmentCount}} > 0, TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_cmp(big_school_enrollment_count, '>', 0)) else None)

# Level 2

def calc_individuals_stated_fact_count(is_asserted_person, is_asserted_student, is_asserted_school, has_age):
    """
    Facts stated on this row itself.
    
    Formula: =IF({{IsAssertedPerson}}, 1, 0) + IF({{IsAssertedStudent}}, 1, 0) + IF({{IsAssertedSchool}}, 1, 0) + IF({{HasAge}}, 1, 0)
    """
    return _erb.erb_integer(_erb.erb_add(_erb.erb_add(_erb.erb_add((1 if (is_asserted_person is True) else 0), (1 if (is_asserted_student is True) else 0)), (1 if (is_asserted_school is True) else 0)), (1 if _erb.erb_bool3(has_age) else 0)))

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

def calc_individuals_is_student_by_domain(domain_range_is_on, has_student_evidence):
    """
    The Domain and range rule makes this individual a Student.
    
    Formula: =AND({{DomainRangeIsOn}}, {{HasStudentEvidence}})
    """
    return _erb.erb_and(_erb.erb_bool3(domain_range_is_on), _erb.erb_bool3(has_student_evidence))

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

def calc_individuals_is_student(is_asserted_student, is_student_by_domain):
    """
    Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false).
    
    Formula: =IF(OR({{IsAssertedStudent}}, {{IsStudentByDomain}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_asserted_student is True), _erb.erb_bool3(is_student_by_domain))) else None)

def calc_individuals_is_student_concluded(is_student_by_domain, is_asserted_student):
    """
    Concluded to be a Student, with nobody having stated it.
    
    Formula: =IF(AND({{IsStudentByDomain}}, NOT({{IsAssertedStudent}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_student_by_domain), _erb.erb_bool3(_erb.erb_not((is_asserted_student is True))))) else None)

def calc_individuals_is_big_school(is_school, student_count, big_school_min_size):
    """
    A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known.
    
    Formula: =IF(AND({{IsSchool}}, {{StudentCount}} >= {{BigSchoolMinSize}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_school), _erb.erb_bool3(_erb.erb_cmp(student_count, '>=', big_school_min_size)))) else None)

def calc_individuals_is_empty_building(is_school, student_count):
    """
    An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated.
    
    Formula: =IF(AND({{IsSchool}}, {{StudentCount}} = 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_school), _erb.erb_bool3(_erb.erb_eq(student_count, 0)))) else None)

# Level 4

def calc_individuals_is_person_by_subclass(subclass_is_on, is_student):
    """
    The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person.
    
    Formula: =AND({{SubclassIsOn}}, {{IsStudent}})
    """
    return _erb.erb_and(_erb.erb_bool3(subclass_is_on), _erb.erb_bool3(is_student))

# Level 5

def calc_individuals_is_person(is_asserted_person, is_person_by_subclass):
    """
    Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false).
    
    Formula: =IF(OR({{IsAssertedPerson}}, {{IsPersonBySubclass}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_asserted_person is True), _erb.erb_bool3(is_person_by_subclass))) else None)

def calc_individuals_is_person_concluded(is_person_by_subclass, is_asserted_person):
    """
    Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it.
    
    Formula: =IF(AND({{IsPersonBySubclass}}, NOT({{IsAssertedPerson}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_person_by_subclass), _erb.erb_bool3(_erb.erb_not((is_asserted_person is True))))) else None)

# Level 6

def calc_individuals_classes(is_person, is_student, is_school):
    """
    What this individual is known to be.
    
    Formula: =IF({{IsPerson}}, IF({{IsStudent}}, IF({{IsSchool}}, "Person, Student, School", "Person, Student"), IF({{IsSchool}}, "Person, School", "Person")), IF({{IsStudent}}, IF({{IsSchool}}, "Student, School", "Student"), IF({{IsSchool}}, "School", "")))
    """
    return ((('Person, Student, School' if _erb.erb_bool3(is_school) else 'Person, Student') if _erb.erb_bool3(is_student) else ('Person, School' if _erb.erb_bool3(is_school) else 'Person')) if _erb.erb_bool3(is_person) else (('Student, School' if _erb.erb_bool3(is_school) else 'Student') if _erb.erb_bool3(is_student) else ('School' if _erb.erb_bool3(is_school) else '')))

def calc_individuals_is_person_and_school(is_person, is_student, is_school):
    """
    A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too).
    
    Formula: =IF(AND(OR({{IsPerson}}, {{IsStudent}}), {{IsSchool}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(is_person), _erb.erb_bool3(is_student))), _erb.erb_bool3(is_school))) else None)


def compute_individuals_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Individuals.
    
    Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here.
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
        result['has_student_evidence'] = calc_individuals_has_student_evidence(result.get('school_count'), result.get('has_grade_level'), result.get('has_role'))
    except Exception as _field_exc:
        result['has_student_evidence'] = None
        result.setdefault('_erb_errors', {})['has_student_evidence'] = str(_field_exc)
    try:
        result['is_school_by_range'] = calc_individuals_is_school_by_range(result.get('domain_range_is_on'), result.get('student_count'))
    except Exception as _field_exc:
        result['is_school_by_range'] = None
        result.setdefault('_erb_errors', {})['is_school_by_range'] = str(_field_exc)
    try:
        result['spouse_count'] = calc_individuals_spouse_count(result.get('stated_spouse_count'), result.get('mirrored_spouse_count'))
    except Exception as _field_exc:
        result['spouse_count'] = None
        result.setdefault('_erb_errors', {})['spouse_count'] = str(_field_exc)
    try:
        result['friend_count'] = calc_individuals_friend_count(result.get('stated_friend_count'), result.get('mirrored_friend_count'))
    except Exception as _field_exc:
        result['friend_count'] = None
        result.setdefault('_erb_errors', {})['friend_count'] = str(_field_exc)
    try:
        result['attends_big_school'] = calc_individuals_attends_big_school(result.get('big_school_enrollment_count'))
    except Exception as _field_exc:
        result['attends_big_school'] = None
        result.setdefault('_erb_errors', {})['attends_big_school'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['stated_fact_count'] = calc_individuals_stated_fact_count(result.get('is_asserted_person'), result.get('is_asserted_student'), result.get('is_asserted_school'), result.get('has_age'))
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
        result['is_student_by_domain'] = calc_individuals_is_student_by_domain(result.get('domain_range_is_on'), result.get('has_student_evidence'))
    except Exception as _field_exc:
        result['is_student_by_domain'] = None
        result.setdefault('_erb_errors', {})['is_student_by_domain'] = str(_field_exc)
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
        result['is_student'] = calc_individuals_is_student(result.get('is_asserted_student'), result.get('is_student_by_domain'))
    except Exception as _field_exc:
        result['is_student'] = None
        result.setdefault('_erb_errors', {})['is_student'] = str(_field_exc)
    try:
        result['is_student_concluded'] = calc_individuals_is_student_concluded(result.get('is_student_by_domain'), result.get('is_asserted_student'))
    except Exception as _field_exc:
        result['is_student_concluded'] = None
        result.setdefault('_erb_errors', {})['is_student_concluded'] = str(_field_exc)
    try:
        result['is_big_school'] = calc_individuals_is_big_school(result.get('is_school'), result.get('student_count'), result.get('big_school_min_size'))
    except Exception as _field_exc:
        result['is_big_school'] = None
        result.setdefault('_erb_errors', {})['is_big_school'] = str(_field_exc)
    try:
        result['is_empty_building'] = calc_individuals_is_empty_building(result.get('is_school'), result.get('student_count'))
    except Exception as _field_exc:
        result['is_empty_building'] = None
        result.setdefault('_erb_errors', {})['is_empty_building'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['is_person_by_subclass'] = calc_individuals_is_person_by_subclass(result.get('subclass_is_on'), result.get('is_student'))
    except Exception as _field_exc:
        result['is_person_by_subclass'] = None
        result.setdefault('_erb_errors', {})['is_person_by_subclass'] = str(_field_exc)

    # Level 5 calculations
    try:
        result['is_person'] = calc_individuals_is_person(result.get('is_asserted_person'), result.get('is_person_by_subclass'))
    except Exception as _field_exc:
        result['is_person'] = None
        result.setdefault('_erb_errors', {})['is_person'] = str(_field_exc)
    try:
        result['is_person_concluded'] = calc_individuals_is_person_concluded(result.get('is_person_by_subclass'), result.get('is_asserted_person'))
    except Exception as _field_exc:
        result['is_person_concluded'] = None
        result.setdefault('_erb_errors', {})['is_person_concluded'] = str(_field_exc)

    # Level 6 calculations
    try:
        result['classes'] = calc_individuals_classes(result.get('is_person'), result.get('is_student'), result.get('is_school'))
    except Exception as _field_exc:
        result['classes'] = None
        result.setdefault('_erb_errors', {})['classes'] = str(_field_exc)
    try:
        result['is_person_and_school'] = calc_individuals_is_person_and_school(result.get('is_person'), result.get('is_student'), result.get('is_school'))
    except Exception as _field_exc:
        result['is_person_and_school'] = None
        result.setdefault('_erb_errors', {})['is_person_and_school'] = str(_field_exc)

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

def calc_parenthoods_is_self_link(parent_of_holds, parent, child):
    """
    A contradiction: nobody is their own parent (isParentOf is irreflexive).
    
    Formula: =IF(AND({{ParentOfHolds}}, {{Parent}} = {{Child}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(parent_of_holds), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(parent), _erb.erb_nullif(child))))) else None)

def calc_parenthoods_is_reversed(parent_of_holds, reverse_row_count, parent, child):
    """
    A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric).
    
    Formula: =IF(AND({{ParentOfHolds}}, {{ReverseRowCount}} > 0, {{Parent}} <> {{Child}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(parent_of_holds), _erb.erb_bool3(_erb.erb_cmp(reverse_row_count, '>', 0)), _erb.erb_bool3(_erb.erb_ne(_erb.erb_nullif(parent), _erb.erb_nullif(child))))) else None)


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
    try:
        result['is_self_link'] = calc_parenthoods_is_self_link(result.get('parent_of_holds'), result.get('parent'), result.get('child'))
    except Exception as _field_exc:
        result['is_self_link'] = None
        result.setdefault('_erb_errors', {})['is_self_link'] = str(_field_exc)
    try:
        result['is_reversed'] = calc_parenthoods_is_reversed(result.get('parent_of_holds'), result.get('reverse_row_count'), result.get('parent'), result.get('child'))
    except Exception as _field_exc:
        result['is_reversed'] = None
        result.setdefault('_erb_errors', {})['is_reversed'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'parent_child_key', 'child_parent_key']:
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

def calc_marriages_is_self_link(partner_a, partner_b):
    """
    A contradiction: nobody is linked to themselves this way (the property is irreflexive).
    
    Formula: =IF({{PartnerA}} = {{PartnerB}}, TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(partner_a), _erb.erb_nullif(partner_b))) else None)

# Level 2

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
        result['is_self_link'] = calc_marriages_is_self_link(result.get('partner_a'), result.get('partner_b'))
    except Exception as _field_exc:
        result['is_self_link'] = None
        result.setdefault('_erb_errors', {})['is_self_link'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['mirror_is_concluded'] = calc_marriages_mirror_is_concluded(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_is_concluded'] = None
        result.setdefault('_erb_errors', {})['mirror_is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key', 'reverse_key']:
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

def calc_friendships_is_self_link(friend_a, friend_b):
    """
    A contradiction: nobody is linked to themselves this way (the property is irreflexive).
    
    Formula: =IF({{FriendA}} = {{FriendB}}, TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(friend_a), _erb.erb_nullif(friend_b))) else None)

# Level 2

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
        result['is_self_link'] = calc_friendships_is_self_link(result.get('friend_a'), result.get('friend_b'))
    except Exception as _field_exc:
        result['is_self_link'] = None
        result.setdefault('_erb_errors', {})['is_self_link'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['mirror_is_concluded'] = calc_friendships_mirror_is_concluded(result.get('symmetric_is_on'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_is_concluded'] = None
        result.setdefault('_erb_errors', {})['mirror_is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key', 'reverse_key']:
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

def calc_grandparenthoods_holds(links, chain_is_on, grandparent_is_defined, upper_holds, lower_holds):
    """
    This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet.
    
    Formula: =IF(AND({{Links}}, {{ChainIsOn}}, {{GrandparentIsDefined}}, {{UpperHolds}}, {{LowerHolds}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(links), _erb.erb_bool3(chain_is_on), _erb.erb_bool3(grandparent_is_defined), _erb.erb_bool3(upper_holds), _erb.erb_bool3(lower_holds))) else None)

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
        result['holds'] = calc_grandparenthoods_holds(result.get('links'), result.get('chain_is_on'), result.get('grandparent_is_defined'), result.get('upper_holds'), result.get('lower_holds'))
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
# ANCESTRIES
# Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column.
# =============================================================================

# Level 1

def calc_ancestries_name(ancestor_label, descendant_label):
    """
    The ancestry in words.
    
    Formula: =CONCAT({{AncestorLabel}}, " is ancestor of ", {{DescendantLabel}})
    """
    return (_erb.erb_text(ancestor_label) + ' is ancestor of ' + _erb.erb_text(descendant_label))

def calc_ancestries_pair_key(ancestor, descendant):
    """
    The pair as a parenthood names it: ancestor|descendant.
    
    Formula: =CONCAT({{Ancestor}}, "|", {{Descendant}})
    """
    return (_erb.erb_text(ancestor) + '|' + _erb.erb_text(descendant))

def calc_ancestries_follows_from_parenthood(subproperty_is_on, ancestor_is_defined, holding_parenthood_count):
    """
    The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent.
    
    Formula: =AND({{SubpropertyIsOn}}, {{AncestorIsDefined}}, {{HoldingParenthoodCount}} > 0)
    """
    return _erb.erb_and(_erb.erb_bool3(subproperty_is_on), _erb.erb_bool3(ancestor_is_defined), _erb.erb_bool3(_erb.erb_cmp(holding_parenthood_count, '>', 0)))

def calc_ancestries_is_pending(count_of_pending_paths):
    """
    True when the Transitive rule concludes this ancestry and three rounds did not reach it.
    
    Formula: ={{CountOfPendingPaths}} > 0
    """
    return _erb.erb_cmp(count_of_pending_paths, '>', 0)

# Level 2

def calc_ancestries_holds_directly(is_stated, follows_from_parenthood):
    """
    TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE.
    
    Formula: =IF(OR({{IsStated}}, {{FollowsFromParenthood}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or((is_stated is True), _erb.erb_bool3(follows_from_parenthood))) else None)

# Level 3

def calc_ancestries_holds_after_round1(holds_directly, count_of_paths_in_round1):
    """
    TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE.
    
    Formula: =IF(OR({{HoldsDirectly}}, {{CountOfPathsInRound1}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(holds_directly), _erb.erb_bool3(_erb.erb_cmp(count_of_paths_in_round1, '>', 0)))) else None)

# Level 4

def calc_ancestries_holds_after_round2(holds_after_round1, count_of_paths_in_round2):
    """
    TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE.
    
    Formula: =IF(OR({{HoldsAfterRound1}}, {{CountOfPathsInRound2}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(holds_after_round1), _erb.erb_bool3(_erb.erb_cmp(count_of_paths_in_round2, '>', 0)))) else None)

# Level 5

def calc_ancestries_holds_after_round3(holds_after_round2, count_of_paths_in_round3):
    """
    TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE.
    
    Formula: =IF(OR({{HoldsAfterRound2}}, {{CountOfPathsInRound3}} > 0), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(holds_after_round2), _erb.erb_bool3(_erb.erb_cmp(count_of_paths_in_round3, '>', 0)))) else None)

# Level 6

def calc_ancestries_holds(holds_after_round3):
    """
    Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE.
    
    Formula: =IF({{HoldsAfterRound3}}, TRUE())
    """
    return (True if _erb.erb_bool3(holds_after_round3) else None)

# Level 7

def calc_ancestries_is_concluded(holds, is_stated):
    """
    TRUE when the ancestry holds and nobody stated it.
    
    Formula: =IF(AND({{Holds}}, NOT({{IsStated}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(holds), _erb.erb_bool3(_erb.erb_not((is_stated is True))))) else None)

# Level 8

def calc_ancestries_is_concluded_from_parenthood(is_concluded, follows_from_parenthood):
    """
    A conclusion of the Subproperty rule: the ancestor is the descendant's parent.
    
    Formula: =IF(AND({{IsConcluded}}, {{FollowsFromParenthood}}), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_concluded), _erb.erb_bool3(follows_from_parenthood))) else None)

def calc_ancestries_is_concluded_through_others(is_concluded, follows_from_parenthood):
    """
    A conclusion of the Transitive rule: an ancestor of an ancestor.
    
    Formula: =IF(AND({{IsConcluded}}, NOT({{FollowsFromParenthood}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_concluded), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(follows_from_parenthood))))) else None)


def compute_ancestries_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Ancestries.
    
    Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_ancestries_name(result.get('ancestor_label'), result.get('descendant_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['pair_key'] = calc_ancestries_pair_key(result.get('ancestor'), result.get('descendant'))
    except Exception as _field_exc:
        result['pair_key'] = None
        result.setdefault('_erb_errors', {})['pair_key'] = str(_field_exc)
    try:
        result['follows_from_parenthood'] = calc_ancestries_follows_from_parenthood(result.get('subproperty_is_on'), result.get('ancestor_is_defined'), result.get('holding_parenthood_count'))
    except Exception as _field_exc:
        result['follows_from_parenthood'] = None
        result.setdefault('_erb_errors', {})['follows_from_parenthood'] = str(_field_exc)
    try:
        result['is_pending'] = calc_ancestries_is_pending(result.get('count_of_pending_paths'))
    except Exception as _field_exc:
        result['is_pending'] = None
        result.setdefault('_erb_errors', {})['is_pending'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['holds_directly'] = calc_ancestries_holds_directly(result.get('is_stated'), result.get('follows_from_parenthood'))
    except Exception as _field_exc:
        result['holds_directly'] = None
        result.setdefault('_erb_errors', {})['holds_directly'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['holds_after_round1'] = calc_ancestries_holds_after_round1(result.get('holds_directly'), result.get('count_of_paths_in_round1'))
    except Exception as _field_exc:
        result['holds_after_round1'] = None
        result.setdefault('_erb_errors', {})['holds_after_round1'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['holds_after_round2'] = calc_ancestries_holds_after_round2(result.get('holds_after_round1'), result.get('count_of_paths_in_round2'))
    except Exception as _field_exc:
        result['holds_after_round2'] = None
        result.setdefault('_erb_errors', {})['holds_after_round2'] = str(_field_exc)

    # Level 5 calculations
    try:
        result['holds_after_round3'] = calc_ancestries_holds_after_round3(result.get('holds_after_round2'), result.get('count_of_paths_in_round3'))
    except Exception as _field_exc:
        result['holds_after_round3'] = None
        result.setdefault('_erb_errors', {})['holds_after_round3'] = str(_field_exc)

    # Level 6 calculations
    try:
        result['holds'] = calc_ancestries_holds(result.get('holds_after_round3'))
    except Exception as _field_exc:
        result['holds'] = None
        result.setdefault('_erb_errors', {})['holds'] = str(_field_exc)

    # Level 7 calculations
    try:
        result['is_concluded'] = calc_ancestries_is_concluded(result.get('holds'), result.get('is_stated'))
    except Exception as _field_exc:
        result['is_concluded'] = None
        result.setdefault('_erb_errors', {})['is_concluded'] = str(_field_exc)

    # Level 8 calculations
    try:
        result['is_concluded_from_parenthood'] = calc_ancestries_is_concluded_from_parenthood(result.get('is_concluded'), result.get('follows_from_parenthood'))
    except Exception as _field_exc:
        result['is_concluded_from_parenthood'] = None
        result.setdefault('_erb_errors', {})['is_concluded_from_parenthood'] = str(_field_exc)
    try:
        result['is_concluded_through_others'] = calc_ancestries_is_concluded_through_others(result.get('is_concluded'), result.get('follows_from_parenthood'))
    except Exception as _field_exc:
        result['is_concluded_through_others'] = None
        result.setdefault('_erb_errors', {})['is_concluded_through_others'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ANCESTRYPATHS
# Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those.
# =============================================================================

# Level 1

def calc_ancestry_paths_name(ancestor_label, descendant_label, middle_label):
    """
    The path in words.
    
    Formula: =CONCAT({{AncestorLabel}}, " is ancestor of ", {{DescendantLabel}}, " through ", {{MiddleLabel}})
    """
    return (_erb.erb_text(ancestor_label) + ' is ancestor of ' + _erb.erb_text(descendant_label) + ' through ' + _erb.erb_text(middle_label))

def calc_ancestry_paths_fires_in_round1_unit(transitive_is_on, upper_holds_directly, lower_holds_directly):
    """
    1 when the Transitive rule is on and both halves hold going into the first round.
    
    Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsDirectly}}, {{LowerHoldsDirectly}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(transitive_is_on), _erb.erb_bool3(upper_holds_directly), _erb.erb_bool3(lower_holds_directly))) else 0))

def calc_ancestry_paths_fires_in_round2_unit(transitive_is_on, upper_holds_after_round1, lower_holds_after_round1):
    """
    1 when the Transitive rule is on and both halves hold going into the second round.
    
    Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsAfterRound1}}, {{LowerHoldsAfterRound1}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(transitive_is_on), _erb.erb_bool3(upper_holds_after_round1), _erb.erb_bool3(lower_holds_after_round1))) else 0))

def calc_ancestry_paths_fires_in_round3_unit(transitive_is_on, upper_holds_after_round2, lower_holds_after_round2):
    """
    1 when the Transitive rule is on and both halves hold going into the third round.
    
    Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsAfterRound2}}, {{LowerHoldsAfterRound2}}), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(transitive_is_on), _erb.erb_bool3(upper_holds_after_round2), _erb.erb_bool3(lower_holds_after_round2))) else 0))

def calc_ancestry_paths_pending_unit(transitive_is_on, upper_holds, lower_holds, whole_holds):
    """
    1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it.
    
    Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHolds}}, {{LowerHolds}}, NOT({{WholeHolds}})), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(transitive_is_on), _erb.erb_bool3(upper_holds), _erb.erb_bool3(lower_holds), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(whole_holds))))) else 0))


def compute_ancestry_paths_fields(record: dict) -> dict:
    """
    Compute all calculated fields for AncestryPaths.
    
    Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_ancestry_paths_name(result.get('ancestor_label'), result.get('descendant_label'), result.get('middle_label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['fires_in_round1_unit'] = calc_ancestry_paths_fires_in_round1_unit(result.get('transitive_is_on'), result.get('upper_holds_directly'), result.get('lower_holds_directly'))
    except Exception as _field_exc:
        result['fires_in_round1_unit'] = None
        result.setdefault('_erb_errors', {})['fires_in_round1_unit'] = str(_field_exc)
    try:
        result['fires_in_round2_unit'] = calc_ancestry_paths_fires_in_round2_unit(result.get('transitive_is_on'), result.get('upper_holds_after_round1'), result.get('lower_holds_after_round1'))
    except Exception as _field_exc:
        result['fires_in_round2_unit'] = None
        result.setdefault('_erb_errors', {})['fires_in_round2_unit'] = str(_field_exc)
    try:
        result['fires_in_round3_unit'] = calc_ancestry_paths_fires_in_round3_unit(result.get('transitive_is_on'), result.get('upper_holds_after_round2'), result.get('lower_holds_after_round2'))
    except Exception as _field_exc:
        result['fires_in_round3_unit'] = None
        result.setdefault('_erb_errors', {})['fires_in_round3_unit'] = str(_field_exc)
    try:
        result['pending_unit'] = calc_ancestry_paths_pending_unit(result.get('transitive_is_on'), result.get('upper_holds'), result.get('lower_holds'), result.get('whole_holds'))
    except Exception as _field_exc:
        result['pending_unit'] = None
        result.setdefault('_erb_errors', {})['pending_unit'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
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

def calc_other_facts_pair_key(property, subject, object_text):
    """
    The fact as one text: its property, its subject and its object.
    
    Formula: =CONCAT({{Property}}, "|", {{Subject}}, "|", {{ObjectText}})
    """
    return (_erb.erb_text(property) + '|' + _erb.erb_text(subject) + '|' + _erb.erb_text(object_text))

def calc_other_facts_reverse_key(property, object_text, subject):
    """
    The same fact read from the other end.
    
    Formula: =CONCAT({{Property}}, "|", {{ObjectText}}, "|", {{Subject}})
    """
    return (_erb.erb_text(property) + '|' + _erb.erb_text(object_text) + '|' + _erb.erb_text(subject))

def calc_other_facts_reverse_is_stated(reverse_stated_count):
    """
    The other end states it too.
    
    Formula: ={{ReverseStatedCount}} > 0
    """
    return _erb.erb_cmp(reverse_stated_count, '>', 0)

# Level 2

def calc_other_facts_mirror_is_concluded(symmetric_is_on, property_is_symmetric, property_is_individual, reverse_is_stated):
    """
    The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it.
    
    Formula: =IF(AND({{SymmetricIsOn}}, {{PropertyIsSymmetric}}, {{PropertyIsIndividual}}, NOT({{ReverseIsStated}})), TRUE())
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(symmetric_is_on), _erb.erb_bool3(property_is_symmetric), _erb.erb_bool3(property_is_individual), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(reverse_is_stated))))) else None)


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
    try:
        result['pair_key'] = calc_other_facts_pair_key(result.get('property'), result.get('subject'), result.get('object_text'))
    except Exception as _field_exc:
        result['pair_key'] = None
        result.setdefault('_erb_errors', {})['pair_key'] = str(_field_exc)
    try:
        result['reverse_key'] = calc_other_facts_reverse_key(result.get('property'), result.get('object_text'), result.get('subject'))
    except Exception as _field_exc:
        result['reverse_key'] = None
        result.setdefault('_erb_errors', {})['reverse_key'] = str(_field_exc)
    try:
        result['reverse_is_stated'] = calc_other_facts_reverse_is_stated(result.get('reverse_stated_count'))
    except Exception as _field_exc:
        result['reverse_is_stated'] = None
        result.setdefault('_erb_errors', {})['reverse_is_stated'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['mirror_is_concluded'] = calc_other_facts_mirror_is_concluded(result.get('symmetric_is_on'), result.get('property_is_symmetric'), result.get('property_is_individual'), result.get('reverse_is_stated'))
    except Exception as _field_exc:
        result['mirror_is_concluded'] = None
        result.setdefault('_erb_errors', {})['mirror_is_concluded'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'pair_key', 'reverse_key']:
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
# PROPERTYDEFINITIONS
# Each property a fact can be stated with, and whether it is part of the town's ontology now.
# =============================================================================

# Level 1

def calc_property_definitions_name(label):
    """
    The property, as the page words it.
    
    Formula: ={{Label}}
    """
    return label

def calc_property_definitions_grandparent_defined_unit(is_defined, property_definition_id):
    """
    1 when this row is isGrandparentOf and it is in the town's ontology.
    
    Formula: =IF(AND({{IsDefined}}, {{PropertyDefinitionId}} = "isGrandparentOf"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and((is_defined is True), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property_definition_id), 'isGrandparentOf')))) else 0))

def calc_property_definitions_ancestor_defined_unit(is_defined, property_definition_id):
    """
    1 when this row is isAncestorOf and it is in the town's ontology.
    
    Formula: =IF(AND({{IsDefined}}, {{PropertyDefinitionId}} = "isAncestorOf"), 1, 0)
    """
    return _erb.erb_integer((1 if _erb.erb_bool3(_erb.erb_and((is_defined is True), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(property_definition_id), 'isAncestorOf')))) else 0))


def compute_property_definitions_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PropertyDefinitions.
    
    Each property a fact can be stated with, and whether it is part of the town's ontology now.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_property_definitions_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['grandparent_defined_unit'] = calc_property_definitions_grandparent_defined_unit(result.get('is_defined'), result.get('property_definition_id'))
    except Exception as _field_exc:
        result['grandparent_defined_unit'] = None
        result.setdefault('_erb_errors', {})['grandparent_defined_unit'] = str(_field_exc)
    try:
        result['ancestor_defined_unit'] = calc_property_definitions_ancestor_defined_unit(result.get('is_defined'), result.get('property_definition_id'))
    except Exception as _field_exc:
        result['ancestor_defined_unit'] = None
        result.setdefault('_erb_errors', {})['ancestor_defined_unit'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PICKGROUPS
# The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other.
# =============================================================================

# Level 1

def calc_pick_groups_name(label):
    """
    The group, as the page words it.
    
    Formula: ={{Label}}
    """
    return label


def compute_pick_groups_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PickGroups.
    
    The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_pick_groups_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PICKLINKS
# Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here.
# =============================================================================

# Level 1

def calc_pick_links_name(pick_link_id):
    """
    The connection's key.
    
    Formula: ={{PickLinkId}}
    """
    return pick_link_id


def compute_pick_links_fields(record: dict) -> dict:
    """
    Compute all calculated fields for PickLinks.
    
    Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_pick_links_name(result.get('pick_link_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STREETFEATURES
# Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's.
# =============================================================================

# Level 1

def calc_street_features_name(label):
    """
    The drawing, as the page words it.
    
    Formula: ={{Label}}
    """
    return label


def compute_street_features_fields(record: dict) -> dict:
    """
    Compute all calculated fields for StreetFeatures.
    
    Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's.
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_street_features_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STREETFEATUREGROUPS
# The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField).
# =============================================================================

# Level 1

def calc_street_feature_groups_name(label):
    """
    The group's name.
    
    Formula: ={{Label}}
    """
    return label


def compute_street_feature_groups_fields(record: dict) -> dict:
    """
    Compute all calculated fields for StreetFeatureGroups.
    
    The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField).
    """
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_street_feature_groups_name(result.get('label'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FACTPATTERNS
# Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up.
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
    
    Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up.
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
# ERBTABLES
# The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts).
# =============================================================================


def compute_erb_tables_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBTables.
    
    The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts).
    """
    result = dict(record)

    return result

# =============================================================================
# ERBFIELDS
# The Schema module's row per field, with what each field is in the ontology, where the structure does not say it.
# =============================================================================


def compute_erb_fields_fields(record: dict) -> dict:
    """
    Compute all calculated fields for ERBFields.
    
    The Schema module's row per field, with what each field is in the ontology, where the structure does not say it.
    """
    result = dict(record)

    return result

# =============================================================================
# VOCABULARIES
# The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none.
# =============================================================================


def compute_vocabularies_fields(record: dict) -> dict:
    """
    Compute all calculated fields for Vocabularies.
    
    The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none.
    """
    result = dict(record)

    return result

# =============================================================================
# VOCABULARYLINKS
# How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL.
# =============================================================================


def compute_vocabulary_links_fields(record: dict) -> dict:
    """
    Compute all calculated fields for VocabularyLinks.
    
    How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL.
    """
    result = dict(record)

    return result

# =============================================================================
# WORLDCASES
# Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made.
# =============================================================================


def compute_world_cases_fields(record: dict) -> dict:
    """
    Compute all calculated fields for WorldCases.
    
    Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made.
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
    'Ancestries': compute_ancestries_fields,
    'ancestries': compute_ancestries_fields,
    'AncestryPaths': compute_ancestry_paths_fields,
    'ancestry_paths': compute_ancestry_paths_fields,
    'GradeLevelRecords': compute_grade_level_records_fields,
    'grade_level_records': compute_grade_level_records_fields,
    'RoleRecords': compute_role_records_fields,
    'role_records': compute_role_records_fields,
    'OtherFacts': compute_other_facts_fields,
    'other_facts': compute_other_facts_fields,
    'OtherProperties': compute_other_properties_fields,
    'other_properties': compute_other_properties_fields,
    'PropertyDefinitions': compute_property_definitions_fields,
    'property_definitions': compute_property_definitions_fields,
    'PickGroups': compute_pick_groups_fields,
    'pick_groups': compute_pick_groups_fields,
    'PickLinks': compute_pick_links_fields,
    'pick_links': compute_pick_links_fields,
    'StreetFeatures': compute_street_features_fields,
    'street_features': compute_street_features_fields,
    'StreetFeatureGroups': compute_street_feature_groups_fields,
    'street_feature_groups': compute_street_feature_groups_fields,
    'FactPatterns': compute_fact_patterns_fields,
    'fact_patterns': compute_fact_patterns_fields,
    'PageTexts': compute_page_texts_fields,
    'page_texts': compute_page_texts_fields,
    'ERBTables': compute_erb_tables_fields,
    'erb_tables': compute_erb_tables_fields,
    'ERBFields': compute_erb_fields_fields,
    'erb_fields': compute_erb_fields_fields,
    'Vocabularies': compute_vocabularies_fields,
    'vocabularies': compute_vocabularies_fields,
    'VocabularyLinks': compute_vocabulary_links_fields,
    'vocabulary_links': compute_vocabulary_links_fields,
    'WorldCases': compute_world_cases_fields,
    'world_cases': compute_world_cases_fields,
}


# =============================================================================
# AGGREGATE SCALARS — formulas wrapped around aggregate calls
# =============================================================================


# calculated_field_count bounds the runner's passes over the dataset.
CALCULATED_FIELD_COUNT = 102

# ERB_TABLES is every table, in rulebook order.
ERB_TABLES = [
    {'name': '__meta__', 'file': '__meta__', 'rulebook_rows': 12, 'key': 'meta_key',
     'compute': compute___meta___fields,
     'fields': ['meta_key', 'name', 'value_type', 'string_value', 'json_value'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Reasoning', 'file': 'reasoning', 'rulebook_rows': 1, 'key': 'reasoning_id',
     'compute': compute_reasoning_fields,
     'fields': ['reasoning_id', 'name', 'label', 'big_school_min_size', 'big_school_is_on', 'big_school_student_is_on', 'empty_building_is_on', 'street_friends_play_is_on', 'street_juggler_is_on', 'street_sibling_fights_is_on', 'street_favorite_color_is_on', 'street_address_is_on', 'street_student_cap_is_on', 'street_go_to_school_is_on', 'street_big_school_is_on', 'street_school_bus_is_on', 'street_empty_school_is_on', 'street_speed', 'street_note_is_closed', 'inverse_is_on', 'symmetric_is_on', 'chain_is_on', 'domain_range_is_on', 'disjoint_is_on', 'subproperty_is_on', 'transitive_is_on', 'subclass_is_on', 'count_of_people', 'count_of_schools', 'count_of_stated_parent_of', 'count_of_stated_child_of', 'count_of_stated_marriages', 'count_of_stated_friendships', 'count_of_stated_enrollments', 'count_of_stated_individual_facts', 'count_of_current_grade_levels', 'count_of_current_roles', 'count_of_other_facts', 'count_of_stated_ancestries', 'count_of_stated_facts', 'count_of_child_of_conclusions', 'count_of_parent_of_conclusions', 'count_of_mirrored_marriages', 'count_of_mirrored_friendships', 'count_of_mirrored_other_facts', 'count_of_grandparent_conclusions', 'count_of_person_conclusions', 'count_of_student_conclusions', 'count_of_school_conclusions', 'count_of_ancestors_from_parenthoods', 'count_of_ancestors_through_others', 'count_of_conclusions', 'count_of_contradictions', 'count_of_person_schools', 'count_of_axiom_violations', 'count_of_self_friendships', 'count_of_self_marriages', 'count_of_reversed_parenthoods', 'count_of_self_parenthoods', 'count_of_big_schools', 'is_consistent', 'count_of_pending_ancestries', 'count_of_defined_grandparent', 'grandparent_is_defined', 'count_of_defined_ancestor', 'ancestor_is_defined', 'is_complete', 'summary'],
     'datatypes': {'name': 'string', 'count_of_people': 'integer', 'count_of_schools': 'integer', 'count_of_stated_parent_of': 'integer', 'count_of_stated_child_of': 'integer', 'count_of_stated_marriages': 'integer', 'count_of_stated_friendships': 'integer', 'count_of_stated_enrollments': 'integer', 'count_of_stated_individual_facts': 'integer', 'count_of_current_grade_levels': 'integer', 'count_of_current_roles': 'integer', 'count_of_other_facts': 'integer', 'count_of_stated_ancestries': 'integer', 'count_of_stated_facts': 'integer', 'count_of_child_of_conclusions': 'integer', 'count_of_parent_of_conclusions': 'integer', 'count_of_mirrored_marriages': 'integer', 'count_of_mirrored_friendships': 'integer', 'count_of_mirrored_other_facts': 'integer', 'count_of_grandparent_conclusions': 'integer', 'count_of_person_conclusions': 'integer', 'count_of_student_conclusions': 'integer', 'count_of_school_conclusions': 'integer', 'count_of_ancestors_from_parenthoods': 'integer', 'count_of_ancestors_through_others': 'integer', 'count_of_conclusions': 'integer', 'count_of_contradictions': 'integer', 'count_of_person_schools': 'integer', 'count_of_axiom_violations': 'integer', 'count_of_self_friendships': 'integer', 'count_of_self_marriages': 'integer', 'count_of_reversed_parenthoods': 'integer', 'count_of_self_parenthoods': 'integer', 'count_of_big_schools': 'integer', 'is_consistent': 'boolean', 'count_of_pending_ancestries': 'integer', 'count_of_defined_grandparent': 'integer', 'grandparent_is_defined': 'boolean', 'count_of_defined_ancestor': 'integer', 'ancestor_is_defined': 'boolean', 'is_complete': 'boolean', 'summary': 'string'},
     'calculated': {'ancestor_is_defined', 'count_of_axiom_violations', 'count_of_conclusions', 'count_of_stated_facts', 'grandparent_is_defined', 'is_complete', 'is_consistent', 'name', 'summary'},
     'lookups': [],
     'aggregations': [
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
        {'field': 'count_of_stated_ancestries', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_stated', 'literal', True)]},
        {'field': 'count_of_child_of_conclusions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('child_of_is_concluded', 'literal', True)]},
        {'field': 'count_of_parent_of_conclusions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('parent_of_is_concluded', 'literal', True)]},
        {'field': 'count_of_mirrored_marriages', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'count_of_mirrored_friendships', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'count_of_mirrored_other_facts', 'op': 'COUNTIFS', 'table': 'other_facts', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'count_of_grandparent_conclusions', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_concluded', 'literal', True)]},
        {'field': 'count_of_person_conclusions', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_person_concluded', 'literal', True)]},
        {'field': 'count_of_student_conclusions', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_student_concluded', 'literal', True)]},
        {'field': 'count_of_school_conclusions', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_school_concluded', 'literal', True)]},
        {'field': 'count_of_ancestors_from_parenthoods', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_concluded_from_parenthood', 'literal', True)]},
        {'field': 'count_of_ancestors_through_others', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_concluded_through_others', 'literal', True)]},
        {'field': 'count_of_contradictions', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_contradiction', 'literal', True)]},
        {'field': 'count_of_person_schools', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_person_and_school', 'literal', True)]},
        {'field': 'count_of_self_friendships', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_self_link', 'literal', True)]},
        {'field': 'count_of_self_marriages', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_self_link', 'literal', True)]},
        {'field': 'count_of_reversed_parenthoods', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_reversed', 'literal', True)]},
        {'field': 'count_of_self_parenthoods', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_self_link', 'literal', True)]},
        {'field': 'count_of_big_schools', 'op': 'COUNTIFS', 'table': 'individuals', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_big_school', 'literal', True)]},
        {'field': 'count_of_pending_ancestries', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('reasoning', 'raw_field', 'reasoning_id'), ('is_pending', 'literal', True)]},
        {'field': 'count_of_defined_grandparent', 'op': 'SUM', 'table': 'property_definitions', 'target': 'grandparent_defined_unit', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')], 'suffix': None},
        {'field': 'count_of_defined_ancestor', 'op': 'SUM', 'table': 'property_definitions', 'target': 'ancestor_defined_unit', 'criteria': [('reasoning', 'raw_field', 'reasoning_id')], 'suffix': None},]},
    {'name': 'Portraits', 'file': 'portraits', 'rulebook_rows': 14, 'key': 'portrait_id',
     'compute': compute_portraits_fields,
     'fields': ['portrait_id', 'name', 'display_name', 'page', 'image', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Individuals', 'file': 'individuals', 'rulebook_rows': 6, 'key': 'individual_id',
     'compute': compute_individuals_fields,
     'fields': ['individual_id', 'name', 'label', 'sort_order', 'reasoning', 'portrait', 'portrait_image', 'portrait_name', 'portrait_page', 'symmetric_is_on', 'domain_range_is_on', 'subclass_is_on', 'is_asserted_person', 'is_asserted_school', 'is_asserted_student', 'age', 'has_age', 'stated_fact_count', 'count_of_grade_level_records', 'latest_grade_level_seq', 'latest_grade_level_record', 'has_grade_level', 'current_grade_level_record', 'grade_level', 'count_of_role_records', 'latest_role_seq', 'latest_role_record', 'has_role', 'current_role_record', 'role', 'school_count', 'student_count', 'has_student_evidence', 'is_student_by_domain', 'is_student', 'is_student_concluded', 'is_person_by_subclass', 'is_person', 'is_person_concluded', 'is_school_by_range', 'is_school', 'is_school_concluded', 'classes', 'child_count', 'parent_count', 'grandchild_count', 'grandparent_count', 'descendant_count', 'ancestor_count', 'stated_spouse_count', 'mirrored_spouse_count', 'spouse_count', 'stated_friend_count', 'mirrored_friend_count', 'friend_count', 'big_school_min_size', 'is_big_school', 'is_empty_building', 'big_school_enrollment_count', 'attends_big_school', 'is_person_and_school'],
     'datatypes': {'name': 'string', 'portrait_image': 'string', 'portrait_name': 'string', 'portrait_page': 'string', 'symmetric_is_on': 'boolean', 'domain_range_is_on': 'boolean', 'subclass_is_on': 'boolean', 'has_age': 'boolean', 'stated_fact_count': 'integer', 'count_of_grade_level_records': 'integer', 'latest_grade_level_seq': 'integer', 'latest_grade_level_record': 'string', 'has_grade_level': 'boolean', 'current_grade_level_record': 'string', 'grade_level': 'integer', 'count_of_role_records': 'integer', 'latest_role_seq': 'integer', 'latest_role_record': 'string', 'has_role': 'boolean', 'current_role_record': 'string', 'role': 'string', 'school_count': 'integer', 'student_count': 'integer', 'has_student_evidence': 'boolean', 'is_student_by_domain': 'boolean', 'is_student': 'boolean', 'is_student_concluded': 'boolean', 'is_person_by_subclass': 'boolean', 'is_person': 'boolean', 'is_person_concluded': 'boolean', 'is_school_by_range': 'boolean', 'is_school': 'boolean', 'is_school_concluded': 'boolean', 'classes': 'string', 'child_count': 'integer', 'parent_count': 'integer', 'grandchild_count': 'integer', 'grandparent_count': 'integer', 'descendant_count': 'integer', 'ancestor_count': 'integer', 'stated_spouse_count': 'integer', 'mirrored_spouse_count': 'integer', 'spouse_count': 'integer', 'stated_friend_count': 'integer', 'mirrored_friend_count': 'integer', 'friend_count': 'integer', 'big_school_min_size': 'integer', 'is_big_school': 'boolean', 'is_empty_building': 'boolean', 'big_school_enrollment_count': 'integer', 'attends_big_school': 'boolean', 'is_person_and_school': 'boolean'},
     'calculated': {'attends_big_school', 'classes', 'current_grade_level_record', 'current_role_record', 'friend_count', 'has_age', 'has_student_evidence', 'is_big_school', 'is_empty_building', 'is_person', 'is_person_and_school', 'is_person_by_subclass', 'is_person_concluded', 'is_school', 'is_school_by_range', 'is_school_concluded', 'is_student', 'is_student_by_domain', 'is_student_concluded', 'latest_grade_level_record', 'latest_role_record', 'name', 'spouse_count', 'stated_fact_count'},
     'lookups': [
        {'field': 'portrait_image', 'target': 'portraits', 'return': 'image', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_name', 'target': 'portraits', 'return': 'display_name', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'portrait_page', 'target': 'portraits', 'return': 'page', 'key': 'portrait', 'match': 'portrait_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'domain_range_is_on', 'target': 'reasoning', 'return': 'domain_range_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'subclass_is_on', 'target': 'reasoning', 'return': 'subclass_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'has_grade_level', 'target': 'grade_level_records', 'return': 'is_on', 'key': 'latest_grade_level_record', 'match': 'grade_level_record_id'},
        {'field': 'grade_level', 'target': 'grade_level_records', 'return': 'grade_level', 'key': 'current_grade_level_record', 'match': 'grade_level_record_id'},
        {'field': 'has_role', 'target': 'role_records', 'return': 'is_on', 'key': 'latest_role_record', 'match': 'role_record_id'},
        {'field': 'role', 'target': 'role_records', 'return': 'role', 'key': 'current_role_record', 'match': 'role_record_id'},
        {'field': 'big_school_min_size', 'target': 'reasoning', 'return': 'big_school_min_size', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'count_of_grade_level_records', 'op': 'COUNTIFS', 'table': 'grade_level_records', 'criteria': [('individual', 'raw_field', 'individual_id')]},
        {'field': 'latest_grade_level_seq', 'op': 'MAX', 'table': 'grade_level_records', 'target': 'stated_seq', 'criteria': [('individual', 'raw_field', 'individual_id')], 'suffix': None, 'empty': 0},
        {'field': 'count_of_role_records', 'op': 'COUNTIFS', 'table': 'role_records', 'criteria': [('individual', 'raw_field', 'individual_id')]},
        {'field': 'latest_role_seq', 'op': 'MAX', 'table': 'role_records', 'target': 'stated_seq', 'criteria': [('individual', 'raw_field', 'individual_id')], 'suffix': None, 'empty': 0},
        {'field': 'school_count', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('student', 'raw_field', 'individual_id')]},
        {'field': 'student_count', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('school', 'raw_field', 'individual_id')]},
        {'field': 'child_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('parent', 'raw_field', 'individual_id'), ('parent_of_holds', 'literal', True)]},
        {'field': 'parent_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('child', 'raw_field', 'individual_id'), ('child_of_holds', 'literal', True)]},
        {'field': 'grandchild_count', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('grandparent', 'raw_field', 'individual_id'), ('is_concluded', 'literal', True)]},
        {'field': 'grandparent_count', 'op': 'COUNTIFS', 'table': 'grandparenthoods', 'criteria': [('grandchild', 'raw_field', 'individual_id'), ('is_concluded', 'literal', True)]},
        {'field': 'descendant_count', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('ancestor', 'raw_field', 'individual_id'), ('holds', 'literal', True)]},
        {'field': 'ancestor_count', 'op': 'COUNTIFS', 'table': 'ancestries', 'criteria': [('descendant', 'raw_field', 'individual_id'), ('holds', 'literal', True)]},
        {'field': 'stated_spouse_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('partner_a', 'raw_field', 'individual_id')]},
        {'field': 'mirrored_spouse_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('partner_b', 'raw_field', 'individual_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'stated_friend_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('friend_a', 'raw_field', 'individual_id')]},
        {'field': 'mirrored_friend_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('friend_b', 'raw_field', 'individual_id'), ('mirror_is_concluded', 'literal', True)]},
        {'field': 'big_school_enrollment_count', 'op': 'COUNTIFS', 'table': 'enrollments', 'criteria': [('student', 'raw_field', 'individual_id'), ('school_is_big', 'literal', True)]},]},
    {'name': 'Parenthoods', 'file': 'parenthoods', 'rulebook_rows': 2, 'key': 'parenthood_id',
     'compute': compute_parenthoods_fields,
     'fields': ['parenthood_id', 'name', 'reasoning', 'parent', 'child', 'is_stated_as_parent_of', 'is_stated_as_child_of', 'parent_label', 'child_label', 'inverse_is_on', 'symmetric_is_on', 'disjoint_is_on', 'parent_of_holds', 'child_of_holds', 'parent_of_is_concluded', 'child_of_is_concluded', 'parent_child_key', 'child_parent_key', 'spouse_as_stated_count', 'spouse_as_mirrored_count', 'parent_is_spouse_of_child', 'is_contradiction', 'is_self_link', 'reverse_row_count', 'is_reversed'],
     'datatypes': {'name': 'string', 'parent_label': 'string', 'child_label': 'string', 'inverse_is_on': 'boolean', 'symmetric_is_on': 'boolean', 'disjoint_is_on': 'boolean', 'parent_of_holds': 'boolean', 'child_of_holds': 'boolean', 'parent_of_is_concluded': 'boolean', 'child_of_is_concluded': 'boolean', 'parent_child_key': 'string', 'child_parent_key': 'string', 'spouse_as_stated_count': 'integer', 'spouse_as_mirrored_count': 'integer', 'parent_is_spouse_of_child': 'boolean', 'is_contradiction': 'boolean', 'is_self_link': 'boolean', 'reverse_row_count': 'integer', 'is_reversed': 'boolean'},
     'calculated': {'child_of_holds', 'child_of_is_concluded', 'child_parent_key', 'is_contradiction', 'is_reversed', 'is_self_link', 'name', 'parent_child_key', 'parent_is_spouse_of_child', 'parent_of_holds', 'parent_of_is_concluded'},
     'lookups': [
        {'field': 'parent_label', 'target': 'individuals', 'return': 'label', 'key': 'parent', 'match': 'individual_id'},
        {'field': 'child_label', 'target': 'individuals', 'return': 'label', 'key': 'child', 'match': 'individual_id'},
        {'field': 'inverse_is_on', 'target': 'reasoning', 'return': 'inverse_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'disjoint_is_on', 'target': 'reasoning', 'return': 'disjoint_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'spouse_as_stated_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'parent_child_key')]},
        {'field': 'spouse_as_mirrored_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'child_parent_key')]},
        {'field': 'reverse_row_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('parent_child_key', 'field', 'child_parent_key'), ('parent_of_holds', 'literal', True)]},]},
    {'name': 'Marriages', 'file': 'marriages', 'rulebook_rows': 1, 'key': 'marriage_id',
     'compute': compute_marriages_fields,
     'fields': ['marriage_id', 'name', 'reasoning', 'partner_a', 'partner_b', 'partner_a_label', 'partner_b_label', 'symmetric_is_on', 'pair_key', 'reverse_key', 'reverse_stated_count', 'reverse_is_stated', 'mirror_is_concluded', 'is_self_link'],
     'datatypes': {'name': 'string', 'partner_a_label': 'string', 'partner_b_label': 'string', 'symmetric_is_on': 'boolean', 'pair_key': 'string', 'reverse_key': 'string', 'reverse_stated_count': 'integer', 'reverse_is_stated': 'boolean', 'mirror_is_concluded': 'boolean', 'is_self_link': 'boolean'},
     'calculated': {'is_self_link', 'mirror_is_concluded', 'name', 'pair_key', 'reverse_is_stated', 'reverse_key'},
     'lookups': [
        {'field': 'partner_a_label', 'target': 'individuals', 'return': 'label', 'key': 'partner_a', 'match': 'individual_id'},
        {'field': 'partner_b_label', 'target': 'individuals', 'return': 'label', 'key': 'partner_b', 'match': 'individual_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'reverse_stated_count', 'op': 'COUNTIFS', 'table': 'marriages', 'criteria': [('pair_key', 'field', 'reverse_key')]},]},
    {'name': 'Friendships', 'file': 'friendships', 'rulebook_rows': 1, 'key': 'friendship_id',
     'compute': compute_friendships_fields,
     'fields': ['friendship_id', 'name', 'reasoning', 'friend_a', 'friend_b', 'friend_a_label', 'friend_b_label', 'symmetric_is_on', 'pair_key', 'reverse_key', 'reverse_stated_count', 'reverse_is_stated', 'mirror_is_concluded', 'is_self_link'],
     'datatypes': {'name': 'string', 'friend_a_label': 'string', 'friend_b_label': 'string', 'symmetric_is_on': 'boolean', 'pair_key': 'string', 'reverse_key': 'string', 'reverse_stated_count': 'integer', 'reverse_is_stated': 'boolean', 'mirror_is_concluded': 'boolean', 'is_self_link': 'boolean'},
     'calculated': {'is_self_link', 'mirror_is_concluded', 'name', 'pair_key', 'reverse_is_stated', 'reverse_key'},
     'lookups': [
        {'field': 'friend_a_label', 'target': 'individuals', 'return': 'label', 'key': 'friend_a', 'match': 'individual_id'},
        {'field': 'friend_b_label', 'target': 'individuals', 'return': 'label', 'key': 'friend_b', 'match': 'individual_id'},
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'reverse_stated_count', 'op': 'COUNTIFS', 'table': 'friendships', 'criteria': [('pair_key', 'field', 'reverse_key')]},]},
    {'name': 'Enrollments', 'file': 'enrollments', 'rulebook_rows': 2, 'key': 'enrollment_id',
     'compute': compute_enrollments_fields,
     'fields': ['enrollment_id', 'name', 'reasoning', 'student', 'school', 'student_label', 'school_label', 'school_is_big'],
     'datatypes': {'name': 'string', 'student_label': 'string', 'school_label': 'string', 'school_is_big': 'boolean'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'student_label', 'target': 'individuals', 'return': 'label', 'key': 'student', 'match': 'individual_id'},
        {'field': 'school_label', 'target': 'individuals', 'return': 'label', 'key': 'school', 'match': 'individual_id'},
        {'field': 'school_is_big', 'target': 'individuals', 'return': 'is_big_school', 'key': 'school', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'Grandparenthoods', 'file': 'grandparenthoods', 'rulebook_rows': 2, 'key': 'grandparenthood_id',
     'compute': compute_grandparenthoods_fields,
     'fields': ['grandparenthood_id', 'name', 'reasoning', 'upper_link', 'lower_link', 'path_number', 'grandparent', 'upper_child', 'lower_parent', 'grandchild', 'grandparent_label', 'grandchild_label', 'upper_holds', 'lower_holds', 'links', 'chain_is_on', 'grandparent_is_defined', 'holds', 'holds_unit', 'pair_key', 'first_holding_path', 'is_concluded'],
     'datatypes': {'name': 'string', 'grandparent': 'string', 'upper_child': 'string', 'lower_parent': 'string', 'grandchild': 'string', 'grandparent_label': 'string', 'grandchild_label': 'string', 'upper_holds': 'boolean', 'lower_holds': 'boolean', 'links': 'boolean', 'chain_is_on': 'boolean', 'grandparent_is_defined': 'boolean', 'holds': 'boolean', 'holds_unit': 'integer', 'pair_key': 'string', 'first_holding_path': 'integer', 'is_concluded': 'boolean'},
     'calculated': {'holds', 'holds_unit', 'is_concluded', 'links', 'name', 'pair_key'},
     'lookups': [
        {'field': 'grandparent', 'target': 'parenthoods', 'return': 'parent', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'upper_child', 'target': 'parenthoods', 'return': 'child', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'lower_parent', 'target': 'parenthoods', 'return': 'parent', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'grandchild', 'target': 'parenthoods', 'return': 'child', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'grandparent_label', 'target': 'parenthoods', 'return': 'parent_label', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'grandchild_label', 'target': 'parenthoods', 'return': 'child_label', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'upper_holds', 'target': 'parenthoods', 'return': 'parent_of_holds', 'key': 'upper_link', 'match': 'parenthood_id'},
        {'field': 'lower_holds', 'target': 'parenthoods', 'return': 'parent_of_holds', 'key': 'lower_link', 'match': 'parenthood_id'},
        {'field': 'chain_is_on', 'target': 'reasoning', 'return': 'chain_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'grandparent_is_defined', 'target': 'reasoning', 'return': 'grandparent_is_defined', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'first_holding_path', 'op': 'MIN', 'table': 'grandparenthoods', 'target': 'path_number', 'criteria': [('pair_key', 'field', 'pair_key'), ('holds_unit', 'literal', 1)], 'suffix': None, 'empty': 0},]},
    {'name': 'Ancestries', 'file': 'ancestries', 'rulebook_rows': 30, 'key': 'ancestry_id',
     'compute': compute_ancestries_fields,
     'fields': ['ancestry_id', 'name', 'reasoning', 'ancestor', 'descendant', 'pair_number', 'is_stated', 'ancestor_label', 'descendant_label', 'subproperty_is_on', 'ancestor_is_defined', 'pair_key', 'holding_parenthood_count', 'follows_from_parenthood', 'holds_directly', 'count_of_paths_in_round1', 'holds_after_round1', 'count_of_paths_in_round2', 'holds_after_round2', 'count_of_paths_in_round3', 'holds_after_round3', 'holds', 'is_concluded', 'is_concluded_from_parenthood', 'is_concluded_through_others', 'count_of_pending_paths', 'is_pending'],
     'datatypes': {'name': 'string', 'ancestor_label': 'string', 'descendant_label': 'string', 'subproperty_is_on': 'boolean', 'ancestor_is_defined': 'boolean', 'pair_key': 'string', 'holding_parenthood_count': 'integer', 'follows_from_parenthood': 'boolean', 'holds_directly': 'boolean', 'count_of_paths_in_round1': 'integer', 'holds_after_round1': 'boolean', 'count_of_paths_in_round2': 'integer', 'holds_after_round2': 'boolean', 'count_of_paths_in_round3': 'integer', 'holds_after_round3': 'boolean', 'holds': 'boolean', 'is_concluded': 'boolean', 'is_concluded_from_parenthood': 'boolean', 'is_concluded_through_others': 'boolean', 'count_of_pending_paths': 'integer', 'is_pending': 'boolean'},
     'calculated': {'follows_from_parenthood', 'holds', 'holds_after_round1', 'holds_after_round2', 'holds_after_round3', 'holds_directly', 'is_concluded', 'is_concluded_from_parenthood', 'is_concluded_through_others', 'is_pending', 'name', 'pair_key'},
     'lookups': [
        {'field': 'ancestor_label', 'target': 'individuals', 'return': 'label', 'key': 'ancestor', 'match': 'individual_id'},
        {'field': 'descendant_label', 'target': 'individuals', 'return': 'label', 'key': 'descendant', 'match': 'individual_id'},
        {'field': 'subproperty_is_on', 'target': 'reasoning', 'return': 'subproperty_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'ancestor_is_defined', 'target': 'reasoning', 'return': 'ancestor_is_defined', 'key': 'reasoning', 'match': 'reasoning_id'},],
     'aggregations': [
        {'field': 'holding_parenthood_count', 'op': 'COUNTIFS', 'table': 'parenthoods', 'criteria': [('parent_child_key', 'field', 'pair_key'), ('parent_of_holds', 'literal', True)]},
        {'field': 'count_of_paths_in_round1', 'op': 'SUM', 'table': 'ancestry_paths', 'target': 'fires_in_round1_unit', 'criteria': [('whole', 'raw_field', 'ancestry_id')], 'suffix': None},
        {'field': 'count_of_paths_in_round2', 'op': 'SUM', 'table': 'ancestry_paths', 'target': 'fires_in_round2_unit', 'criteria': [('whole', 'raw_field', 'ancestry_id')], 'suffix': None},
        {'field': 'count_of_paths_in_round3', 'op': 'SUM', 'table': 'ancestry_paths', 'target': 'fires_in_round3_unit', 'criteria': [('whole', 'raw_field', 'ancestry_id')], 'suffix': None},
        {'field': 'count_of_pending_paths', 'op': 'SUM', 'table': 'ancestry_paths', 'target': 'pending_unit', 'criteria': [('whole', 'raw_field', 'ancestry_id')], 'suffix': None},]},
    {'name': 'AncestryPaths', 'file': 'ancestry_paths', 'rulebook_rows': 120, 'key': 'ancestry_path_id',
     'compute': compute_ancestry_paths_fields,
     'fields': ['ancestry_path_id', 'name', 'reasoning', 'upper', 'lower', 'whole', 'path_number', 'ancestor_label', 'middle_label', 'descendant_label', 'transitive_is_on', 'upper_holds_directly', 'lower_holds_directly', 'upper_holds_after_round1', 'lower_holds_after_round1', 'upper_holds_after_round2', 'lower_holds_after_round2', 'upper_holds', 'lower_holds', 'whole_holds', 'fires_in_round1_unit', 'fires_in_round2_unit', 'fires_in_round3_unit', 'pending_unit'],
     'datatypes': {'name': 'string', 'ancestor_label': 'string', 'middle_label': 'string', 'descendant_label': 'string', 'transitive_is_on': 'boolean', 'upper_holds_directly': 'boolean', 'lower_holds_directly': 'boolean', 'upper_holds_after_round1': 'boolean', 'lower_holds_after_round1': 'boolean', 'upper_holds_after_round2': 'boolean', 'lower_holds_after_round2': 'boolean', 'upper_holds': 'boolean', 'lower_holds': 'boolean', 'whole_holds': 'boolean', 'fires_in_round1_unit': 'integer', 'fires_in_round2_unit': 'integer', 'fires_in_round3_unit': 'integer', 'pending_unit': 'integer'},
     'calculated': {'fires_in_round1_unit', 'fires_in_round2_unit', 'fires_in_round3_unit', 'name', 'pending_unit'},
     'lookups': [
        {'field': 'ancestor_label', 'target': 'ancestries', 'return': 'ancestor_label', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'middle_label', 'target': 'ancestries', 'return': 'descendant_label', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'descendant_label', 'target': 'ancestries', 'return': 'descendant_label', 'key': 'lower', 'match': 'ancestry_id'},
        {'field': 'transitive_is_on', 'target': 'reasoning', 'return': 'transitive_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'upper_holds_directly', 'target': 'ancestries', 'return': 'holds_directly', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'lower_holds_directly', 'target': 'ancestries', 'return': 'holds_directly', 'key': 'lower', 'match': 'ancestry_id'},
        {'field': 'upper_holds_after_round1', 'target': 'ancestries', 'return': 'holds_after_round1', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'lower_holds_after_round1', 'target': 'ancestries', 'return': 'holds_after_round1', 'key': 'lower', 'match': 'ancestry_id'},
        {'field': 'upper_holds_after_round2', 'target': 'ancestries', 'return': 'holds_after_round2', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'lower_holds_after_round2', 'target': 'ancestries', 'return': 'holds_after_round2', 'key': 'lower', 'match': 'ancestry_id'},
        {'field': 'upper_holds', 'target': 'ancestries', 'return': 'holds', 'key': 'upper', 'match': 'ancestry_id'},
        {'field': 'lower_holds', 'target': 'ancestries', 'return': 'holds', 'key': 'lower', 'match': 'ancestry_id'},
        {'field': 'whole_holds', 'target': 'ancestries', 'return': 'holds', 'key': 'whole', 'match': 'ancestry_id'},],
     'aggregations': []},
    {'name': 'GradeLevelRecords', 'file': 'grade_level_records', 'rulebook_rows': 1, 'key': 'grade_level_record_id',
     'compute': compute_grade_level_records_fields,
     'fields': ['grade_level_record_id', 'name', 'reasoning', 'individual', 'individual_label', 'grade_level', 'stated_seq', 'is_on', 'individual_latest_seq', 'is_current'],
     'datatypes': {'name': 'string', 'individual_label': 'string', 'individual_latest_seq': 'integer', 'is_current': 'boolean'},
     'calculated': {'is_current', 'name'},
     'lookups': [
        {'field': 'individual_label', 'target': 'individuals', 'return': 'label', 'key': 'individual', 'match': 'individual_id'},
        {'field': 'individual_latest_seq', 'target': 'individuals', 'return': 'latest_grade_level_seq', 'key': 'individual', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'RoleRecords', 'file': 'role_records', 'rulebook_rows': 1, 'key': 'role_record_id',
     'compute': compute_role_records_fields,
     'fields': ['role_record_id', 'name', 'reasoning', 'individual', 'individual_label', 'role', 'stated_seq', 'is_on', 'individual_latest_seq', 'is_current'],
     'datatypes': {'name': 'string', 'individual_label': 'string', 'individual_latest_seq': 'integer', 'is_current': 'boolean'},
     'calculated': {'is_current', 'name'},
     'lookups': [
        {'field': 'individual_label', 'target': 'individuals', 'return': 'label', 'key': 'individual', 'match': 'individual_id'},
        {'field': 'individual_latest_seq', 'target': 'individuals', 'return': 'latest_role_seq', 'key': 'individual', 'match': 'individual_id'},],
     'aggregations': []},
    {'name': 'OtherFacts', 'file': 'other_facts', 'rulebook_rows': 1, 'key': 'other_fact_id',
     'compute': compute_other_facts_fields,
     'fields': ['other_fact_id', 'name', 'reasoning', 'subject', 'property', 'object_text', 'stated_seq', 'symmetric_is_on', 'property_is_symmetric', 'property_is_individual', 'pair_key', 'reverse_key', 'reverse_stated_count', 'reverse_is_stated', 'mirror_is_concluded'],
     'datatypes': {'name': 'string', 'symmetric_is_on': 'boolean', 'property_is_symmetric': 'boolean', 'property_is_individual': 'boolean', 'pair_key': 'string', 'reverse_key': 'string', 'reverse_stated_count': 'integer', 'reverse_is_stated': 'boolean', 'mirror_is_concluded': 'boolean'},
     'calculated': {'mirror_is_concluded', 'name', 'pair_key', 'reverse_is_stated', 'reverse_key'},
     'lookups': [
        {'field': 'symmetric_is_on', 'target': 'reasoning', 'return': 'symmetric_is_on', 'key': 'reasoning', 'match': 'reasoning_id'},
        {'field': 'property_is_symmetric', 'target': 'other_properties', 'return': 'is_symmetric', 'key': 'property', 'match': 'other_property_id'},
        {'field': 'property_is_individual', 'target': 'other_properties', 'return': 'value_is_individual', 'key': 'property', 'match': 'other_property_id'},],
     'aggregations': [
        {'field': 'reverse_stated_count', 'op': 'COUNTIFS', 'table': 'other_facts', 'criteria': [('pair_key', 'field', 'reverse_key')]},]},
    {'name': 'OtherProperties', 'file': 'other_properties', 'rulebook_rows': 4, 'key': 'other_property_id',
     'compute': compute_other_properties_fields,
     'fields': ['other_property_id', 'name', 'reasoning', 'label', 'property_kind', 'datatype', 'domain_class', 'range_class', 'has_one_current_value', 'is_symmetric', 'sort_order', 'value_is_individual', 'count_of_stated_facts'],
     'datatypes': {'name': 'string', 'value_is_individual': 'boolean', 'count_of_stated_facts': 'integer'},
     'calculated': {'name', 'value_is_individual'},
     'lookups': [],
     'aggregations': [
        {'field': 'count_of_stated_facts', 'op': 'COUNTIFS', 'table': 'other_facts', 'criteria': [('property', 'raw_field', 'other_property_id')]},]},
    {'name': 'PropertyDefinitions', 'file': 'property_definitions', 'rulebook_rows': 15, 'key': 'property_definition_id',
     'compute': compute_property_definitions_fields,
     'fields': ['property_definition_id', 'name', 'reasoning', 'label', 'is_defined', 'grandparent_defined_unit', 'ancestor_defined_unit', 'pick_group', 'sort_order'],
     'datatypes': {'name': 'string', 'grandparent_defined_unit': 'integer', 'ancestor_defined_unit': 'integer'},
     'calculated': {'ancestor_defined_unit', 'grandparent_defined_unit', 'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PickGroups', 'file': 'pick_groups', 'rulebook_rows': 4, 'key': 'pick_group_id',
     'compute': compute_pick_groups_fields,
     'fields': ['pick_group_id', 'name', 'label', 'description', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PickLinks', 'file': 'pick_links', 'rulebook_rows': 12, 'key': 'pick_link_id',
     'compute': compute_pick_links_fields,
     'fields': ['pick_link_id', 'name', 'from_pick', 'relation', 'to_pick', 'is_required'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'StreetFeatures', 'file': 'street_features', 'rulebook_rows': 10, 'key': 'street_feature_id',
     'compute': compute_street_features_fields,
     'fields': ['street_feature_id', 'name', 'reasoning', 'label', 'description', 'street_feature_group', 'switch_field', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'StreetFeatureGroups', 'file': 'street_feature_groups', 'rulebook_rows': 3, 'key': 'street_feature_group_id',
     'compute': compute_street_feature_groups_fields,
     'fields': ['street_feature_group_id', 'name', 'label', 'description', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'FactPatterns', 'file': 'fact_patterns', 'rulebook_rows': 55, 'key': 'fact_pattern_id',
     'compute': compute_fact_patterns_fields,
     'fields': ['fact_pattern_id', 'name', 'kind', 'property', 'object_class', 'wording', 'inverse_wording', 'table_name', 'subject_field', 'object_field', 'flag_field', 'in_effect_field', 'seq_field', 'property_field', 'source_table', 'start_field', 'end_field', 'whole_field', 'rule', 'count_field', 'badge', 'switch_field', 'axiom_column', 'is_required', 'rule_glyph', 'pick_group', 'is_addition', 'sort_order'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PageTexts', 'file': 'page_texts', 'rulebook_rows': 343, 'key': 'page_text_id',
     'compute': compute_page_texts_fields,
     'fields': ['page_text_id', 'name', 'text'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBTables', 'file': 'erb_tables', 'rulebook_rows': 22, 'key': 'erb_table_id',
     'compute': compute_erb_tables_fields,
     'fields': ['erb_table_id', 'table_name', 'ontology_role', 'pick_kind', 'ontology_label', 'subject_field', 'object_field', 'value_field', 'stated_field', 'current_by', 'inverse_label', 'inverse_stated_field', 'is_symmetric', 'is_transitive', 'sub_property_of', 'disjoint_with', 'chain_of', 'domain_class', 'range_class', 'is_irreflexive', 'is_asymmetric', 'rows_are_distinct'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFields', 'file': 'erb_fields', 'rulebook_rows': 20, 'key': 'erb_field_id',
     'compute': compute_erb_fields_fields,
     'fields': ['erb_field_id', 'erb_table', 'field_name', 'ontology_role', 'pick_kind', 'ontology_note', 'ontology_label', 'type_of', 'value_field', 'sub_class_of', 'intersection_of', 'on_property', 'on_inverse', 'has_value', 'some_values_from', 'min_count_from', 'on_class', 'disjoint_classes', 'include'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'Vocabularies', 'file': 'vocabularies', 'rulebook_rows': 4, 'key': 'vocabulary_id',
     'compute': compute_vocabularies_fields,
     'fields': ['vocabulary_id', 'label', 'namespace', 'homepage', 'sort_order', 'omits_ontology_header', 'omits_labels', 'omits_individual_declarations'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'VocabularyLinks', 'file': 'vocabulary_links', 'rulebook_rows': 17, 'key': 'vocabulary_link_id',
     'compute': compute_vocabulary_links_fields,
     'fields': ['vocabulary_link_id', 'thing', 'property', 'relation', 'vocabulary', 'local_name', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'WorldCases', 'file': 'world_cases', 'rulebook_rows': 6, 'key': 'world_case_id',
     'compute': compute_world_cases_fields,
     'fields': ['world_case_id', 'title', 'question', 'edits', 'open_world_says', 'closed_world_says', 'lesson', 'sort_order'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
]

# ERB_CLOSURES materializes each vw_<entity>_closure view aggregations read.
ERB_CLOSURES = [
]
