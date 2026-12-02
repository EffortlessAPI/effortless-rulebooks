"""
ERB SDK (GENERATED - DO NOT EDIT)
=================================
Generated from: effortless-rulebook/traffic-ticket-contest-rulebook.json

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
# BUSINESSRULES
# =============================================================================

# Level 1

def calc_business_rules_name(rule_code):
    """
    Logical key — lowercased rule code.
    
    Formula: =LOWER(SUBSTITUTE({{RuleCode}}, " ", "-"))
    """
    return ((((rule_code or "").replace(' ', '-')) or "").lower())


def compute_business_rules_fields(record: dict) -> dict:
    """Compute all calculated fields for BusinessRules."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_business_rules_name(result.get('rule_code'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# BUSINESSRULECATEGORIES
# =============================================================================

# Level 1

def calc_business_rule_categories_name(business_rule_category_id):
    """
    Echoes BusinessRuleCategoryId.
    
    Formula: ={{BusinessRuleCategoryId}}
    """
    return business_rule_category_id


def compute_business_rule_categories_fields(record: dict) -> dict:
    """Compute all calculated fields for BusinessRuleCategories."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_business_rule_categories_name(result.get('business_rule_category_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# GLOSSARYCATEGORIES
# =============================================================================

# Level 1

def calc_glossary_categories_name(glossary_category_id):
    """
    Echoes GlossaryCategoryId.
    
    Formula: ={{GlossaryCategoryId}}
    """
    return glossary_category_id


def compute_glossary_categories_fields(record: dict) -> dict:
    """Compute all calculated fields for GlossaryCategories."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_glossary_categories_name(result.get('glossary_category_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# GLOSSARYTERMS
# =============================================================================

# Level 1

def calc_glossary_terms_name(term):
    """
    Logical key — lowercased dash-form of the term.
    
    Formula: =LOWER(SUBSTITUTE({{Term}}, " ", "-"))
    """
    return ((((term or "").replace(' ', '-')) or "").lower())


def compute_glossary_terms_fields(record: dict) -> dict:
    """Compute all calculated fields for GlossaryTerms."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_glossary_terms_name(result.get('term'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ROLES
# =============================================================================

# Level 1

def calc_roles_name(role_id):
    """
    Echoes RoleId.
    
    Formula: ={{RoleId}}
    """
    return role_id


def compute_roles_fields(record: dict) -> dict:
    """Compute all calculated fields for Roles."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_roles_name(result.get('role_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# AUDITLOGENTRIES
# =============================================================================

# Level 1

def calc_audit_log_entries_name(citation, timestamp, action_type):
    """
    Logical key.
    
    Formula: =LOWER(SUBSTITUTE("audit-" & {{Citation}} & "-" & DATETIME_FORMAT({{Timestamp}}, "YYYY-MM-DDTHH-mm-ss") & "-" & {{ActionType}}, " ", "-"))
    """
    return ((((('audit-' + _erb.erb_text(citation) + '-' + _erb.erb_text(_erb.erb_datetime_format(timestamp, 'YYYY-MM-DDTHH-mm-ss')) + '-' + _erb.erb_text(action_type)) or "").replace(' ', '-')) or "").lower())

def calc_audit_log_entries_is_override_action(action_type):
    """
    Calculated flag — TRUE when this audit log entry represents a manager override action (vs a routine action).
    
    Formula: =IF(LOWER({{ActionType}} & "") = "override", TRUE(), FALSE())
    """
    return (True if _erb.erb_bool3(_erb.erb_eq((((_erb.erb_text(action_type) + '') or "").lower()), 'override')) else False)

def calc_audit_log_entries_entry_age_hours(timestamp):
    """
    Calculated — hours elapsed since EntryTimestamp. Used to age audit log entries.
    
    Formula: =DATETIME_DIFF(NOW(), {{Timestamp}}, 'hours')
    """
    return _erb.erb_integer(_erb.erb_datetime_diff(_erb.erb_now(), timestamp, 'hours'))


def compute_audit_log_entries_fields(record: dict) -> dict:
    """Compute all calculated fields for AuditLogEntries."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_audit_log_entries_name(result.get('citation'), result.get('timestamp'), result.get('action_type'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_override_action'] = calc_audit_log_entries_is_override_action(result.get('action_type'))
    except Exception as _field_exc:
        result['is_override_action'] = None
        result.setdefault('_erb_errors', {})['is_override_action'] = str(_field_exc)
    try:
        result['entry_age_hours'] = calc_audit_log_entries_entry_age_hours(result.get('timestamp'))
    except Exception as _field_exc:
        result['entry_age_hours'] = None
        result.setdefault('_erb_errors', {})['entry_age_hours'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PLATFORMNAVIATION
# =============================================================================

# Level 1

def calc_platform_naviation_name(display_name):
    """Formula: =SUBSTITUTE(LOWER({{DisplayName}}), " ", "-")"""
    return ((((display_name or "").lower()) or "").replace(' ', '-'))

def calc_platform_naviation_admin_can_create(admin_crud):
    """
    Derived: AdminCRUD contains 'C' (BLANK when AdminCRUD is NULL).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(admin_crud)))))))

def calc_platform_naviation_admin_can_read(admin_crud):
    """
    Derived: AdminCRUD contains 'R' (BLANK when AdminCRUD is NULL).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(admin_crud)))))))

def calc_platform_naviation_admin_can_update(admin_crud):
    """
    Derived: AdminCRUD contains 'U' (BLANK when AdminCRUD is NULL).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(admin_crud)))))))

def calc_platform_naviation_admin_can_delete(admin_crud):
    """
    Derived: AdminCRUD contains 'D' (BLANK when AdminCRUD is NULL).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(admin_crud)))))))

def calc_platform_naviation_manager_can_create(manager_crud):
    """
    Derived: ManagerCRUD contains 'C' (BLANK when ManagerCRUD is NULL).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(manager_crud)))))))

def calc_platform_naviation_manager_can_read(manager_crud):
    """
    Derived: ManagerCRUD contains 'R' (BLANK when ManagerCRUD is NULL).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(manager_crud)))))))

def calc_platform_naviation_manager_can_update(manager_crud):
    """
    Derived: ManagerCRUD contains 'U' (BLANK when ManagerCRUD is NULL).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(manager_crud)))))))

def calc_platform_naviation_manager_can_delete(manager_crud):
    """
    Derived: ManagerCRUD contains 'D' (BLANK when ManagerCRUD is NULL).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(manager_crud)))))))

def calc_platform_naviation_representative_can_create(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'C' (BLANK when RepresentativeCRUD is NULL).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(representative_crud)))))))

def calc_platform_naviation_representative_can_read(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'R' (BLANK when RepresentativeCRUD is NULL).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(representative_crud)))))))

def calc_platform_naviation_representative_can_update(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'U' (BLANK when RepresentativeCRUD is NULL).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(representative_crud)))))))

def calc_platform_naviation_representative_can_delete(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'D' (BLANK when RepresentativeCRUD is NULL).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(representative_crud)))))))

def calc_platform_naviation_external_llm_can_create(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'C' (BLANK when External LLMCRUD is NULL).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(external_llm_crud)))))))

def calc_platform_naviation_external_llm_can_read(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'R' (BLANK when External LLMCRUD is NULL).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(external_llm_crud)))))))

def calc_platform_naviation_external_llm_can_update(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'U' (BLANK when External LLMCRUD is NULL).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(external_llm_crud)))))))

def calc_platform_naviation_external_llm_can_delete(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'D' (BLANK when External LLMCRUD is NULL).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(external_llm_crud)))))))

def calc_platform_naviation_depth(parent_route_key, route_key):
    """
    Calculated — nesting depth in the menu tree. 0 = top-level (no parent); otherwise the number of dot-segments in the dotted RouteKey above the root (e.g. 'library.rules.detail' = 2). Drives N-deep indentation.
    
    Formula: =IF({{ParentRouteKey}}=BLANK(), 0, LEN({{RouteKey}}) - LEN(SUBSTITUTE({{RouteKey}}, ".", "")))
    """
    return _erb.erb_integer((0 if _erb.erb_bool3((parent_route_key is None or parent_route_key == "")) else _erb.erb_sub(len(route_key or ""), len(((route_key or "").replace('.', '')) or ""))))

def calc_platform_naviation_full_path(route):
    """
    Calculated — canonical role-agnostic URL path (equals Route). The SPA renders this under each permitted role as /:role + FullPath and resolves it only when that role's *CanRead is true; the role is an implicit prefix, never stored on the row.
    
    Formula: ={{Route}}
    """
    return route

def calc_platform_naviation_handler_base_name(route_key):
    """
    Calculated — space-delimited form of the dotted RouteKey (dots and hyphens become spaces), e.g. 'library rules detail'. The client PascalCases this and prefixes the viewer role to derive the handler component deterministically: {Role} + PascalCase(HandlerBaseName) -> e.g. AdminLibraryRulesDetail, RepresentativeLibraryRulesDetail. No per-role handler is stored; edge cases get their own single-role route row instead.
    
    Formula: =SUBSTITUTE(SUBSTITUTE({{RouteKey}}, ".", " "), "-", " ")
    """
    return ((((route_key or "").replace('.', ' ')) or "").replace('-', ' '))


def compute_platform_naviation_fields(record: dict) -> dict:
    """Compute all calculated fields for PlatformNaviation."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_platform_naviation_name(result.get('display_name'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['admin_can_create'] = calc_platform_naviation_admin_can_create(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_create'] = None
        result.setdefault('_erb_errors', {})['admin_can_create'] = str(_field_exc)
    try:
        result['admin_can_read'] = calc_platform_naviation_admin_can_read(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_read'] = None
        result.setdefault('_erb_errors', {})['admin_can_read'] = str(_field_exc)
    try:
        result['admin_can_update'] = calc_platform_naviation_admin_can_update(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_update'] = None
        result.setdefault('_erb_errors', {})['admin_can_update'] = str(_field_exc)
    try:
        result['admin_can_delete'] = calc_platform_naviation_admin_can_delete(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_delete'] = None
        result.setdefault('_erb_errors', {})['admin_can_delete'] = str(_field_exc)
    try:
        result['manager_can_create'] = calc_platform_naviation_manager_can_create(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_create'] = None
        result.setdefault('_erb_errors', {})['manager_can_create'] = str(_field_exc)
    try:
        result['manager_can_read'] = calc_platform_naviation_manager_can_read(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_read'] = None
        result.setdefault('_erb_errors', {})['manager_can_read'] = str(_field_exc)
    try:
        result['manager_can_update'] = calc_platform_naviation_manager_can_update(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_update'] = None
        result.setdefault('_erb_errors', {})['manager_can_update'] = str(_field_exc)
    try:
        result['manager_can_delete'] = calc_platform_naviation_manager_can_delete(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_delete'] = None
        result.setdefault('_erb_errors', {})['manager_can_delete'] = str(_field_exc)
    try:
        result['representative_can_create'] = calc_platform_naviation_representative_can_create(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_create'] = None
        result.setdefault('_erb_errors', {})['representative_can_create'] = str(_field_exc)
    try:
        result['representative_can_read'] = calc_platform_naviation_representative_can_read(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_read'] = None
        result.setdefault('_erb_errors', {})['representative_can_read'] = str(_field_exc)
    try:
        result['representative_can_update'] = calc_platform_naviation_representative_can_update(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_update'] = None
        result.setdefault('_erb_errors', {})['representative_can_update'] = str(_field_exc)
    try:
        result['representative_can_delete'] = calc_platform_naviation_representative_can_delete(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_delete'] = None
        result.setdefault('_erb_errors', {})['representative_can_delete'] = str(_field_exc)
    try:
        result['external_llm_can_create'] = calc_platform_naviation_external_llm_can_create(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_create'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_create'] = str(_field_exc)
    try:
        result['external_llm_can_read'] = calc_platform_naviation_external_llm_can_read(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_read'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_read'] = str(_field_exc)
    try:
        result['external_llm_can_update'] = calc_platform_naviation_external_llm_can_update(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_update'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_update'] = str(_field_exc)
    try:
        result['external_llm_can_delete'] = calc_platform_naviation_external_llm_can_delete(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_delete'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_delete'] = str(_field_exc)
    try:
        result['depth'] = calc_platform_naviation_depth(result.get('parent_route_key'), result.get('route_key'))
    except Exception as _field_exc:
        result['depth'] = None
        result.setdefault('_erb_errors', {})['depth'] = str(_field_exc)
    try:
        result['full_path'] = calc_platform_naviation_full_path(result.get('route'))
    except Exception as _field_exc:
        result['full_path'] = None
        result.setdefault('_erb_errors', {})['full_path'] = str(_field_exc)
    try:
        result['handler_base_name'] = calc_platform_naviation_handler_base_name(result.get('route_key'))
    except Exception as _field_exc:
        result['handler_base_name'] = None
        result.setdefault('_erb_errors', {})['handler_base_name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'full_path', 'handler_base_name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# JURISDICTIONS
# =============================================================================

# Level 1

def calc_jurisdictions_name(state):
    """Formula: =LOWER({{State}}) & "-us" """
    return (_erb.erb_text(((state or "").lower())) + '-us')

def calc_jurisdictions_is_root_jurisdiction(parent_jurisdiction):
    """Formula: =IF({{ParentJurisdiction}}=BLANK(), TRUE(), FALSE())"""
    return _erb.erb_integer((True if _erb.erb_bool3((parent_jurisdiction is None or parent_jurisdiction == "")) else False))

def calc_jurisdictions_relative_path(jurisdiction_id):
    """
    Concrete relative URL for this jurisdiction's explorer/detail page. Self-contained (no route-table lookup) so it is always populated. Anywhere a jurisdiction is referenced, link to this path.
    
    Formula: ="/library/jurisdictions/" & {{JurisdictionId}}
    """
    return ('/library/jurisdictions/' + _erb.erb_text(jurisdiction_id))


def compute_jurisdictions_fields(record: dict) -> dict:
    """Compute all calculated fields for Jurisdictions."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_jurisdictions_name(result.get('state'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_root_jurisdiction'] = calc_jurisdictions_is_root_jurisdiction(result.get('parent_jurisdiction'))
    except Exception as _field_exc:
        result['is_root_jurisdiction'] = None
        result.setdefault('_erb_errors', {})['is_root_jurisdiction'] = str(_field_exc)
    try:
        result['relative_path'] = calc_jurisdictions_relative_path(result.get('jurisdiction_id'))
    except Exception as _field_exc:
        result['relative_path'] = None
        result.setdefault('_erb_errors', {})['relative_path'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'relative_path']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBVERSIONS
# =============================================================================


def compute_erb_versions_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBVersions."""
    result = dict(record)

    return result

# =============================================================================
# ERBCUSTOMIZATIONS
# =============================================================================


def compute_erb_customizations_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBCustomizations."""
    result = dict(record)

    return result

# =============================================================================
# JURISDICTIONSOURCEDOCUMENTS
# =============================================================================

# Level 1

def calc_jurisdiction_source_documents_name(title):
    """Formula: =SUBSTITUTE(LOWER({{Title}}), " ", "-")"""
    return ((((title or "").lower()) or "").replace(' ', '-'))

def calc_jurisdiction_source_documents_relative_path(jurisdiction_source_document_id):
    """
    Concrete relative URL for this document's detail page in the portal.
    
    Formula: ="/library/jurisdiction-docs/" & {{JurisdictionSourceDocumentId}}
    """
    return ('/library/jurisdiction-docs/' + _erb.erb_text(jurisdiction_source_document_id))


def compute_jurisdiction_source_documents_fields(record: dict) -> dict:
    """Compute all calculated fields for JurisdictionSourceDocuments."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_jurisdiction_source_documents_name(result.get('title'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['relative_path'] = calc_jurisdiction_source_documents_relative_path(result.get('jurisdiction_source_document_id'))
    except Exception as _field_exc:
        result['relative_path'] = None
        result.setdefault('_erb_errors', {})['relative_path'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'relative_path']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# JURISDICTIONRULES
# =============================================================================

# Level 1

def calc_jurisdiction_rules_name(rule_number):
    """Formula: =SUBSTITUTE(LOWER({{RuleNumber}}), " ", "-")"""
    return ((((rule_number or "").lower()) or "").replace(' ', '-'))

def calc_jurisdiction_rules_relative_path(jurisdiction_rule_id):
    """
    Concrete relative URL for this rule's detail page. Self-contained (dedicated /library/jurisdiction-rules/ space) so it never collides with the business-rule library at /library/rules. Anywhere a jurisdiction rule is referenced, link to this path.
    
    Formula: ="/library/jurisdiction-rules/" & {{JurisdictionRuleId}}
    """
    return ('/library/jurisdiction-rules/' + _erb.erb_text(jurisdiction_rule_id))

def calc_jurisdiction_rules_is_federal(jurisdiction_type):
    """Formula: =IF({{JurisdictionType}} = "Country", TRUE(), FALSE())"""
    return _erb.erb_integer((True if _erb.erb_bool3(_erb.erb_eq(jurisdiction_type, 'Country')) else False))


def compute_jurisdiction_rules_fields(record: dict) -> dict:
    """Compute all calculated fields for JurisdictionRules."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_jurisdiction_rules_name(result.get('rule_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['relative_path'] = calc_jurisdiction_rules_relative_path(result.get('jurisdiction_rule_id'))
    except Exception as _field_exc:
        result['relative_path'] = None
        result.setdefault('_erb_errors', {})['relative_path'] = str(_field_exc)
    try:
        result['is_federal'] = calc_jurisdiction_rules_is_federal(result.get('jurisdiction_type'))
    except Exception as _field_exc:
        result['is_federal'] = None
        result.setdefault('_erb_errors', {})['is_federal'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'relative_path']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# APPUSERS
# =============================================================================

# Level 1

def calc_app_users_name_redacted(name):
    """
    Redacted (masked) view of Name. Redacted roles read this instead of Name.
    
    Formula: ={{Name}}
    """
    return name

def calc_app_users_email_address_redacted(email_address):
    """
    Redacted (masked) view of EmailAddress. Redacted roles read this instead of EmailAddress.
    
    Formula: ={{EmailAddress}}
    """
    return email_address


def compute_app_users_fields(record: dict) -> dict:
    """Compute all calculated fields for AppUsers."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name_redacted'] = calc_app_users_name_redacted(result.get('name'))
    except Exception as _field_exc:
        result['name_redacted'] = None
        result.setdefault('_erb_errors', {})['name_redacted'] = str(_field_exc)
    try:
        result['email_address_redacted'] = calc_app_users_email_address_redacted(result.get('email_address'))
    except Exception as _field_exc:
        result['email_address_redacted'] = None
        result.setdefault('_erb_errors', {})['email_address_redacted'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name_redacted', 'email_address_redacted']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# MAGICLINKCONFIG
# =============================================================================


def compute_magic_link_config_fields(record: dict) -> dict:
    """Compute all calculated fields for MagicLinkConfig."""
    result = dict(record)

    return result

# =============================================================================
# SITEBRANDING
# =============================================================================

# Level 1

def calc_site_branding_name(site_branding_id):
    """
    Echoes SiteBrandingId.
    
    Formula: ={{SiteBrandingId}}
    """
    return site_branding_id


def compute_site_branding_fields(record: dict) -> dict:
    """Compute all calculated fields for SiteBranding."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_site_branding_name(result.get('site_branding_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# REFERENCEDOCUMENTS
# =============================================================================

# Level 1

def calc_reference_documents_name(reference_document_id):
    """
    Echoes ReferenceDocumentId.
    
    Formula: ={{ReferenceDocumentId}}
    """
    return reference_document_id

def calc_reference_documents_is_appeal_board_decision(library):
    """
    TRUE when Library = appeal-board-decisions.
    
    Formula: ={{Library}}="appeal-board-decisions" 
    """
    return _erb.erb_eq(_erb.erb_nullif(library), 'appeal-board-decisions')


def compute_reference_documents_fields(record: dict) -> dict:
    """Compute all calculated fields for ReferenceDocuments."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_reference_documents_name(result.get('reference_document_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_appeal_board_decision'] = calc_reference_documents_is_appeal_board_decision(result.get('library'))
    except Exception as _field_exc:
        result['is_appeal_board_decision'] = None
        result.setdefault('_erb_errors', {})['is_appeal_board_decision'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STATEMACHINES
# =============================================================================

# Level 1

def calc_state_machines_name(state_machine_id):
    """
    Echoes StateMachineId.
    
    Formula: ={{StateMachineId}}
    """
    return state_machine_id


def compute_state_machines_fields(record: dict) -> dict:
    """Compute all calculated fields for StateMachines."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_state_machines_name(result.get('state_machine_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# MACHINESTATES
# =============================================================================

# Level 1

def calc_machine_states_name(machine_state_id):
    """
    Echoes MachineStateId.
    
    Formula: ={{MachineStateId}}
    """
    return machine_state_id


def compute_machine_states_fields(record: dict) -> dict:
    """Compute all calculated fields for MachineStates."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_machine_states_name(result.get('machine_state_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STATETRANSITIONRULES
# =============================================================================

# Level 1

def calc_state_transition_rules_name(state_transition_rule_id):
    """
    Echoes StateTransitionRuleId.
    
    Formula: ={{StateTransitionRuleId}}
    """
    return state_transition_rule_id

def calc_state_transition_rules_is_forward_edge(to_state_key):
    """
    TRUE when ToState is not the machine's initial state.
    
    Formula: =NOT({{ToStateKey}}="draft")
    """
    return _erb.erb_not(_erb.erb_bool3(_erb.erb_eq(to_state_key, 'draft')))


def compute_state_transition_rules_fields(record: dict) -> dict:
    """Compute all calculated fields for StateTransitionRules."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_state_transition_rules_name(result.get('state_transition_rule_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_forward_edge'] = calc_state_transition_rules_is_forward_edge(result.get('to_state_key'))
    except Exception as _field_exc:
        result['is_forward_edge'] = None
        result.setdefault('_erb_errors', {})['is_forward_edge'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# STATETRANSITIONS
# =============================================================================

# Level 1

def calc_state_transitions_name(state_transition_id):
    """
    Echoes StateTransitionId.
    
    Formula: ={{StateTransitionId}}
    """
    return state_transition_id

def calc_state_transitions_is_forward(to_state_key):
    """
    Generalizes the old =NOT(ToStage="DRAFT"): TRUE when ToStateKey is not the machine's initial state.
    
    Formula: =AND(NOT({{ToStateKey}}="draft"),NOT({{ToStateKey}}="new"),NOT({{ToStateKey}}="pending"),NOT({{ToStateKey}}="open"),NOT({{ToStateKey}}="issued"))
    """
    return _erb.erb_and(_erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(to_state_key), 'draft')))), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(to_state_key), 'new')))), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(to_state_key), 'pending')))), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(to_state_key), 'open')))), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(to_state_key), 'issued')))))


def compute_state_transitions_fields(record: dict) -> dict:
    """Compute all calculated fields for StateTransitions."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_state_transitions_name(result.get('state_transition_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_forward'] = calc_state_transitions_is_forward(result.get('to_state_key'))
    except Exception as _field_exc:
        result['is_forward'] = None
        result.setdefault('_erb_errors', {})['is_forward'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# WORKQUEUEITEMS
# =============================================================================

# Level 1

def calc_work_queue_items_name(work_queue_item_id):
    """
    Echoes WorkQueueItemId.
    
    Formula: ={{WorkQueueItemId}}
    """
    return work_queue_item_id

def calc_work_queue_items_due_in_days(due_date):
    """
    Calculated — days until DueDate (negative when overdue).
    
    Formula: =DATETIME_DIFF({{DueDate}}, TODAY(), 'days')
    """
    return _erb.erb_integer(_erb.erb_datetime_diff(due_date, _erb.erb_now(), 'days'))

# Level 2

def calc_work_queue_items_is_overdue(due_in_days):
    """
    TRUE when DueInDays < 0.
    
    Formula: =IF({{DueInDays}}=BLANK(),FALSE(),{{DueInDays}}<0)
    """
    return (False if _erb.erb_bool3((due_in_days is None or due_in_days == "")) else _erb.erb_cmp(due_in_days, '<', 0))

def calc_work_queue_items_urgency_bucket(due_in_days):
    """
    URGENT (overdue or due today) / DUE_3_DAYS / UPCOMING / FOLLOW_UP (no due date).
    
    Formula: =IF({{DueInDays}}=BLANK(),"follow-up",IF({{DueInDays}}<=0,"urgent",IF({{DueInDays}}<=3,"due-3-days","upcoming")))
    """
    return ('follow-up' if _erb.erb_bool3((due_in_days is None or due_in_days == "")) else ('urgent' if _erb.erb_bool3(_erb.erb_cmp(due_in_days, '<=', 0)) else ('due-3-days' if _erb.erb_bool3(_erb.erb_cmp(due_in_days, '<=', 3)) else 'upcoming')))

# Level 3

def calc_work_queue_items_is_urgent(urgency_bucket):
    """
    TRUE when UrgencyBucket = URGENT.
    
    Formula: ={{UrgencyBucket}}="urgent" 
    """
    return _erb.erb_eq(urgency_bucket, 'urgent')


def compute_work_queue_items_fields(record: dict) -> dict:
    """Compute all calculated fields for WorkQueueItems."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_work_queue_items_name(result.get('work_queue_item_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['due_in_days'] = calc_work_queue_items_due_in_days(result.get('due_date'))
    except Exception as _field_exc:
        result['due_in_days'] = None
        result.setdefault('_erb_errors', {})['due_in_days'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['is_overdue'] = calc_work_queue_items_is_overdue(result.get('due_in_days'))
    except Exception as _field_exc:
        result['is_overdue'] = None
        result.setdefault('_erb_errors', {})['is_overdue'] = str(_field_exc)
    try:
        result['urgency_bucket'] = calc_work_queue_items_urgency_bucket(result.get('due_in_days'))
    except Exception as _field_exc:
        result['urgency_bucket'] = None
        result.setdefault('_erb_errors', {})['urgency_bucket'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_urgent'] = calc_work_queue_items_is_urgent(result.get('urgency_bucket'))
    except Exception as _field_exc:
        result['is_urgent'] = None
        result.setdefault('_erb_errors', {})['is_urgent'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'urgency_bucket']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# AIMODELS
# =============================================================================

# Level 1

def calc_ai_models_name(ai_model_id):
    """
    Echoes AiModelId.
    
    Formula: ={{AiModelId}}
    """
    return ai_model_id


def compute_ai_models_fields(record: dict) -> dict:
    """Compute all calculated fields for AiModels."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_ai_models_name(result.get('ai_model_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# MODELPRICINGVERSIONS
# =============================================================================

# Level 1

def calc_model_pricing_versions_name(model_pricing_version_id):
    """
    Echoes ModelPricingVersionId.
    
    Formula: ={{ModelPricingVersionId}}
    """
    return model_pricing_version_id


def compute_model_pricing_versions_fields(record: dict) -> dict:
    """Compute all calculated fields for ModelPricingVersions."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_model_pricing_versions_name(result.get('model_pricing_version_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ASSISTANTTURNS
# =============================================================================

# Level 1

def calc_assistant_turns_name(assistant_turn_id):
    """
    Echoes AssistantTurnId.
    
    Formula: ={{AssistantTurnId}}
    """
    return assistant_turn_id

def calc_assistant_turns_total_tokens(input_tokens, output_tokens):
    """
    Input + output tokens.
    
    Formula: ={{InputTokens}}+{{OutputTokens}}
    """
    return _erb.erb_integer(_erb.erb_add(input_tokens, output_tokens))

def calc_assistant_turns_billable_input_tokens(input_tokens, cached_input_tokens):
    """
    Non-cached input tokens = InputTokens - CachedInputTokens.
    
    Formula: ={{InputTokens}}-{{CachedInputTokens}}
    """
    return _erb.erb_integer(_erb.erb_sub(input_tokens, cached_input_tokens))

def calc_assistant_turns_output_cost(output_tokens, output_price_per_m_tok):
    """
    USD cost of output: OutputTokens × OutputPrice / 1,000,000.
    
    Formula: =({{OutputTokens}}*{{OutputPricePerMTok}})/1000000
    """
    return _erb.erb_div(_erb.erb_mul(output_tokens, output_price_per_m_tok), 1000000)

# Level 2

def calc_assistant_turns_input_cost(billable_input_tokens, input_price_per_m_tok, cached_input_tokens, cached_input_price_per_m_tok):
    """
    USD cost of input: (BillableInputTokens × InputPrice + CachedInputTokens × CachedInputPrice) / 1,000,000.
    
    Formula: =(({{BillableInputTokens}}*{{InputPricePerMTok}})+({{CachedInputTokens}}*{{CachedInputPricePerMTok}}))/1000000
    """
    return _erb.erb_div(_erb.erb_add(_erb.erb_mul(billable_input_tokens, input_price_per_m_tok), _erb.erb_mul(cached_input_tokens, cached_input_price_per_m_tok)), 1000000)

# Level 3

def calc_assistant_turns_total_cost(input_cost, output_cost):
    """
    Total USD cost for this turn = InputCost + OutputCost. Rolls up to Client and Claim.
    
    Formula: ={{InputCost}}+{{OutputCost}}
    """
    return _erb.erb_add(input_cost, output_cost)


def compute_assistant_turns_fields(record: dict) -> dict:
    """Compute all calculated fields for AssistantTurns."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_assistant_turns_name(result.get('assistant_turn_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['total_tokens'] = calc_assistant_turns_total_tokens(result.get('input_tokens'), result.get('output_tokens'))
    except Exception as _field_exc:
        result['total_tokens'] = None
        result.setdefault('_erb_errors', {})['total_tokens'] = str(_field_exc)
    try:
        result['billable_input_tokens'] = calc_assistant_turns_billable_input_tokens(result.get('input_tokens'), result.get('cached_input_tokens'))
    except Exception as _field_exc:
        result['billable_input_tokens'] = None
        result.setdefault('_erb_errors', {})['billable_input_tokens'] = str(_field_exc)
    try:
        result['output_cost'] = calc_assistant_turns_output_cost(result.get('output_tokens'), result.get('output_price_per_m_tok'))
    except Exception as _field_exc:
        result['output_cost'] = None
        result.setdefault('_erb_errors', {})['output_cost'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['input_cost'] = calc_assistant_turns_input_cost(result.get('billable_input_tokens'), result.get('input_price_per_m_tok'), result.get('cached_input_tokens'), result.get('cached_input_price_per_m_tok'))
    except Exception as _field_exc:
        result['input_cost'] = None
        result.setdefault('_erb_errors', {})['input_cost'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['total_cost'] = calc_assistant_turns_total_cost(result.get('input_cost'), result.get('output_cost'))
    except Exception as _field_exc:
        result['total_cost'] = None
        result.setdefault('_erb_errors', {})['total_cost'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PLATFORMS
# =============================================================================

# Level 1

def calc_platforms_name(platform_id):
    """
    Echoes PlatformId.
    
    Formula: ={{PlatformId}}
    """
    return platform_id


def compute_platforms_fields(record: dict) -> dict:
    """Compute all calculated fields for Platforms."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_platforms_name(result.get('platform_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBPACKAGES
# =============================================================================

# Level 1

def calc_erb_packages_name(erb_package_id):
    """
    Echoes ERBPackageId.
    
    Formula: ={{ERBPackageId}}
    """
    return erb_package_id


def calc_erb_packages_feature_count(*_args, **_kwargs):
    """ERROR: Could not parse formula: =COUNT({{ERBFeatures}})
    Error: Unknown function: COUNT
    """
    raise NotImplementedError("calc_erb_packages_feature_count: could not parse formula '=COUNT({{ERBFeatures}})': Unknown function: COUNT")


# Level 2


def calc_erb_packages_shipped_feature_count(*_args, **_kwargs):
    """ERROR: Could not parse formula: =COUNTIF({{ERBFeatures.Status}}, "shipped")
    Error: Unknown function: COUNTIF
    """
    raise NotImplementedError('calc_erb_packages_shipped_feature_count: could not parse formula \'=COUNTIF({{ERBFeatures.Status}}, "shipped")\': Unknown function: COUNTIF')



def compute_erb_packages_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBPackages."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_packages_name(result.get('erb_package_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['feature_count'] = calc_erb_packages_feature_count(result.get('erb_features'))
    except Exception as _field_exc:
        result['feature_count'] = None
        result.setdefault('_erb_errors', {})['feature_count'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['shipped_feature_count'] = calc_erb_packages_shipped_feature_count(result.get('erb_features._status'))
    except Exception as _field_exc:
        result['shipped_feature_count'] = None
        result.setdefault('_erb_errors', {})['shipped_feature_count'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBFEATURESTATUSES
# =============================================================================

# Level 1

def calc_erb_feature_statuses_name(erb_feature_status_id):
    """
    Echoes ERBFeatureStatusId.
    
    Formula: ={{ERBFeatureStatusId}}
    """
    return erb_feature_status_id


def compute_erb_feature_statuses_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBFeatureStatuses."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_feature_statuses_name(result.get('erb_feature_status_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBFEATURECATEGORIES
# =============================================================================

# Level 1

def calc_erb_feature_categories_name(erb_feature_category_id):
    """
    Echoes ERBFeatureCategoryId.
    
    Formula: ={{ERBFeatureCategoryId}}
    """
    return erb_feature_category_id


def compute_erb_feature_categories_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBFeatureCategories."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_feature_categories_name(result.get('erb_feature_category_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBFEATURES
# =============================================================================

# Level 1

def calc_erb_features_name(erb_feature_id):
    """
    Echoes ERBFeatureId.
    
    Formula: ={{ERBFeatureId}}
    """
    return erb_feature_id

def calc_erb_features_relative_path(route_path, erb_feature_id):
    """
    Concrete relative URL for this row — the route template with its :param(s) substituted by this row's own id(s).
    
    Formula: =SUBSTITUTE({{RoutePath}}, ":featureId", {{ERBFeatureId}})
    """
    return ((route_path or "").replace(':featureId', erb_feature_id))


def compute_erb_features_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBFeatures."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_features_name(result.get('erb_feature_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['relative_path'] = calc_erb_features_relative_path(result.get('route_path'), result.get('erb_feature_id'))
    except Exception as _field_exc:
        result['relative_path'] = None
        result.setdefault('_erb_errors', {})['relative_path'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'relative_path']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBTABLES
# =============================================================================

# Level 1

def calc_erb_tables_name(erb_table_id):
    """
    Echoes ERBTableId.
    
    Formula: ={{ERBTableId}}
    """
    return erb_table_id

def calc_erb_tables_admin_can_create(admin_crud):
    """
    Derived: AdminCRUD contains 'C' (BLANK when AdminCRUD is NULL = inherits role default).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(admin_crud)))))))

def calc_erb_tables_admin_can_read(admin_crud):
    """
    Derived: AdminCRUD contains 'R' (BLANK when AdminCRUD is NULL = inherits role default).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(admin_crud)))))))

def calc_erb_tables_admin_can_update(admin_crud):
    """
    Derived: AdminCRUD contains 'U' (BLANK when AdminCRUD is NULL = inherits role default).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(admin_crud)))))))

def calc_erb_tables_admin_can_delete(admin_crud):
    """
    Derived: AdminCRUD contains 'D' (BLANK when AdminCRUD is NULL = inherits role default).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(admin_crud)))))))

def calc_erb_tables_manager_can_create(manager_crud):
    """
    Derived: ManagerCRUD contains 'C' (BLANK when ManagerCRUD is NULL = inherits role default).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(manager_crud)))))))

def calc_erb_tables_manager_can_read(manager_crud):
    """
    Derived: ManagerCRUD contains 'R' (BLANK when ManagerCRUD is NULL = inherits role default).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(manager_crud)))))))

def calc_erb_tables_manager_can_update(manager_crud):
    """
    Derived: ManagerCRUD contains 'U' (BLANK when ManagerCRUD is NULL = inherits role default).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(manager_crud)))))))

def calc_erb_tables_manager_can_delete(manager_crud):
    """
    Derived: ManagerCRUD contains 'D' (BLANK when ManagerCRUD is NULL = inherits role default).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(manager_crud)))))))

def calc_erb_tables_representative_can_create(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'C' (BLANK when RepresentativeCRUD is NULL = inherits role default).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(representative_crud)))))))

def calc_erb_tables_representative_can_read(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'R' (BLANK when RepresentativeCRUD is NULL = inherits role default).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(representative_crud)))))))

def calc_erb_tables_representative_can_update(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'U' (BLANK when RepresentativeCRUD is NULL = inherits role default).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(representative_crud)))))))

def calc_erb_tables_representative_can_delete(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'D' (BLANK when RepresentativeCRUD is NULL = inherits role default).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(representative_crud)))))))

def calc_erb_tables_external_llm_can_create(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'C' (BLANK when External LLMCRUD is NULL = inherits role default).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_tables_external_llm_can_read(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'R' (BLANK when External LLMCRUD is NULL = inherits role default).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_tables_external_llm_can_update(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'U' (BLANK when External LLMCRUD is NULL = inherits role default).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_tables_external_llm_can_delete(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'D' (BLANK when External LLMCRUD is NULL = inherits role default).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(external_llm_crud)))))))


def compute_erb_tables_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBTables."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_tables_name(result.get('erb_table_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['admin_can_create'] = calc_erb_tables_admin_can_create(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_create'] = None
        result.setdefault('_erb_errors', {})['admin_can_create'] = str(_field_exc)
    try:
        result['admin_can_read'] = calc_erb_tables_admin_can_read(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_read'] = None
        result.setdefault('_erb_errors', {})['admin_can_read'] = str(_field_exc)
    try:
        result['admin_can_update'] = calc_erb_tables_admin_can_update(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_update'] = None
        result.setdefault('_erb_errors', {})['admin_can_update'] = str(_field_exc)
    try:
        result['admin_can_delete'] = calc_erb_tables_admin_can_delete(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_delete'] = None
        result.setdefault('_erb_errors', {})['admin_can_delete'] = str(_field_exc)
    try:
        result['manager_can_create'] = calc_erb_tables_manager_can_create(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_create'] = None
        result.setdefault('_erb_errors', {})['manager_can_create'] = str(_field_exc)
    try:
        result['manager_can_read'] = calc_erb_tables_manager_can_read(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_read'] = None
        result.setdefault('_erb_errors', {})['manager_can_read'] = str(_field_exc)
    try:
        result['manager_can_update'] = calc_erb_tables_manager_can_update(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_update'] = None
        result.setdefault('_erb_errors', {})['manager_can_update'] = str(_field_exc)
    try:
        result['manager_can_delete'] = calc_erb_tables_manager_can_delete(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_delete'] = None
        result.setdefault('_erb_errors', {})['manager_can_delete'] = str(_field_exc)
    try:
        result['representative_can_create'] = calc_erb_tables_representative_can_create(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_create'] = None
        result.setdefault('_erb_errors', {})['representative_can_create'] = str(_field_exc)
    try:
        result['representative_can_read'] = calc_erb_tables_representative_can_read(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_read'] = None
        result.setdefault('_erb_errors', {})['representative_can_read'] = str(_field_exc)
    try:
        result['representative_can_update'] = calc_erb_tables_representative_can_update(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_update'] = None
        result.setdefault('_erb_errors', {})['representative_can_update'] = str(_field_exc)
    try:
        result['representative_can_delete'] = calc_erb_tables_representative_can_delete(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_delete'] = None
        result.setdefault('_erb_errors', {})['representative_can_delete'] = str(_field_exc)
    try:
        result['external_llm_can_create'] = calc_erb_tables_external_llm_can_create(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_create'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_create'] = str(_field_exc)
    try:
        result['external_llm_can_read'] = calc_erb_tables_external_llm_can_read(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_read'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_read'] = str(_field_exc)
    try:
        result['external_llm_can_update'] = calc_erb_tables_external_llm_can_update(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_update'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_update'] = str(_field_exc)
    try:
        result['external_llm_can_delete'] = calc_erb_tables_external_llm_can_delete(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_delete'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_delete'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# ERBFIELDS
# =============================================================================

# Level 1

def calc_erb_fields_name(erb_field_id):
    """
    Echoes ERBFieldId.
    
    Formula: ={{ERBFieldId}}
    """
    return erb_field_id

def calc_erb_fields_is_calculated(field_type):
    """
    TRUE for calculated/lookup/aggregation (read-only at the data layer).
    
    Formula: =OR({{FieldType}}="calculated",{{FieldType}}="lookup",{{FieldType}}="aggregation")
    """
    return _erb.erb_or(_erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(field_type), 'calculated')), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(field_type), 'lookup')), _erb.erb_bool3(_erb.erb_eq(_erb.erb_nullif(field_type), 'aggregation')))

def calc_erb_fields_admin_can_create(admin_crud):
    """
    Derived: AdminCRUD contains 'C' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(admin_crud)))))))

def calc_erb_fields_admin_can_read(admin_crud):
    """
    Derived: AdminCRUD contains 'R' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(admin_crud)))))))

def calc_erb_fields_admin_can_update(admin_crud):
    """
    Derived: AdminCRUD contains 'U' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(admin_crud)))))))

def calc_erb_fields_admin_can_delete(admin_crud):
    """
    Derived: AdminCRUD contains 'D' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{AdminCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{AdminCRUD}}))))
    """
    return (None if _erb.erb_bool3((admin_crud is None or admin_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(admin_crud)))))))

def calc_erb_fields_manager_can_create(manager_crud):
    """
    Derived: ManagerCRUD contains 'C' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(manager_crud)))))))

def calc_erb_fields_manager_can_read(manager_crud):
    """
    Derived: ManagerCRUD contains 'R' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(manager_crud)))))))

def calc_erb_fields_manager_can_update(manager_crud):
    """
    Derived: ManagerCRUD contains 'U' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(manager_crud)))))))

def calc_erb_fields_manager_can_delete(manager_crud):
    """
    Derived: ManagerCRUD contains 'D' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ManagerCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ManagerCRUD}}))))
    """
    return (None if _erb.erb_bool3((manager_crud is None or manager_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(manager_crud)))))))

def calc_erb_fields_representative_can_create(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'C' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(representative_crud)))))))

def calc_erb_fields_representative_can_read(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'R' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(representative_crud)))))))

def calc_erb_fields_representative_can_update(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'U' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(representative_crud)))))))

def calc_erb_fields_representative_can_delete(representative_crud):
    """
    Derived: RepresentativeCRUD contains 'D' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{RepresentativeCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{RepresentativeCRUD}}))))
    """
    return (None if _erb.erb_bool3((representative_crud is None or representative_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(representative_crud)))))))

def calc_erb_fields_external_llm_can_create(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'C' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("C",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('C', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_fields_external_llm_can_read(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'R' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("R",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('R', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_fields_external_llm_can_update(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'U' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("U",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('U', _erb.erb_nullif(external_llm_crud)))))))

def calc_erb_fields_external_llm_can_delete(external_llm_crud):
    """
    Derived: External LLMCRUD contains 'D' (BLANK when NULL = inherits table/role).
    
    Formula: =IF({{ExternalLlmCRUD}}=BLANK(),BLANK(),NOT(ISERROR(FIND("D",{{ExternalLlmCRUD}}))))
    """
    return (None if _erb.erb_bool3((external_llm_crud is None or external_llm_crud == "")) else _erb.erb_not(_erb.erb_bool3(_erb.erb_is_error(lambda: (_erb.erb_find('D', _erb.erb_nullif(external_llm_crud)))))))


def compute_erb_fields_fields(record: dict) -> dict:
    """Compute all calculated fields for ERBFields."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_erb_fields_name(result.get('erb_field_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_calculated'] = calc_erb_fields_is_calculated(result.get('field_type'))
    except Exception as _field_exc:
        result['is_calculated'] = None
        result.setdefault('_erb_errors', {})['is_calculated'] = str(_field_exc)
    try:
        result['admin_can_create'] = calc_erb_fields_admin_can_create(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_create'] = None
        result.setdefault('_erb_errors', {})['admin_can_create'] = str(_field_exc)
    try:
        result['admin_can_read'] = calc_erb_fields_admin_can_read(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_read'] = None
        result.setdefault('_erb_errors', {})['admin_can_read'] = str(_field_exc)
    try:
        result['admin_can_update'] = calc_erb_fields_admin_can_update(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_update'] = None
        result.setdefault('_erb_errors', {})['admin_can_update'] = str(_field_exc)
    try:
        result['admin_can_delete'] = calc_erb_fields_admin_can_delete(result.get('admin_crud'))
    except Exception as _field_exc:
        result['admin_can_delete'] = None
        result.setdefault('_erb_errors', {})['admin_can_delete'] = str(_field_exc)
    try:
        result['manager_can_create'] = calc_erb_fields_manager_can_create(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_create'] = None
        result.setdefault('_erb_errors', {})['manager_can_create'] = str(_field_exc)
    try:
        result['manager_can_read'] = calc_erb_fields_manager_can_read(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_read'] = None
        result.setdefault('_erb_errors', {})['manager_can_read'] = str(_field_exc)
    try:
        result['manager_can_update'] = calc_erb_fields_manager_can_update(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_update'] = None
        result.setdefault('_erb_errors', {})['manager_can_update'] = str(_field_exc)
    try:
        result['manager_can_delete'] = calc_erb_fields_manager_can_delete(result.get('manager_crud'))
    except Exception as _field_exc:
        result['manager_can_delete'] = None
        result.setdefault('_erb_errors', {})['manager_can_delete'] = str(_field_exc)
    try:
        result['representative_can_create'] = calc_erb_fields_representative_can_create(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_create'] = None
        result.setdefault('_erb_errors', {})['representative_can_create'] = str(_field_exc)
    try:
        result['representative_can_read'] = calc_erb_fields_representative_can_read(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_read'] = None
        result.setdefault('_erb_errors', {})['representative_can_read'] = str(_field_exc)
    try:
        result['representative_can_update'] = calc_erb_fields_representative_can_update(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_update'] = None
        result.setdefault('_erb_errors', {})['representative_can_update'] = str(_field_exc)
    try:
        result['representative_can_delete'] = calc_erb_fields_representative_can_delete(result.get('representative_crud'))
    except Exception as _field_exc:
        result['representative_can_delete'] = None
        result.setdefault('_erb_errors', {})['representative_can_delete'] = str(_field_exc)
    try:
        result['external_llm_can_create'] = calc_erb_fields_external_llm_can_create(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_create'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_create'] = str(_field_exc)
    try:
        result['external_llm_can_read'] = calc_erb_fields_external_llm_can_read(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_read'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_read'] = str(_field_exc)
    try:
        result['external_llm_can_update'] = calc_erb_fields_external_llm_can_update(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_update'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_update'] = str(_field_exc)
    try:
        result['external_llm_can_delete'] = calc_erb_fields_external_llm_can_delete(result.get('external_llm_crud'))
    except Exception as _field_exc:
        result['external_llm_can_delete'] = None
        result.setdefault('_erb_errors', {})['external_llm_can_delete'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# APIENDPOINTS
# =============================================================================

# Level 1

def calc_api_endpoints_name(api_endpoint_id):
    """
    Echoes APIEndpointId.
    
    Formula: ={{APIEndpointId}}
    """
    return api_endpoint_id


def compute_api_endpoints_fields(record: dict) -> dict:
    """Compute all calculated fields for APIEndpoints."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_api_endpoints_name(result.get('api_endpoint_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SUBJECTSTATEINSTANCES
# =============================================================================

# Level 1

def calc_subject_state_instances_name(subject_state_instance_id):
    """
    Echoes SubjectStateInstanceId.
    
    Formula: ={{SubjectStateInstanceId}}
    """
    return subject_state_instance_id

def calc_subject_state_instances_is_current(exited_at):
    """
    TRUE when ExitedAt IS NULL — this is the subject's active state.
    
    Formula: =ISBLANK({{ExitedAt}})
    """
    return (exited_at is None or exited_at == "")

def calc_subject_state_instances_has_complete_lineage(sequence_index):
    """
    TRUE when the PriorInstance chain walks back to SequenceIndex=1 (the initial state occupancy). Validates lineage completeness.
    
    Formula: ={{SequenceIndex}}>=1
    """
    return _erb.erb_cmp(_erb.erb_nullif(sequence_index), '>=', 1)


def compute_subject_state_instances_fields(record: dict) -> dict:
    """Compute all calculated fields for SubjectStateInstances."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_subject_state_instances_name(result.get('subject_state_instance_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_current'] = calc_subject_state_instances_is_current(result.get('exited_at'))
    except Exception as _field_exc:
        result['is_current'] = None
        result.setdefault('_erb_errors', {})['is_current'] = str(_field_exc)
    try:
        result['has_complete_lineage'] = calc_subject_state_instances_has_complete_lineage(result.get('sequence_index'))
    except Exception as _field_exc:
        result['has_complete_lineage'] = None
        result.setdefault('_erb_errors', {})['has_complete_lineage'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# VIOLATIONTYPES
# =============================================================================

# Level 1

def calc_violation_types_name(code):
    """
    Kebab-cased PK derived from the violation code (e.g. 'CVC-22350' -> 'cvc-22350').
    
    Formula: =SUBSTITUTE(LOWER({{Code}}), " ", "-")
    """
    return ((((code or "").lower()) or "").replace(' ', '-'))

def calc_violation_types_is_school_eligible_by_cap(points, traffic_school_point_cap):
    """
    Whether this violation's points fall at or below the jurisdiction's traffic-school point cap (jurisdiction rule applied to the violation).
    
    Formula: =IF({{Points}} <= {{TrafficSchoolPointCap}}, TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_cmp(_erb.erb_nullif(points), '<=', traffic_school_point_cap)) else False)


def compute_violation_types_fields(record: dict) -> dict:
    """Compute all calculated fields for ViolationTypes."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_violation_types_name(result.get('code'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['is_school_eligible_by_cap'] = calc_violation_types_is_school_eligible_by_cap(result.get('points'), result.get('traffic_school_point_cap'))
    except Exception as _field_exc:
        result['is_school_eligible_by_cap'] = None
        result.setdefault('_erb_errors', {})['is_school_eligible_by_cap'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# DRIVERS
# =============================================================================

# Level 1

def calc_drivers_name(license_number):
    """
    Kebab-cased PK derived from the license number (e.g. 'D1234567' -> 'd1234567').
    
    Formula: =SUBSTITUTE(LOWER({{LicenseNumber}}), " ", "-")
    """
    return ((((license_number or "").lower()) or "").replace(' ', '-'))

def calc_drivers_full_name(last_name, first_name):
    """
    Display name, last-comma-first.
    
    Formula: ={{LastName}} & ", " & {{FirstName}}
    """
    return (_erb.erb_text(last_name) + ', ' + _erb.erb_text(first_name))

def calc_drivers_license_status(active_points, suspension_threshold, warning_threshold):
    """
    License-points state machine for the driver: Suspended at/above the suspension threshold, Warning at/above the warning threshold, otherwise Valid.
    
    Formula: =IF({{ActivePoints}} >= {{SuspensionThreshold}}, "Suspended", IF({{ActivePoints}} >= {{WarningThreshold}}, "Warning", "Valid"))
    """
    return ('Suspended' if _erb.erb_bool3(_erb.erb_cmp(active_points, '>=', suspension_threshold)) else ('Warning' if _erb.erb_bool3(_erb.erb_cmp(active_points, '>=', warning_threshold)) else 'Valid'))


def compute_drivers_fields(record: dict) -> dict:
    """Compute all calculated fields for Drivers."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_drivers_name(result.get('license_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['full_name'] = calc_drivers_full_name(result.get('last_name'), result.get('first_name'))
    except Exception as _field_exc:
        result['full_name'] = None
        result.setdefault('_erb_errors', {})['full_name'] = str(_field_exc)
    try:
        result['license_status'] = calc_drivers_license_status(result.get('active_points'), result.get('suspension_threshold'), result.get('warning_threshold'))
    except Exception as _field_exc:
        result['license_status'] = None
        result.setdefault('_erb_errors', {})['license_status'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'full_name', 'license_status']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# CITATIONS
# =============================================================================

# Level 1

def calc_citations_name(citation_number):
    """
    Kebab-cased PK derived from the citation number (e.g. 'TC-2026-0001' -> 'tc-2026-0001').
    
    Formula: =SUBSTITUTE(LOWER({{CitationNumber}}), " ", "-")
    """
    return ((((citation_number or "").lower()) or "").replace(' ', '-'))

def calc_citations_response_due_date(issued_on, days_to_respond):
    """
    Deadline to respond: IssuedOn + the jurisdiction's response window.
    
    Formula: ={{IssuedOn}} + {{DaysToRespond}}
    """
    return _erb.erb_add(issued_on, days_to_respond)

def calc_citations_contest_status(contest_requested, count_of_hearings, latest_hearing_outcome):
    """
    Contest/Hearing state machine: NotContested when the driver did not elect to contest; otherwise HearingRequested -> Scheduled -> Heard, reflected from the latest hearing's outcome.
    
    Formula: =IF(NOT({{ContestRequested}}), "NotContested", IF({{CountOfHearings}} = 0, "HearingRequested", IF(OR({{LatestHearingOutcome}} = "Pending", ISBLANK({{LatestHearingOutcome}})), "Scheduled", "Heard")))
    """
    return ('NotContested' if _erb.erb_bool3(_erb.erb_not((contest_requested is True))) else ('HearingRequested' if _erb.erb_bool3(_erb.erb_eq(count_of_hearings, 0)) else ('Scheduled' if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Pending')), _erb.erb_bool3((latest_hearing_outcome is None or latest_hearing_outcome == "")))) else 'Heard')))

def calc_citations_is_dismissed(latest_hearing_outcome):
    """
    True when the latest hearing outcome dismissed the citation.
    
    Formula: =IF({{LatestHearingOutcome}} = "Dismissed", TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Dismissed')) else False)

# Level 2

def calc_citations_days_until_response_due(response_due_date, as_of_date):
    """
    Days remaining (negative if overdue) until the response deadline, measured from AsOfDate.
    
    Formula: =DAYS({{ResponseDueDate}}, {{AsOfDate}})
    """
    return _erb.erb_integer(_erb.erb_days(response_due_date, as_of_date))

def calc_citations_is_response_overdue(responded_on, as_of_date, response_due_date):
    """
    True when no response was filed and the response deadline has passed as of AsOfDate.
    
    Formula: =IF(AND(ISBLANK({{RespondedOn}}), {{AsOfDate}} > {{ResponseDueDate}}), TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3((responded_on is None or responded_on == "")), _erb.erb_bool3(_erb.erb_cmp(_erb.erb_nullif(as_of_date), '>', response_due_date)))) else False)

def calc_citations_payment_due_date(response_due_date, days_to_pay_after_ruling):
    """
    Date the fine is due: the later anchor (response deadline) plus the jurisdiction's days-to-pay window.
    
    Formula: =DATEVALUE({{ResponseDueDate}}) + {{DaysToPayAfterRuling}}
    """
    return _erb.erb_add(_erb.erb_datevalue(response_due_date), days_to_pay_after_ruling)

# Level 3

def calc_citations_is_guilty(latest_hearing_outcome, is_response_overdue, contest_requested):
    """
    True when the driver is liable: either found guilty/upheld at hearing, or defaulted by missing the response deadline without contesting.
    
    Formula: =IF(OR({{LatestHearingOutcome}} = "Guilty", {{LatestHearingOutcome}} = "Upheld", AND({{IsResponseOverdue}}, NOT({{ContestRequested}}))), TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Guilty')), _erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Upheld')), _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_response_overdue), _erb.erb_bool3(_erb.erb_not((contest_requested is True))))))) else False)

def calc_citations_collections_deadline(payment_due_date, days_late_to_collections):
    """
    Date the account moves to collections: PaymentDueDate plus the jurisdiction's grace window.
    
    Formula: =DATEVALUE({{PaymentDueDate}}) + {{DaysLateToCollections}}
    """
    return _erb.erb_add(_erb.erb_datevalue(payment_due_date), days_late_to_collections)

def calc_citations_citation_status(paid_on, is_dismissed, latest_hearing_outcome, is_response_overdue, contest_requested, count_of_hearings, responded_on):
    """
    Citation lifecycle state machine: Issued -> Responded -> InContest -> Adjudicated -> Closed. The top-level status synthesizing the other tracks.
    
    Formula: =IF(OR(NOT(ISBLANK({{PaidOn}})), {{IsDismissed}}), "Closed", IF(OR({{LatestHearingOutcome}} = "Guilty", {{LatestHearingOutcome}} = "Upheld", AND({{IsResponseOverdue}}, NOT({{ContestRequested}}))), "Adjudicated", IF(AND({{ContestRequested}}, {{CountOfHearings}} > 0), "InContest", IF(NOT(ISBLANK({{RespondedOn}})), "Responded", "Issued"))))
    """
    return ('Closed' if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_not(_erb.erb_bool3((paid_on is None or paid_on == "")))), _erb.erb_bool3(is_dismissed))) else ('Adjudicated' if _erb.erb_bool3(_erb.erb_or(_erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Guilty')), _erb.erb_bool3(_erb.erb_eq(latest_hearing_outcome, 'Upheld')), _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_response_overdue), _erb.erb_bool3(_erb.erb_not((contest_requested is True))))))) else ('InContest' if _erb.erb_bool3(_erb.erb_and((contest_requested is True), _erb.erb_bool3(_erb.erb_cmp(count_of_hearings, '>', 0)))) else ('Responded' if _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3((responded_on is None or responded_on == "")))) else 'Issued'))))

# Level 4

def calc_citations_is_payment_late(is_guilty, paid_on, as_of_date, payment_due_date):
    """
    True when the driver is liable, has not paid in full, and the payment due date has passed as of AsOfDate.
    
    Formula: =IF(AND({{IsGuilty}}, ISBLANK({{PaidOn}}), {{AsOfDate}} > {{PaymentDueDate}}), TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_guilty), _erb.erb_bool3((paid_on is None or paid_on == "")), _erb.erb_bool3(_erb.erb_cmp(_erb.erb_nullif(as_of_date), '>', payment_due_date)))) else False)

def calc_citations_effective_points(is_guilty, is_dismissed, violation_points):
    """
    License points this citation actually contributes to the driver: the violation's points if the driver is liable and not dismissed, otherwise 0. Drives the driver's ActivePoints rollup.
    
    Formula: =IF(AND({{IsGuilty}}, NOT({{IsDismissed}})), {{ViolationPoints}}, 0)
    """
    return _erb.erb_integer((violation_points if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_guilty), _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3(is_dismissed))))) else 0))

# Level 5

def calc_citations_amount_due_usd(is_dismissed, is_payment_late, base_fine_usd, late_penalty_pct):
    """
    Amount currently owed: 0 if dismissed; otherwise the base fine plus the jurisdiction's late penalty if the payment is late.
    
    Formula: =IF({{IsDismissed}}, 0, IF({{IsPaymentLate}}, {{BaseFineUsd}} * (1 + {{LatePenaltyPct}}), {{BaseFineUsd}}))
    """
    return (0 if _erb.erb_bool3(is_dismissed) else (_erb.erb_mul(base_fine_usd, _erb.erb_add(1, late_penalty_pct)) if _erb.erb_bool3(is_payment_late) else base_fine_usd))

def calc_citations_is_in_collections(is_payment_late, as_of_date, collections_deadline):
    """
    True when a late payment has remained unpaid past the jurisdiction's collections window.
    
    Formula: =IF(AND({{IsPaymentLate}}, {{AsOfDate}} > {{CollectionsDeadline}}), TRUE, FALSE)
    """
    return (True if _erb.erb_bool3(_erb.erb_and(_erb.erb_bool3(is_payment_late), _erb.erb_bool3(_erb.erb_cmp(_erb.erb_nullif(as_of_date), '>', collections_deadline)))) else False)

# Level 6

def calc_citations_payment_status(is_dismissed, paid_on, is_in_collections, is_payment_late, is_guilty):
    """
    Payment/Penalty state machine: NotOwed (dismissed) -> Paid -> Collections -> Late -> Due. Evaluated in priority order.
    
    Formula: =IF({{IsDismissed}}, "NotOwed", IF(NOT(ISBLANK({{PaidOn}})), "Paid", IF({{IsInCollections}}, "Collections", IF({{IsPaymentLate}}, "Late", IF({{IsGuilty}}, "Due", "Pending")))))
    """
    return ('NotOwed' if _erb.erb_bool3(is_dismissed) else ('Paid' if _erb.erb_bool3(_erb.erb_not(_erb.erb_bool3((paid_on is None or paid_on == "")))) else ('Collections' if _erb.erb_bool3(is_in_collections) else ('Late' if _erb.erb_bool3(is_payment_late) else ('Due' if _erb.erb_bool3(is_guilty) else 'Pending')))))


def compute_citations_fields(record: dict) -> dict:
    """Compute all calculated fields for Citations."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_citations_name(result.get('citation_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)
    try:
        result['response_due_date'] = calc_citations_response_due_date(result.get('issued_on'), result.get('days_to_respond'))
    except Exception as _field_exc:
        result['response_due_date'] = None
        result.setdefault('_erb_errors', {})['response_due_date'] = str(_field_exc)
    try:
        result['contest_status'] = calc_citations_contest_status(result.get('contest_requested'), result.get('count_of_hearings'), result.get('latest_hearing_outcome'))
    except Exception as _field_exc:
        result['contest_status'] = None
        result.setdefault('_erb_errors', {})['contest_status'] = str(_field_exc)
    try:
        result['is_dismissed'] = calc_citations_is_dismissed(result.get('latest_hearing_outcome'))
    except Exception as _field_exc:
        result['is_dismissed'] = None
        result.setdefault('_erb_errors', {})['is_dismissed'] = str(_field_exc)

    # Level 2 calculations
    try:
        result['days_until_response_due'] = calc_citations_days_until_response_due(result.get('response_due_date'), result.get('as_of_date'))
    except Exception as _field_exc:
        result['days_until_response_due'] = None
        result.setdefault('_erb_errors', {})['days_until_response_due'] = str(_field_exc)
    try:
        result['is_response_overdue'] = calc_citations_is_response_overdue(result.get('responded_on'), result.get('as_of_date'), result.get('response_due_date'))
    except Exception as _field_exc:
        result['is_response_overdue'] = None
        result.setdefault('_erb_errors', {})['is_response_overdue'] = str(_field_exc)
    try:
        result['payment_due_date'] = calc_citations_payment_due_date(result.get('response_due_date'), result.get('days_to_pay_after_ruling'))
    except Exception as _field_exc:
        result['payment_due_date'] = None
        result.setdefault('_erb_errors', {})['payment_due_date'] = str(_field_exc)

    # Level 3 calculations
    try:
        result['is_guilty'] = calc_citations_is_guilty(result.get('latest_hearing_outcome'), result.get('is_response_overdue'), result.get('contest_requested'))
    except Exception as _field_exc:
        result['is_guilty'] = None
        result.setdefault('_erb_errors', {})['is_guilty'] = str(_field_exc)
    try:
        result['collections_deadline'] = calc_citations_collections_deadline(result.get('payment_due_date'), result.get('days_late_to_collections'))
    except Exception as _field_exc:
        result['collections_deadline'] = None
        result.setdefault('_erb_errors', {})['collections_deadline'] = str(_field_exc)
    try:
        result['citation_status'] = calc_citations_citation_status(result.get('paid_on'), result.get('is_dismissed'), result.get('latest_hearing_outcome'), result.get('is_response_overdue'), result.get('contest_requested'), result.get('count_of_hearings'), result.get('responded_on'))
    except Exception as _field_exc:
        result['citation_status'] = None
        result.setdefault('_erb_errors', {})['citation_status'] = str(_field_exc)

    # Level 4 calculations
    try:
        result['is_payment_late'] = calc_citations_is_payment_late(result.get('is_guilty'), result.get('paid_on'), result.get('as_of_date'), result.get('payment_due_date'))
    except Exception as _field_exc:
        result['is_payment_late'] = None
        result.setdefault('_erb_errors', {})['is_payment_late'] = str(_field_exc)
    try:
        result['effective_points'] = calc_citations_effective_points(result.get('is_guilty'), result.get('is_dismissed'), result.get('violation_points'))
    except Exception as _field_exc:
        result['effective_points'] = None
        result.setdefault('_erb_errors', {})['effective_points'] = str(_field_exc)

    # Level 5 calculations
    try:
        result['amount_due_usd'] = calc_citations_amount_due_usd(result.get('is_dismissed'), result.get('is_payment_late'), result.get('base_fine_usd'), result.get('late_penalty_pct'))
    except Exception as _field_exc:
        result['amount_due_usd'] = None
        result.setdefault('_erb_errors', {})['amount_due_usd'] = str(_field_exc)
    try:
        result['is_in_collections'] = calc_citations_is_in_collections(result.get('is_payment_late'), result.get('as_of_date'), result.get('collections_deadline'))
    except Exception as _field_exc:
        result['is_in_collections'] = None
        result.setdefault('_erb_errors', {})['is_in_collections'] = str(_field_exc)

    # Level 6 calculations
    try:
        result['payment_status'] = calc_citations_payment_status(result.get('is_dismissed'), result.get('paid_on'), result.get('is_in_collections'), result.get('is_payment_late'), result.get('is_guilty'))
    except Exception as _field_exc:
        result['payment_status'] = None
        result.setdefault('_erb_errors', {})['payment_status'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name', 'contest_status', 'payment_status', 'citation_status']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# HEARINGS
# =============================================================================

# Level 1

def calc_hearings_name(hearing_number):
    """
    Kebab-cased PK derived from the hearing reference number.
    
    Formula: =SUBSTITUTE(LOWER({{HearingNumber}}), " ", "-")
    """
    return ((((hearing_number or "").lower()) or "").replace(' ', '-'))


def compute_hearings_fields(record: dict) -> dict:
    """Compute all calculated fields for Hearings."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_hearings_name(result.get('hearing_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# PAYMENTS
# =============================================================================

# Level 1

def calc_payments_name(payment_number):
    """
    Kebab-cased PK derived from the payment reference number.
    
    Formula: =SUBSTITUTE(LOWER({{PaymentNumber}}), " ", "-")
    """
    return ((((payment_number or "").lower()) or "").replace(' ', '-'))


def compute_payments_fields(record: dict) -> dict:
    """Compute all calculated fields for Payments."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_payments_name(result.get('payment_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# CASEEVENTS
# =============================================================================

# Level 1

def calc_case_events_name(event_number):
    """
    Kebab-cased PK derived from the event reference number.
    
    Formula: =SUBSTITUTE(LOWER({{EventNumber}}), " ", "-")
    """
    return ((((event_number or "").lower()) or "").replace(' ', '-'))


def compute_case_events_fields(record: dict) -> dict:
    """Compute all calculated fields for CaseEvents."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_case_events_name(result.get('event_number'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# __META__
# =============================================================================

# Level 1

def calc___meta___name(meta_key):
    """
    Mirrors MetaKey as the row's Name.
    
    Formula: ={{MetaKey}}
    """
    return meta_key


def compute___meta___fields(record: dict) -> dict:
    """Compute all calculated fields for __meta__."""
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
# TESTCATEGORY
# =============================================================================

# Level 1

def calc_test_category_name(test_category_id):
    """
    Echoes TestCategoryId.
    
    Formula: ={{TestCategoryId}}
    """
    return test_category_id


def compute_test_category_fields(record: dict) -> dict:
    """Compute all calculated fields for TestCategory."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_category_name(result.get('test_category_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTSURFACE
# =============================================================================

# Level 1

def calc_test_surface_name(test_surface_id):
    """
    Echoes TestSurfaceId.
    
    Formula: ={{TestSurfaceId}}
    """
    return test_surface_id


def compute_test_surface_fields(record: dict) -> dict:
    """Compute all calculated fields for TestSurface."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_surface_name(result.get('test_surface_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTTECHNOLOGY
# =============================================================================

# Level 1

def calc_test_technology_name(test_technology_id):
    """
    Echoes TestTechnologyId.
    
    Formula: ={{TestTechnologyId}}
    """
    return test_technology_id


def compute_test_technology_fields(record: dict) -> dict:
    """Compute all calculated fields for TestTechnology."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_technology_name(result.get('test_technology_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTCASE
# =============================================================================

# Level 1

def calc_test_case_name(test_case_id):
    """
    Echoes TestCaseId.
    
    Formula: ={{TestCaseId}}
    """
    return test_case_id


def compute_test_case_fields(record: dict) -> dict:
    """Compute all calculated fields for TestCase."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_case_name(result.get('test_case_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTEXPECTATION
# =============================================================================

# Level 1

def calc_test_expectation_name(test_expectation_id):
    """
    Echoes TestExpectationId.
    
    Formula: ={{TestExpectationId}}
    """
    return test_expectation_id


def compute_test_expectation_fields(record: dict) -> dict:
    """Compute all calculated fields for TestExpectation."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_expectation_name(result.get('test_expectation_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTRUN
# =============================================================================

# Level 1

def calc_test_run_name(test_run_id):
    """
    Echoes TestRunId.
    
    Formula: ={{TestRunId}}
    """
    return test_run_id


def compute_test_run_fields(record: dict) -> dict:
    """Compute all calculated fields for TestRun."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_run_name(result.get('test_run_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTRESULT
# =============================================================================

# Level 1

def calc_test_result_name(test_result_id):
    """
    Echoes TestResultId.
    
    Formula: ={{TestResultId}}
    """
    return test_result_id


def compute_test_result_fields(record: dict) -> dict:
    """Compute all calculated fields for TestResult."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_result_name(result.get('test_result_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# TESTRESULTASSERTION
# =============================================================================

# Level 1

def calc_test_result_assertion_name(test_result_assertion_id):
    """
    Echoes TestResultAssertionId.
    
    Formula: ={{TestResultAssertionId}}
    """
    return test_result_assertion_id


def compute_test_result_assertion_fields(record: dict) -> dict:
    """Compute all calculated fields for TestResultAssertion."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_test_result_assertion_name(result.get('test_result_assertion_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCREENLAYOUTS
# =============================================================================

# Level 1

def calc_screen_layouts_name(screen_layout_id):
    """
    Echoes ScreenLayoutId.
    
    Formula: ={{ScreenLayoutId}}
    """
    return screen_layout_id


def compute_screen_layouts_fields(record: dict) -> dict:
    """Compute all calculated fields for ScreenLayouts."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_screen_layouts_name(result.get('screen_layout_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# SCREENSECTIONS
# =============================================================================

# Level 1

def calc_screen_sections_name(screen_section_id):
    """
    Echoes ScreenSectionId.
    
    Formula: ={{ScreenSectionId}}
    """
    return screen_section_id


def compute_screen_sections_fields(record: dict) -> dict:
    """Compute all calculated fields for ScreenSections."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_screen_sections_name(result.get('screen_section_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FIELDDISPLAYHINTS
# =============================================================================

# Level 1

def calc_field_display_hints_name(field_display_hint_id):
    """
    Echoes FieldDisplayHintId.
    
    Formula: ={{FieldDisplayHintId}}
    """
    return field_display_hint_id


def compute_field_display_hints_fields(record: dict) -> dict:
    """Compute all calculated fields for FieldDisplayHints."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_field_display_hints_name(result.get('field_display_hint_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# FEESCHEDULES
# =============================================================================

# Level 1

def calc_fee_schedules_name(fee_schedule_id):
    """
    Echoes FeeScheduleId.
    
    Formula: ={{FeeScheduleId}}
    """
    return fee_schedule_id


def compute_fee_schedules_fields(record: dict) -> dict:
    """Compute all calculated fields for FeeSchedules."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_fee_schedules_name(result.get('fee_schedule_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# DEADLINERULES
# =============================================================================

# Level 1

def calc_deadline_rules_name(deadline_rule_id):
    """
    Echoes DeadlineRuleId.
    
    Formula: ={{DeadlineRuleId}}
    """
    return deadline_rule_id


def compute_deadline_rules_fields(record: dict) -> dict:
    """Compute all calculated fields for DeadlineRules."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_deadline_rules_name(result.get('deadline_rule_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# CONTESTGROUNDS
# =============================================================================

# Level 1

def calc_contest_grounds_name(contest_ground_id):
    """
    Echoes ContestGroundId.
    
    Formula: ={{ContestGroundId}}
    """
    return contest_ground_id


def compute_contest_grounds_fields(record: dict) -> dict:
    """Compute all calculated fields for ContestGrounds."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_contest_grounds_name(result.get('contest_ground_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# DRIVERLICENSEPOINTS
# =============================================================================

# Level 1

def calc_driver_license_points_name(driver_license_point_id):
    """
    Echoes DriverLicensePointId.
    
    Formula: ={{DriverLicensePointId}}
    """
    return driver_license_point_id


def compute_driver_license_points_fields(record: dict) -> dict:
    """Compute all calculated fields for DriverLicensePoints."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_driver_license_points_name(result.get('driver_license_point_id'))
    except Exception as _field_exc:
        result['name'] = None
        result.setdefault('_erb_errors', {})['name'] = str(_field_exc)

    # Convert empty strings to None for string fields
    for key in ['name']:
        if result.get(key) == '':
            result[key] = None

    return result

# =============================================================================
# BUILDPHASES
# =============================================================================

# Level 1

def calc_build_phases_name(build_phase_id):
    """
    Echoes BuildPhaseId.
    
    Formula: ={{BuildPhaseId}}
    """
    return build_phase_id


def compute_build_phases_fields(record: dict) -> dict:
    """Compute all calculated fields for BuildPhases."""
    result = dict(record)

    # Level 1 calculations
    try:
        result['name'] = calc_build_phases_name(result.get('build_phase_id'))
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
    'BusinessRules': compute_business_rules_fields,
    'business_rules': compute_business_rules_fields,
    'BusinessRuleCategories': compute_business_rule_categories_fields,
    'business_rule_categories': compute_business_rule_categories_fields,
    'GlossaryCategories': compute_glossary_categories_fields,
    'glossary_categories': compute_glossary_categories_fields,
    'GlossaryTerms': compute_glossary_terms_fields,
    'glossary_terms': compute_glossary_terms_fields,
    'Roles': compute_roles_fields,
    'roles': compute_roles_fields,
    'AuditLogEntries': compute_audit_log_entries_fields,
    'audit_log_entries': compute_audit_log_entries_fields,
    'PlatformNaviation': compute_platform_naviation_fields,
    'platform_naviation': compute_platform_naviation_fields,
    'Jurisdictions': compute_jurisdictions_fields,
    'jurisdictions': compute_jurisdictions_fields,
    'ERBVersions': compute_erb_versions_fields,
    'erb_versions': compute_erb_versions_fields,
    'ERBCustomizations': compute_erb_customizations_fields,
    'erb_customizations': compute_erb_customizations_fields,
    'JurisdictionSourceDocuments': compute_jurisdiction_source_documents_fields,
    'jurisdiction_source_documents': compute_jurisdiction_source_documents_fields,
    'JurisdictionRules': compute_jurisdiction_rules_fields,
    'jurisdiction_rules': compute_jurisdiction_rules_fields,
    'AppUsers': compute_app_users_fields,
    'app_users': compute_app_users_fields,
    'MagicLinkConfig': compute_magic_link_config_fields,
    'magic_link_config': compute_magic_link_config_fields,
    'SiteBranding': compute_site_branding_fields,
    'site_branding': compute_site_branding_fields,
    'ReferenceDocuments': compute_reference_documents_fields,
    'reference_documents': compute_reference_documents_fields,
    'StateMachines': compute_state_machines_fields,
    'state_machines': compute_state_machines_fields,
    'MachineStates': compute_machine_states_fields,
    'machine_states': compute_machine_states_fields,
    'StateTransitionRules': compute_state_transition_rules_fields,
    'state_transition_rules': compute_state_transition_rules_fields,
    'StateTransitions': compute_state_transitions_fields,
    'state_transitions': compute_state_transitions_fields,
    'WorkQueueItems': compute_work_queue_items_fields,
    'work_queue_items': compute_work_queue_items_fields,
    'AiModels': compute_ai_models_fields,
    'ai_models': compute_ai_models_fields,
    'ModelPricingVersions': compute_model_pricing_versions_fields,
    'model_pricing_versions': compute_model_pricing_versions_fields,
    'AssistantTurns': compute_assistant_turns_fields,
    'assistant_turns': compute_assistant_turns_fields,
    'Platforms': compute_platforms_fields,
    'platforms': compute_platforms_fields,
    'ERBPackages': compute_erb_packages_fields,
    'erb_packages': compute_erb_packages_fields,
    'ERBFeatureStatuses': compute_erb_feature_statuses_fields,
    'erb_feature_statuses': compute_erb_feature_statuses_fields,
    'ERBFeatureCategories': compute_erb_feature_categories_fields,
    'erb_feature_categories': compute_erb_feature_categories_fields,
    'ERBFeatures': compute_erb_features_fields,
    'erb_features': compute_erb_features_fields,
    'ERBTables': compute_erb_tables_fields,
    'erb_tables': compute_erb_tables_fields,
    'ERBFields': compute_erb_fields_fields,
    'erb_fields': compute_erb_fields_fields,
    'APIEndpoints': compute_api_endpoints_fields,
    'api_endpoints': compute_api_endpoints_fields,
    'SubjectStateInstances': compute_subject_state_instances_fields,
    'subject_state_instances': compute_subject_state_instances_fields,
    'ViolationTypes': compute_violation_types_fields,
    'violation_types': compute_violation_types_fields,
    'Drivers': compute_drivers_fields,
    'drivers': compute_drivers_fields,
    'Citations': compute_citations_fields,
    'citations': compute_citations_fields,
    'Hearings': compute_hearings_fields,
    'hearings': compute_hearings_fields,
    'Payments': compute_payments_fields,
    'payments': compute_payments_fields,
    'CaseEvents': compute_case_events_fields,
    'case_events': compute_case_events_fields,
    '__meta__': compute___meta___fields,
    'TestCategory': compute_test_category_fields,
    'test_category': compute_test_category_fields,
    'TestSurface': compute_test_surface_fields,
    'test_surface': compute_test_surface_fields,
    'TestTechnology': compute_test_technology_fields,
    'test_technology': compute_test_technology_fields,
    'TestCase': compute_test_case_fields,
    'test_case': compute_test_case_fields,
    'TestExpectation': compute_test_expectation_fields,
    'test_expectation': compute_test_expectation_fields,
    'TestRun': compute_test_run_fields,
    'test_run': compute_test_run_fields,
    'TestResult': compute_test_result_fields,
    'test_result': compute_test_result_fields,
    'TestResultAssertion': compute_test_result_assertion_fields,
    'test_result_assertion': compute_test_result_assertion_fields,
    'ScreenLayouts': compute_screen_layouts_fields,
    'screen_layouts': compute_screen_layouts_fields,
    'ScreenSections': compute_screen_sections_fields,
    'screen_sections': compute_screen_sections_fields,
    'FieldDisplayHints': compute_field_display_hints_fields,
    'field_display_hints': compute_field_display_hints_fields,
    'FeeSchedules': compute_fee_schedules_fields,
    'fee_schedules': compute_fee_schedules_fields,
    'DeadlineRules': compute_deadline_rules_fields,
    'deadline_rules': compute_deadline_rules_fields,
    'ContestGrounds': compute_contest_grounds_fields,
    'contest_grounds': compute_contest_grounds_fields,
    'DriverLicensePoints': compute_driver_license_points_fields,
    'driver_license_points': compute_driver_license_points_fields,
    'BuildPhases': compute_build_phases_fields,
    'build_phases': compute_build_phases_fields,
}


# =============================================================================
# AGGREGATE SCALARS — formulas wrapped around aggregate calls
# =============================================================================


# calculated_field_count bounds the runner's passes over the dataset.
CALCULATED_FIELD_COUNT = 147

# ERB_TABLES is every table, in rulebook order.
ERB_TABLES = [
    {'name': 'BusinessRules', 'file': 'business_rules', 'rulebook_rows': 57, 'key': 'business_rule_id',
     'compute': compute_business_rules_fields,
     'fields': ['business_rule_id', 'name', 'rule_code', 'title', 'category', 'sort_order', 'description', 'schema_location', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'BusinessRuleCategories', 'file': 'business_rule_categories', 'rulebook_rows': 15, 'key': 'business_rule_category_id',
     'compute': compute_business_rule_categories_fields,
     'fields': ['business_rule_category_id', 'name', 'title', 'description', 'sort_order', 'business_rules', 'rule_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'rule_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'rule_count', 'error': "BusinessRuleCategories.RuleCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'GlossaryCategories', 'file': 'glossary_categories', 'rulebook_rows': 6, 'key': 'glossary_category_id',
     'compute': compute_glossary_categories_fields,
     'fields': ['glossary_category_id', 'name', 'title', 'description', 'sort_order', 'glossary_terms', 'term_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'term_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'term_count', 'error': "GlossaryCategories.TermCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'GlossaryTerms', 'file': 'glossary_terms', 'rulebook_rows': 36, 'key': 'glossary_term_id',
     'compute': compute_glossary_terms_fields,
     'fields': ['glossary_term_id', 'name', 'term', 'category', 'sort_order', 'definition', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'Roles', 'file': 'roles', 'rulebook_rows': 4, 'key': 'role_id',
     'compute': compute_roles_fields,
     'fields': ['role_id', 'name', 'title', 'description', 'default_crud', 'order_index', 'is_admin_equivalent', 'is_redacted_role', 'app_users', 'app_user_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'app_user_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'app_user_count', 'error': "Roles.AppUserCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'AuditLogEntries', 'file': 'audit_log_entries', 'rulebook_rows': 7, 'key': 'audit_log_entrie_id',
     'compute': compute_audit_log_entries_fields,
     'fields': ['audit_log_entrie_id', 'name', 'citation', 'actor', 'timestamp', 'action_type', 'from_value', 'to_value', 'reason', 'is_override_action', 'entry_age_hours', 'source', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'is_override_action': 'boolean', 'entry_age_hours': 'integer'},
     'calculated': {'name', 'is_override_action', 'entry_age_hours'},
     'lookups': [],
     'aggregations': []},
    {'name': 'PlatformNaviation', 'file': 'platform_naviation', 'rulebook_rows': 40, 'key': 'platform_naviation_id',
     'compute': compute_platform_naviation_fields,
     'fields': ['platform_naviation_id', 'name', 'display_name', 'route', 'description', 'sort_order', 'parent_route_key', 'route_key', 'nav_level', 'role_visibility', 'primary_table', 'erb_package', 'package_is_active', 'package_is_licensed', 'primary_view', 'business_rule_refs', 'build_phase', 'status', 'is_licensed', 'requires_claim_context', 'pin_to_top', 'is_dynamic', 'icon_hint', 'admin_crud', 'manager_crud', 'representative_crud', 'external_llm_crud', 'admin_can_create', 'admin_can_read', 'admin_can_update', 'admin_can_delete', 'manager_can_create', 'manager_can_read', 'manager_can_update', 'manager_can_delete', 'representative_can_create', 'representative_can_read', 'representative_can_update', 'representative_can_delete', 'external_llm_can_create', 'external_llm_can_read', 'external_llm_can_update', 'external_llm_can_delete', 'depth', 'full_path', 'handler_base_name', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'package_is_active': 'boolean', 'package_is_licensed': 'boolean', 'admin_can_create': 'boolean', 'admin_can_read': 'boolean', 'admin_can_update': 'boolean', 'admin_can_delete': 'boolean', 'manager_can_create': 'boolean', 'manager_can_read': 'boolean', 'manager_can_update': 'boolean', 'manager_can_delete': 'boolean', 'representative_can_create': 'boolean', 'representative_can_read': 'boolean', 'representative_can_update': 'boolean', 'representative_can_delete': 'boolean', 'external_llm_can_create': 'boolean', 'external_llm_can_read': 'boolean', 'external_llm_can_update': 'boolean', 'external_llm_can_delete': 'boolean', 'depth': 'integer', 'full_path': 'string', 'handler_base_name': 'string'},
     'calculated': {'admin_can_delete', 'admin_can_read', 'full_path', 'external_llm_can_create', 'manager_can_create', 'external_llm_can_delete', 'manager_can_read', 'name', 'representative_can_delete', 'admin_can_create', 'handler_base_name', 'representative_can_update', 'depth', 'manager_can_delete', 'representative_can_create', 'admin_can_update', 'representative_can_read', 'manager_can_update', 'external_llm_can_read', 'external_llm_can_update'},
     'lookups': [
        {'field': 'package_is_active', 'target': 'erb_packages', 'return': 'is_active', 'key': 'erb_package', 'match': 'erb_package_id'},
        {'field': 'package_is_licensed', 'target': 'erb_packages', 'return': 'is_licensed', 'key': 'erb_package', 'match': 'erb_package_id'},],
     'aggregations': []},
    {'name': 'Jurisdictions', 'file': 'jurisdictions', 'rulebook_rows': 3, 'key': 'jurisdiction_id',
     'compute': compute_jurisdictions_fields,
     'fields': ['jurisdiction_id', 'name', 'state', 'notes', 'jurisdiction_type', 'code', 'display_name', 'days_to_respond', 'days_to_pay_after_ruling', 'late_penalty_pct', 'days_late_to_collections', 'point_suspension_threshold', 'point_warning_threshold', 'traffic_school_point_cap', 'parent_jurisdiction', 'parent_jurisdiction_name', 'child_jurisdictions', 'jurisdiction_rules', 'is_root_jurisdiction', 'child_jurisdiction_count', 'relative_path', 'rule_count', 'source_documents', 'source_document_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'parent_jurisdiction_name': 'string', 'is_root_jurisdiction': 'integer', 'child_jurisdiction_count': 'integer', 'relative_path': 'string', 'rule_count': 'integer', 'source_document_count': 'integer'},
     'calculated': {'is_root_jurisdiction', 'relative_path', 'name'},
     'lookups': [
        {'field': 'parent_jurisdiction_name', 'target': 'jurisdictions', 'return': 'name', 'key': 'parent_jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': [
        {'field': 'child_jurisdiction_count', 'op': 'COUNTIFS', 'table': 'jurisdictions', 'criteria': [('parent_jurisdiction', 'raw_field', 'jurisdiction_id')]},
        {'field': 'rule_count', 'op': 'COUNTIFS', 'table': 'jurisdiction_rules', 'criteria': [('jurisdiction', 'raw_field', 'jurisdiction_id')]},
        {'field': 'source_document_count', 'op': 'COUNTIFS', 'table': 'jurisdiction_source_documents', 'criteria': [('jurisdiction', 'raw_field', 'jurisdiction_id')]},]},
    {'name': 'ERBVersions', 'file': 'erb_versions', 'rulebook_rows': 5, 'key': 'erb_version_id',
     'compute': compute_erb_versions_fields,
     'fields': ['erb_version_id', 'name', 'base_id', 'version', 'message', 'notes', 'commit_date', 'is_published', 'author', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBCustomizations', 'file': 'erb_customizations', 'rulebook_rows': 9, 'key': 'erb_customization_id',
     'compute': compute_erb_customizations_fields,
     'fields': ['erb_customization_id', 'name', 'title', 'sql_code', 'sql_target', 'customization_type', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'JurisdictionSourceDocuments', 'file': 'jurisdiction_source_documents', 'rulebook_rows': 5, 'key': 'jurisdiction_source_document_id',
     'compute': compute_jurisdiction_source_documents_fields,
     'fields': ['jurisdiction_source_document_id', 'name', 'title', 'jurisdiction', 'doc_type', 'relative_file_path', 'source_url', 'extracted_text', 'notes', 'jurisdiction_rules', 'jurisdiction_name', 'relative_path', 'rule_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'jurisdiction_name': 'string', 'relative_path': 'string', 'rule_count': 'integer'},
     'calculated': {'relative_path', 'name'},
     'lookups': [
        {'field': 'jurisdiction_name', 'target': 'jurisdictions', 'return': 'name', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': [
        {'field': 'rule_count', 'op': 'COUNTIFS', 'table': 'jurisdiction_rules', 'criteria': [('source_document', 'raw_field', 'jurisdiction_source_document_id')]},]},
    {'name': 'JurisdictionRules', 'file': 'jurisdiction_rules', 'rulebook_rows': 5, 'key': 'jurisdiction_rule_id',
     'compute': compute_jurisdiction_rules_fields,
     'fields': ['jurisdiction_rule_id', 'name', 'route', 'route_path', 'relative_path', 'rule_number', 'title', 'description', 'category', 'effective_date', 'citation_url', 'ai_version', 'ai_version_updated_at', 'ai_version_model', 'source_document', 'jurisdiction', 'jurisdiction_name', 'jurisdiction_type', 'is_federal', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'route_path': 'string', 'relative_path': 'string', 'jurisdiction_name': 'string', 'jurisdiction_type': 'string', 'is_federal': 'integer'},
     'calculated': {'relative_path', 'is_federal', 'name'},
     'lookups': [
        {'field': 'route_path', 'target': 'platform_naviation', 'return': 'route', 'key': 'route', 'match': 'platform_naviation_id'},
        {'field': 'jurisdiction_name', 'target': 'jurisdictions', 'return': 'name', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'jurisdiction_type', 'target': 'jurisdictions', 'return': 'jurisdiction_type', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': []},
    {'name': 'AppUsers', 'file': 'app_users', 'rulebook_rows': 7, 'key': 'app_user_id',
     'compute': compute_app_users_fields,
     'fields': ['app_user_id', 'name', 'name_redacted', 'email_address', 'email_address_redacted', 'is_effortless_employee', 'role', 'role_title', 'role_description', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name_redacted': 'string', 'email_address_redacted': 'string', 'role_title': 'string', 'role_description': 'string'},
     'calculated': {'email_address_redacted', 'name_redacted'},
     'lookups': [
        {'field': 'role_title', 'target': 'roles', 'return': 'title', 'key': 'role', 'match': 'role_id'},
        {'field': 'role_description', 'target': 'roles', 'return': 'description', 'key': 'role', 'match': 'role_id'},],
     'aggregations': []},
    {'name': 'MagicLinkConfig', 'file': 'magic_link_config', 'rulebook_rows': 1, 'key': 'magic_link_config_id',
     'compute': compute_magic_link_config_fields,
     'fields': ['magic_link_config_id', 'name', 'enabled', 'tenant_id', 'public_key_pem', 'user_table_name', 'email_field', 'role_field', 'is_active_field', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {},
     'calculated': set(),
     'lookups': [],
     'aggregations': []},
    {'name': 'SiteBranding', 'file': 'site_branding', 'rulebook_rows': 1, 'key': 'site_branding_id',
     'compute': compute_site_branding_fields,
     'fields': ['site_branding_id', 'name', 'company_name', 'short_name', 'brand_abbreviation', 'site_title', 'meta_description', 'tagline', 'sub_tagline', 'website_url', 'logo_url', 'favicon_url', 'apple_touch_icon_url', 'og_image_url', 'og_type', 'og_locale', 'twitter_card', 'primary_color', 'secondary_color', 'accent_color', 'text_color', 'background_color', 'tile_color', 'contact_email', 'contact_phone', 'address_line1', 'city', 'state_region', 'postal_code', 'linked_in_url', 'you_tube_url', 'copyright', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ReferenceDocuments', 'file': 'reference_documents', 'rulebook_rows': 4, 'key': 'reference_document_id',
     'compute': compute_reference_documents_fields,
     'fields': ['reference_document_id', 'name', 'library', 'series_number', 'title', 'reference_state', 'jurisdiction', 'file_name', 'citation_url', 'is_appeal_board_decision', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'is_appeal_board_decision': 'boolean'},
     'calculated': {'is_appeal_board_decision', 'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'StateMachines', 'file': 'state_machines', 'rulebook_rows': 4, 'key': 'state_machine_id',
     'compute': compute_state_machines_fields,
     'fields': ['state_machine_id', 'name', 'title', 'description', 'subject_table_name', 'subject_state_column', 'erb_package', 'package_is_active', 'machine_states', 'state_transition_rules', 'state_transitions', 'state_count', 'transition_rule_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'package_is_active': 'boolean', 'state_count': 'number', 'transition_rule_count': 'number'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'package_is_active', 'target': 'erb_packages', 'return': 'is_active', 'key': 'erb_package', 'match': 'erb_package_id'},],
     'aggregations': [
        {'field': 'state_count', 'error': "StateMachines.StateCount: aggregation formula '' has no aggregate call this compiler can compute"},
        {'field': 'transition_rule_count', 'error': "StateMachines.TransitionRuleCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'MachineStates', 'file': 'machine_states', 'rulebook_rows': 25, 'key': 'machine_state_id',
     'compute': compute_machine_states_fields,
     'fields': ['machine_state_id', 'name', 'state_machine', 'state_key', 'title', 'order_index', 'is_initial', 'is_terminal', 'from_transition_rules', 'to_transition_rules', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'StateTransitionRules', 'file': 'state_transition_rules', 'rulebook_rows': 26, 'key': 'state_transition_rule_id',
     'compute': compute_state_transition_rules_fields,
     'fields': ['state_transition_rule_id', 'name', 'state_machine', 'from_state', 'to_state', 'guard_description', 'rule_refs', 'trigger_endpoint', 'triggered_by_role', 'from_state_key', 'to_state_key', 'is_forward_edge', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'from_state_key': 'string', 'to_state_key': 'string', 'is_forward_edge': 'boolean'},
     'calculated': {'is_forward_edge', 'name'},
     'lookups': [
        {'field': 'from_state_key', 'target': 'machine_states', 'return': 'state_key', 'key': 'from_state', 'match': 'machine_state_id'},
        {'field': 'to_state_key', 'target': 'machine_states', 'return': 'state_key', 'key': 'to_state', 'match': 'machine_state_id'},],
     'aggregations': []},
    {'name': 'StateTransitions', 'file': 'state_transitions', 'rulebook_rows': 20, 'key': 'state_transition_id',
     'compute': compute_state_transitions_fields,
     'fields': ['state_transition_id', 'name', 'state_machine', 'subject_table_name', 'subject_id', 'from_state_key', 'to_state_key', 'transition_at', 'triggered_by', 'triggered_by_role', 'reason', 'is_forward', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'is_forward': 'boolean'},
     'calculated': {'name', 'is_forward'},
     'lookups': [],
     'aggregations': []},
    {'name': 'WorkQueueItems', 'file': 'work_queue_items', 'rulebook_rows': 4, 'key': 'work_queue_item_id',
     'compute': compute_work_queue_items_fields,
     'fields': ['work_queue_item_id', 'name', 'subject_table_name', 'subject_id', 'item_type', 'current_state_key', 'due_date', 'due_in_days', 'assigned_to', 'is_overdue', 'urgency_bucket', 'is_urgent', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'due_in_days': 'integer', 'is_overdue': 'boolean', 'urgency_bucket': 'string', 'is_urgent': 'boolean'},
     'calculated': {'urgency_bucket', 'is_urgent', 'name', 'is_overdue', 'due_in_days'},
     'lookups': [],
     'aggregations': []},
    {'name': 'AiModels', 'file': 'ai_models', 'rulebook_rows': 3, 'key': 'ai_model_id',
     'compute': compute_ai_models_fields,
     'fields': ['ai_model_id', 'name', 'title', 'provider', 'description', 'is_internal', 'is_active', 'context_window_tokens', 'model_pricing_versions', 'assistant_turns', 'pricing_version_count', 'turn_count', 'total_cost', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'pricing_version_count': 'integer', 'turn_count': 'integer', 'total_cost': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'pricing_version_count', 'op': 'COUNTIFS', 'table': 'model_pricing_versions', 'criteria': [('ai_model', 'raw_field', 'ai_model_id')]},
        {'field': 'turn_count', 'op': 'COUNTIFS', 'table': 'assistant_turns', 'criteria': [('ai_model', 'raw_field', 'ai_model_id')]},
        {'field': 'total_cost', 'op': 'SUM', 'table': 'assistant_turns', 'target': 'total_cost', 'criteria': [('ai_model', 'raw_field', 'ai_model_id')], 'suffix': None},]},
    {'name': 'ModelPricingVersions', 'file': 'model_pricing_versions', 'rulebook_rows': 4, 'key': 'model_pricing_version_id',
     'compute': compute_model_pricing_versions_fields,
     'fields': ['model_pricing_version_id', 'name', 'ai_model', 'label', 'currency', 'input_price_per_m_tok', 'cached_input_price_per_m_tok', 'output_price_per_m_tok', 'effective_date', 'is_active', 'notes', 'ai_model_title', 'assistant_turns', 'turn_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'ai_model_title': 'string', 'turn_count': 'integer'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'ai_model_title', 'target': 'ai_models', 'return': 'title', 'key': 'ai_model', 'match': 'ai_model_id'},],
     'aggregations': [
        {'field': 'turn_count', 'op': 'COUNTIFS', 'table': 'assistant_turns', 'criteria': [('model_pricing_version', 'raw_field', 'model_pricing_version_id')]},]},
    {'name': 'AssistantTurns', 'file': 'assistant_turns', 'rulebook_rows': 5, 'key': 'assistant_turn_id',
     'compute': compute_assistant_turns_fields,
     'fields': ['assistant_turn_id', 'name', 'created_at', 'current_state_key', 'question_kind', 'route_path', 'route_key', 'citation', 'app_user_id', 'ai_model', 'model_pricing_version', 'user_message', 'assistant_reply', 'raw_exchange', 'input_tokens', 'cached_input_tokens', 'output_tokens', 'total_tokens', 'billable_input_tokens', 'ai_model_title', 'input_price_per_m_tok', 'cached_input_price_per_m_tok', 'output_price_per_m_tok', 'input_cost', 'output_cost', 'total_cost', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'total_tokens': 'integer', 'billable_input_tokens': 'integer', 'ai_model_title': 'string', 'input_price_per_m_tok': 'number', 'cached_input_price_per_m_tok': 'number', 'output_price_per_m_tok': 'number', 'input_cost': 'number', 'output_cost': 'number', 'total_cost': 'number'},
     'calculated': {'output_cost', 'billable_input_tokens', 'input_cost', 'total_cost', 'name', 'total_tokens'},
     'lookups': [
        {'field': 'ai_model_title', 'target': 'ai_models', 'return': 'title', 'key': 'ai_model', 'match': 'ai_model_id'},
        {'field': 'input_price_per_m_tok', 'target': 'model_pricing_versions', 'return': 'input_price_per_m_tok', 'key': 'model_pricing_version', 'match': 'model_pricing_version_id'},
        {'field': 'cached_input_price_per_m_tok', 'target': 'model_pricing_versions', 'return': 'cached_input_price_per_m_tok', 'key': 'model_pricing_version', 'match': 'model_pricing_version_id'},
        {'field': 'output_price_per_m_tok', 'target': 'model_pricing_versions', 'return': 'output_price_per_m_tok', 'key': 'model_pricing_version', 'match': 'model_pricing_version_id'},],
     'aggregations': []},
    {'name': 'Platforms', 'file': 'platforms', 'rulebook_rows': 1, 'key': 'platform_id',
     'compute': compute_platforms_fields,
     'fields': ['platform_id', 'name', 'title', 'description', 'sort_order', 'is_active', 'erb_tables', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBPackages', 'file': 'erb_packages', 'rulebook_rows': 6, 'key': 'erb_package_id',
     'compute': compute_erb_packages_fields,
     'fields': ['erb_package_id', 'name', 'title', 'description', 'status', 'is_active', 'is_licensed', 'sort_order', 'is_key', 'source_text', 'source_files', 'erb_features', 'erb_tables', 'platform_naviation', 'state_machines', 'feature_count', 'shipped_feature_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'feature_count': 'number', 'shipped_feature_count': 'number'},
     'calculated': {'feature_count', 'shipped_feature_count', 'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ERBFeatureStatuses', 'file': 'erb_feature_statuses', 'rulebook_rows': 5, 'key': 'erb_feature_status_id',
     'compute': compute_erb_feature_statuses_fields,
     'fields': ['erb_feature_status_id', 'name', 'title', 'description', 'order_index', 'is_active', 'is_terminal', 'erb_features', 'feature_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'feature_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'feature_count', 'error': "ERBFeatureStatuses.FeatureCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'ERBFeatureCategories', 'file': 'erb_feature_categories', 'rulebook_rows': 18, 'key': 'erb_feature_category_id',
     'compute': compute_erb_feature_categories_fields,
     'fields': ['erb_feature_category_id', 'name', 'title', 'description', 'icon', 'sort_order', 'erb_features', 'feature_count', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'feature_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'feature_count', 'error': "ERBFeatureCategories.FeatureCount: aggregation formula '' has no aggregate call this compiler can compute"},]},
    {'name': 'ERBFeatures', 'file': 'erb_features', 'rulebook_rows': 75, 'key': 'erb_feature_id',
     'compute': compute_erb_features_fields,
     'fields': ['erb_feature_id', 'name', 'route', 'route_path', 'relative_path', 'erb_package', 'is_licensed', 'package_is_licensed', 'title', 'description', 'category', 'category_title', 'status', 'status_title', 'status_description', 'status_is_active', 'sort_order', 'is_key', 'rule_refs', 'source_text', 'source_files', 'image_url', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'route_path': 'string', 'relative_path': 'string', 'package_is_licensed': 'boolean', 'category_title': 'string', 'status_title': 'string', 'status_description': 'string', 'status_is_active': 'string'},
     'calculated': {'relative_path', 'name'},
     'lookups': [
        {'field': 'route_path', 'target': 'platform_naviation', 'return': 'route', 'key': 'route', 'match': 'platform_naviation_id'},
        {'field': 'package_is_licensed', 'target': 'erb_packages', 'return': 'is_licensed', 'key': 'erb_package', 'match': 'erb_package_id'},
        {'field': 'category_title', 'target': 'erb_feature_categories', 'return': 'title', 'key': 'category', 'match': 'erb_feature_category_id'},
        {'field': 'status_title', 'target': 'erb_feature_statuses', 'return': 'title', 'key': 'status', 'match': 'erb_feature_status_id'},
        {'field': 'status_description', 'target': 'erb_feature_statuses', 'return': 'description', 'key': 'status', 'match': 'erb_feature_status_id'},
        {'field': 'status_is_active', 'target': 'erb_feature_statuses', 'return': 'is_active', 'key': 'status', 'match': 'erb_feature_status_id'},],
     'aggregations': []},
    {'name': 'ERBTables', 'file': 'erb_tables', 'rulebook_rows': 55, 'key': 'erb_table_id',
     'compute': compute_erb_tables_fields,
     'fields': ['erb_table_id', 'name', 'table_name', 'description', 'erb_package', 'platform', 'package_is_active', 'is_licensed', 'package_is_licensed', 'field_count', 'is_catalog', 'admin_crud', 'admin_where', 'manager_crud', 'manager_where', 'representative_crud', 'representative_where', 'external_llm_crud', 'external_llm_where', 'admin_can_create', 'admin_can_read', 'admin_can_update', 'admin_can_delete', 'manager_can_create', 'manager_can_read', 'manager_can_update', 'manager_can_delete', 'representative_can_create', 'representative_can_read', 'representative_can_update', 'representative_can_delete', 'external_llm_can_create', 'external_llm_can_read', 'external_llm_can_update', 'external_llm_can_delete', 'admin_is_redacted', 'manager_is_redacted', 'representative_is_redacted', 'external_llm_is_redacted', 'erb_fields', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'package_is_active': 'boolean', 'package_is_licensed': 'boolean', 'admin_can_create': 'boolean', 'admin_can_read': 'boolean', 'admin_can_update': 'boolean', 'admin_can_delete': 'boolean', 'manager_can_create': 'boolean', 'manager_can_read': 'boolean', 'manager_can_update': 'boolean', 'manager_can_delete': 'boolean', 'representative_can_create': 'boolean', 'representative_can_read': 'boolean', 'representative_can_update': 'boolean', 'representative_can_delete': 'boolean', 'external_llm_can_create': 'boolean', 'external_llm_can_read': 'boolean', 'external_llm_can_update': 'boolean', 'external_llm_can_delete': 'boolean'},
     'calculated': {'manager_can_create', 'admin_can_delete', 'representative_can_read', 'admin_can_create', 'manager_can_update', 'representative_can_update', 'admin_can_read', 'manager_can_delete', 'external_llm_can_delete', 'representative_can_create', 'external_llm_can_create', 'external_llm_can_read', 'external_llm_can_update', 'manager_can_read', 'name', 'admin_can_update', 'representative_can_delete'},
     'lookups': [
        {'field': 'package_is_active', 'target': 'erb_packages', 'return': 'is_active', 'key': 'erb_package', 'match': 'erb_package_id'},
        {'field': 'package_is_licensed', 'target': 'erb_packages', 'return': 'is_licensed', 'key': 'erb_package', 'match': 'erb_package_id'},],
     'aggregations': []},
    {'name': 'ERBFields', 'file': 'erb_fields', 'rulebook_rows': 980, 'key': 'erb_field_id',
     'compute': compute_erb_fields_fields,
     'fields': ['erb_field_id', 'name', 'erb_table', 'table_package_is_active', 'field_name', 'field_type', 'datatype', 'description', 'is_calculated', 'admin_crud', 'manager_crud', 'representative_crud', 'external_llm_crud', 'admin_can_create', 'admin_can_read', 'admin_can_update', 'admin_can_delete', 'manager_can_create', 'manager_can_read', 'manager_can_update', 'manager_can_delete', 'representative_can_create', 'representative_can_read', 'representative_can_update', 'representative_can_delete', 'external_llm_can_create', 'external_llm_can_read', 'external_llm_can_update', 'external_llm_can_delete', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'table_package_is_active': 'boolean', 'is_calculated': 'boolean', 'admin_can_create': 'boolean', 'admin_can_read': 'boolean', 'admin_can_update': 'boolean', 'admin_can_delete': 'boolean', 'manager_can_create': 'boolean', 'manager_can_read': 'boolean', 'manager_can_update': 'boolean', 'manager_can_delete': 'boolean', 'representative_can_create': 'boolean', 'representative_can_read': 'boolean', 'representative_can_update': 'boolean', 'representative_can_delete': 'boolean', 'external_llm_can_create': 'boolean', 'external_llm_can_read': 'boolean', 'external_llm_can_update': 'boolean', 'external_llm_can_delete': 'boolean'},
     'calculated': {'is_calculated', 'admin_can_delete', 'manager_can_create', 'representative_can_read', 'admin_can_create', 'manager_can_update', 'representative_can_update', 'admin_can_read', 'manager_can_delete', 'external_llm_can_delete', 'representative_can_create', 'external_llm_can_create', 'external_llm_can_read', 'external_llm_can_update', 'manager_can_read', 'name', 'admin_can_update', 'representative_can_delete'},
     'lookups': [
        {'field': 'table_package_is_active', 'target': 'erb_tables', 'return': 'package_is_active', 'key': 'erb_table', 'match': 'erb_table_id'},],
     'aggregations': []},
    {'name': 'APIEndpoints', 'file': 'api_endpoints', 'rulebook_rows': 36, 'key': 'api_endpoint_id',
     'compute': compute_api_endpoints_fields,
     'fields': ['api_endpoint_id', 'name', 'title', 'description', 'http_method', 'path', 'endpoint_type', 'subject_table_name', 'role_visibility', 'where_clause', 'triggers_state_machine', 'status', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'SubjectStateInstances', 'file': 'subject_state_instances', 'rulebook_rows': 11, 'key': 'subject_state_instance_id',
     'compute': compute_subject_state_instances_fields,
     'fields': ['subject_state_instance_id', 'name', 'state_machine', 'subject_table_name', 'subject_id', 'state_key', 'entered_at', 'exited_at', 'sequence_index', 'prior_instance', 'entered_via_transition', 'is_current', 'has_complete_lineage', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'is_current': 'boolean', 'has_complete_lineage': 'boolean'},
     'calculated': {'has_complete_lineage', 'is_current', 'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ViolationTypes', 'file': 'violation_types', 'rulebook_rows': 7, 'key': 'violation_type_id',
     'compute': compute_violation_types_fields,
     'fields': ['violation_type_id', 'name', 'is_mock_data', 'code', 'jurisdiction', 'jurisdiction_label', 'description', 'base_fine_usd', 'points', 'traffic_school_point_cap', 'is_school_eligible_by_cap', 'citations', 'count_of_citations', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'jurisdiction_label': 'string', 'traffic_school_point_cap': 'integer', 'is_school_eligible_by_cap': 'boolean', 'count_of_citations': 'integer'},
     'calculated': {'is_school_eligible_by_cap', 'name'},
     'lookups': [
        {'field': 'jurisdiction_label', 'target': 'jurisdictions', 'return': 'display_name', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'traffic_school_point_cap', 'target': 'jurisdictions', 'return': 'traffic_school_point_cap', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': [
        {'field': 'count_of_citations', 'op': 'COUNTIFS', 'table': 'citations', 'criteria': [('violation_type', 'field', 'name')]},]},
    {'name': 'Drivers', 'file': 'drivers', 'rulebook_rows': 6, 'key': 'driver_id',
     'compute': compute_drivers_fields,
     'fields': ['driver_id', 'name', 'is_mock_data', 'license_number', 'first_name', 'last_name', 'full_name', 'home_jurisdiction', 'home_jurisdiction_label', 'suspension_threshold', 'warning_threshold', 'citations', 'count_of_citations', 'active_points', 'license_status', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'full_name': 'string', 'home_jurisdiction_label': 'string', 'suspension_threshold': 'integer', 'warning_threshold': 'integer', 'count_of_citations': 'integer', 'active_points': 'integer', 'license_status': 'string'},
     'calculated': {'license_status', 'full_name', 'name'},
     'lookups': [
        {'field': 'home_jurisdiction_label', 'target': 'jurisdictions', 'return': 'display_name', 'key': 'home_jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'suspension_threshold', 'target': 'jurisdictions', 'return': 'point_suspension_threshold', 'key': 'home_jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'warning_threshold', 'target': 'jurisdictions', 'return': 'point_warning_threshold', 'key': 'home_jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': [
        {'field': 'count_of_citations', 'op': 'COUNTIFS', 'table': 'citations', 'criteria': [('driver', 'field', 'name')]},
        {'field': 'active_points', 'op': 'SUM', 'table': 'citations', 'target': 'effective_points', 'criteria': [('driver', 'field', 'name')], 'suffix': None},]},
    {'name': 'Citations', 'file': 'citations', 'rulebook_rows': 12, 'key': 'citation_id',
     'compute': compute_citations_fields,
     'fields': ['citation_id', 'name', 'is_mock_data', 'citation_number', 'driver', 'driver_label', 'violation_type', 'violation_label', 'jurisdiction', 'jurisdiction_label', 'base_fine_usd', 'violation_points', 'issued_on', 'as_of_date', 'responded_on', 'contest_requested', 'paid_on', 'amount_paid_usd', 'days_to_respond', 'days_to_pay_after_ruling', 'late_penalty_pct', 'days_late_to_collections', 'response_due_date', 'days_until_response_due', 'is_response_overdue', 'count_of_hearings', 'latest_hearing_outcome', 'contest_status', 'is_dismissed', 'is_guilty', 'amount_due_usd', 'payment_due_date', 'is_payment_late', 'collections_deadline', 'is_in_collections', 'payment_status', 'effective_points', 'citation_status', 'hearings', 'payments', 'case_events', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'driver_label': 'string', 'violation_label': 'string', 'jurisdiction_label': 'string', 'base_fine_usd': 'decimal', 'violation_points': 'integer', 'days_to_respond': 'integer', 'days_to_pay_after_ruling': 'integer', 'late_penalty_pct': 'decimal', 'days_late_to_collections': 'integer', 'response_due_date': 'date', 'days_until_response_due': 'integer', 'is_response_overdue': 'boolean', 'count_of_hearings': 'integer', 'latest_hearing_outcome': 'string', 'contest_status': 'string', 'is_dismissed': 'boolean', 'is_guilty': 'boolean', 'amount_due_usd': 'decimal', 'payment_due_date': 'date', 'is_payment_late': 'boolean', 'collections_deadline': 'date', 'is_in_collections': 'boolean', 'payment_status': 'string', 'effective_points': 'integer', 'citation_status': 'string'},
     'calculated': {'collections_deadline', 'is_in_collections', 'payment_status', 'is_guilty', 'payment_due_date', 'amount_due_usd', 'is_payment_late', 'is_dismissed', 'contest_status', 'name', 'days_until_response_due', 'citation_status', 'is_response_overdue', 'effective_points', 'response_due_date'},
     'lookups': [
        {'field': 'driver_label', 'target': 'drivers', 'return': 'full_name', 'key': 'driver', 'match': 'driver_id'},
        {'field': 'violation_label', 'target': 'violation_types', 'return': 'description', 'key': 'violation_type', 'match': 'violation_type_id'},
        {'field': 'jurisdiction_label', 'target': 'jurisdictions', 'return': 'display_name', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'base_fine_usd', 'target': 'violation_types', 'return': 'base_fine_usd', 'key': 'violation_type', 'match': 'violation_type_id'},
        {'field': 'violation_points', 'target': 'violation_types', 'return': 'points', 'key': 'violation_type', 'match': 'violation_type_id'},
        {'field': 'days_to_respond', 'target': 'jurisdictions', 'return': 'days_to_respond', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'days_to_pay_after_ruling', 'target': 'jurisdictions', 'return': 'days_to_pay_after_ruling', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'late_penalty_pct', 'target': 'jurisdictions', 'return': 'late_penalty_pct', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},
        {'field': 'days_late_to_collections', 'target': 'jurisdictions', 'return': 'days_late_to_collections', 'key': 'jurisdiction', 'match': 'jurisdiction_id'},],
     'aggregations': [
        {'field': 'count_of_hearings', 'op': 'COUNTIFS', 'table': 'hearings', 'criteria': [('citation', 'field', 'name')]},
        {'field': 'latest_hearing_outcome', 'error': "Citations.LatestHearingOutcome: Unrecognized COUNTIFS criteria: 'MAXIFS(Hearings!{{ScheduledFor}}, Hearings!{{Citation}}, {{Name}})'"},]},
    {'name': 'Hearings', 'file': 'hearings', 'rulebook_rows': 5, 'key': 'hearing_id',
     'compute': compute_hearings_fields,
     'fields': ['hearing_id', 'name', 'is_mock_data', 'hearing_number', 'citation', 'citation_label', 'requested_on', 'scheduled_for', 'outcome', 'notes', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'citation_label': 'string'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'citation_label', 'target': 'citations', 'return': 'citation_number', 'key': 'citation', 'match': 'citation_id'},],
     'aggregations': []},
    {'name': 'Payments', 'file': 'payments', 'rulebook_rows': 3, 'key': 'payment_id',
     'compute': compute_payments_fields,
     'fields': ['payment_id', 'name', 'is_mock_data', 'payment_number', 'citation', 'citation_label', 'paid_on', 'amount_usd', 'method', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'citation_label': 'string'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'citation_label', 'target': 'citations', 'return': 'citation_number', 'key': 'citation', 'match': 'citation_id'},],
     'aggregations': []},
    {'name': 'CaseEvents', 'file': 'case_events', 'rulebook_rows': 12, 'key': 'case_event_id',
     'compute': compute_case_events_fields,
     'fields': ['case_event_id', 'name', 'is_mock_data', 'event_number', 'citation', 'citation_label', 'occurred_on', 'track', 'from_state', 'to_state', 'note', 'created_at', 'created_by', 'modified_at', 'modified_by', 'modified_by_model'],
     'datatypes': {'name': 'string', 'citation_label': 'string'},
     'calculated': {'name'},
     'lookups': [
        {'field': 'citation_label', 'target': 'citations', 'return': 'citation_number', 'key': 'citation', 'match': 'citation_id'},],
     'aggregations': []},
    {'name': '__meta__', 'file': '__meta__', 'rulebook_rows': 13, 'key': 'meta_key',
     'compute': compute___meta___fields,
     'fields': ['meta_key', 'name', 'value_type', 'string_value', 'json_value'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestCategory', 'file': 'test_category', 'rulebook_rows': 7, 'key': 'test_category_id',
     'compute': compute_test_category_fields,
     'fields': ['test_category_id', 'name', 'title', 'description', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestSurface', 'file': 'test_surface', 'rulebook_rows': 5, 'key': 'test_surface_id',
     'compute': compute_test_surface_fields,
     'fields': ['test_surface_id', 'name', 'title', 'description', 'layer', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestTechnology', 'file': 'test_technology', 'rulebook_rows': 4, 'key': 'test_technology_id',
     'compute': compute_test_technology_fields,
     'fields': ['test_technology_id', 'name', 'title', 'description', 'runner_kind', 'is_implemented', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestCase', 'file': 'test_case', 'rulebook_rows': 194, 'key': 'test_case_id',
     'compute': compute_test_case_fields,
     'fields': ['test_case_id', 'name', 'title', 'description', 'test_category', 'test_surface', 'test_technology', 'target_feature', 'target_endpoint', 'target_table', 'target_transition', 'business_rule_refs', 'severity', 'is_enabled', 'order_index', 'expectation_count', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string', 'expectation_count': 'number'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': [
        {'field': 'expectation_count', 'error': "TestCase.ExpectationCount: aggregation formula '=COUNT(TestExpectation!{{TestCase}}=TestCaseId)' has no aggregate call this compiler can compute"},]},
    {'name': 'TestExpectation', 'file': 'test_expectation', 'rulebook_rows': 351, 'key': 'test_expectation_id',
     'compute': compute_test_expectation_fields,
     'fields': ['test_expectation_id', 'name', 'test_case', 'kind', 'selector', 'operator', 'expected_value', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestRun', 'file': 'test_run', 'rulebook_rows': 0, 'key': 'test_run_id',
     'compute': compute_test_run_fields,
     'fields': ['test_run_id', 'name', 'suite_selector', 'triggered_by_role', 'started_at', 'finished_at', 'status', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestResult', 'file': 'test_result', 'rulebook_rows': 0, 'key': 'test_result_id',
     'compute': compute_test_result_fields,
     'fields': ['test_result_id', 'name', 'test_run', 'test_case', 'status', 'message', 'actual_value', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'TestResultAssertion', 'file': 'test_result_assertion', 'rulebook_rows': 0, 'key': 'test_result_assertion_id',
     'compute': compute_test_result_assertion_fields,
     'fields': ['test_result_assertion_id', 'name', 'test_result', 'expectation_kind', 'selector', 'expected_value', 'actual_value', 'passed', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScreenLayouts', 'file': 'screen_layouts', 'rulebook_rows': 40, 'key': 'screen_layout_id',
     'compute': compute_screen_layouts_fields,
     'fields': ['screen_layout_id', 'name', 'nav', 'title', 'layout_kind', 'primary_table', 'primary_view', 'role_visibility', 'empty_state_text', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ScreenSections', 'file': 'screen_sections', 'rulebook_rows': 88, 'key': 'screen_section_id',
     'compute': compute_screen_sections_fields,
     'fields': ['screen_section_id', 'name', 'screen_layout', 'title', 'section_kind', 'related_table', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'FieldDisplayHints', 'file': 'field_display_hints', 'rulebook_rows': 485, 'key': 'field_display_hint_id',
     'compute': compute_field_display_hints_fields,
     'fields': ['field_display_hint_id', 'name', 'erb_table', 'field_name', 'label', 'widget', 'format', 'column_order', 'is_sortable', 'is_filterable', 'is_searchable', 'show_in_list', 'show_in_detail', 'redact_for_external_llm', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'FeeSchedules', 'file': 'fee_schedules', 'rulebook_rows': 21, 'key': 'fee_schedule_id',
     'compute': compute_fee_schedules_fields,
     'fields': ['fee_schedule_id', 'name', 'jurisdiction', 'violation_type', 'base_fine_usd', 'surcharge_pct', 'effective_on', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'DeadlineRules', 'file': 'deadline_rules', 'rulebook_rows': 9, 'key': 'deadline_rule_id',
     'compute': compute_deadline_rules_fields,
     'fields': ['deadline_rule_id', 'name', 'jurisdiction', 'kind', 'window_days', 'late_penalty_usd', 'description', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'ContestGrounds', 'file': 'contest_grounds', 'rulebook_rows': 14, 'key': 'contest_ground_id',
     'compute': compute_contest_grounds_fields,
     'fields': ['contest_ground_id', 'name', 'violation_type', 'title', 'description', 'evidence_hint', 'order_index', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'DriverLicensePoints', 'file': 'driver_license_points', 'rulebook_rows': 3, 'key': 'driver_license_point_id',
     'compute': compute_driver_license_points_fields,
     'fields': ['driver_license_point_id', 'name', 'driver', 'citation', 'points', 'assessed_on', 'reversed_on', 'is_active', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
    {'name': 'BuildPhases', 'file': 'build_phases', 'rulebook_rows': 5, 'key': 'build_phase_id',
     'compute': compute_build_phases_fields,
     'fields': ['build_phase_id', 'name', 'phase_number', 'title', 'description', 'created_at', 'created_by', 'modified_at', 'modified_by'],
     'datatypes': {'name': 'string'},
     'calculated': {'name'},
     'lookups': [],
     'aggregations': []},
]

# ERB_CLOSURES materializes each vw_<entity>_closure view aggregations read.
ERB_CLOSURES = [
]
